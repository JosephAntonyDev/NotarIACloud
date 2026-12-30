// @ts-check
import { defineConfig } from 'astro/config';

// La landing vive en Cloudflare. Con dominio propio, cambie `site`.
export default defineConfig({
  site: 'https://notariacloud.alitzelkokoro.workers.dev',
  devToolbar: { enabled: false },
});
