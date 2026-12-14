import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve('outputs/claudiosavoia-redesign');
const files = [];
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    entry.isDirectory() ? walk(full) : files.push(full);
  }
}
walk(root);
const htmlFiles = files.filter((file) => file.endsWith('.html'));
const errors = [];
for (const file of htmlFiles) {
  const html = fs.readFileSync(file, 'utf8');
  const label = path.relative(root, file);
  const count = (pattern) => (html.match(pattern) || []).length;
  if (count(/<h1\b/g) !== 1) errors.push(`${label}: debe contener exactamente un H1`);
  for (const required of ['<meta charset="utf-8">', 'rel="canonical"', 'hreflang="es-AR"', 'hreflang="en"', 'application/ld+json', 'G-KL5352B1Y6']) {
    if (!html.includes(required)) errors.push(`${label}: falta ${required}`);
  }
  if (/Ã|Â|�/.test(html)) errors.push(`${label}: posible texto mal codificado`);
  for (const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const ref = match[1];
    if (/^(?:https?:|mailto:|#)/.test(ref)) continue;
    const clean = ref.split(/[?#]/)[0];
    const target = path.resolve(path.dirname(file), clean);
    const candidates = [target, path.join(target, 'index.html')];
    if (!candidates.some(fs.existsSync)) errors.push(`${label}: referencia local rota ${ref}`);
  }
  for (const block of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(block[1]); } catch { errors.push(`${label}: JSON-LD inválido`); }
  }
}
if (htmlFiles.length !== 17) errors.push(`Se esperaban 17 HTML y se encontraron ${htmlFiles.length}`);
if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`OK: ${htmlFiles.length} HTML, enlaces locales, metadatos, codificación y JSON-LD validados.`);
