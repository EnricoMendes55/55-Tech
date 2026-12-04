// Gera o site de encaminhamento do endereço antigo (https://enricomendes55.github.io/55-Tech/),
// publicado no GitHub Pages pelo workflow legacy-redirects.yml. O GitHub Pages não permite
// redirecionamento 301, então cada página antiga leva ao mesmo caminho no domínio oficial por:
//   1. script mínimo, que preserva parâmetros (?servico=) e âncoras (#formulario);
//   2. <meta http-equiv="refresh" content="0">, que funciona sem JavaScript (sem parâmetros e
//      âncora) e que o Google trata como redirecionamento permanente;
//   3. link visível, para quem estiver com o encaminhamento bloqueado.
// O destino é sempre montado sobre a origem fixa OFFICIAL_ORIGIN: nada vindo do endereço visitado
// consegue levar a outro domínio.
// Uso: npm run build && node tools/build-legacy-redirects.mjs [dist] [saída]
import { mkdirSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const OFFICIAL_ORIGIN = 'https://55techsolutions.com';
const LEGACY_BASE = '/55-Tech';
const [dist = 'dist', out = 'dist-legacy'] = process.argv.slice(2);

/** Caminhos públicos das páginas do build (ex.: '/', '/contato/'), a partir dos index.html. */
function pagePaths(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return pagePaths(path);
    if (name !== 'index.html') return [];
    const folder = relative(dist, dir).split(sep).join('/');
    return [folder ? `/${folder}/` : '/'];
  });
}

const escapeHtml = (text) =>
  text.replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

// Script comum: troca o prefixo antigo pelo domínio oficial, mantendo caminho, parâmetros e âncora.
// `pathname` só altera o caminho: um valor como '//outro.site' continua no domínio oficial.
const redirectScript = `(function () {
  var origin = '${OFFICIAL_ORIGIN}';
  var path = location.pathname;
  if (path.indexOf('${LEGACY_BASE}') === 0) path = path.slice(${LEGACY_BASE.length});
  try {
    var target = new URL(origin);
    target.pathname = path || '/';
    target.search = location.search;
    target.hash = location.hash;
    if (target.origin === origin) location.replace(target.href);
  } catch (e) {}
})();`;

function redirectPage({ target, title, refresh }) {
  const href = escapeHtml(target);
  return `<!doctype html>
<html lang="pt-BR">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>${escapeHtml(title)}</title>
    <script>${redirectScript}</script>
    ${refresh ? `<meta http-equiv="refresh" content="0; url=${href}" />\n    <link rel="canonical" href="${href}" />` : '<meta name="robots" content="noindex" />'}
    <!-- Cores dos tokens deep-black e ice de src/styles/global.css (página fora do Astro). -->
    <style>
      body { margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 1.5rem;
        font-family: system-ui, sans-serif; background: #090a14; color: #f4f3ff; text-align: center; }
      a { color: #f4f3ff; }
    </style>
  </head>
  <body>
    <main>
      <h1>A 55 Tech mudou de endereço.</h1>
      <p><a href="${href}">Continuar para ${escapeHtml(target.replace('https://', ''))}</a></p>
    </main>
  </body>
</html>
`;
}

const paths = pagePaths(dist).sort();
rmSync(out, { recursive: true, force: true });

for (const path of paths) {
  const folder = join(out, ...path.split('/').filter(Boolean));
  mkdirSync(folder, { recursive: true });
  writeFileSync(
    join(folder, 'index.html'),
    redirectPage({ target: `${OFFICIAL_ORIGIN}${path}`, title: '55 Tech', refresh: true }),
  );
}

// Qualquer outro caminho: com JavaScript, vai ao mesmo caminho no domínio oficial (que mostra a
// página certa ou a 404 de lá). Sem JavaScript, não há como saber o caminho: fica a 404 com o link
// para o domínio oficial, sem redirecionar para a página inicial.
writeFileSync(
  join(out, '404.html'),
  redirectPage({
    target: `${OFFICIAL_ORIGIN}/`,
    title: 'Página não encontrada | 55 Tech',
    refresh: false,
  }),
);
// O GitHub Pages não deve processar os arquivos com Jekyll.
writeFileSync(join(out, '.nojekyll'), '');

console.log(`Encaminhamento gerado em ${out}/: ${paths.length} páginas e 404.html.`);
