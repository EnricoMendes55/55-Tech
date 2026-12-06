// Gera a imagem do hero da Home a partir de tools/hero/hero-mockup.html.
// Uso: node tools/hero/render.mjs [saída.png]
// Abre o modelo no Chrome instalado (modo headless, sem dependências novas), fotografa o elemento
// #stage em 2× com fundo transparente e grava em src/assets/hero/hero-devices.png. O Astro
// (astro:assets) converte essa imagem em AVIF/WebP responsivos no build.
// Caminho do Chrome: variável CHROME_PATH ou o local padrão no Windows.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const template = pathToFileURL(join(here, 'hero-mockup.html')).href;
const output = resolve(process.argv[2] ?? join(here, '../../src/assets/hero/hero-devices.png'));
const chrome = process.env.CHROME_PATH ?? 'C:/Program Files/Google/Chrome/Application/chrome.exe';
const port = 9334;
const scale = 2;

const profile = mkdtempSync(join(tmpdir(), 'hero-render-'));
const browser = spawn(chrome, [
  '--headless=new',
  `--remote-debugging-port=${port}`,
  `--user-data-dir=${profile}`,
  '--allow-file-access-from-files',
  '--hide-scrollbars',
  '--no-first-run',
  'about:blank',
]);

const sleep = (ms) => new Promise((done) => setTimeout(done, ms));

async function connect() {
  for (let attempt = 0; attempt < 50; attempt++) {
    await sleep(200);
    try {
      const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json();
      const page = targets.find((target) => target.type === 'page');
      if (page) return page.webSocketDebuggerUrl;
    } catch {
      // O Chrome ainda está abrindo.
    }
  }
  throw new Error('O Chrome não respondeu. Confira CHROME_PATH.');
}

const socket = new WebSocket(await connect());
await new Promise((done) => (socket.onopen = done));
let nextId = 0;
const pending = new Map();
const events = new Set();
socket.onmessage = ({ data }) => {
  const message = JSON.parse(data);
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message);
    pending.delete(message.id);
  } else if (message.method) {
    events.add(message.method);
  }
};
const send = (method, params = {}) =>
  new Promise((done) => {
    const id = ++nextId;
    pending.set(id, done);
    socket.send(JSON.stringify({ id, method, params }));
  });

try {
  await send('Page.enable');
  await send('Emulation.setDeviceMetricsOverride', {
    width: 1000,
    height: 800,
    deviceScaleFactor: scale,
    mobile: false,
  });
  await send('Emulation.setDefaultBackgroundColorOverride', { color: { r: 0, g: 0, b: 0, a: 0 } });
  await send('Page.navigate', { url: template });
  for (let i = 0; i < 100 && !events.has('Page.loadEventFired'); i++) await sleep(100);
  await send('Runtime.evaluate', { expression: 'document.fonts.ready', awaitPromise: true });

  const { result } = await send('Runtime.evaluate', {
    expression:
      'JSON.stringify((({x, y, width, height}) => ({x, y, width, height}))(document.querySelector("#stage").getBoundingClientRect()))',
    returnByValue: true,
  });
  const box = JSON.parse(result.result.value);
  const shot = await send('Page.captureScreenshot', {
    format: 'png',
    clip: { ...box, scale: 1 },
  });
  writeFileSync(output, Buffer.from(shot.result.data, 'base64'));
  console.log(`Imagem gerada: ${output} (${box.width * scale} × ${box.height * scale} px)`);
} finally {
  socket.close();
  browser.kill();
  await sleep(300);
  rmSync(profile, { recursive: true, force: true });
}
