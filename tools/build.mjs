// Bundles everything (code, map, fonts) into one self-contained dist/index.html.
import esbuild from 'esbuild'; import fs from 'node:fs'; import http from 'node:http';
const font = (name, file) => `@font-face{font-family:"${name}";src:url(data:font/woff2;base64,${fs.readFileSync('node_modules/@fontsource/' + file).toString('base64')}) format("woff2")}`;
async function build() {
  const r = await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, minify: true, format: 'iife', target: 'es2022', loader: { '.json': 'json' }, write: false, legalComments: 'eof' });
  const m = await esbuild.build({ entryPoints: ['src/mobil.js'], bundle: true, minify: true, format: 'iife', target: 'es2020', loader: { '.webp': 'dataurl' }, write: false }); // first on the page, so that a phone never has to fetch the game
  const js = r.outputFiles[0].text.replace(/<\/script/gi, '<\\/script'), fonts = [font('Spartan', 'league-spartan/files/league-spartan-latin-800-normal.woff2'), font('Yellowtail', 'yellowtail/files/yellowtail-latin-400-normal.woff2'), font('Barlow', 'barlow/files/barlow-latin-500-normal.woff2')].join('\n');
  const html = fs.readFileSync('src/index.html', 'utf8').replace('/*RUN*/', () => 'data:image/webp;base64,' + fs.readFileSync('src/spring.webp').toString('base64')).replace('/*FONTS*/', () => fonts).replace('/*PHONE*/', () => m.outputFiles[0].text).replace('/*GAME*/', () => js); fs.mkdirSync('dist', { recursive: true }); fs.writeFileSync('dist/index.html', html); return html;
}
const h = await build(); console.log('dist/index.html', (h.length / 1024 | 0) + ' kB');
if (process.argv.includes('--serve')) http.createServer(async (q, s) => { try { if (/^\/(check\d*|perf[2345]?|run|titta)\.js$/.test(q.url)) { s.setHeader('content-type', 'text/javascript'); return s.end(fs.readFileSync('tools' + q.url)); } s.setHeader('content-type', 'text/html; charset=utf-8'); s.setHeader('cache-control', 'no-store'); s.end(await build()); } catch (e) { s.statusCode = 500; s.end('<pre>' + e.message); } }).listen(+process.env.PORT || 5174, '127.0.0.1', () => console.log('http://localhost:5174'));
