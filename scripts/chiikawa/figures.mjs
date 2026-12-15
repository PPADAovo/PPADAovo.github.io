// Small, self-contained sculptures. All lengths are relative to an unscaled head.
const white = '#fffbf2', pink = '#ffacb6', ink = '#462f30', gold = '#edb456';
const pi=Math.PI, sides=[-1,1], sin=Math.sin, cos=Math.cos;
const identifiers=[
  ['squirrel', /モモンガ|ももんが|모몽가|하늘다람쥐/],
  ['cat', /ハチワレ|はちわれ|ハチ割れ|하치와레/],
  ['rabbit', /うさぎ|ウサギ|우사기|토끼/],
  ['otter', /ラッコ|らっこ|랏코|해달/],
  ['lion', /シーサー|しーさー|시사|시ー사/],
  ['chestnut', /くりまんじゅう|くりまん|栗まんじゅう|쿠리만쥬|밤만쥬/],
  ['crab', /古本屋|カニちゃん|かにちゃん|카니짱|헌책방/],
  ['armor', /鎧さん|鎧の|갑옷/],
  ['siren', /セイレーン|세이렌/],
  ['beast', /でかつよ|あのこ|데카츠요|아노코/],
  ['goblin', /ゴブリン|オデ|고블린/],
  ['beetle', /カブト|カブちゃん|カブトムシ|카부토/],
  ['chi', /ちいかわ|치이카와/]
];
function identify(p){
  const label=(p.jp||p.name||'').replace(/【[^】]*】/gu,'').replace(/^(?:ちいかわ|치이카와)\s*/u,'');
  const inner=Array.from(label.matchAll(/[（(]([^）)]+)[）)]/gu),m=>m[1]).reverse();
  for(const text of [...inner,label,p.tags||'']){
    const choices=identifiers.map(([key,re])=>[key,text.search(re)]).filter(x=>x[1]>=0);
    if(choices.length){
      // The brand is also the name of the main character. Strip collection prefixes first.
      const brand=choices.findIndex(v=>v[0]==='chi');
      if(text===label&&choices.length>1&&brand>=0)choices.splice(brand,1);
      return choices.sort((a,b)=>a[1]-b[1])[0][0];
    }
  }
  return 'chi';
}
const colors={
  chi:[white,'#ffb2bc'],cat:[white,'#82b0ed'],rabbit:['#ffe596','#ffbe96'],
  squirrel:[white,'#94adce'],otter:['#f5dcb9','#b58b6b'],lion:['#ffe4a0','#eb8d42'],
  chestnut:['#feefd4','#928654'],crab:['#ffc8c8','#df555f'],armor:['#b3c3ce','#697b90'],
  siren:['#fff7e5','#83d6d9'],beast:['#f8eee3','#9d898b'],goblin:['#cae398','#7baf6f'],
  beetle:['#fff0d7','#946660']
};
function workshop(T,p,compact){
  const key=identify(p),[fur,mark]=colors[key],phrase=(p.jp||p.name||'').replace(/【[^】]*】/gu,'');
  const accent=p.accent||'#ea8199',second=p.second||'#91b9dd',seed=(p.seed??p.n??0)>>>0;
  const cache=new Map(),paints=new Map(),V=T.Vector3;
  const group=(into,name,x=0,y=0,z=0)=>{
    const g=new T.Group();g.name=name;g.position.set(x,y,z);if(into)into.add(g);return g;
  };
  const root=group(null,compact?'Relief_'+key:'SoftToy_'+key);
  function geometry(id,build){
    if(!cache.has(id))cache.set(id,build());return cache.get(id);
  }
  function material(color,finish){
    const id=color+'/'+finish;
    if(!paints.has(id)){
      const metal=finish==='metal',gloss=finish==='gloss';
      const mat=new T.MeshStandardMaterial({color,metalness:metal?.78:0,roughness:metal?.2:gloss?.24:.87});
      mat.name=(finish||'felt')+'_'+color.replace('#','');paints.set(id,mat);
    }
    return paints.get(id);
  }
  function mesh(g,shape,c,x,y,z,rx=1,ry=1,rz=1,turn=0,finish){
    const m=new T.Mesh(shape,material(c,finish));m.position.set(x,y,z);m.scale.set(rx,ry,rz);m.rotation.z=turn;g.add(m);return m;
  }
  function oval(g,c,x,y,z,rx,ry,rz,turn=0,quality=1,finish){
    const [u,v]=(compact?[[8,5],[10,6],[14,9],[24,14]]:[[8,5],[12,8],[18,11],[30,18]])[quality];
    const shape=geometry('ball'+quality,()=>new T.SphereGeometry(1,u,v));
    return mesh(g,shape,c,x,y,z,rx,ry,rz,turn,finish);
  }
  function hoop(g,c,x,y,z,r,thick,finish='metal'){
    return mesh(g,geometry('hoop'+thick/r,()=>new T.TorusGeometry(1,thick/r,7,24)),c,x,y,z,r,r,r,0,finish);
  }
  // A round-ended, tapering soft point for ears and folded fabric.
  function drop(g,c,x,y,z,rx,ry,rz,rot=0){
    const shape=geometry('drop',()=>new T.LatheGeometry([[0,-1],[.68,-.9],[.97,-.63],[1,-.27],[.85,.13],[.58,.56],[.3,.9],[.14,.985],[0,1]].map(v=>new T.Vector2(...v)),compact?10:14));
    return mesh(g,shape,c,x,y,z,rx,ry,rz,rot);
  }
  function line(g,c,points,r=.012,n=7,finish){
    const path=points.length===2?new T.LineCurve3(...points.map(v=>new V(...v))):new T.CatmullRomCurve3(points.map(v=>new V(...v)));
    return mesh(g,new T.TubeGeometry(path,n,r,compact?4:6,false),c,0,0,0,1,1,1,0,finish);
  }
  function star(g,x,y,z,r,c=gold){
    const shape=geometry('star',()=>{
      const s=new T.Shape();
      for(let i=0;i<10;i++){const a=i*pi/5,b=i%2?.52:1;s[i?'lineTo':'moveTo'](-sin(a)*b,cos(a)*b)}
      s.closePath();return new T.ExtrudeGeometry(s,{depth:.2,bevelEnabled:true,bevelThickness:.07,bevelSize:.07,bevelSegments:2});
    });
    return mesh(g,shape,c,x,y,z,r,r,r,.14,'gloss');
  }
  function bow(g,x,y,z,size,c,rot=0){
    const b=group(g,'Ribbon',x,y,z);b.scale.setScalar(size);b.rotation.z=rot;
    for(const s of sides){
      drop(b,c,s*.64,.045,0,.54,.63,.31,s*pi*.53);
      drop(b,c,s*.36,-.45,-.12,.22,.54,.105,-s*.38);
      oval(b,'#fff0dd',s*.46,.04,.24,.16,.055,.025,s*.15,0);
    }
    oval(b,c,0,0,.15,.33,.35,.29);return b;
  }
  return {T,p,key,fur,mark,phrase,seed,compact,root,group,mesh,oval,drop,hoop,line,bow,star,accent,second,geometry};
}

function sculptHead(ctx){
  const {T,root,key,fur,mark,compact,group,oval,drop,line,mesh,phrase,seed}=ctx;
  const h=group(root,'Head'),round=key==='squirrel'||key==='crab',isCat=key==='cat',isBunny=key==='rabbit';
  const rx=.625,ry=.506,rz=.5;
  const front=(x,y)=>rz*Math.sqrt(Math.max(.02,1-(x/(rx*(1-y*.23)))**2-(y/ry)**2));
  // A broad lower cheek line and smaller crown, with a fitted coloured scalp panel.
  const dome=new T.SphereGeometry(1,compact?24:36,compact?15:23);
  const pos=dome.getAttribute('position');
  for(let i=0;i<pos.count;i++)pos.setX(i,pos.getX(i)*(1-.117*pos.getY(i)));
  dome.computeVertexNormals();
  mesh(h,dome,fur,0,0,0,rx,ry,rz);
  if(['cat','chestnut','siren','beetle','armor'].includes(key)){
    const shell=new T.SphereGeometry(1,compact?28:40,compact?6:10,0,pi*2,0,pi/2);
    const v=shell.getAttribute('position');
    for(let i=0;i<v.count;i++){
      const a=Math.atan2(v.getX(i),v.getZ(i));
      const t=Math.acos(Math.min(1,v.getY(i)))/(pi/2);
      const end=isCat?1.033+.62*Math.min(1,Math.abs(a)*.91)+.37*(1-cos(a)):
        key==='siren'?1.05+.87*(1-cos(a)):key==='armor'?1.18+.65*(1-cos(a)):.972+.37*(1-cos(a));
      const b=t*end;
      v.setXYZ(i,sin(b)*sin(a)*(1-.117*cos(b)),cos(b),sin(b)*cos(a));
    }
    shell.computeVertexNormals();mesh(h,shell,mark,0,0,0,rx+.008,ry+.008,rz+.008);
  }
  for(const s of sides){
    if(isCat||key==='beast'||key==='goblin'){
      const ear=group(h,'PointEar',s*.431,.36,-.033);ear.rotation.z=-s*(key==='goblin'?.87:.34);
      drop(ear,mark,0,.025,0,.18,.235,.128);
      drop(ear,key==='beast'?pink:'#f7c8c9',0,.04,.06,.118,.164,.089);
    }else if(isBunny){
      const ear=group(h,'RabbitEar',s*.19,.34,-.038);
      ear.rotation.z=-s*(.115+.04*(seed%3));
      oval(ear,fur,0,.327,0,.128,.431,.116,0,2);
      oval(ear,'#ffb4a4',0,.387,.062,.077,.302,.061,0,1);
    }else if(key==='crab'){
      const claw=group(h,'CrabClaw',s*.38,.4,-.016);claw.rotation.z=-s*.33;
      oval(claw,mark,0,.014,0,.138,.121,.092);
      for(const j of sides)drop(claw,mark,j*.073,.103,0,.066,.117,.08,-j*.26);
    }else if(key==='siren'){
      for(let i=0;i<3;i++)drop(h,mark,s*(.56+.045*i),.15-i*.14,-.07,.15,.236,.132,-s*(.83+.33*i));
    }else if(key==='armor'){
      drop(h,'#e8cb77',s*.473,.29,-.04,.098,.32,.107,-s*.43);
      oval(h,mark,s*.55,-.075,0,.117,.24,.2,0,1,'metal');
    }else if(key!=='beetle'){
      const rad=key==='squirrel'?.197:key==='lion'?.172:key==='chestnut'?.069:key==='otter'?.089:.13;
      const y=key==='squirrel'?.292:key==='chestnut'?.23:.355,x=key==='chestnut'?.49:.418;
      oval(h,key==='chi'?fur:mark,s*x,y,-.034,rad,rad*1.035,rad*.82,0,1);
      if(key!=='chestnut')oval(h,key==='chi'?'#ffdfd9':key==='squirrel'?white:'#ffbf9a',s*x,y,.023,rad*.69,rad*.714,rad*.42,0,1);
    }
    if(isCat||key==='beast'){
      for(let j=0;j<2;j++){
        const y=-.072-j*.073;
        line(h,ink,[[.356*s,y,front(.356,y)+.004],[.432*s,y-.017*j,front(.432,y)+.008],[.485*s,y-.039*j,front(.485,y-.039*j)+.01]],.0105,4);
      }
    }
  }
  if(key==='lion'||key==='beast'){
    for(let i=0;i<12;i++){
      const a=(i+.5)*pi/6;
      oval(h,mark,.584*sin(a),.451*cos(a),-.058,.168,.152,.186,-a,compact?0:1);
    }
    for(const s of sides){
      oval(h,mark,s*.161,.372,.29,.182,.127,.106,-s*.32);
      line(h,'#aa613d',[[s*.075,.36,.39],[s*.12,.426,.388],[s*.21,.412,.384],[s*.214,.343,.391],[s*.16,.332,.398]],.016);
    }
  }
  if(key==='squirrel'||key==='siren'){
    for(const i of [-1,1,0]){
      const a=i===0?-.28:-i*.31;
      oval(h,mark,.156*i,.391+.02*Math.abs(i),.216,.114,.186,.105,pi/2+a);
      drop(h,mark,.105*i,.329+.022*Math.abs(i),.309,.101,.169,.087,pi+a);
    }
  }
  if(key==='beetle'){
    drop(h,mark,0,.546,-.04,.087,.256,.097);
    for(const s of sides)drop(h,mark,s*.085,.702,-.03,.059,.136,.071,-s*.49);
  }
  if(key==='armor'){
    oval(h,'#3e475d',0,.035,.419,.46,.19,.097);
    for(let i=-2;i<=2;i++)oval(h,'#647384',i*.058,-.225,.429,.014,.062,.011,0,0);
    ctx.star(h,0,.304,.421,.109);
  }
  const sleepy=/おやすみ|お昼寝|ねんね|すやすや|ねむい|寝顔|ナイトキャップ/.test(phrase);
  const tear=/涙|泣|うるうる|ぴえん|しょんぼり/.test(phrase);
  const smile=/ニコニコ|にっこり|スマイル|笑顔/.test(phrase);
  for(const s of sides){
    const x=(round?.202:.19)*s,y=-.038,z=front(x,y);
    const eye=group(h,'Eye',x,y,z);eye.rotation.y=.28*s;eye.rotation.x=.073;
    if(sleepy||smile){
      line(eye,ink,[[-.057,0,0],[0,smile?.037:-.027,.007],[.057,0,0]],.013,6);
    }else{
      const size=key==='squirrel'?1.31:key==='chestnut'?.87:1;
      oval(eye,key==='armor'?'#ffdd95':ink,0,0,0,.052*size,.062*size,.021,0,1,'gloss');
      oval(eye,'#ffffff',-.013,.023*size,.018,.016*size,.017*size,.009,0,0,'gloss');
      if(!compact)oval(eye,'#fff3dd',.016,-.022,.02,.009,.008,.005,0,0,'gloss');
      if(tear)drop(eye,'#89d9ed',.015*s,-.096,.016,.025,.041,.02,0);
    }
    if(key==='armor')continue;
    if(key!=='chestnut'&&key!=='lion'){
      const cheek=group(h,'Blush',s*.283,-.15,front(.283,-.15)-.001);
      cheek.rotation.order='YXZ';cheek.rotation.y=s*.405;cheek.rotation.x=.265;
      oval(cheek,key==='crab'?'#fa8589':pink,0,0,0,.095,.052,.012,0,1);
      for(let i=-1;i<=1;i++)oval(cheek,'#e88c97',i*.032,0,.011,.006,.028,.004,-.34,0);
    }
    if(['otter','squirrel','lion','chestnut','beast'].includes(key)||tear){
      const tilt=(tear||key==='chestnut')?-.32:.39;
      const brow=group(h,'Brow',s*.18,.108,front(.18,.108));
      brow.rotation.order='YXZ';brow.rotation.y=s*.28;brow.rotation.x=-.235;
      oval(brow,key==='lion'?'#9a4822':ink,0,0,0,.067,key==='lion'?.028:.012,.012,s*tilt,0);
    }
  }
  if(key!=='armor'){
    const muzzle=key==='otter'||key==='lion'||key==='chestnut'||key==='beast';
    if(muzzle){
      for(const s of sides)oval(h,white,s*.049,-.141,.477,.087,.071,.044);
      oval(h,ink,0,-.093,.519,.04,.027,.014,0,0,'gloss');
    }
    const open=isBunny||key==='squirrel'||key==='siren'||/ワァ|うれしい|おいしい|わーい|ハッピー/.test(phrase);
    const c=group(h,'Smile',0,-.118,muzzle?.522:.487);c.rotation.x=.252;
    if(open){
      oval(c,ink,0,-.05,0,.057,.063,.014);
      oval(c,'#ee8587',0,-.07,.013,.043,.033,.01,0,0);
    }
    if(key==='chestnut'||tear)line(c,ink,[[-.052,-.038,0],[0,-.013,.007],[.052,-.038,0]],.011);
    else for(const s of sides)line(c,ink,[[0,.004,.004],[s*.018,-.022,.006],[s*.047,-.026,.004],[s*.079,.006,-.003]],.0115,6);
  }
  return h;
}

export function emblem(T,p){
  const ctx=workshop(T,p,true),h=sculptHead(ctx);
  h.scale.set(.76,.76,.22);
  if(ctx.key==='rabbit')h.position.y=-.17;
  return ctx.root;
}

function outfit(ctx){
  const s=ctx.phrase;
  const themes=[
    ['tooth',/歯なみんな|歯にな/],['clinic',/クリニック|ナース|おだいじ|おまかせください/],
    ['santa',/サンタ|クリスマス|ホリデー|Christmas/],['baby',/Baby|あかちゃん|おくるみ/],
    ['magic',/まじかる|マジカル|魔法|流れ星|星に願/],['chef',/コック|カフェ|ベーカリー|レストラン|肉まん|パン屋/],
    ['pilot',/ANA|配達員|駅員|電車/],['angel',/てんしな|てんしの|エンジェル/],
    ['devil',/あくまな|あくまの|悪魔|黒猫/],['angel',/てんし/],['pajama',/パジャマ|おやすみ|ねむ/],
    ['chinese',/飯店|ラーメン|来来|中華/],['rain',/雨の日|レインコート/],['sushi',/寿司|すし/],
    ['present',/プレゼント|バ～スディ|バースデー/],['winter',/冬|ニット|ゆき|雪|あったか/],
    ['bee',/ハチさん|みつばち/],['pumpkin',/仮装|ハロウィン|かぼちゃ/],
    ['festival',/祭り|夏祭|浴衣|福の神|お守り/],['bow',/リボン|サンリオ|Teddy Bear/]
  ];
  return themes.find(([,re])=>re.test(s))?.[0]||'plain';
}

function costume(ctx,h,theme,tunic){
  const {root:g,key,mark,accent,second,oval,hoop,line,drop,star,bow,group}=ctx;
  const red='#d94b51',mint='#8ecec6',navy='#3b5384';
  let crown=.49;
  const band=(color,y=.705)=>oval(g,color,0,y,.01,.454,.099,.376,0,2);
  if(theme==='clinic'){
    const b=group(h,'NurseHat',0,.477,.091);
    oval(b,'#e0f0f4',0,.01,0,.299,.142,.247);
    oval(b,white,0,-.035,.025,.304,.086,.249);
    for(const s of [0,1])oval(b,red,0,.019,.247,s?.023:.072,s?.067:.022,.011,0,0);
    band(mint);bow(g,0,.612,.376,.114,mint);crown=.605;
  }else if(theme==='tooth'){
    for(const s of sides)oval(g,'#fffefd',s*.171,.411,.29,.218,.253,.166,-s*.135,2);
    for(const s of sides)drop(g,'#fffefd',s*.18,.255,.334,.118,.218,.112,s*.18+pi);
    star(g,.26,.555,.46,.069,'#ffd468');
  }else if(theme==='santa'||theme==='pajama'||theme==='winter'){
    const c=theme==='santa'?red:tunic;
    drop(h,c,0,.51,.019,.362,.264,.282,-.42);
    oval(h,white,0,.429,.096,.407,.086,.27,-.046,2);
    oval(h,white,.198,.729,.08,.096,.102,.099);
    band(white);crown=.737;
    if(theme!=='winter')for(let i=0;i<2;i++)oval(g,white,0,.547-i*.15,.367,.036,.036,.022,0,0);
    else{oval(g,c,0,.637,0,.46,.105,.384);drop(g,c,.148,.443,.354,.093,.222,.047,2.87)}
  }else if(theme==='chef'){
    for(let i=-1;i<2;i++)oval(h,white,.186*i,.579-.04*Math.abs(i),.03,.171,.164,.164);
    oval(h,'#fff4df',0,.441,.096,.312,.109,.229);
    band('#be473a');bow(g,0,.602,.373,.119,'#e86e53');crown=.736;
    oval(g,'#d8863a',0,.405,.353,.278,.142,.115,0,2);
    for(let i=-1;i<2;i++)oval(g,'#ffdc91',.103*i,.453,.448-.014*Math.abs(i),.02,.066,.015,-.45,0);
  }else if(theme==='pilot'||theme==='chinese'){
    oval(h,tunic,0,.494,.028,.361,.142,.289,0,2);
    oval(h,theme==='pilot'?navy:gold,0,.433,.125,.34,.043,.259,0,1);
    if(theme==='pilot')oval(h,navy,0,.407,.271,.282,.026,.174);
    star(h,0,.482,.324,.074);crown=.618;
    band(tunic);bow(g,0,.611,.363,.106,theme==='pilot'?red:gold);
    for(let i=0;i<2;i++)oval(g,gold,0,.475-i*.125,.367,.027,.027,.021,0,0,'metal');
  }else if(theme==='magic'||theme==='angel'||theme==='devil'){
    for(const s of sides){
      for(let i=0;i<3;i++)drop(g,theme==='devil'?'#80557f':white,s*(.55-.04*i),.602-.101*i,-.19,.103,.278-i*.036,.078,-s*(.84+.2*i));
      if(theme==='devil')drop(h,'#5e3453',s*.26,.448,.044,.087,.194,.076,-s*.3);
    }
    if(theme==='angel'){hoop(h,gold,0,.674,0,.26,.02).rotation.x=1.42;crown=.67}
    if(theme==='magic'){
      const tiara=group(h,'Tiara',0,.439,.206);
      for(let i=-1;i<=1;i++)drop(tiara,gold,.114*i,.024,.02,.074,i===0?.158:.128,.059,-.21*i);
      star(tiara,0,.066,.094,.08,'#ff839f');crown=.599;
    }
    band(tunic);bow(g,0,.598,.368,.165,theme==='devil'?red:accent);
    star(g,0,.597,.449,.072);
  }else if(theme==='baby'){
    oval(g,white,0,.54,.317,.244,.167,.075,0,2);
    bow(g,0,.646,.379,.105,second);
    oval(h,accent,0,-.154,.49,.12,.066,.033);
    hoop(h,white,0,-.202,.552,.055,.014,'gloss');
    oval(h,second,0,-.154,.523,.044,.043,.03,0,0);
  }else if(theme==='rain'){
    oval(h,tunic,0,.469,0,.348,.141,.279,0,2);
    oval(h,tunic,0,.396,0,.54,.04,.428,0,2);crown=.605;
    band(tunic);bow(g,0,.62,.364,.103,red);
  }else if(theme==='sushi'){
    oval(h,'#fa846b',0,.468,.035,.463,.134,.269,0,2);
    for(let i=-2;i<=2;i++)oval(h,'#ffcec2',i*.132,.555-.018*Math.abs(i),.042,.028,.039,.217-.02*Math.abs(i),-.32,0);
    band('#39474b',.5);crown=.592;
  }else if(theme==='present'||theme==='bow'){
    bow(h,.298,.328,.24,.177,accent,-.37);
    bow(g,0,.62,.352,.135,accent);
    if(theme==='present'){
      oval(g,second,0,.388,.369,.246,.177,.123);
      oval(g,gold,0,.39,.474,.044,.151,.019);
      bow(g,0,.488,.478,.085,gold);
    }
  }else if(theme==='bee'||theme==='pumpkin'){
    if(theme==='bee'){
      for(const s of sides){
        line(h,ink,[[s*.115,.445,.04],[s*.154,.571,.04],[s*.21,.643,.074]],.018);
        oval(h,gold,s*.21,.643,.074,.061,.061,.061);
        oval(g,'#d4f6fa',s*.457,.632,-.218,.188,.274,.053,-s*.6);
      }
      band('#63403a',.382);band('#63403a',.572);
    }else{
      for(let i=-2;i<=2;i++)oval(g,'#fb9636',.16*i,.441,.267-.051*Math.abs(i),.158,.262,.167,.08*i);
      drop(h,'#7da25a',0,.519,0,.073,.157,.07,-.24);crown=.653;
      band('#84a36b');
    }
  }else if(theme==='festival'){
    band(tunic);band(red,.384);
    for(const s of sides)oval(g,white,.103*s,.559,.342,.043,.213,.035,-s*.604);
    bow(g,0,.388,.389,.106,gold);
  }else if(key==='otter'){
    oval(g,'#843f35',0,.512,-.197,.465,.396,.246);
    band('#a34b39');oval(g,gold,0,.633,.381,.052,.052,.021,0,1,'metal');
  }else if(key==='armor'){
    band(mark);star(g,0,.574,.368,.104);
  }
  return crown;
}

function chain(ctx,h,crown){
  const {hoop,group,oval}=ctx;
  const c=group(h,'BallChain',0,crown-.019,0),silver='#dbdee5';
  const r=ctx.key==='rabbit'?.136:.209;
  const y=ctx.key==='rabbit'?.493:.317;
  hoop(c,'#bb9561',0,.055,0,.061,.016);
  const loop=hoop(c,'#b4b9c2',0,y+.084,0,r,.006);
  loop.scale.y=y;
  const count=ctx.key==='rabbit'?35:28;
  // Equally spaced beads along the ellipse, including the connector behind the eye.
  const angles=[0];let length=0;
  for(let i=1;i<=160;i++){const a=(i-.5)*pi/80;length+=Math.hypot(r*cos(a),y*sin(a));angles.push(length)}
  for(let i=0,j=0;i<count;i++){
    while(angles[j]<length*i/count)j++;
    const a=j*pi/80;
    oval(c,silver,r*sin(a),y+.084-y*cos(a),0,.026,.026,.026,0,0,'metal');
  }
  oval(c,silver,0,.084+2*y,0,.065,.032,.032,0,1,'metal');
}

export function makeFigure(T,p){
  const ctx=workshop(T,p,false);
  const {root:g,oval,drop,key,fur,mark,seed,accent,second,phrase}=ctx;
  const theme=outfit(ctx);
  const color={clinic:'#afdcdc',tooth:white,santa:'#c94344',chef:'#fff5db',pilot:'#56699e',chinese:'#d74342',pajama:second,
    baby:accent,magic:second,angel:'#fff1ed',devil:'#795583',rain:'#ffcf52',pumpkin:'#ec8b3a',bee:'#ffcf4a',winter:accent,festival:second};
  const tunic=color[theme]||fur;
  const seated=/座り|すわり|お座|もっちり|ぷわころ|Baby|むちぽふ/.test(phrase);
  const wave=/飛び|見守る|バンザイ|わーい|ハッピー|おでかけ|うきうき|うれしい/.test(phrase);
  const holding=['chef','present','tooth'].includes(theme);
  const h=sculptHead(ctx);h.position.y=1.172;
  h.rotation.z=((seed%7)-3)*.016;
  oval(g,tunic,0,.486,0,.442,.435,.367,0,3);
  if(theme==='plain'&&key!=='chi'&&key!=='cat')oval(g,white,0,.429,.286,.263,.251,.086,0,2);
  for(const s of sides){
    const x=s*(seated?.241:.191);
    oval(g,fur,x,.154,seated?.278:.135,.153,.145,seated?.191:.189,-s*.23,2);
    if(seated){
      oval(g,'#fac3b5',x,.142,.461,.057,.043,.014,0,0);
      for(let i=-1;i<=1;i++)oval(g,'#fac3b5',x+i*.048,.209-.016*Math.abs(i),.456,.015,.018,.01,0,0);
    }
    const raised=wave&&(s>0||seed%2===0);
    const arm=ctx.group(g,'Forepaw',s*(holding?.341:.391),.639,holding?.234:.132);
    arm.rotation.z=s*(holding?-.69:raised?2.21:seated?-.52:.249);
    arm.rotation.x=holding?-.776:-.375;
    oval(arm,tunic,0,-.067,0,.125,.191,.123,0,1);
    oval(arm,fur,0,-.196,0,.117,.134,.119,0,1);
    if(tunic!==fur)oval(arm,white,0,-.133,0,.129,.041,.124,0,1);
  }
  if(key==='squirrel'){
    oval(g,mark,.445,.501,-.342,.22,.54,.212,-.728,2);
    drop(g,mark,.679,.733,-.365,.233,.385,.199,.189);
    drop(g,white,.694,.774,-.321,.161,.269,.143,.261);
  }else if(key==='cat'||key==='otter'||key==='lion'||key==='beast'){
    ctx.line(g,mark,[[.03,.299,-.216],[.28,.26,-.409],[.534,.29,-.368],[.634,.401,-.313],[.614,.542,-.263]],.081,14);
    oval(g,mark,.614,.542,-.263,.082,.083,.083);
  }else if(key==='siren'){
    for(const s of sides)drop(g,mark,s*.275,.163,-.124,.156,.31,.135,-s*1.04);
  }else oval(g,key==='rabbit'?white:fur,0,.297,-.358,.137,.144,.145,0,1);
  const crown=costume(ctx,h,theme,tunic);
  if(p.kind==='mascot')chain(ctx,h,crown);
  g.scale.setScalar(p.kind==='mascot'?(key==='rabbit'?.727:.812):(key==='rabbit'?.873:1));
  return g;
}
