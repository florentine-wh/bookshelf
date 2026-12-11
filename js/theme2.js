/* Version 16: Moody library decor. Real shelf objects and plenty of plants (loosely matched to nearby books),
   a square crystal decanter set, a whimsical candle by the dragon, a fir Christmas garland, darker real ivy
   and a walnut nightstand. Only applies when the shelf look is "Moody library". Loaded after theme.js. */
{const d=document.createElement('div');d.innerHTML=`<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true">${MD.defs}</svg>`;document.body.appendChild(d.firstChild)}
const isMoody=()=>themeNow()==='moody';
/* ---- shelf objects and plants ---- */
const MDBOX={pothos:[-22,-52,60,52],pearls:[-16,-30,40,30],fern:[-40,-62,80,62],snake:[-18,-86,36,86],lily:[-24,-80,48,80],monstera:[-36,-76,72,76],succulent:[-16,-28,32,28],
 crystals:[-15,-36,30,36],potions:[-24,-40,52,40],jar:[-14,-34,28,34],roses:[-14,-76,30,76],cloche:[-24,-76,48,76],candlestick:[-16,-104,32,104],teapot:[-30,-42,62,42],teatin:[-13,-36,26,36],
 lantern:[-14,-62,28,62],ink:[-12,-68,40,68],letters:[-21,-18,42,18],polaroids:[-20,-40,44,40],perfume:[-10,-36,20,36],record:[-31,-20,62,20],hourglass:[-14,-50,28,50],globe:[-21,-48,42,48],trophy:[-22,-48,44,48],xtree:[-22,-84,44,84]};
const MDPLANTS=['pothos','fern','snake','lily','monstera','succulent','pearls'];
const MDBY={fan:['crystals','potions','jar','globe'],dark:['roses','cloche','candlestick'],cosy:['teapot','teatin','jar'],com:['polaroids','perfume','record'],sport:['trophy','hourglass','record'],hist:['ink','letters','hourglass'],west:['lantern','candlestick'],cls:['globe','hourglass','candlestick','record']};
/* a little potted fir with warm lights, for Christmas */
MD.P.xtree=()=>{const{S,glow,star}=MD;let s='';for(let i=0;i<5;i++){const y=-18-i*12,w=20-i*3.4;s+=`<path d="M${-w} ${y}L0 ${y-18}L${w} ${y}q${-w} 4 ${-w*2} 0z" fill="${['#1c3326','#24402f','#2d4d38'][i%3]}" ${S} stroke-width=".8"/>`;for(let j=-w+4;j<w-2;j+=5)s+=`<path d="M${j} ${y-1}l2 -4" stroke="#3f6a4c" stroke-width=".7"/>`}
 let l='';[[-10,-24],[8,-30],[-6,-40],[6,-50],[-3,-62],[9,-20],[-12,-34]].forEach(([x,y])=>l+=glow(x,y,6,.5)+`<circle cx="${x}" cy="${y}" r="1.4" fill="#ffe3a0"/>`);
 return `<g><path d="M-12 0h24l2-16h-28z" fill="#7a3e26" ${S}/><path d="M-15 -16h30v-4h-30z" fill="#8a4a30" ${S}/><path d="M-1 -20v-4h2v4" fill="#4a3626"/>${s}${l}${star(0,-84,5,'url(#mdbrass)')}</g>`};
function mdSvg(k){const b=MDBOX[k],s=MDPLANTS.includes(k)||k==='xtree'?1.05:.95;return `<svg class="dec md" width="${(b[2]*s).toFixed(0)}" height="${(b[3]*s).toFixed(0)}" viewBox="${b.join(' ')}" aria-hidden="true">${MD.P[k]()}</svg>`}
function moodyDecor(){const xmas=curSeason()==='christmas';
 const cells=[...document.querySelectorAll('#shelves > .cell')].filter(c=>!c.querySelector('.bk')&&c.querySelector('svg.dec')&&!c.querySelector('svg.dec.frame'));
 cells.forEach((c,j)=>{if(j%5===2){c.remove();return}
  let p=c.previousElementSibling;while(p&&!p.querySelector('.bk'))p=p.previousElementSibling;const bk=p&&p.querySelector('.bk');const g=(bk&&(bk.className.match(/\bg-(\w+)/)||[])[1])||'cls';
  const h=hash('md'+j+(bk?bk.dataset.id:''));let k;
  if(xmas&&h%6===0)k='xtree';else if(h%9<5)k=MDPLANTS[(h>>>4)%MDPLANTS.length];else{const L=MDBY[g]||MDBY.cls;k=L[(h>>>8)%L.length]}
  c.style.transform='';c.classList.add('mdc');c.innerHTML=mdSvg(k)})}
/* ---- square crystal decanter set on a silver tray ---- */
const MSET=()=>`<svg viewBox="-6 -112 152 122" width="120" height="96" style="overflow:visible" aria-hidden="true"><g transform="translate(70 4)">${MD.P.tray(140)}</g><g transform="translate(34 0)">${MD.P.decSq()}</g><g transform="translate(86 0)">${MD.P.tumSq(.45)}</g><g transform="translate(114 2) scale(.92)">${MD.P.tumSq(.3)}</g></svg>`;
function applyCab(){const c=$('#cabinet');if(!c||typeof CABINET==='undefined'||!CABINET)return;const t=themeNow();if(c.dataset.t===t)return;c.dataset.t=t;c.innerHTML=t==='moody'?MSET():DECANTER}
/* ---- whimsical candle on its book stack, next to the dragon ---- */
{const rd0=renderDragon;renderDragon=function(){rd0();if(!isMoody())return;const svg=document.querySelector('#dragon svg');if(!svg)return;
  const kids=[...svg.childNodes];const a=kids.findIndex(n=>n.nodeType===8&&/book stack/.test(n.data)),b=kids.findIndex(n=>n.nodeType===8&&/hoard/.test(n.data));if(a<0||b<a)return;
  for(let i=a+1;i<b;i++)if(kids[i].nodeType===1)kids[i].remove();
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('transform','translate(30 150) scale(.6)');g.innerHTML=MD.P.candleW();svg.insertBefore(g,kids[b])}}
/* ---- fir garland for Christmas ---- */
{const l0=lights;lights=function(){if(!isMoody()||curSeason()!=='christmas')return l0();const host=$('.vine');const s=$('#lights');if(!host||!s)return;const W=Math.max(300,Math.round(host.clientWidth));
  s.setAttribute('viewBox',`0 0 ${W} 80`);s.setAttribute('preserveAspectRatio','xMinYMin slice');const yy=x=>{const t=(x%150)/150;return 8+20*4*t*(1-t)};let R=17;const rnd=()=>(R=R*16807%2147483647)/2147483647;
  const F=['#1c3326','#24402f','#2d4d38','#173024'];let o='';
  for(let x=-6;x<W+6;x+=5)o+=MD.firBranch(x,yy(x)-2+rnd()*4,16+rnd()*9,(rnd()*50-25)+(rnd()<.5?0:180),F[(rnd()*4)|0]);
  for(let i=0;i*150<W+150;i++){const x=i*150+75;o+=MD.orange(x,yy(x)+5,8);o+=MD.cone(x-34,yy(x-34)+7,-15)+MD.cone(x+38,yy(x+38)+7,12);o+=MD.bow(i*150,yy(i*150)+2)}
  for(let x=12,i=0;x<W;x+=24,i++){const y=yy(x)+3;o+=MD.glow(x,y,9,.55)+`<circle class="bulb" cx="${x}" cy="${y.toFixed(1)}" r="1.9" fill="#ffe3a0" style="animation-delay:${(i*.41)%3.6}s"/>`}
  s.innerHTML=o}}
/* ---- darker, real-looking ivy ---- */
{const iv0=ivy;ivy=function(){if(!isMoody())return iv0();const host=$('#ivy');const cs=$('.case');if(!host||!cs)return;const H=Math.max(200,cs.clientHeight-70);const D=yearDays();const n=D.length;
  const sp=n?Math.min(18,(H-30)/n):18;const end=n?Math.min(H,20+n*sp):34;const X=y=>20+5*Math.sin(y/34);
  let stem=`M${X(0)} 0`;for(let y=8;y<=end;y+=8)stem+=` L${X(y).toFixed(1)} ${y}`;
  const fin=new Set(state.books.filter(b=>b.st==='read'&&b.fd).map(b=>b.fd));const C=['#203a24','#284a2c','#2f5532','#1b3220','#35603a'];
  let g='',lastM='';D.forEach((d,i)=>{const y=14+i*sp;const side=i%2?1:-1;const x=X(y);const m=d.slice(5,7);const newest=i===n-1;
   g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}l${side*5} -2" stroke="#3a2d1e" stroke-width="1"/>`+MD.ivyLeaf(x+side*6,y-1,newest?.95:.72+(hash('iv'+d)%20)/100,side*(55+hash('ia'+d)%30),newest?'#4a7a48':C[hash('ic'+d)%C.length]);
   if(m!==lastM){lastM=m;g+=`<text x="${(x-side*17).toFixed(1)}" y="${(y+4).toFixed(1)}" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="11" fill="#cdbf9f">${MN[+m-1]}</text>`}
   if(fin.has(d))g+=`<g transform="translate(${(x+side*13).toFixed(1)} ${(y+4).toFixed(1)})">${[0,1,2,3,4].map(k=>{const a=k*Math.PI*2/5;return `<circle r="1.7" cx="${(2.6*Math.cos(a)).toFixed(1)}" cy="${(2.6*Math.sin(a)).toFixed(1)}" fill="#e9e0cc"/>`}).join('')}<circle r="1.3" fill="#c9a55e"/></g>`});
  if(!n)g=MD.ivyLeaf(22,30,.8,-30,'#284a2c')+MD.ivyLeaf(18,26,.7,40,'#203a24');
  host.innerHTML=`<svg width="44" height="${end+12}" viewBox="0 0 44 ${end+12}" style="overflow:visible" aria-hidden="true"><path d="${stem}" stroke="#3a2d1e" stroke-width="1.8" fill="none" stroke-linecap="round"/>${g}</svg>`}}
/* ---- walnut nightstand with a banker's lamp ---- */
const XN={stocking:(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 0v3" stroke="#c9a55e"/><path d="M-5 3h10v12c0 3 2 4 6 5c3 1 3 6-1 6h-8c-5 0-7-3-7-7z" fill="${c}" ${MD.S} stroke-width=".8"/><rect x="-6" y="2" width="12" height="4" fill="#ece3cf" ${MD.S} stroke-width=".7"/></g>`,
 cocoa:()=>`<g><path d="M-9 0h18v-16h-18z" fill="#6e1622" ${MD.S}/><path d="M9 -13c6 0 6 9 0 9" fill="none" ${MD.S}/><ellipse cx="0" cy="-16" rx="9" ry="2" fill="#5a3a22" ${MD.S} stroke-width=".7"/><rect x="-5" y="-20" width="4" height="4" rx="1" fill="#fff" ${MD.S} stroke-width=".5"/><rect x="1" y="-19" width="4" height="4" rx="1" fill="#f6efe0" ${MD.S} stroke-width=".5"/><path d="M-9 -9h18" stroke="#ece3cf" stroke-dasharray="2 2"/><path d="M-2 -24c-2-3 2-5 0-8M3 -24c-2-3 2-5 0-8" stroke="#d8c9a8" stroke-opacity=".5" fill="none"/></g>`,
 globe:()=>`<g><path d="M-12 0h24l-2-7h-20z" fill="url(#mdwood)" ${MD.S}/><circle cx="0" cy="-18" r="13" fill="#2a3550" fill-opacity=".55" ${MD.S}/><path d="M-6 -10l6-12l6 12z" fill="#1c3326" ${MD.S} stroke-width=".6"/>${[[-6,-24],[4,-28],[7,-18],[-8,-15],[0,-30],[-2,-20]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".9" fill="#fff"/>`).join('')}<path d="M-8 -26a10 10 0 0 1 6-3" stroke="#fff" stroke-opacity=".6" stroke-width="1.4" fill="none"/></g>`,
 present:(w,h,c,r)=>`<g><rect x="${-w/2}" y="${-h}" width="${w}" height="${h}" fill="${c}" ${MD.S}/><path d="M0 ${-h}v${h}M${-w/2} ${-h/2}h${w}" stroke="${r}" stroke-width="2.4"/><path d="M0 ${-h}c-6-6-10-2-6 1zM0 ${-h}c6-6 10-2 6 1z" fill="${r}" ${MD.S} stroke-width=".6"/></g>`,
 garland:()=>{let R=23;const rnd=()=>(R=R*16807%2147483647)/2147483647;const F=['#1c3326','#24402f','#2d4d38','#173024'];const yy=x=>156+Math.sin((x-40)/320*Math.PI*2)**2*6;let g='';
  for(let x=40;x<360;x+=5)g+=MD.firBranch(x,yy(x)-1+rnd()*3,13+rnd()*6,(rnd()*40-20)+(rnd()<.5?0:180),F[(rnd()*4)|0]);
  for(let x=50,i=0;x<360;x+=22,i++)g+=MD.glow(x,yy(x)+3,7,.55)+`<circle class="bulb" cx="${x}" cy="${(yy(x)+3).toFixed(1)}" r="1.6" fill="#ffe3a0" style="animation-delay:${(i*.41)%3.6}s"/>`;
  return g+MD.orange(120,yy(120)+4,6)+MD.orange(280,yy(280)+4,6)}};
{const sc0=scene;scene=function(empty){if(!isMoody())return sc0(empty);const P=MD.P,{S,star}=MD;const xm=curSeason()==='christmas';
  return `<svg viewBox="0 0 400 230" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
 <circle class="lampglow" cx="340" cy="92" r="96" fill="url(#mdgl)" opacity=".55"/>
 <path d="M192 8a15 15 0 1 0 13 23a12 12 0 1 1 -13 -23z" fill="#e6d6b4" opacity=".8"/>${[[150,30,3.4],[236,18,2.6],[268,44,2.2]].map(([x,y,r])=>`<path d="M${x} ${y-r}l${r*.3} ${r*.7}l${r*.7} ${r*.3}l${-r*.7} ${r*.3}l${-r*.3} ${r*.7}l${-r*.3} ${-r*.7}l${-r*.7} ${-r*.3}l${r*.7} ${-r*.3}z" fill="#e6d6b4" opacity=".8"/>`).join('')}
 <path d="M40 146h320l-6 11H46z" fill="url(#mdwood)" ${S}/><rect x="52" y="157" width="296" height="52" fill="#4e3725" ${S}/>
 <rect x="62" y="163" width="276" height="19" fill="#3a281b" ${S}/><rect x="62" y="186" width="276" height="19" fill="#3a281b" ${S}/>
 ${xm?`<circle cx="130" cy="172.5" r="3.4" fill="url(#mdbrass)" ${S}/><circle cx="270" cy="172.5" r="3.4" fill="url(#mdbrass)" ${S}/>`:`<circle cx="200" cy="172.5" r="3.4" fill="url(#mdbrass)" ${S}/>`}<circle cx="200" cy="195.5" r="3.4" fill="url(#mdbrass)" ${S}/>
 <path d="M58 209l-4 21h11l3-21M342 209l4 21h-11l-3-21" fill="#3a281b" ${S}/>
 <g transform="translate(336 146)"><path d="M-18 0h36l-4-6h-28z" fill="url(#mdbrass)" ${S}/><path d="M-2 -6v-40h4v40z" fill="url(#mdbrass)" ${S}/><path d="M-32 -46c4-15 60-15 64 0l-6 6h-52z" fill="#2f5a43" ${S}/><path d="M-27 -48c6-8 48-8 54 0" stroke="#7fb08f" stroke-opacity=".6" fill="none"/><path d="M-25 -40h50" stroke="#ffe3a0" stroke-width="2.4" opacity=".9"/><path d="M14 -6v-10" stroke="#b8924e" stroke-width="1.2"/><circle cx="14" cy="-6" r="1.6" fill="#b8924e"/></g>
 ${xm?XN.garland()+XN.stocking(130,176,'#6e1622')+XN.stocking(270,176,'#23382e')+`<g transform="translate(292 146)">${XN.cocoa()}</g><g transform="translate(258 146)">${XN.globe()}</g><g transform="translate(104 146) scale(1.05)">${P.xtree()}</g><g transform="translate(372 230)">${XN.present(22,16,'#6e1622','#c9a55e')}</g><g transform="translate(392 230)">${XN.present(14,11,'#23382e','#e6d6b4')}</g>`:`<g transform="translate(290 146)">${P.cup()}</g>`}
 ${xm?'':`<g transform="translate(84 146)"><path d="M-6 0h12c2-6 0-12-3-16v-6h-6v6c-3 4-5 10-3 16z" fill="url(#mdglass)" ${S}/>${[[-8,-52],[-2,-58],[5,-54],[10,-46]].map(([x,y])=>`<path d="M0 -20Q${x/2} ${y/2-6} ${x} ${y}" stroke="#6f7a4c" fill="none"/>`+[0,1,2,3].map(i=>`<ellipse cx="${(x-x*i*.06).toFixed(1)}" cy="${y+i*4}" rx="1.4" ry="2" fill="#8a7ab0"/>`).join('')).join('')}</g>`}
 ${empty?`<g transform="translate(200 146)"><path d="M-26 -2c10-6 20-6 26 -2c6-4 16-4 26 2l-2 2h-48z" fill="#ece3cf" ${S}/><path d="M0 -4v4" stroke="#0c0907" stroke-width=".8"/><path d="M-1 -4l-2 10l3-3l3 3l-2-10" fill="#8a1f2a" ${S} stroke-width=".6"/></g>`:''}
</svg>`}}
/* ---- hook it all into rendering ---- */
/* ---- "Up next": a black cat asleep on the next book, at the bottom of the bookcase ---- */
function catCell(){const nx=upNext();if(!nx)return '';const [col,ink]=mcol(nx);const [g1]=subgenres(nx);const T=esc(nx.t);
 return `<div class="cell mcat"><button type="button" class="upcat" id="upcat" aria-label="Up next: ${esc(nx.t)}. Wake the cat"><span class="ubook g-${g1}" style="background-color:${col};color:${ink}"><span class="tt">${T}</span></span><svg viewBox="-50 -64 100 66" width="150" height="99" aria-hidden="true">
 <path d="M-46 0c-4-18 10-32 34-34c22-2 44 6 50 20c4 8 2 14-2 14z" fill="#1a1716" ${MD.S}/>
 <path class="ctail" d="M34 -2c8 2 10-4 6-8c-4-4-14-2-20 2" fill="#1a1716" stroke="#0c0907" stroke-width="1"/>
 <path d="M-40 -6c-6-2-10 2-8 6c3 4 30 4 52 0" fill="#1a1716" ${MD.S}/><path d="M-44 -2c10 2 30 2 46 -2" stroke="#3a3432" stroke-width="1" fill="none"/>
 <g class="chead"><path d="M-34 -24c-4-10 0-14 4-10l4 4c4-2 10-2 14 0l4-4c4-4 8 0 4 10c2 6-2 14-14 16c-14 0-20-8-16-16z" fill="#1a1716" ${MD.S}/>
 <g class="cshut"><path d="M-28 -20q3 2 6 0M-16 -20q3 2 6 0" stroke="#c9a55e" stroke-width="1.2" fill="none"/></g>
 <g class="copen"><ellipse cx="-25" cy="-20" rx="2.6" ry="2.2" fill="#d9b24a"/><ellipse cx="-13" cy="-20" rx="2.6" ry="2.2" fill="#d9b24a"/><path d="M-25 -21.6v3.2M-13 -21.6v3.2" stroke="#0c0907" stroke-width="1.2"/></g>
 <path d="M-20 -15l1 1l1-1" stroke="#c97a7a" stroke-width="1" fill="none"/><path d="M-38 -14h8M-38 -11l8 1M-8 -14h8M-8 -11l-8 1" stroke="#6a625e" stroke-width=".5"/></g>
 <g class="czz"><text x="-26" y="-44" font-size="10" font-family="Georgia" font-style="italic" fill="#d8c9a8">z</text><text x="-18" y="-54" font-size="7" font-family="Georgia" font-style="italic" fill="#d8c9a8">z</text></g></svg></button></div>`}
function catCard(){const nx=upNext();if(!nx){shut();return}
 open(`<button class="close" data-act="close" aria-label="Close">×</button><p class="fmsg" style="margin:0 0 4px">Up next</p><h2>${esc(nx.t)}</h2><p class="full">${esc(nx.a2||nx.a)}${nx.s&&nx.n?' · '+esc(nx.s)+' book '+esc(nx.n):''}${nx.src==='ku'?' · Kindle Unlimited':''}</p>
 <div class="row"><button class="btn pri" data-catgo="${esc(nx.id)}">Start reading</button><button class="btn" data-catnext="1">Pick another</button><button class="btn" data-act="close">Let it sleep</button></div>`,nx.id)}
document.addEventListener('click',e=>{if(e.target.closest('#upcat')){const c=$('#upcat');c.classList.add('awake');setTimeout(catCard,450);setTimeout(()=>c&&c.classList.remove('awake'),2600);return}
 const g=e.target.closest('[data-catgo]');if(g){const b=find(g.dataset.catgo);if(b){setStatus(b,'reading');persist();shut();render()}return}
 if(e.target.closest('[data-catnext]')){nextOff++;render();catCard()}});
{const r1=render;render=function(){r1();applyCab();if(isMoody()){moodyDecor();const sh=$('#shelves');if(sh&&!sh.querySelector('.empty'))sh.insertAdjacentHTML('beforeend',catCell())}}}
{const v=$('.appver');if(v)v.textContent='Version 16'}
render();
