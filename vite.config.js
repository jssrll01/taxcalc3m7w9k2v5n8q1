import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';

const walk = (d, b = d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => {
  const p = path.join(d, e.name);
  return e.isDirectory() ? walk(p, b) : [path.relative(b, p).split(path.sep).join('/')];
});

const precache = () => ({
  name: 'tc-precache',
  apply: 'build',
  closeBundle() {
    const dist = path.resolve('dist');
    const sw = path.join(dist, 'sw.js');
    if (!fs.existsSync(sw)) return;
    const files = walk(dist).filter((f) => f !== 'sw.js' && f !== 'index.html' && !f.endsWith('.map') && (!/\.woff2?$/.test(f) || /latin-wght-normal/.test(f)));
    const urls = ['/', ...files.map((f) => '/' + f)];
    const ver = Date.now().toString(36);
    fs.writeFileSync(sw, fs.readFileSync(sw, 'utf8').replace('/*PRECACHE*/[]', JSON.stringify(urls)).replace('__VERSION__', ver));
  },
});

export default defineConfig({ plugins: [react(), precache()] });
