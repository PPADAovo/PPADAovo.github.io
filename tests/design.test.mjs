import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const pages=['design.html','design-a.html','design-b.html','design-c.html'];

test('시안의 프로젝트 문구는 app.js 와 글자까지 같다',()=>{
  const app=read('app.js'),copy=read('design/projects.js');
  const cut=(a,b)=>app.slice(app.indexOf(a),app.indexOf(b));
  assert.equal(copy.slice(copy.indexOf('\n')+1),cut('const METHOD=','const dialog=')+cut('const platforms=','const devices='));
});

test('고리의 배치와 회전 계산은 기존 ring.js 와 같다',()=>{
  const old=read('ring.js'),now=read('design/ring.js');
  const cut=(s,a,b)=>s.slice(s.indexOf(a),s.indexOf(b));
  for(const [a,b] of [['const AZ=','// ── 그리기'],['// 카드 한 장을 화면에','const font='],['// 폴더의 등과 앞판','// 폴더의 겉감'],['// 상세창으로 전환하는','// 상세창에는 실제']]){
    const end=a.startsWith('// 폴더의 등')?'const shell=':b;
    const nowEnd=a.startsWith('// 폴더의 등')?b:a.startsWith('// 상세창으로')?'// 첫 화면 밖':b;
    assert.ok(old.includes(a)&&old.includes(end)&&now.includes(nowEnd),a);
    assert.equal(cut(now,a,nowEnd),cut(old,a,end),a);
  }
});

test('시안이 가리키는 사이트 안 파일이 모두 있다',()=>{
  for(const page of pages)for(const [,url] of read(page).matchAll(/(?:src|href)="([^"#$]+)"/g)){
    if(/^(https?:|mailto:|data:)/.test(url))continue;
    assert.ok(fs.existsSync(new URL('../'+url.split('?')[0],import.meta.url)),page+' '+url);
  }
  const data=read('design/projects.js');
  for(const [,file] of data.matchAll(/'images\/([^']+)\.(?:jpg|png|webp)'/g)){
    if(!new RegExp(`(?:pc|mobile):'images/${file}\\.`).test(data))continue;
    for(const s of ['l','s'])assert.ok(fs.existsSync(new URL(`../design/media/${file}-${s}.webp`,import.meta.url)),file);
  }
});
