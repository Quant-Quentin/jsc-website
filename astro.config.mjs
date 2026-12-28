import { defineConfig } from 'astro/config';

// Testseite: GitHub Pages unter /jsc-website. Live: SITE_URL und BASE_PATH beim Hoster setzen.
export default defineConfig({
  site: process.env.SITE_URL ?? 'https://quant-quentin.github.io',
  base: process.env.BASE_PATH ?? '/jsc-website',
  trailingSlash: 'always',
});
