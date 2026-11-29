import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
const files={};for(const f of fs.readdirSync('web')){if(fs.statSync('web/'+f).isFile())files['/'+f]=fs.readFileSync('web/'+f).toString('base64')}
for(const f of fs.readdirSync('web').filter(f=>f.endsWith('.jpg'))){files['/small-'+f.replace(/\.jpg$/,'.webp')]=execFileSync('magick',['web/'+f,'-resize','480x480>','-strip','-quality','78','webp:-'],{maxBuffer:4000000}).toString('base64')}
fs.rmSync('dist',{recursive:true,force:true});fs.mkdirSync('dist/server',{recursive:true});fs.mkdirSync('dist/.openai',{recursive:true});
fs.writeFileSync('dist/server/index.js','const ASSETS='+JSON.stringify(files)+';\n'+fs.readFileSync('worker/api.js','utf8'));
fs.copyFileSync('.openai/hosting.json','dist/.openai/hosting.json');
