// @ts-check
import { defineConfig } from 'astro/config';
import astroIcon from 'astro-icon';

// https://astro.build/config
export default defineConfig({
  site: 'https://nekoprogram.cat',
  integrations: [
    astroIcon()
  ],
  i18n: {
    defaultLocale: 'ca',
    locales: ['es', 'en', 'ja','ca'],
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