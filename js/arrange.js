/* Version 39: "My own order". A small shelf (up to 150 books) can be arranged by hand: hold a book or a piece and drag it anywhere.
   state.arr = {w: shelf width when it was arranged, n: number of shelves, items: [...]}; every item has a shelf r and a place x, or on: a book it sits on.
   k: 'b' books (ids, more than one or f:1 = lying down) · 'd' decor · 's' small thing or animal (t: c or p) · 'h' hanging piece · 'cat' the up-next cat.
   Loaded before theme4.js, so the very first drawing is already the right one. */
{const LIMIT=150,PITCH=202,Q=s=>document.querySelector(s),sh=$('#shelves'),sel=$('#sort'),A=()=>state.arr;
 const px=n=>parseFloat(n)||0,copy=o=>JSON.parse(JSON.stringify(o)),R1=n=>Math.round(n*10)/10;
 const count=()=>state.books.reduce((n,b)=>n+(b.st!=='want'),0),allowed=()=>count()<=LIMIT||!!state.arr;
 const plain=()=>ui.s==='all'&&!ui.q&&!ui.v&&!ui.src&&!ui.fm;
 const on=()=>ui.sort==='mine'&&!!A()&&plain();
 let edit=false,undo=[],picked=null,pos=new Map(),rows=1,G={PL:0,PT:6,R:300,Z:1};
 const quiet=()=>{state.rev=(state.rev||0)+1;try{localStorage.setItem(SKEY,JSON.stringify(state))}catch(e){}};
 const el=i=>sh.querySelector(`:scope>[data-i="${i}"]`);
 const tbl=t=>t==='p'?LIFE.PERCH:LIFE.COMP;

 /* ---------- the drawing: same books, same pieces, only placed by hand ---------- */
 function tidy(){const a=A(),here=new Set(),B=new Map(state.books.filter(b=>b.st!=='want').map(b=>[b.id,b]));
  a.items=a.items.filter(t=>{if(t.k==='b'){t.ids=t.ids.filter(id=>B.has(id)&&!here.has(id)&&here.add(id));return t.ids.length}return true});
  for(const b of list0())if(!here.has(b.id))a.items.push({k:'b',ids:[b.id],r:-1,x:0});/* a new book: it finds a free spot below */
  a.items=a.items.filter(t=>t.on===undefined||here.has(t.on)).filter(t=>t.k==='d'?MDBOX[t.d]&&MD.P[t.d]:t.k==='s'?tbl(t.t)[t.d]:t.k==='h'?LIFE.HANG[t.d]:true);return B}
 const list0=()=>{const s=ui.sort;ui.sort='author';try{return list()}finally{ui.sort=s}};
 {const l0=list;list=function(){if(ui.sort!=='mine')return l0.apply(this,arguments);ui.sort='author';try{return l0.apply(this,arguments)}finally{ui.sort='mine'}}}
 const tag=(h,i)=>h.replace('class="cell',`data-i="${i}" class="cell`);
 function html(out){const y=on();sh.classList.toggle('mine',y);if(!y){sh.style.height='';return out}
  const B=tidy();return A().items.map((t,i)=>{
   if(t.k==='b')return t.ids.length>1||t.f?`<div data-i="${i}" class="cell stack">${t.ids.map(id=>flat(B.get(id))).join('')}</div>`:tag(spine(B.get(t.ids[0])),i);
   if(t.k==='d'){LIFE.pot(t.v||0);return `<div data-i="${i}" class="cell mdc${t.fl?' fl':''}">${mdSvg(t.d)}</div>`}
   if(t.k==='h'){const o=LIFE.HANG[t.d];return `<div data-i="${i}" class="cell mhang" style="width:${o[0]}px;height:${o[1]+6}px">${LIFE.svg(o,'lf lh',`left:0;animation-delay:-${i%6}s`,1,t.d,t.v)}</div>`}
   if(t.k==='s'){const o=tbl(t.t)[t.d],sc=t.t==='p'?1.15:1.35;return `<div data-i="${i}" class="cell msmall${t.fl?' fl':''}${t.on!==undefined?' onb':''}" style="width:${R1(o[0]*sc)}px;height:${R1(o[1]*sc)}px">${LIFE.svg(o,'lf lc','left:0',sc,t.d,t.v)}</div>`}
   return ''}).join('')}

 /* ---------- placing ---------- */
 const geo=()=>{const c=getComputedStyle(sh),z=sh.getBoundingClientRect().width/sh.offsetWidth||1;G={PL:px(c.paddingLeft),PT:px(c.paddingTop),R:sh.clientWidth-px(c.paddingLeft)-px(c.paddingRight)-2,Z:z}};
 const floor=t=>t.on===undefined&&t.k!=='h';/* things that stand on the shelf and need room */
 /* nothing may overlap: the held piece stays where it is, its neighbours move over just as far as needed */
 function relax(L,R,held){L.sort((a,b)=>(a.x+a.w/2)-(b.x+b.w/2));const n=L.length;if(!n)return true;const ok=L.reduce((s,a)=>s+a.w,0)<=R+1;const h=held?L.indexOf(held):-1;
  if(h>=0){held.x=Math.max(0,Math.min(held.x,R-held.w));for(let i=h+1;i<n;i++)L[i].x=Math.max(L[i].x,L[i-1].x+L[i-1].w);for(let i=h-1;i>=0;i--)L[i].x=Math.min(L[i].x,L[i+1].x-L[i].w)}
  else for(let i=1;i<n;i++)L[i].x=Math.max(L[i].x,L[i-1].x+L[i-1].w);
  L[n-1].x=Math.min(L[n-1].x,R-L[n-1].w);for(let i=n-2;i>=0;i--)L[i].x=Math.min(L[i].x,L[i+1].x-L[i].w);
  L[0].x=Math.max(0,L[0].x);for(let i=1;i<n;i++)L[i].x=Math.max(L[i].x,L[i-1].x+L[i-1].w);return ok}
 const width=e=>e.offsetWidth+(e.querySelector('.bk')?0:4);
 const put=(e,r,x)=>{e.style.left=R1(G.PL+x)+'px';e.style.top=(G.PT+r*PITCH)+'px'};
 function place(){if(!on())return;const a=A();geo();const {R}=G;
  const cat=sh.querySelector('.mcat');let ci=a.items.findIndex(t=>t.k==='cat');if(cat&&ci<0){a.items.push({k:'cat',r:-1,x:1e4});ci=a.items.length-1}if(cat)cat.dataset.i=ci;
  const E=new Map();for(const e of sh.children)if(e.dataset.i!==undefined)E.set(+e.dataset.i,e);
  const row=[],late=[];const W=new Map([...E].map(([i,e])=>[i,width(e)]));
  const same=Math.abs((a.w||R)-R)<3,fx=(t,w)=>same?t.x:t.x*Math.max(0,R-w)/Math.max(1,a.w-w);
  a.items.forEach((t,i)=>{if(!E.has(i)||!floor(t))return;const o={i,w:W.get(i),x:fx(t,W.get(i))};if(t.r<0)late.push(o);else(row[t.r]=row[t.r]||[]).push(o)});
  /* on a narrower shelf (zoomed in) what no longer fits moves on to the next shelf */
  let n=Math.max(a.n||1,row.length),carry=[];for(let r=0;r<n||carry.length;r++){const L=[...carry,...(row[r]||[]).sort((p,q)=>p.x-q.x)];carry.forEach((o,j)=>o.x=j*.01);carry=[];while(L.length>1&&L.reduce((s,o)=>s+o.w,0)>R+1)carry.unshift(L.pop());relax(L,R);row[r]=L;n=Math.max(n,r+1)}
  /* books and pieces without a place yet: the first gap that is wide enough */
  let fresh=false;for(const o of late){const t=a.items[o.i];let done=false;
   if(t.near!==undefined){/* it needs more room than before: its own shelf if that has space, else the nearest one that does */const nr=t.near;delete t.near;for(const r of [...Array(n).keys()].sort((p,q)=>Math.abs(p-nr)-Math.abs(q-nr))){const L=row[r]=row[r]||[];if(L.reduce((s,q)=>s+q.w,0)+o.w<=R){L.push(o);relax(L,R,o);done=true;break}}}
   const from=t.k==='cat'?n-1:0;
   for(let r=from;r<n&&!done;r++){const L=row[r]=row[r]||[];let e=0;const gaps=[];for(const q of L){gaps.push([e,q.x-e]);e=q.x+q.w}gaps.push([e,R-e]);const g=t.k==='cat'?gaps.reverse().find(g=>g[1]>=o.w):gaps.reverse().find(g=>g[1]>=o.w);if(g){o.x=t.k==='cat'?g[0]+g[1]-o.w:g[0];L.push(o);relax(L,R);done=true}}
   if(!done){o.x=t.k==='cat'?R-o.w:0;row[n]=[o];n++}fresh=true}
  pos=new Map();row.forEach((L,r)=>L&&L.forEach(o=>pos.set(o.i,{r,x:o.x,w:o.w})));
  a.items.forEach((t,i)=>{if(t.k==='h'&&E.has(i)){const w=W.get(i);pos.set(i,{r:Math.min(t.r,n-1),x:Math.max(0,Math.min(R-w,fx(t,w))),w})}});
  if(fresh&&same){settle();a.n=n;quiet()}
  rows=n;for(const [i,p] of pos)put(E.get(i),p.r,p.x);riders(E);
  sh.style.height=(G.PT+n*PITCH+px(getComputedStyle(sh).paddingBottom))+'px';if(window.watchLife)watchLife(sh)}
 /* small things on a book follow that book */
 function riders(E){A().items.forEach((t,i)=>{if(t.on===undefined)return;const e=E?E.get(i):el(i),b=[...sh.querySelectorAll('.bk')].find(x=>x.dataset.id===t.on);if(!e||!b)return;const c=b.closest('.cell'),top=c.querySelector('.bk');
   e.style.left=R1(px(c.style.left)+top.offsetLeft+top.offsetWidth/2-e.offsetWidth/2)+'px';e.style.top=R1(px(c.style.top)+top.offsetTop-e.offsetHeight+1)+'px'})}
 /* what is on the screen now becomes what is saved */
 function settle(){const a=A();for(const [i,p] of pos){const t=a.items[i];if(t){t.r=p.r;t.x=R1(p.x)}}a.w=R1(G.R)}
 {const d0=moodyDecor;moodyDecor=function(){return on()?place():d0.apply(this,arguments)}}
 {const r0=render;render=function(){r0.apply(this,arguments);menu();if(on())place();if(edit&&!on())stop()}}
 window.MINE={html,on};

 /* ---------- the first time: start from the shelf as it looks now ---------- */
 function snapshot(){ui.q='';const q=$('#q');if(q)q.value='';ui.v=ui.src=ui.fm='';if(ui.s!=='all'){const b=Q('#stat [data-s=all]');if(b)b.click();ui.s='all'}ui.sort='author';render();geo();
  const box=sh.getBoundingClientRect(),X=e=>(e.getBoundingClientRect().left-box.left)/G.Z-G.PL,items=[];let n=1;
  for(const c of sh.children){if(!c.classList.contains('cell'))continue;const r=Math.round((c.offsetTop-G.PT)/PITCH),x=R1(X(c)),bk=[...c.querySelectorAll('.bk')].map(b=>b.dataset.id);n=Math.max(n,r+1);
   if(c.classList.contains('mcat'))items.push({k:'cat',r,x});else if(bk.length){items.push(c.classList.contains('stack')?{k:'b',ids:bk,f:1,r,x}:{k:'b',ids:bk,r,x})}else{const d=c.querySelector('svg.dec.md');if(d)items.push({k:'d',d:d.dataset.k,v:items.length%4,r,x})}
   for(const f of c.querySelectorAll('.lf')){const d=f.dataset.k,v=+f.dataset.v||0,p=LIFE.PERCH[d]?'p':'c';if(f.classList.contains('lh'))items.push({k:'h',d,v,r,x:R1(X(f))});else if(f.classList.contains('lp')&&bk.length)items.push({k:'s',t:p,d,v,on:bk[0]});else if(f.classList.contains('lc'))items.push({k:'s',t:p,d,v,r,x:R1(X(f))})}}
  state.arr={w:R1(G.R),n:n+1,items}}
 function choose(){if(!state.arr)snapshot();ui.sort='mine';state.sort='mine';quiet();render()}

 /* ---------- menu entry and button ---------- */
 function menu(){let o=sel.querySelector('[value=mine]');if(allowed()&&!o){sel.insertAdjacentHTML('beforeend','<option value="mine">My own order</option>')}else if(!allowed()&&o)o.remove();if(sel.value!==ui.sort)sel.value=ui.sort;
  const z=Q('.zoomctl');if(!z)return;let b=$('#arrbtn');if(!b){const w=document.createElement('div');w.className='zrow';z.before(w);w.appendChild(z);w.insertAdjacentHTML('beforeend','<button type="button" class="btn" id="arrbtn"></button>');b=$('#arrbtn');b.onclick=()=>edit?stop():begin()}
  b.hidden=edit||!allowed()||!state.books.length||(ui.sort==='mine'&&!plain());b.textContent='Arrange'}
 sel.onchange=e=>{const v=e.target.value;if(v==='mine')choose();else{ui.sort=v;if(state.sort){delete state.sort;quiet()}render()}};
 if(state.sort==='mine'&&state.arr)ui.sort='mine';

 /* ---------- arranging ---------- */
 const bar=document.createElement('div');bar.id='arrbar';bar.hidden=true;bar.innerHTML=`<p id="arrsay" aria-live="polite"></p><div class="arrsel" id="arrsel" hidden></div><div class="arrb"><button type="button" data-ar="decor">+ Decor</button><button type="button" data-ar="shelf">Shelves</button><button type="button" data-ar="undo">Undo</button><button type="button" class="go" data-ar="done">Done</button></div>`;document.body.appendChild(bar);
 const HINT='Hold a book or a piece for a moment, then drag it. Tap it for more.';let sayT=0;
 const say=(t,back)=>{const p=$('#arrsay');p.textContent=t;bar.classList.toggle('has',picked!==null&&!back);clearTimeout(sayT);if(back)sayT=setTimeout(()=>{p.textContent=HINT;bar.classList.toggle('has',picked!==null)},2800)};
 const mark=()=>{undo.push(JSON.stringify(A()));if(undo.length>40)undo.shift();Q('[data-ar=undo]').disabled=false};
 function begin(){if(!on())choose();if(!on())return;edit=true;undo=[];document.body.classList.add('arr');bar.hidden=false;Q('[data-ar=undo]').disabled=true;say(HINT);place();settle();menu();
  sh.addEventListener('touchmove',tmove,{passive:false});const c=Q('.case').getBoundingClientRect();if(c.top>innerHeight*.5||c.top<-200&&c.bottom<200)scrollBy({top:c.top-140,behavior:'smooth'})}
 function stop(){edit=false;pick(null);drop(true);document.body.classList.remove('arr');bar.hidden=true;sh.removeEventListener('touchmove',tmove);if(A()){const a=A();quiet()}menu()}
 const redraw=()=>{sh._k='';render();if(picked!==null)pick(picked)};
 const change=f=>{mark();settle();f(A());quiet();redraw()};

 /* tap: what can be done with this piece */
 function pick(i){sh.querySelectorAll('.sel').forEach(x=>x.classList.remove('sel'));picked=i;const s=$('#arrsel'),t=i!==null&&A()&&A().items[i];if(!t){picked=null;s.hidden=true;s.innerHTML='';bar.classList.remove('has');return}bar.classList.add('has');const e=el(i);if(e)e.classList.add('sel');
  const B=[];let name='';if(t.k==='b'){const b=find(t.ids[0]);name=t.ids.length>1?`${t.ids.length} books in a pile`:b?b.t:'';B.push(t.f||t.ids.length>1?['up','Stand up']:['down','Lay down'])}
  else if(t.k==='cat')name='The cat with your next book';else{name=t.k==='h'?'Hanging piece':t.k==='s'?'Little one':'Decor';if(t.k!=='h')B.push(['flip','Turn around']);B.push(['away','Put away'])}
  s.hidden=false;s.innerHTML=`<b>${esc(name)}</b>${B.map(([k,l])=>`<button type="button" data-ar="${k}">${l}</button>`).join('')}`}
 bar.addEventListener('click',e=>{const k=(e.target.closest('[data-ar]')||{dataset:{}}).dataset.ar;if(!k)return;const i=picked,t=i!==null&&A().items[i];
  if(k==='done')stop();else if(k==='undo'){const u=undo.pop();if(u){state.arr=JSON.parse(u);pick(null);quiet();redraw()}Q('[data-ar=undo]').disabled=!undo.length}
  else if(k==='decor')tray();else if(k==='shelf')shelfCard();
  else if(t&&k==='down'){const was=t.r;change(()=>{t.f=1;t.near=t.r;t.r=-1});if(t.r!==was)say('There was no room for it there, so it moved to the nearest free shelf.',true)}
  else if(t&&k==='up')change(a=>{const [first,...rest]=t.ids;t.ids=[first];delete t.f;rest.forEach((id,j)=>a.items.push({k:'b',ids:[id],r:-1,near:t.r,x:t.x+30+j*30}))});
  else if(t&&k==='flip')change(()=>{t.fl=t.fl?0:1});
  else if(t&&k==='away'){picked=null;change(a=>{a.items.splice(i,1)});pick(null)}});

 /* hold and drag */
 let D=null,hold=0,P0=null;
 const at=(x,y)=>{const b=sh.getBoundingClientRect();return [(x-b.left)/G.Z-G.PL,(y-b.top)/G.Z-G.PT]};
 function lift(e0,x,y){clearTimeout(hold);hold=0;geo();let c=e0.closest('#shelves>.cell');if(!c||c.dataset.i===undefined)return;mark();settle();let i=+c.dataset.i,t=A().items[i];pick(null);
  /* one book out of a pile */
  if(t.k==='b'&&t.ids.length>1){const bk=e0.closest('.bk');if(bk){const id=bk.dataset.id,p=pos.get(i);t.ids=t.ids.filter(q=>q!==id);t.f=1;t={k:'b',ids:[id],f:1,r:p.r,x:p.x,hold:1};A().items.push(t);const old=i,oc=c;i=A().items.length-1;
   /* the touched book itself moves into a cell of its own, so the finger never loses it */
   c=document.createElement('div');c.className='cell stack';c.dataset.i=i;c.style.left=oc.style.left;c.style.top=oc.style.top;sh.appendChild(c);c.appendChild(bk);pos.set(old,{r:p.r,x:p.x,w:width(oc)})}}
  const [lx,ly]=at(x,y);const cl=px(c.style.left)-G.PL,ct=px(c.style.top)-G.PT;const w=width(c),H=c.offsetHeight;
  D={i,t,c,w,H,gx:Math.max(0,Math.min(w,lx-cl)),gy:Math.max(0,Math.min(H,ly-ct)),x,y,base:new Map([...pos].map(([k,v])=>[k,{...v}])),out:null};if(D.gx>w||t.hold)D.gx=w/2;delete t.hold;
  D.base.delete(i);c.classList.add('drag');sh.classList.add('dragging');try{navigator.vibrate&&navigator.vibrate(12)}catch(e){}follow();roll()}
 const bookAt=(lx,ly,r)=>{for(const [k,p] of D.base){const t=A().items[k];if(t.k!=='b'||p.r!==r||lx<p.x||lx>p.x+p.w)continue;const c=el(k),b=c.querySelector('.bk');return {k,t,p,top:b.offsetTop,id:t.ids[0]}}return null};
 function follow(){if(!D)return;const [lx,ly]=at(D.x,D.y),L=lx-D.gx,T=ly-D.gy;D.c.style.left=R1(G.PL+L)+'px';D.c.style.top=R1(G.PT+T-10/G.Z)+'px';
  const hang=D.t.k==='h',small=D.t.k==='s';const foot=T+D.H-10/G.Z;let r=hang?Math.round(T/PITCH):Math.round((foot-182)/PITCH);if(small)r=Math.floor(ly/PITCH);r=Math.max(0,Math.min(rows-1,r));
  for(const [k,p] of D.base)put(el(k),p.r,p.x);sh.querySelectorAll('.goal').forEach(x=>x.classList.remove('goal'));D.out=null;let full=false;
  if(hang)D.out={r,x:Math.max(0,Math.min(G.R-D.w,L))};
  else{const b=(small||D.t.f)&&bookAt(lx,ly,r);const taken=b&&A().items.some((q,j)=>j!==D.i&&q.on!==undefined&&b.t.ids.includes(q.on));
   const pile=b&&(b.t.f||b.t.ids.length>1);
   if(b&&small&&!taken&&(pile||D.w<=b.p.w+14)&&b.top>=D.H-8){D.out={on:b.id};el(b.k).classList.add('goal')}
   else if(b&&D.t.f&&pile&&!taken&&b.t.ids.length+D.t.ids.length<=6){D.out={pile:b.k};el(b.k).classList.add('goal')}
   else{const S=[];for(const [k,p] of D.base)if(p.r===r&&floor(A().items[k]))S.push({i:k,x:p.x,w:p.w});const me={i:D.i,x:L,w:D.w};S.push(me);if(relax(S,G.R,me)){for(const o of S)if(o!==me)put(el(o.i),r,o.x);D.out={r,x:me.x,S}}else full=true}}
  shadow(D.out&&D.out.r!==undefined?D.out:full?{r,full:1}:null);riders();if(full)say('This shelf is full. Try another one.',true)}
 let sd=null;function shadow(o){if(!sd){sd=document.createElement('i');sd.className='mspot'}if(!o){sd.remove();return}if(sd.parentNode!==sh)sh.appendChild(sd);sd.classList.toggle('full',!!o.full);const h=D.t.k==='h';sd.style.left=R1(G.PL+(o.full?0:o.x))+'px';sd.style.width=(o.full?G.R:D.w)+'px';sd.style.top=(G.PT+o.r*PITCH+(h?0:178))+'px'}
 function roll(){if(!D)return;const m=110,b=innerHeight-190;let v=0;if(D.y<m)v=-(m-D.y)/7;else if(D.y>b)v=(D.y-b)/9;if(v){scrollBy(0,v);follow()}requestAnimationFrame(roll)}
 function drop(cancel){clearTimeout(hold);hold=0;if(!D)return;const d=D,a=A();D=null;if(sd)sd.remove();d.c.classList.remove('drag');sh.classList.remove('dragging');sh.querySelectorAll('.goal').forEach(x=>x.classList.remove('goal'));
  const o=cancel?null:d.out,t=d.t;if(!o){const u=undo.pop();if(u)state.arr=JSON.parse(u);Q('[data-ar=undo]').disabled=!undo.length;redraw();return}
  if(o.on!==undefined){t.on=o.on;delete t.r;delete t.x}else if(o.pile!==undefined){const q=a.items[o.pile];q.ids=[...t.ids,...q.ids];q.f=1;const ride=a.items.filter(z=>z.on!==undefined&&q.ids.includes(z.on));ride.forEach(z=>z.on=q.ids[0]);a.items.splice(d.i,1)}
  else{delete t.on;t.r=o.r;t.x=R1(o.x);if(o.S)for(const s of o.S)if(s.i!==d.i){a.items[s.i].r=o.r;a.items[s.i].x=R1(s.x)}}
  /* a visitor whose book lies in a pile now sits on the top book */
  for(const z of a.items)if(z.on!==undefined){const q=a.items.find(w=>w.k==='b'&&w.ids.includes(z.on));if(q)z.on=q.ids[0]}
  a.w=R1(G.R);quiet();redraw()}
 const press=(e,x,y)=>{if(!edit||D)return false;const c=e.target.closest('#shelves>.cell');P0={x,y,t:e.target,c};return !!c};
 sh.addEventListener('touchstart',e=>{if(!edit)return;if(e.touches.length>1){clearTimeout(hold);hold=0;P0=null;if(D)drop(true);return}const q=e.touches[0];if(press(e,q.clientX,q.clientY))hold=setTimeout(()=>{hold=0;if(P0)lift(P0.t,P0.x,P0.y)},190)},{passive:true});
 function tmove(e){const q=e.touches[0];if(D){if(e.cancelable)e.preventDefault();D.x=q.clientX;D.y=q.clientY;follow();return}if(P0&&Math.hypot(q.clientX-P0.x,q.clientY-P0.y)>9){clearTimeout(hold);hold=0;P0=null}}
 sh.addEventListener('touchend',e=>{clearTimeout(hold);hold=0;if(D){if(e.cancelable)e.preventDefault();P0=null;drop();return}if(edit&&P0&&P0.c)tap(P0.c);P0=null});sh.addEventListener('touchcancel',()=>{P0=null;drop(true)});
 let touched=0;addEventListener('touchstart',()=>{touched=Date.now()},{passive:true,capture:true});
 sh.addEventListener('mousedown',e=>{if(Date.now()-touched<900||e.button)return;if(press(e,e.clientX,e.clientY))e.preventDefault()});
 addEventListener('mousemove',e=>{if(D){D.x=e.clientX;D.y=e.clientY;follow()}else if(P0&&P0.c&&edit&&Date.now()-touched>900&&Math.hypot(e.clientX-P0.x,e.clientY-P0.y)>5){const p=P0;lift(p.t,p.x,p.y)}});
 addEventListener('mouseup',()=>{if(Date.now()-touched<900)return;if(D)drop();else if(edit&&P0&&P0.c)tap(P0.c);P0=null});
 const tap=c=>{const i=+c.dataset.i;pick(picked===i?null:i)};
 /* while arranging, a tap never opens a book card or wakes the cat */
 document.addEventListener('click',e=>{if(edit&&e.target.closest('#shelves')){e.stopPropagation();e.preventDefault()}},true);
 sh.addEventListener('contextmenu',e=>{if(edit)e.preventDefault()});
 addEventListener('keydown',e=>{if(!edit||!$('#sheet').hidden)return;if(e.key==='Escape'){if(D)drop(true);else stop()}});

 /* ---------- the tray with everything that can go on a shelf ---------- */
 const nice1=k=>k.replace(/^p_/,'').replace(/([A-Z])/g,' $1').replace(/\d+$/,'').toLowerCase();let tab='pieces';
 function groups(){const seas=[...new Set(Object.values(MD.SEASONAL).flat())].filter(k=>MDBOX[k]&&MD.P[k]),all=Object.keys(MDBOX).filter(k=>MD.P[k]&&!seas.includes(k)&&k!=='xtree');const mine=new Set(Object.values(MDBY).flat());
  return {pieces:['Pieces',all.filter(k=>!MDPLANTS.includes(k)&&!k.startsWith('p_')).sort((a,b)=>mine.has(b)-mine.has(a)),'d'],plants:['Plants',MDPLANTS,'d'],small:['Little things',Object.keys(LIFE.COMP),'c'],animals:['Visitors',Object.keys(LIFE.PERCH),'p'],hang:['Hanging',Object.keys(LIFE.HANG),'h'],prints:['Pictures',all.filter(k=>k.startsWith('p_')),'d'],season:['Seasons',seas,'d']}}
 function tray(){const X=groups(),[,L,k]=X[tab];const pic=d=>{if(k==='d'){LIFE.pot(0);return mdSvg(d)}const o=(k==='h'?LIFE.HANG:k==='p'?LIFE.PERCH:LIFE.COMP)[d];return LIFE.svg(o,'',"",1.5,d,0)};
  open(`<button class="close" data-act="close" aria-label="Close">\u00d7</button><h2>Decor</h2><div class="arrtabs" role="group" aria-label="Kind">${Object.entries(X).map(([q,g])=>`<button type="button" class="chip" data-at="${q}" aria-pressed="${q===tab}">${g[0]}</button>`).join('')}</div>${tab==='animals'?'<p class="fmsg">Drop a visitor on a book and it sits on top.</p>':''}<div class="arrtray">${L.map(d=>`<button type="button" data-add="${k}:${d}" aria-label="Add ${esc(nice1(d))}">${pic(d)}</button>`).join('')}</div>`)}
 function shelfCard(){const a=A(),used=Math.max(0,...a.items.map(t=>t.r===undefined?0:t.r+1));open(`<button class="close" data-act="close" aria-label="Close">\u00d7</button><h2>Shelves</h2><p class="fmsg">Your bookcase has ${rows} shelves.</p><div class="arrlist">
  <button type="button" class="btn" data-as="more">Add an empty shelf</button>${rows>1&&rows>used?'<button type="button" class="btn" data-as="less">Take away the bottom shelf</button>':''}
  <button type="button" class="btn" data-as="spread">Spread everything over all shelves</button><button type="button" class="btn" data-as="fresh">Start again, sorted by author</button></div><p class="fmsg">You can always go back with Undo.</p>`)}
 function spread(a){const W=i=>pos.get(i)?pos.get(i).w:60,F=a.items.map((t,i)=>({t,i})).filter(o=>floor(o.t)&&pos.has(o.i)&&o.t.k!=='cat').sort((p,q)=>pos.get(p.i).r-pos.get(q.i).r||pos.get(p.i).x-pos.get(q.i).x);
  const cat=a.items.findIndex(t=>t.k==='cat'&&pos.has(a.items.indexOf(t))),n=Math.max(1,rows-(cat>=0?0:0)),room=r=>G.R-(cat>=0&&r===n-1?W(cat):0);let left=F.reduce((s,o)=>s+W(o.i),0),j=0;
  for(let r=0;r<n;r++){const L=[];let u=0;const goal=left/(n-r);while(j<F.length){const w=W(F[j].i);if(L.length&&(u+w>room(r)||(u+w/2>goal&&r<n-1)))break;L.push(F[j]);u+=w;j++}left-=u;
   const free=Math.max(0,room(r)-u),cut=[L.length,Math.ceil(L.length/2),0,Math.ceil(L.length/3)][r%4];let x=0;L.forEach((o,q)=>{if(q===cut)x+=free*(cut?.8:1);o.t.r=r;o.t.x=R1(x);x+=W(o.i)})}
  for(;j<F.length;j++){F[j].t.r=-1;F[j].t.x=0}if(cat>=0){a.items[cat].r=n-1;a.items[cat].x=G.R}}
 document.addEventListener('click',e=>{if(!edit)return;const g=e.target.closest('[data-at],[data-add],[data-as]');if(!g)return;const d=g.dataset;
  if(d.at){tab=d.at;tray();return}
  if(d.add){const [k,...n]=d.add.split(':'),name=n.join(':');shut();const mid=Math.max(0,Math.min(rows-1,Math.round((innerHeight*.4-sh.getBoundingClientRect().top)/G.Z/PITCH-.5)));const have=A().items.filter(t=>t.d===name).length;
   const o=k==='d'?{k:'d',d:name,v:have}:{k:k==='h'?'h':'s',t:k==='h'?undefined:k,d:name,v:have};let i;change(a=>{i=a.items.length;
    if(k==='h'){o.r=mid;o.x=R1(G.R*.4+(have*37)%90)}else{/* first a free spot on the shelves you are looking at */const w=k==='d'?+(/width="(\d+)/.exec(mdSvg(name))||[0,60])[1]+14:LIFE[k==='p'?'PERCH':'COMP'][name][0]*1.35+6;o.r=-1;o.x=0;
     for(const r of [...Array(rows).keys()].sort((p,q)=>Math.abs(p-mid)-Math.abs(q-mid))){let e=0,hit=null;const S=[...pos].filter(([q,p])=>p.r===r&&floor(a.items[q]||{on:1})).map(([,p])=>p).sort((p,q)=>p.x-q.x);for(const p of S){if(p.x-e>=w){hit=e;break}e=p.x+p.w}if(hit===null&&G.R-e>=w)hit=e;if(hit!==null){o.r=r;o.x=R1(hit+2);break}}}
    a.items.push(o)});i=A().items.indexOf(o);if(i>=0){pick(i);const c=el(i);if(c){const q=c.getBoundingClientRect();if(q.top<100||q.bottom>innerHeight-200)scrollBy({top:q.top-innerHeight*.35,behavior:'smooth'})}}say('Added. Hold it and drag it where you like.',true);return}
  if(d.as){shut();pick(null);if(d.as==='more')change(a=>{a.n=rows+1});if(d.as==='less')change(a=>{a.n=Math.max(1,rows-1)});if(d.as==='spread')change(spread);
   if(d.as==='fresh'){mark();const keep=undo;snapshot();ui.sort='mine';quiet();redraw();undo=keep}if(d.as==='more'){const b=sh.getBoundingClientRect();scrollBy({top:b.bottom-innerHeight+220,behavior:'smooth'})}}});

 const st=document.createElement('style');st.textContent=`
.zrow{position:relative;z-index:4;width:max-content;max-width:100%;display:flex;align-items:center;gap:10px;margin:0 0 10px}.zrow .zoomctl{margin:0!important}#arrbtn{min-height:44px}
html .shelves.mine{display:block!important;position:relative;min-height:0;box-sizing:border-box}
.shelves.mine>.cell{position:absolute!important;width:max-content;margin:0!important}
.shelves.mine>.cell.mhang{z-index:1}.shelves.mine>.cell.msmall{z-index:3}.shelves.mine>.cell.msmall:not(.onb){transform:translateY(calc(182px - 100%))}.shelves.mine>.cell.msmall:not(.onb).drag{transform:none}
.shelves.mine>.cell.mdc{padding:0 2px}.cell.fl>svg{transform:scaleX(-1)}
body.arr .fab,body.arr .jump,body.arr .cowbar,body.arr .dbub{display:none!important}body.arr .foot{padding-bottom:220px}
body.arr .shelves.mine{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:pan-y pinch-zoom}
body.arr .shelves.mine>.cell{cursor:grab;transition:left .16s,top .16s}body.arr .shelves.mine>.cell *{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}
body.arr .shelves.mine .lf{pointer-events:auto}body.arr .shelves.mine .bk:hover{transform:none}body.arr .shelves.mine .bk.lean:hover{transform:rotate(-4deg)}
body.arr .shelves.mine>.cell.drag{transition:none;z-index:40!important;cursor:grabbing;filter:drop-shadow(0 12px 8px #0007);opacity:.96}
.shelves.mine>.cell.sel{z-index:6}.shelves.mine>.cell.sel::before,.shelves.mine>.cell.goal::before{content:'';position:absolute;inset:auto -4px -4px;height:calc(100% + 4px);max-height:186px;border:2.5px dashed #e9c77e;border-radius:8px;z-index:9;pointer-events:none;box-shadow:0 0 0 1.5px #0009}
.shelves.mine>.cell.goal::before{border-style:solid}.shelves.mine>.cell.stack::before{display:none}.shelves.mine>.cell.stack.sel>.bk,.shelves.mine>.cell.stack.goal>.bk{outline:2.5px dashed #e9c77e;outline-offset:1px}
#arrbar.has #arrsay{display:none}
.mspot{position:absolute;height:6px;border-radius:4px;background:#e9c77e;box-shadow:0 0 0 1.5px #000a,0 0 14px 3px #e9c77e99;z-index:5;pointer-events:none}.mspot.full{background:#d9604c;box-shadow:0 0 0 1.5px #000a}
#arrbar{position:fixed;left:0;right:0;bottom:0;z-index:7;padding:10px max(14px,env(safe-area-inset-right,0px)) calc(12px + env(safe-area-inset-bottom,0px)) max(14px,env(safe-area-inset-left,0px));background:var(--card);color:var(--ink);border-top:1.5px solid var(--line);box-shadow:0 -8px 22px #0005}
#arrsay{margin:0 0 9px;font-size:14px;line-height:1.35;color:var(--soft);text-align:center}
.arrb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px;max-width:560px;margin:0 auto}.arrb button,.arrsel button{min-height:46px;padding:6px 8px;border-radius:12px;border:1.5px solid var(--line);background:var(--chip);color:var(--ink);font:700 15px var(--bf);cursor:pointer}.arrb .go{background:var(--acc);border-color:var(--acc);color:var(--onacc)}.arrb button:disabled{opacity:.45}
.arrsel{display:flex;align-items:center;gap:8px;max-width:560px;margin:0 auto 9px}.arrsel[hidden]{display:none}.arrsel b{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:15px}
.arrtabs{display:flex;flex-wrap:wrap;gap:7px;margin:10px 0 12px}.arrtray{display:grid;grid-template-columns:repeat(auto-fill,minmax(82px,1fr));gap:8px}.arrtray button{height:104px;display:grid;place-items:center;padding:6px;border-radius:12px;border:1.5px solid var(--line);background:var(--card2);cursor:pointer;overflow:hidden}.arrtray svg{max-width:100%;max-height:90px;width:auto;margin:0!important;position:static!important;animation:none!important}
.arrlist{display:grid;gap:9px;margin:12px 0}.arrlist .btn{width:100%;min-height:50px;text-align:left}
@media(prefers-reduced-motion:reduce){body.arr .shelves.mine>.cell{transition:none}}`;document.head.appendChild(st)}
