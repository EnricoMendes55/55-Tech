import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// `site` é o endereço oficial: canonical, Open Graph, sitemap, robots.txt e dados estruturados
// saem dele. O site fica na raiz do domínio, sem `base`.
export default defineConfig({
  site: 'https://55techsolutions.com',
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
