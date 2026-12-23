// @ts-check
import { defineConfig } from 'astro/config';

// La landing se publica en https://josephantonydev.github.io/NotarIACloud/.
// Con dominio propio: cambie `site` y deje `base` en '/'.
export default defineConfig({
  site: 'https://josephantonydev.github.io',
  base: process.env.NODE_ENV === 'production' ? '/NotarIACloud' : '/',
  devToolbar: { enabled: false },
});
