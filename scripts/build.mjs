import fs from 'node:fs';
import { createRequire } from 'node:module';

const sharp = createRequire(import.meta.url)('sharp');
const assets = {};
const webFiles = fs.readdirSync('web', { withFileTypes: true }).filter(entry => entry.isFile());

for (const { name } of webFiles) {
  const source = fs.readFileSync('web/' + name);
  let contents = source;
  if (name.endsWith('.jpg')) {
    if (source.length > 60_000) {
      const optimized = await sharp(source).autoOrient()
        .resize(1150, 1150, { fit: 'inside', withoutEnlargement: true })
        .jpeg({ quality: 76, mozjpeg: true }).toBuffer();
      if (optimized.length < source.length) contents = optimized;
    }
    const thumbnail = await sharp(source).autoOrient()
      .resize(440, 440, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 68 }).toBuffer();
    assets['/small-' + name.replace(/\.jpg$/, '.webp')] = thumbnail.toString('base64');
  }
  assets['/' + name] = contents.toString('base64');
}

const worker = 'const ASSETS=' + JSON.stringify(assets) + ';\n' + fs.readFileSync('worker/api.js', 'utf8');
const size = Buffer.byteLength(worker);
if (size >= 63.9 * 1024 * 1024) {
  throw new Error('Le Worker est trop volumineux pour le déploiement (' + size + ' octets).');
}

fs.rmSync('dist', { recursive: true, force: true });
fs.mkdirSync('dist/server', { recursive: true });
fs.writeFileSync('dist/server/index.js', worker);
if (fs.existsSync('.openai/hosting.json')) {
  fs.mkdirSync('dist/.openai', { recursive: true });
  fs.copyFileSync('.openai/hosting.json', 'dist/.openai/hosting.json');
}
console.log('Worker compilé : ' + size + ' octets.');
