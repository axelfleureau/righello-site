/**
 * Cambia la larghezza servita da un URL video Cloudinary costruito da `buildVideoUrl` (segmento `w_NNN`).
 * Se l'URL non ha quel segmento (video di ripiego, altri host) si restituisce com'e'.
 */
export function videoWidth(url: string | undefined, width: number): string | undefined {
  if (!url) return url;
  return /\bw_\d+,c_limit\b/.test(url) ? url.replace(/\bw_\d+,c_limit\b/, `w_${width},c_limit`) : url;
}
