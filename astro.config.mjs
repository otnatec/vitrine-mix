import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Atualize "site" com seu domínio final antes do deploy.
export default defineConfig({
  site: 'https://vitrine-mix.pages.dev',
  integrations: [sitemap()],
  output: 'static',
  build: {
    inlineStylesheets: 'auto'
  }
});
