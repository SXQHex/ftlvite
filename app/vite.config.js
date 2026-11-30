import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

/* src/html altındaki sayfa, kabuk, çekmece ve CSS parçalarını özgün belgenin sırasıyla birleştirir. */
function htmlParts() {
  const root = path.resolve('src/html');
  const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
  const cssText = (c) => { const d = path.resolve(`src/css/${c}`); return fs.existsSync(d) ? JSON.parse(fs.readFileSync(path.join(d, 'order.json'), 'utf8')).map((n) => fs.readFileSync(path.join(d, n + '.css'), 'utf8')).join('') : fs.readFileSync(path.resolve(`src/css/${c}.css`), 'utf8'); };
  const assemble = () => {
    const M = JSON.parse(read('manifest.json'));
    const shells = Object.fromEntries(M.shells.map((n) => [n, read(`shells/${n}.html`)]));
    const fill = (t) => t.replace(/<!--@(page|overlay|shell):([^>]+?)-->/g, (_, k, n) =>
      k === 'page' ? read(`pages/${n}.html`) : k === 'overlay' ? read(`overlays/${n}.html`) : fill(shells[n]));
    const css = M.css.map((c, i) => M.styletags[i] + cssText(c) + '</style>' + (i < M.gaps.length ? M.gaps[i] : '')).join('');
    return M.head + css + M.between + M.bodytag + fill(M.skel) + '<script type="module" src="/src/main.js"></script>' + M.tail;
  };
  return {
    name: 'html-parts',
    transformIndexHtml: { order: 'pre', handler: () => assemble() },
    configureServer(server) {
      server.watcher.add(root);
      server.watcher.on('change', (f) => { if (f.startsWith(root)) server.ws.send({ type: 'full-reload' }); });
    },
  };
}
export default defineConfig({ plugins: [htmlParts()], build: { target: 'es2022', cssMinify: false, minify: false } });
