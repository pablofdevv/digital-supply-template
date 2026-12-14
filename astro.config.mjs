import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import sitemap from '@astrojs/sitemap';

// Change `site` and `base` to match where you deploy (GitHub Pages, Vercel, custom domain).
const site = process.env.SITE_URL ?? 'https://pablofdevv.github.io';
const base = process.env.BASE_PATH ?? '/digital-supply-template';

export default defineConfig({
  site,
  base,
  trailingSlash: 'always',
  integrations: [svelte(), sitemap()],
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: true },
  },
});
