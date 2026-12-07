import { rename, rm } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// A Cloudflare serve a 404.html mais próxima do endereço pedido. O Astro só gera nesse formato a
// da raiz; as de /en/ e /es/ saem como pasta e são renomeadas aqui.
const localized404 = {
  name: 'localized-404',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      for (const locale of ['en', 'es']) {
        await rename(new URL(`${locale}/404/index.html`, dir), new URL(`${locale}/404.html`, dir));
        await rm(new URL(`${locale}/404/`, dir), { recursive: true });
      }
    },
  },
};

// `site` é o endereço oficial: canonical, Open Graph, sitemap, robots.txt e dados estruturados
// saem dele. O site fica na raiz do domínio, sem `base`.
export default defineConfig({
  site: 'https://55techsolutions.com',
  integrations: [sitemap({ filter: (page) => !page.endsWith('/404/') }), localized404],
  vite: {
    plugins: [tailwindcss()],
  },
});
