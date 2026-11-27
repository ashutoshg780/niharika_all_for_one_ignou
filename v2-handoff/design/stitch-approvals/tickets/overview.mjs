// node overview.mjs <platform> <theme> -> writes <platform>-<theme>-overview.html (+ prints window size)
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const d = path.dirname(fileURLToPath(import.meta.url)); const [, , p, t] = process.argv;
const files = fs.readdirSync(path.join(d, p, t)).filter(f => f.endsWith('.png')).sort();
const web = p === 'web'; const cols = web ? 2 : 6, w = web ? 800 : 260, h = web ? 625 : Math.round(260 * 844 / 390), g = 10;
const rows = Math.ceil(files.length / cols); const W = cols * w + (cols + 1) * g, H = rows * (h + 18) + (rows + 1) * g;
const bg = t === 'dark' ? '#0c0c0d' : '#d9d5c9';
fs.writeFileSync(path.join(d, `${p}-${t}-overview.html`), `<!doctype html><body style="margin:0;background:${bg};font:11px sans-serif;color:#888"><div style="display:grid;grid-template-columns:repeat(${cols},${w}px);gap:${g}px;padding:${g}px">${files.map(f => `<figure style="margin:0"><img src="${p}/${t}/${f}" width="${w}" style="display:block;border:1px solid #8884">${f.replace('.png', '')}</figure>`).join('')}</div></body>`);
console.log(`${W},${H}`);
