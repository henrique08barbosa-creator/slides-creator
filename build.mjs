// Gera dist/ a partir de src/: node build.mjs
//   @@include(arquivo)@@  insere o texto do arquivo (sem a última quebra de linha)
//   @@base64(arquivo)@@   insere o arquivo em base64
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';

const root = import.meta.dirname;
const src = f => path.join(root, 'src', f);

function read(file) {
  let text = fs.readFileSync(src(file), 'utf8').replace(/\n$/, '');
  // As fontes ficam uma por linha no código-fonte, mas coladas no HTML final.
  if (file.startsWith('css/fontes')) text = text.replaceAll('\n', '');
  return text.replace(/@@(include|base64)\(([^)]+)\)@@/g, (_, kind, f) =>
    kind === 'include' ? read(f) : fs.readFileSync(src(f)).toString('base64'));
}

const html = read('index.html') + '\n';
const versao = createHash('sha256').update(html).digest('hex').slice(0, 10);
const save = (f, data) => { const p = path.join(root, 'dist', f); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, data); };

// 1) Arquivo único, para abrir com dois cliques
save('Slides Creator.html', html.replace('<!--pwa-->\n', ''));

// 2) Aplicativo instalável, para hospedar (GitHub Pages)
save('app/index.html', html.replace('<!--pwa-->', '<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icone-192.png"><link rel="apple-touch-icon" href="icone-192.png"><meta name="apple-mobile-web-app-title" content="Slides">'));
for (const f of fs.readdirSync(src('pwa')))
  save('app/' + f, f === 'sw.js' ? fs.readFileSync(src('pwa/sw.js'), 'utf8').replace('@@versao@@', versao) : fs.readFileSync(src('pwa/' + f)));
console.log(`OK: versão ${versao} (${(html.length / 1e6).toFixed(2)} MB)`);
