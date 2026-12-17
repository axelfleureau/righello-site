import adapterNode from '@sveltejs/adapter-node';
import adapterVercel from '@sveltejs/adapter-vercel';
import adapterCloudflare from '@sveltejs/adapter-cloudflare';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

const isVercel = process.env.VERCEL === '1';
/** Anteprima su Cloudflare Pages (`TARGET=cloudflare npm run build`): il sito vivo resta su Vercel. */
const isCloudflare = process.env.TARGET === 'cloudflare';

/** @type {import('@sveltejs/kit').Config} */
const config = {
  preprocess: vitePreprocess(),

  kit: {
    adapter: isCloudflare
      ? adapterCloudflare({
          // Cartelle di file statici: servite direttamente, senza passare dal worker.
          routes: {
            include: ['/*'],
            exclude: [
              '<build>', '<prerendered>',
              '/fonts/*', '/logos/*', '/team/*', '/thumbnails/*', '/og/*', '/products/*', '/email/*',
              '/progetti/landing/*', '/progetti/thumbs/*', '/progetti/regia/*', '/progetti/icons/*', '/progetti/stage/*'
            ]
          }
        })
      : isVercel
      ? adapterVercel({
          runtime: 'nodejs24.x'
        })
      : adapterNode({
          out: 'build'
        }),
    alias: {
      $assets: './src/assets',
      $components: './src/components',
      $lib: './src/lib',
      $types: './src/types',
      $styles: './src/styles',
      $root: '.'
    }
  }
};

export default config; 
