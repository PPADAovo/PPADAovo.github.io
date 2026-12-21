import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {build} from 'esbuild';
const root=fileURLToPath(new URL('.',import.meta.url));
const dir=path.resolve(root,'../../wish-showcase/chiikawa');
const size={},hash=createHash('sha256');
function out(file,bytes){
 const data=Buffer.from(bytes);hash.update(data);size[file]=data.length;fs.writeFileSync(dir+'/'+file,data)
}
for(const file of [...fs.readdirSync(dir+'/pieces').sort().map(s=>'pieces/'+s),'shelves.bin','cabinet.jpg']){
 const data=fs.readFileSync(dir+'/'+file);hash.update(data);size[file]=data.length
}
const src=await build({entryPoints:[root+'view.mjs'],format:'iife',bundle:true,minify:true,target:'es2020',legalComments:'none',write:false});
out('exhibit.js',src.outputFiles[0].contents);
const license=['three','delaunator','robust-predicates','fflate'].map(pkg=>pkg+'\n'+fs.readFileSync(root+'node_modules/'+pkg+'/LICENSE','utf8')).join('\n\n');
out('THIRD-PARTY.txt',license);
for(const file of ['view.html','hall.html','hall.css','rebuild.mjs'])hash.update(fs.readFileSync(root+file));
hash.update(fs.readFileSync(dir+'/references.json'));
const version=hash.copy().digest('hex').slice(0,10);
const html=fs.readFileSync(root+'view.html','utf8')
.replace('</style>',()=>fs.readFileSync(root+'hall.css','utf8')+'</style>')
.replace('<strong id="grand">','<button id="returnHall" hidden>← 진열장</button><strong id="grand">')
.replace('<main>',()=>fs.readFileSync(root+'hall.html','utf8').replace('<button id="fit"','<button class="action" id="angle">사선</button><button id="fit"')+'<main hidden>')
.replace('치이카와 마켓 · 개인 소장용','<a href="../">키링·배지 ↗</a> · 비공식 팬 전시')
.replace('<body>','<body data-version="'+version+'">')
.replace('<title>','<link rel="icon" href="../../ppada-logo.svg"><meta name="description" content="인형, 마스코트, 키링, 배지 1,476개를 캐릭터별 11개 구역에 진열한 3D 팬 전시관입니다."><title>')
.replace('공식 상품 사진과 실제 사양은 공식몰에서 확인하세요.','<a href="https://chiikawamarket.jp/ko/collections/all" target="_blank" rel="noopener noreferrer">상품 출처 · 치이카와 마켓</a> · ©nagano / chiikawa committee · ©Gray Parka Service')
.replace(/<script type="application\/json" id="data">[\s\S]*?<\/body>/,'<script src="exhibit.js?v='+version+'"></script></body>');
out('index.html',html);
console.log('build',version,"static",Math.round(Object.values(size).reduce((a,b)=>a+b)/1e6*10)/10,'MB. First load kB',Math.round(Object.entries(size).filter(([k])=>!k.startsWith('pieces')).reduce((n,[k,v])=>n+v,0)/1e3))
