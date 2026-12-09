import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const files = {};
const webFiles = fs.readdirSync('web').filter(file => fs.statSync('web/' + file).isFile());
for (const file of webFiles) {
 const path = 'web/' + file;
 let contents = fs.readFileSync(path);
 if (file.endsWith('.jpg')) {
  // Keep the original source photos and limit the size of the embedded worker.
  if (contents.length > 60_000) {
   const optimized = execFileSync('magick', [path, '-resize', '1150x1150>', '-strip', '-quality', '76', 'jpeg:-'], {maxBuffer: 4_000_000});
   if (optimized.length < contents.length) contents = optimized;
  }
  const thumbnail = execFileSync('magick', [path, '-resize', '390x390>', '-strip', '-quality', '57', 'webp:-'], {maxBuffer: 4_000_000});
  files['/small-' + file.replace(/\.jpg$/, '.webp')] = thumbnail.toString('base64');
 }
 files['/' + file] = contents.toString('base64');
}
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true});
fs.writeFileSync('dist/server/index.js','const ASSETS='+JSON.stringify(files)+';\n'+fs.readFileSync('worker/api.js','utf8'));
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
