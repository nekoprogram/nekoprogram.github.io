// @ts-check
import { defineConfig } from 'astro/config';
import astroIcon from 'astro-icon';

import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://nekoprogram.cat',
  integrations: [astroIcon(), sitemap()],
  i18n: {
    defaultLocale: 'ca',
    locales: ['ca','es', 'en', 'ja'],
    routing: {
      prefixDefaultLocale: false, 
    },
  },
  vite: {
    server: {
      watch: {
        usePolling: true,
      },
    },
  },
});