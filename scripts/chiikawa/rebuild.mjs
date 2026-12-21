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
const src=await build({entryPoints:[root+'gallery.mjs'],format:'iife',bundle:true,minify:true,target:'es2020',legalComments:'none',write:false});
out('exhibit.js',src.outputFiles[0].contents);
const license=['three','delaunator','robust-predicates','fflate'].map(pkg=>pkg+'\n'+fs.readFileSync(root+'node_modules/'+pkg+'/LICENSE','utf8')).join('\n\n');
out('THIRD-PARTY.txt',license);
for(const file of ['gallery.html','redirect.html','rebuild.mjs'])hash.update(fs.readFileSync(root+file));
hash.update(fs.readFileSync(dir+'/references.json'));
const version=hash.digest('hex').slice(0,10);
fs.writeFileSync(dir+'/index.html',fs.readFileSync(root+'redirect.html'));
fs.writeFileSync(dir+'/../index.html',fs.readFileSync(root+'gallery.html','utf8').replace('VERSION',version));
console.log('Gallery',version,size['exhibit.js'],'bytes');
