// @ts-check
import { defineConfig } from 'astro/config';

// La landing vive en Cloudflare, en la raíz. La copia de GitHub Pages va dentro
// de /NotarIACloud. Con dominio propio, cambie solo `site`.
export default defineConfig({
  site: 'https://notariacloud.alitzelkokoro.workers.dev',
  base: process.env.GITHUB_ACTIONS ? '/NotarIACloud' : '/',
  devToolbar: { enabled: false },
});
