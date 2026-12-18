import { v2 as cloudinary } from 'cloudinary';
import { env } from '$env/dynamic/private';

/**
 * Configurazione letta a ogni chiamata, non all'importazione del modulo: su Cloudflare
 * `$env/dynamic/private` e' vuoto finche' non arriva una richiesta, e una configurazione
 * fissata all'avvio resterebbe senza nome, chiave e segreto (video tutti di ripiego).
 */
function configure() {
  cloudinary.config({
    cloud_name: env.CLOUDINARY_CLOUD_NAME,
    api_key: env.CLOUDINARY_API_KEY,
    api_secret: env.CLOUDINARY_API_SECRET,
    secure: true,
  });
}

export type VideoSection = 'hero' | 'showcase' | 'reels' | 'testimonials';

export interface CloudinaryVideo {
  publicId: string;
  url: string;
  thumbnailUrl: string;
  section: VideoSection;
  title: string;
  subtitle: string;
  category: string;
  order: number;
  hidden: boolean;
  youtubeId?: string;
  clientName?: string;
  clientRole?: string;
  company?: string;
  quote?: string;
  createdAt: string;
}

function parseContext(context: unknown): Record<string, string> {
  if (!context || typeof context !== 'object') return {};
  const obj = context as Record<string, unknown>;
  // Cloudinary Search API wraps context as { custom: { key: value } }
  // whereas cloudinary.api.resource() may return it flat — handle both.
  if (obj.custom && typeof obj.custom === 'object') {
    return obj.custom as Record<string, string>;
  }
  return obj as Record<string, string>;
}

// URL costruiti a mano: `cloudinary.url()` dell'SDK usa `__dirname` e non funziona su Cloudflare Workers.
// Stessa forma che produce l'SDK (verificata sul sito pubblicato).
/**
 * Larghezza massima servita per sezione (c_limit: mai ingrandita). Il file originale pesava 6 MB per un telefono largo ~280 px:
 * la hero mostra il video dentro il mockup, non a tutto schermo. `q_auto:eco` toglie qualita' che a quella grandezza non si vede.
 * La «finestra» a tutto schermo chiede da sola una larghezza maggiore (vedi `$lib/utils/video-url`).
 */
const VIDEO_WIDTH: Record<VideoSection, number> = { hero: 720, showcase: 1280, reels: 540, testimonials: 720 };

function buildVideoUrl(publicId: string, section: VideoSection): string {
  return `https://res.cloudinary.com/${env.CLOUDINARY_CLOUD_NAME}/video/upload/f_auto,q_auto:eco,w_${VIDEO_WIDTH[section]},c_limit/v1/${publicId}.mp4`;
}

function buildThumbnailUrl(publicId: string): string {
  return `https://res.cloudinary.com/${env.CLOUDINARY_CLOUD_NAME}/video/upload/c_fill,q_80,so_0,w_800/v1/${publicId}.jpg`;
}

export async function getVideosBySection(section: VideoSection): Promise<CloudinaryVideo[]> {
  if (!env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) {
    return [];
  }

  configure();
  try {
    const folder = `righello/${section}`;
    // `fetch` e non l'SDK: l'SDK usa `https.request`, non disponibile su Cloudflare Workers
    const res = await fetch(`https://api.cloudinary.com/v1_1/${env.CLOUDINARY_CLOUD_NAME}/resources/search`, {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        authorization: `Basic ${btoa(`${env.CLOUDINARY_API_KEY}:${env.CLOUDINARY_API_SECRET}`)}`,
      },
      body: JSON.stringify({
        expression: `folder:${folder}/* AND (resource_type:video OR resource_type:image)`,
        with_field: ['context'],
        sort_by: [{ created_at: 'desc' }],
        max_results: 50,
      }),
    });
    if (!res.ok) throw new Error(`Cloudinary search ${res.status}`);
    const result = (await res.json()) as { resources?: Record<string, unknown>[] };

    if (!result.resources || result.resources.length === 0) return [];

    const videos: CloudinaryVideo[] = result.resources.map((r: Record<string, unknown>) => {
      const ctx = parseContext(r.context);
      const youtubeId = ctx.youtubeId || undefined;
      return {
        publicId: r.public_id as string,
        url: youtubeId ? '' : buildVideoUrl(r.public_id as string, section),
        thumbnailUrl: youtubeId
          ? `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`
          : buildThumbnailUrl(r.public_id as string),
        section,
        title: ctx.title || (r.public_id as string).split('/').pop() || '',
        subtitle: ctx.subtitle || '',
        category: ctx.category || '',
        order: parseInt(ctx.order || '99', 10),
        hidden: ctx.hidden === '1',
        youtubeId,
        clientName: ctx.clientName,
        clientRole: ctx.clientRole,
        company: ctx.company,
        quote: ctx.quote,
        createdAt: r.created_at as string,
      };
    });

    return videos.sort((a, b) => a.order - b.order);
  } catch (err) {
    console.error(`[Cloudinary] Failed to fetch videos for section "${section}":`, err);
    return [];
  }
}

export async function getAllVideos(): Promise<Record<VideoSection, CloudinaryVideo[]>> {
  const [hero, showcase, reels, testimonials] = await Promise.all([
    getVideosBySection('hero'),
    getVideosBySection('showcase'),
    getVideosBySection('reels'),
    getVideosBySection('testimonials'),
  ]);
  return { hero, showcase, reels, testimonials };
}

export async function updateVideoMetadata(
  publicId: string,
  metadata: {
    title?: string;
    subtitle?: string;
    category?: string;
    order?: number;
    youtubeId?: string;
    clientName?: string;
    clientRole?: string;
    company?: string;
    quote?: string;
  }
): Promise<void> {
  const context = Object.entries(metadata)
    .filter(([, v]) => v !== undefined && v !== null && v !== '')
    .map(([k, v]) => `${k}=${String(v).replace(/[|=]/g, ' ')}`)
    .join('|');

  // Try video first, fall back to image (YouTube placeholders are stored as images)
  try {
    configure();
    await cloudinary.uploader.add_context(context, [publicId], { resource_type: 'video' });
  } catch {
    await cloudinary.uploader.add_context(context, [publicId], { resource_type: 'image' });
  }
}

export async function deleteVideo(publicId: string): Promise<void> {
  // cloudinary.uploader.destroy returns { result: 'ok' | 'not found' } — it does NOT throw
  // for 'not found'. We must check the result explicitly and retry with 'image' if needed.
  configure();
  const videoResult = await cloudinary.uploader.destroy(publicId, {
    resource_type: 'video',
    invalidate: true,
  });
  if (videoResult.result === 'ok') return;

  // Not a video resource — try image (e.g. YouTube placeholder stored as image)
  const imgResult = await cloudinary.uploader.destroy(publicId, {
    resource_type: 'image',
    invalidate: true,
  });
  if (imgResult.result !== 'ok') {
    throw new Error(`Cloudinary delete failed for "${publicId}": ${imgResult.result}`);
  }
}

export async function getSignedUploadParams(
  section: VideoSection,
  filename: string
): Promise<{ signature: string; timestamp: number; cloudName: string; apiKey: string; folder: string; publicId: string; uploadPublicId: string }> {
  // Guard: these vars must be set in Vercel Environment Variables (or Replit Secrets for dev).
  // If missing, throw immediately so the error is visible in server logs, not a silent JSON omission.
  if (!env.CLOUDINARY_CLOUD_NAME || !env.CLOUDINARY_API_KEY || !env.CLOUDINARY_API_SECRET) {
    throw new Error(
      'Cloudinary env vars not configured: set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET in the deployment environment variables.'
    );
  }

  const timestamp = Math.round(Date.now() / 1000);
  const folder = `righello/${section}`;
  const safeName = filename.replace(/\.[^/.]+$/, '').replace(/[^a-z0-9_-]/gi, '_').toLowerCase();
  // public_id must NOT include the folder — Cloudinary concatenates folder + public_id
  // when both are sent, otherwise we get duplicated paths like "righello/showcase/righello/showcase/foo".
  const fileBase = `${safeName}_${timestamp}`;
  const publicId = `${folder}/${fileBase}`;

  // Sign with just the file portion as public_id; Cloudinary will prepend the folder.
  const paramsToSign = { folder, public_id: fileBase, timestamp };
  const signature = cloudinary.utils.api_sign_request(paramsToSign, env.CLOUDINARY_API_SECRET);

  return {
    signature,
    timestamp,
    cloudName: env.CLOUDINARY_CLOUD_NAME,
    apiKey: env.CLOUDINARY_API_KEY,
    folder,
    publicId,           // full path "righello/section/file_ts" — used internally after upload
    uploadPublicId: fileBase, // file portion only — what the client must send to Cloudinary
  };
}

export { cloudinary };
