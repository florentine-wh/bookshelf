/* Version 22-23: (1) Classic is now the Moody library's flat, illustrated shelf in a light version: honey oak, a cream
   sprig wallpaper, pastel spines, eucalyptus, the whimsical pieces, a light nightstand. In every version since Version 25 (the friends' one has no whisky).
   (2) A third shelf look, "Dark academia": the Moody library in oxblood, academic green and midnight leather with
   gilt bands, dark floral wallpaper, brass plates, a library ladder, more candles and a more magical dragon.
   (3) Each look has trinkets of its own. Loaded last. */
function richClassic(){return !window._noRich&&lookNow()==='classic'&&themeNow()==='moody'}
const isAcad=()=>themeNow()==='moody'&&lookNow()==='moody'&&state.vari==='academia';
/* ---- Dark academia ---- */
const ACAD={pal:['#3b1418','#4a1c20','#5a2326','#1d2b22','#243528','#2c3d2a','#162033','#1c2a40','#3a2a1c','#4a3424','#2b2724','#3a3a36','#14110f','#5c4a32','#d8ccb0','#c9b896','#2e3a3c','#33201c'],ink:['#c9a55e','#c9a55e','#d4b26a','#e8d9b0','#b08d4c','#c9a55e']};
const LIGHT={pal:['#e8dcc4','#f3ead8','#c9d4bf','#a9b99c','#7e9479','#e3c7c0','#d4a5a0','#b97a6e','#c9d6dd','#9fb3c2','#6f8aa0','#e6cf98','#d6b36a','#c98f5a','#b6a6c7','#8f7fa6','#5f6e5a','#8a5a48','#46536a'],ink:['#24452e','#43285a','#6a1b2c','#1d3550','#4e2f18','#1f4547']};
const MOODY0={pal:MPAL.slice(),ink:MINK.slice(),by:JSON.parse(JSON.stringify(MDBY))};
{/* dark floral wallpaper behind the books, built on the Moody shelf planks */
 const flor=`<svg xmlns='http://www.w3.org/2000/svg' width='72' height='72' viewBox='0 0 72 72'><rect width='72' height='72' fill='#121614'/>
<g opacity='.9'><path d='M36 22c-3 5-3 9 0 13c3-4 3-8 0-13z' fill='#2c1d1c'/><path d='M36 35c-5-2-9-2-13 0c4 3 8 3 13 0zM36 35c5-2 9-2 13 0c-4 3-8 3-13 0z' fill='#2a1c1b'/><path d='M36 35c-3 4-3 8 0 12c3-4 3-8 0-12z' fill='#251a19'/>
<circle cx='36' cy='35' r='2.2' fill='#4a3d26'/><path d='M36 47c0 6-3 10-8 13M36 47c0 6 3 10 8 13' stroke='#1f2b22' stroke-width='1.2' fill='none'/>
<path d='M28 58c-5 0-8-3-9-7c4 0 8 2 9 7zM44 58c5 0 8-3 9-7c-4 0-8 2-9 7z' fill='#1e2a21'/>
<path d='M0 0c-2 3-2 6 0 8c2-2 2-5 0-8zM72 0c-2 3-2 6 0 8c2-2 2-5 0-8zM0 64c-2 3-2 6 0 8M72 64c-2 3-2 6 0 8' fill='#2a1c1b'/>
<path d='M8 36c3-2 6-2 8 0c-2 2-5 2-8 0zM56 36c3-2 6-2 8 0c-2 2-5 2-8 0z' fill='#1e2a21'/><circle cx='0' cy='4' r='1.2' fill='#4a3d26'/><circle cx='72' cy='4' r='1.2' fill='#4a3d26'/><circle cx='36' cy='4' r='.9' fill='#3a3020'/><circle cx='36' cy='68' r='.9' fill='#3a3020'/></g></svg>`;
 let bg='';for(const ss of document.styleSheets){let R;try{R=ss.cssRules}catch(e){continue}for(const r of R)if(r.selectorText==='.t-moody .shelves'&&r.style.backgroundImage)bg=r.style.backgroundImage}
 const url=`url("data:image/svg+xml,${encodeURIComponent(flor.replace(/\n/g,''))}")`;bg=bg?bg.replace(/url\("[^"]*"\)/,url):url;
 const st=document.createElement('style');st.textContent=`
html.t-acad .shelves{background-color:#121614!important;--acbg:${bg};background-image:${bg}!important}
/* carved woodwork: an acanthus frieze under the crown, egg-and-dart on every shelf edge, rope-twist posts and a scalloped base */
html.t-acad .shelves{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='22' height='202'%3E%3Cg transform='translate(0 186)'%3E%3Cpath d='M0 1.2h22M0 11.8h22' stroke='%2324170e' stroke-width='.9'/%3E%3Cellipse cx='11' cy='6.5' rx='4.2' ry='3.9' fill='%233a2618' stroke='%2324170e' stroke-width='.9'/%3E%3Cpath d='M8.6 4.6q2.4-1.6 4.8 0' stroke='%237a5638' stroke-width='.7' fill='none'/%3E%3Cpath d='M0 3.2v6.6M22 3.2v6.6' stroke='%2324170e' stroke-width='1.1'/%3E%3Cpath d='M-1.6 4l1.6 4.4l1.6-4.4M20.4 4l1.6 4.4l1.6-4.4' fill='%2324170e'/%3E%3C/g%3E%3C/svg%3E"),var(--acbg)!important;background-position:0 6px,0 6px,0 0!important}
html.t-acad .case{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='10'%3E%3Cpath d='M0 0l8 5M0 5l8 5M0 -5l8 5' stroke='%2324170e' stroke-width='1.6'/%3E%3Cpath d='M0 1.4l8 5M0 6.4l8 5M0 -3.6l8 5' stroke='%237a5638' stroke-width='.5' opacity='.8'/%3E%3C/svg%3E"),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='8' height='10'%3E%3Cpath d='M0 0l8 5M0 5l8 5M0 -5l8 5' stroke='%2324170e' stroke-width='1.6'/%3E%3Cpath d='M0 1.4l8 5M0 6.4l8 5M0 -3.6l8 5' stroke='%237a5638' stroke-width='.5' opacity='.8'/%3E%3C/svg%3E"),linear-gradient(90deg,#2a1c12,#34241a 6%,#33231a 50%,#34241a 94%,#2a1c12)!important;background-size:8px 10px,8px 10px,auto!important;background-repeat:repeat-y,repeat-y,no-repeat!important;background-position:2px 0,calc(100% - 2px) 0,0 0!important}
html.t-acad .case::before{content:'';position:absolute;left:12px;right:12px;top:24px;height:16px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='56' height='16'%3E%3Cpath d='M0 .8h56M0 15.2h56' stroke='%2324170e' stroke-width='1'/%3E%3Cpath d='M2 8c0-4 5-6 8-3c2 2 0 5-2 4c-1.5-.6-1-2.4.4-2.2M30 8c0-4 5-6 8-3c2 2 0 5-2 4c-1.5-.6-1-2.4.4-2.2' stroke='%2324170e' stroke-width='1.3' fill='none' stroke-linecap='round'/%3E%3Cpath d='M10 8c4 0 6 4 10 4s6-4 10-4M38 8c4 0 6 4 10 4s6-4 10-4' stroke='%2324170e' stroke-width='1.1' fill='none'/%3E%3Cpath d='M18 6.5c1.5-3 4.5-3 6 0c-1.8 1-4.2 1-6 0zM46 6.5c1.5-3 4.5-3 6 0c-1.8 1-4.2 1-6 0z' fill='%2324170e'/%3E%3Cpath d='M3 7c1-2.4 3.5-3 5-2M31 7c1-2.4 3.5-3 5-2' stroke='%237a5638' stroke-width='.6' fill='none'/%3E%3C/svg%3E") repeat-x center/56px 16px;pointer-events:none;z-index:0}
html.t-acad .case::after{content:'';position:absolute;left:12px;right:12px;bottom:1px;height:10px;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='18' height='10'%3E%3Cpath d='M0 1h18' stroke='%2324170e' stroke-width='1'/%3E%3Cpath d='M1 2q8 10 16 0' fill='%233a2618' stroke='%2324170e' stroke-width='1'/%3E%3Cpath d='M4 3.5q5 5 10 0' stroke='%237a5638' stroke-width='.6' fill='none'/%3E%3C/svg%3E") repeat-x center/18px 10px;pointer-events:none}
html.t-acad .bk.m:not(.flat){background-image:linear-gradient(90deg,#0000 16%,#ffffff12 16% 28%,#0000 28% 80%,#00000038 80%),linear-gradient(to bottom,#0000 15%,#c9a55eaa 15% 15.7%,#0000 15.7% 16.9%,#c9a55eaa 16.9% 17.6%,#0000 17.6% 82.4%,#c9a55eaa 82.4% 83.1%,#0000 83.1% 84.3%,#c9a55eaa 84.3% 85%,#0000 85%)}
html.t-acad .bk.m.flat{background-image:linear-gradient(#ffffff10,#0000 40%,#00000030),linear-gradient(90deg,#0000 12%,#c9a55e99 12% 13%,#0000 13% 87%,#c9a55e99 87% 88%,#0000 88%)}
html.t-acad .plate svg{filter:sepia(1) saturate(2.6) hue-rotate(-12deg) brightness(.92)}
html.t-acad .case{position:relative}
.aladder{position:absolute;right:7px;top:47px;bottom:10px;width:30px;pointer-events:none;z-index:2;border-left:5px solid #4a3020;border-right:5px solid #4a3020;border-radius:3px;box-shadow:-1.2px 0 0 #0c0907,1.2px 0 0 #0c0907,inset 1.2px 0 0 #0c0907,inset -1.2px 0 0 #0c0907;background:repeating-linear-gradient(to bottom,#0000 0 27px,#0c0907 27px 28px,#5a3c26 28px 32px,#0c0907 32px 33px)}\n.aladder::before,.aladder::after{content:'';position:absolute;left:-8px;right:-8px;height:9px}\n.aladder::before{top:-6px;background:radial-gradient(circle at 5px 4px,#e6c77a 0 3px,#0c0907 3.2px 4px,#0000 4.2px),radial-gradient(circle at calc(100% - 5px) 4px,#e6c77a 0 3px,#0c0907 3.2px 4px,#0000 4.2px)}\n.aladder::after{bottom:-7px;background:radial-gradient(circle at 5px 4px,#2a2420 0 3.2px,#c9a55e 3.4px 4.2px,#0c0907 4.4px 5px,#0000 5.2px),radial-gradient(circle at calc(100% - 5px) 4px,#2a2420 0 3.2px,#c9a55e 3.4px 4.2px,#0c0907 4.4px 5px,#0000 5.2px)}\nhtml.t-acad .shelves{padding-right:calc(42px / var(--z,1))!important}
.arail{position:absolute;left:14px;right:14px;top:44px;height:7px;pointer-events:none;z-index:3;border:1px solid #0c0907;border-radius:4px;background:linear-gradient(#f0d58a,#a8843f 60%,#6b5228)}
.dmagic{position:absolute;inset:-30px -20px 0 -30px;width:calc(100% + 50px);height:calc(100% + 30px);pointer-events:none;overflow:visible}
.dmagic .sp{animation:dmtw 3.4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}
@keyframes dmtw{0%,100%{opacity:.25;transform:scale(.6) translateY(0)}50%{opacity:1;transform:scale(1.1) translateY(-4px)}}
.dmagic .orbit{transform-box:view-box;transform-origin:150px 70px;animation:dmorb 14s linear infinite}@keyframes dmorb{to{transform:rotate(360deg)}}
.dmagic .tome{animation:dmbob 4.5s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes dmbob{0%,100%{transform:translateY(0) rotate(-4deg)}50%{transform:translateY(-6px) rotate(3deg)}}
.dmagic .runes{animation:dmglow 3s ease-in-out infinite alternate}@keyframes dmglow{from{opacity:.45}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.dmagic *{animation:none!important}}`;document.head.appendChild(st)}
/* the library ladder: it runs on the brass rail down the whole bookcase, in its own lane beside the books */
const LADDER='<i class="aladder" aria-hidden="true"></i>';
/* a more magical dragon: a floating spellbook, glowing runes under the hoard and drifting stars */
const DMAGIC=()=>{const star=(x,y,r,d,c)=>`<path class="sp" style="animation-delay:${d}s" d="M${x} ${y-r}l${r*.28} ${r*.72}l${r*.72} ${r*.28}l${-r*.72} ${r*.28}l${-r*.28} ${r*.72}l${-r*.28} ${-r*.72}l${-r*.72} ${-r*.28}l${r*.72} ${-r*.28}z" fill="${c}"/>`;
 return `<svg class="dmagic" viewBox="-30 -30 240 130" aria-hidden="true"><defs><radialGradient id="dmg"><stop offset="0" stop-color="#9fd8ff" stop-opacity=".55"/><stop offset="1" stop-color="#7a5cff" stop-opacity="0"/></radialGradient></defs>
 <ellipse cx="148" cy="96" rx="52" ry="7" fill="url(#dmg)"/><g class="runes"><ellipse cx="148" cy="96" rx="44" ry="5" fill="none" stroke="#a9c8ff" stroke-width=".8" stroke-dasharray="3 2 1 2"/>${[110,124,138,152,166,180].map((x,i)=>`<path d="M${x} ${95+(i%2)}l2-3l2 3l-2 1z" fill="#cfe2ff"/>`).join('')}</g>
 <g class="tome" transform="translate(86 26)"><circle cx="0" cy="0" r="16" fill="url(#dmg)"/><path d="M-12 2c4-3 9-3 12 0c3-3 8-3 12 0v-12c-4-3-9-3-12 0c-3-3-8-3-12 0z" fill="#f2e8d0" stroke="#0c0907" stroke-width=".9"/><path d="M0 -10v12" stroke="#0c0907" stroke-width=".7"/><path d="M-9 -6h6M-9 -3h5M3 -6h6M4 -3h5" stroke="#7a5cff" stroke-width=".8"/><path d="M-13 3c4-2 9-2 13 0c4-2 9-2 13 0" stroke="#5a1f22" stroke-width="2" fill="none"/></g>
 <g class="orbit">${star(108,40,3,0,'#ffe9a8')}${star(192,58,2.4,.8,'#cfe2ff')}${star(150,18,2,1.6,'#ffe9a8')}${star(176,86,2,2.2,'#cfe2ff')}</g>
 ${star(60,8,2.6,.4,'#ffe9a8')}${star(124,-12,2,1.2,'#cfe2ff')}${star(200,20,2.2,2,'#ffe9a8')}${star(96,64,1.8,2.8,'#cfe2ff')}</svg>`};
function acadDress(){const on=isAcad();document.documentElement.classList.toggle('t-acad',on);
 const cs=$('.case');if(cs){cs.querySelectorAll('.aladder,.arail').forEach(x=>x.remove());if(on){cs.insertAdjacentHTML('beforeend','<i class="arail"></i>'+LADDER);
}}
 const d=$('#dragon');if(d){d.querySelectorAll('.dmagic').forEach(x=>x.remove());if(on)d.insertAdjacentHTML('beforeend',DMAGIC())}}
{const rd=renderDragon;renderDragon=function(){rd();if(isAcad()){const d=$('#dragon');if(d&&!d.querySelector('.dmagic'))d.insertAdjacentHTML('beforeend',DMAGIC())}}}
/* ---- the shelf-look picker gains Dark academia (stored as the Moody library with an academia variant) ---- */
{const sel=$('#shelflook');if(sel&&!sel.querySelector('[value=academia]')){sel.insertAdjacentHTML('beforeend','<option value="academia">Dark academia</option>');
 if(window.LOOKX)for(const k in LOOKX)sel.insertAdjacentHTML('beforeend',`<option value="${LOOKX[k].id}">${LOOKX[k].name}</option>`);
 const extra=v=>window.LOOKX&&Object.values(LOOKX).some(x=>x.id===v);const sync=()=>{sel.value=isAcad()?'academia':lookNow()==='moody'&&extra(state.vari)?state.vari:lookNow()};sync();
 sel.addEventListener('change',e=>{e.stopImmediatePropagation();const v=sel.value;if(v==='academia'||extra(v)){state.theme='moody';state.vari=v}else{state.theme=v;delete state.vari}(window.softly||(f=>f()))(()=>{persist();sync()})},true)}}
/* ---- Classic, lighter and more whimsical: honey-oak bookcase, eucalyptus instead of fir, light nightstand ---- */
{const st=document.createElement('style');st.textContent=`
html.t-light .case{background:linear-gradient(90deg,#9c7349,#b0865a 6%,#ab8156 50%,#b0865a 94%,#966e45)!important;box-shadow:inset 0 0 0 3px #c9a172,inset 0 0 0 6px #8a6440,inset 0 0 0 7px #e2c290,0 2px 0 1px #b38a5c,0 18px 0 -4px #5a3f26,0 24px 30px -12px #0009!important}
html.t-light .shelves{background-color:#efe6d1!important;background-image:repeating-linear-gradient(to bottom,#6b4a2a2e 0,#0000 12px,#0000 182px,#f3dcae 182px 183.5px,#c99f6c 183.5px 186px,#b88d5c 186px 199px,#7a5636 199px 202px),url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='52'%3E%3Cg fill='none' stroke='%238fa283' stroke-opacity='.45' stroke-width='.8'%3E%3Cpath d='M20 6c-1 6-1 12 1 18'/%3E%3Cellipse cx='17.5' cy='10' rx='2.4' ry='2'/%3E%3Cellipse cx='22.5' cy='14' rx='2.4' ry='2'/%3E%3Cellipse cx='18' cy='19' rx='2.4' ry='2'/%3E%3Cpath d='M0 38c-1 5-1 9 1 14M40 38c-1 5-1 9 1 14'/%3E%3Cellipse cx='38' cy='42' rx='2.2' ry='1.8'/%3E%3Cellipse cx='2.5' cy='46' rx='2.2' ry='1.8'/%3E%3C/g%3E%3Ccircle cx='8' cy='28' r='.9' fill='%23d6b36a' fill-opacity='.55'/%3E%3Ccircle cx='32' cy='4' r='.9' fill='%23d4a5a0' fill-opacity='.6'/%3E%3C/svg%3E")!important;background-position:0 6px,0 0!important;box-shadow:inset 8px 0 10px -6px #6b4a2a55,inset -8px 0 10px -6px #6b4a2a55!important}
html.t-light .bk.m,html.t-light .bk.flat.m{border-color:#2b221b}
html.t-light .tag.bend{color:#2b221b}
html.t-light svg.dec.md{filter:brightness(1.1) saturate(.92)}
html.t-light #ivy svg{filter:brightness(1.4) saturate(.8)}
html.t-light #now{background-color:#4a3c31;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='46' height='46'%3E%3Cg fill='%23f3e6c8' opacity='.07'%3E%3Cpath d='M10 6l1.2 2.6 2.8.4-2 2 .5 2.8-2.5-1.3-2.5 1.3.5-2.8-2-2 2.8-.4z'/%3E%3Ccircle cx='33' cy='30' r='1.6'/%3E%3Ccircle cx='24' cy='12' r='1'/%3E%3Ccircle cx='8' cy='34' r='1'/%3E%3C/g%3E%3C/svg%3E")}`;document.head.appendChild(st)}
/* eucalyptus sprigs, twine, fairy lights and dried orange for the nightstand */
function eucaGarland(x0,x1,y0){let R=31;const rnd=()=>(R=R*16807%2147483647)/2147483647;const F=['#9fb59a','#8aa38a','#b7c8b0','#7d987f','#a9bfa4'];const L=x1-x0;const yy=x=>y0+Math.sin((x-x0)/L*Math.PI*2)**2*6;
 let g=`<path d="M${x0} ${y0}${(()=>{let p='';for(let x=x0+8;x<=x1;x+=8)p+=`L${x} ${yy(x).toFixed(1)}`;return p})()}" stroke="#8a6b48" stroke-width="1.2" fill="none"/>`;
 for(let x=x0;x<x1;x+=7){const y=yy(x)+rnd()*2;const a=(rnd()*60-30)+(rnd()<.5?0:180);const c=F[(rnd()*F.length)|0];
  g+=`<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(0)})"><path d="M0 0L11 0" stroke="#6d7f63" stroke-width=".7"/>${[3,6.5,10].map((d,i)=>`<ellipse cx="${d}" cy="${i%2?2.4:-2.4}" rx="2.6" ry="2.2" fill="${c}" stroke="#4d5e47" stroke-width=".4"/>`).join('')}</g>`}
 for(let x=x0+10,i=0;x<x1;x+=22,i++)g+=MD.glow(x,yy(x)+3,6,.45)+`<circle class="bulb" cx="${x}" cy="${(yy(x)+3).toFixed(1)}" r="1.5" fill="#fff0c0" style="animation-delay:${(i*.41)%3.6}s"/>`;
 return g+MD.orange(x0+L*.28,yy(x0+L*.28)+4,6)+MD.orange(x0+L*.78,yy(x0+L*.78)+4,6)}
{const l4=lights;lights=function(){if(!richClassic()||window.NEWGARL)return l4();window._noRich=1;try{l4()}finally{window._noRich=0}}}
{const g0=nsGarland;nsGarland=function(a,b,c){return richClassic()?eucaGarland(a,b,c):g0(a,b,c)}}
/* the nightstand corner in light oak, a cream window, sage curtains and a mustard lamp */
const EUCJUG=`<g><path d="M-7 0c-3-8-3-15 0-20h14c3 5 3 12 0 20z" fill="#e9dfc9" stroke="#3a2b1d" stroke-width=".8"/><path d="M-6 -12h12" stroke="#9fb59a" stroke-width="1.6"/>${[[-10,-42,-20],[2,-46,6],[12,-38,24]].map(([x,y,a])=>`<path d="M0 -19Q${x*.5} ${y*.6} ${x} ${y}" stroke="#6d7f63" stroke-width=".8" fill="none"/>`+[.25,.45,.65,.85].map((t,i)=>`<ellipse cx="${(x*t+(i%2?2.4:-2.4)).toFixed(1)}" cy="${(-19+(y+19)*t).toFixed(1)}" rx="2.6" ry="2.2" fill="${['#9fb59a','#b7c8b0','#8aa38a'][i%3]}" stroke="#4d5e47" stroke-width=".4"/>`).join('')).join('')}</g>`;
{const s0=scene;scene=function(e){let h=s0(e);if(!richClassic())return h;
 h=h.replace('<defs>','<defs><linearGradient id="ltwood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e0bd88"/><stop offset="1" stop-color="#b48a5a"/></linearGradient>')
  .replace(/url\(#mdwood\)/g,'url(#ltwood)').replace(/#4e3725/g,'#c09466').replace(/#3a281b/g,'#a67c4d')
  .replace(/#2b1d14/g,'#efe4cc').replace(/#23382e/g,'#9fb08a').replace(/#2c4630/g,'#87996f')
  .replace(/#2f5a43/g,'#e7c47c').replace(/#7fb08f/g,'#fff3cf')
  .replace(/<g transform="translate\(134 146\) scale\(\.8\)">[\s\S]*?<\/g><\/g>/,`<g transform="translate(140 146)">${EUCJUG}</g>`);
 return h}}
/* shelf decor: some of the original whimsical pieces join the trinkets (the hedgehog, toadstools, the owl, the snail...) */
const WHIM=[];{const pick=[0,1,5,8,9,17,19,21,23,28,35];pick.forEach((i,n)=>{const sv=DEC[i];if(!sv)return;const m=sv.match(/viewBox="0 0 ([\d.]+) ([\d.]+)"/);if(!m)return;
 const w=+m[1],h=+m[2],k='whim'+n,sc=Math.min(.9,86/h),inner=sv.replace(/^<svg[^>]*>/,'').replace(/<\/svg>\s*$/,'');
 MDBOX[k]=[0,0,+(w*sc).toFixed(1),+(h*sc).toFixed(1)];MD.P[k]=()=>`<g transform="scale(${sc.toFixed(3)})" stroke="#2b1d14" stroke-width="1.7" stroke-linejoin="round">${inner}</g>`;WHIM.push(k)})}
/* Dark academia pieces: a plaster bust with a laurel, a raven on old books, a brass telescope */
{const K='#0c0907',S=`stroke="${K}" stroke-width="1.2" stroke-linejoin="round"`,G='#c9a55e';
 Object.assign(MDBOX,{bust:[-17,-64,34,64],raven:[-22,-50,44,50],telescope:[-24,-62,48,62]});
 Object.assign(MD.P,{
 bust:()=>`<g><rect x="-12" y="-11" width="24" height="11" fill="#3a281b" ${S}/><rect x="-14" y="-14" width="28" height="3.5" fill="url(#mdwood)" ${S}/><path d="M-15 -14c0-9 6-13 15-14c9 1 15 5 15 14z" fill="#e6dfd0" ${S}/><path d="M-4 -27v-6h8v6z" fill="#d6cdbb" ${S}/><ellipse cx="0" cy="-43" rx="9" ry="11" fill="#e6dfd0" ${S}/><path d="M-9 -45c0-9 5-12 10-12c6 0 9 4 9 10c-3-3-6-3-9-2c-3-1-7 0-10 4z" fill="#d2c9b6" ${S}/><path d="M8.6 -43l2.4 2.4l-2.4.6" fill="none" stroke="${K}" stroke-width=".8"/>${[-8,-4,0,4,8].map((x,i)=>`<ellipse cx="${x}" cy="${-52+Math.abs(x)*.35}" rx="2.6" ry="1.4" transform="rotate(${x*4} ${x} ${-52+Math.abs(x)*.35})" fill="${i%2?'#5f7d52':'#3f5a3a'}" stroke="${K}" stroke-width=".5"/>`).join('')}<path d="M-14 -8h28" stroke="${G}" stroke-width=".8"/></g>`,
 raven:()=>`<g><rect x="-20" y="-8" width="40" height="8" fill="#5a2326" ${S}/><path d="M-17 -4h34" stroke="${G}" stroke-width=".7"/><rect x="-16" y="-15" width="32" height="7" fill="#1d2b22" ${S}/><rect x="-18" y="-21" width="35" height="6" fill="#3a2a1c" ${S}/><path d="M-15 -18h29" stroke="${G}" stroke-width=".6"/>
  <path d="M10 -30l12 4l-11 0z" fill="#141317" ${S}/><ellipse cx="2" cy="-31" rx="11" ry="8" fill="#1c1b22" ${S}/><path d="M-4 -34c5 1 10 3 13 6" stroke="#3a3a48" stroke-width="1" fill="none"/><circle cx="-8" cy="-40" r="5.4" fill="#1c1b22" ${S}/><path d="M-13 -41l-6 2l6 1z" fill="#2a2a30" ${S} stroke-width=".8"/><circle cx="-9" cy="-41" r="1.1" fill="${G}"/><path d="M-1 -23v2M4 -23v2" stroke="${K}" stroke-width="1.2"/></g>`,
 telescope:()=>`<g><path d="M0 -24L-14 0M0 -24L14 0M0 -24V0" stroke="#3a281b" stroke-width="2.6" stroke-linecap="round"/><path d="M0 -24L-14 0M0 -24L14 0M0 -24V0" stroke="${K}" stroke-width=".6" fill="none"/><circle cx="0" cy="-25" r="2.6" fill="url(#mdbrass)" ${S} stroke-width=".8"/>
  <g transform="rotate(-32 0 -27)"><rect x="-22" y="-31" width="16" height="8" rx="1" fill="url(#mdbrass)" ${S}/><rect x="-7" y="-32.5" width="20" height="11" rx="1" fill="#5a2326" ${S}/><rect x="12" y="-34" width="11" height="14" rx="1.5" fill="url(#mdbrass)" ${S}/><path d="M-2 -32.5v11M8 -32.5v11" stroke="${G}" stroke-width="1"/></g></g>`})}
/* which trinkets belong to which look: shared ones stay, Moody keeps its perfume and roses, Dark academia gets the bust,
   raven and telescope, Classic gets the whimsical woodland pieces */
const MOODYONLY=['perfume','roses','jewelDish','diffuser','matchJar','crystals'],ACADONLY=['bust','raven','telescope','candlestick','ink','hourglass','globe','lantern'];
function looksSwap(mode){const X=window.LOOKX&&LOOKX[mode];for(const g in MDBY){let L=MOODY0.by[g].slice();if(mode!=='m')L=L.filter(x=>!MOODYONLY.includes(x));
 if(mode==='a'){L=L.filter(x=>!ACADONLY.includes(x));L=[...ACADONLY.filter((x,i)=>hash(g+x)%3!==0||i<3),...L]}
 if(mode==='m')L=L.filter(x=>!['bust','raven','telescope'].includes(x));
 if(window.NEWDEC)L=[...NEWDEC(mode,g),...L];if(X)L=X.dec(g);
 if(mode==='c'){L=L.filter(x=>!['candlestick','ink'].includes(x));L=[...WHIM.filter((_,i)=>hash(g+i)%3===0),...L]}
 if(window.MOREDEC&&window.PRINTS){const O=MOREDEC.call(null,mode);L=[...L,...O.filter((x,i)=>x.startsWith('p_')&&hash(g+x)%5===0)]}
 MDBY[g]=window.ownOnly?ownOnly(mode,[...L,...(OWNDEC[mode]||[]).filter(x=>MDBOX[x]&&hash(g+x)%3===0)]):[...new Set(L)]}
 if(mode==='c')MDBY.cls=[...new Set([...WHIM.slice(0,5),...MDBY.cls])];
 const P=X||(mode==='a'?ACAD:mode==='c'?LIGHT:MOODY0);MPAL.splice(0,MPAL.length,...P.pal);MINK.splice(0,MINK.length,...P.ink)}
/* Classic letters in deep colours (forest green, plum, burgundy, navy, walnut, teal) instead of black */
{const LINK=['#24452e','#43285a','#6a1b2c','#1d3550','#4e2f18','#1f4547'];const m0=mcol;mcol=function(b){const r=m0(b);if(render._m!=='c')return r;const [c,,h]=r;
 const pref=LINK[(h>>>7)%LINK.length];const opts=[pref,...LINK.filter(x=>x!==pref),'#fbf6ea','#f3e6c8'];const ink=opts.find(x=>cr(x,c)>=3.8)||opts.sort((x,y)=>cr(y,c)-cr(x,c))[0];return [c,ink,h]}}
/* ---- picture frames: one to start and one more for every 100 books, and every earned frame can be hung ---- */
{const fe0=frameEdit;frameEdit=function(id){if(id==='new'&&isMoody()){const F=state.frames||[];if(F.length>=mEarned()){framesList();return}
  if(F.length>=framesEarned()){state.frames=F.slice(0,Math.max(0,framesEarned()-1));try{return fe0(id)}finally{state.frames=F}}}return fe0(id)}}
{const fl4=framesList;framesList=function(){if(!isMoody())return fl4();framesSeed();const E=mEarned(),F=state.frames,left=Math.max(0,E-F.length);
 open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>Picture frames</h2>
 <p class="fmsg">You get one frame to start and another for every 100 books on your shelf. You've earned <b>${E}</b> and hung <b>${F.length}</b>${left?`, so <b>${left}</b> ${left===1?'is':'are'} waiting to be hung`:''}. Your next frame comes at ${E*100} books.</p>
 <div class="fgal">${F.map(f=>`<button type="button" class="fcard" data-fedit="${esc(f.id)}">${frameSVG(f,{noattr:1,u:'g'+f.id})}<span>${esc(f.cap||(f.sc==='photo'?'Your photo':SCENES[f.sc]?.n||''))}</span></button>`).join('')}
 ${left?`<button type="button" class="fcard fnew" data-fedit="new">${frameSVG(EMPTYF,{noattr:1,u:'gnew'})}<span>Fill a new frame</span></button>`:''}</div>`)}}
/* ---- a round button above "+ Log a book" that jumps to the bottom of the shelf, or back up to the top ---- */
{const st=document.createElement('style');st.textContent=`
.jump{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(84px + env(safe-area-inset-bottom,0px));z-index:6;width:50px;height:50px;border-radius:50%;border:1.5px solid #c99b49;background:#2a211b;color:#e9c77e;box-shadow:0 6px 16px #0008;display:grid;place-items:center;cursor:pointer;opacity:0;transform:translateY(10px) scale(.9);pointer-events:none;transition:opacity .2s,transform .2s}
.jump.on{opacity:1;transform:none;pointer-events:auto}.jump svg{width:22px;height:22px;transition:transform .25s}.jump.up svg{transform:rotate(180deg)}
html.t-light .jump{background:#f3ead8;color:#6a1b2c;border-color:#b0865a}
@media(min-width:761px){.jump{bottom:calc(24px + env(safe-area-inset-bottom,0px))}}`;document.head.appendChild(st);
 const b=document.createElement('button');b.type='button';b.className='jump';b.id='jump';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v15M5 12l7 7l7-7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';document.body.appendChild(b);
 const where=()=>{const c=$('.case');if(!c)return null;const r=c.getBoundingClientRect();return {r,H:innerHeight}};
 let tk=0;const upd=()=>{tk=0;const w=where();if(!w)return;const {r,H}=w;const inShelf=r.top<H*.6&&r.bottom>H*.4&&r.height>H*1.3;const up=r.top<-(r.height-H)/2;
  b.classList.toggle('on',inShelf);b.classList.toggle('up',up);b.setAttribute('aria-label',up?'Jump to the top of the shelf':'Jump to the bottom of the shelf')};
 addEventListener('scroll',()=>{if(!tk)tk=requestAnimationFrame(upd)},{passive:true});addEventListener('resize',()=>{if(!tk)tk=requestAnimationFrame(upd)});
 b.addEventListener('click',()=>{const w=where();if(!w)return;const {r,H}=w;const y=b.classList.contains('up')?scrollY+r.top-90:scrollY+r.bottom-H+30;
  const smooth=!matchMedia('(prefers-reduced-motion:reduce)').matches;scrollTo({top:Math.max(0,y),behavior:smooth?'smooth':'auto'})});
 setTimeout(upd,300)}
/* ---- switching between All / To read / Reading / Finished / Wishlist clears the search, so every book shows again ---- */
{const st=$('#stat');if(st)st.addEventListener('click',e=>{if(!e.target.closest('button')||!ui.q)return;ui.q='';const q=$('#q');if(q)q.value=''},true)}
/* ---- Android: the back button closes a book card, the opened book or the reading scene instead of leaving the app ---- */
{let popping=0,skip=0;const back=()=>{skip++;try{history.back()}catch(e){skip--}};const o0=open;open=function(h,id){const was=$('#sheet').hidden;o0(h,id);if(was)try{history.pushState({bs:'sheet'},'')}catch(e){}};
 const s0=shut;shut=function(){s0();if(!popping&&history.state&&history.state.bs==='sheet')back()};
 const a0=ambOpen;ambOpen=function(s){a0(s);setTimeout(()=>{if(!$('#amb').hidden&&!(history.state&&history.state.bs==='amb'))try{history.pushState({bs:'amb'},'')}catch(e){}},500)};
 const c0=ambClose;ambClose=function(s){const was=!$('#amb').hidden;c0(s);if(was&&!popping&&history.state&&history.state.bs==='amb')back()};
 const m0=mBookOpen;mBookOpen=function(b){const was=!$('#mbk');m0(b);if(was&&$('#mbk'))try{history.pushState({bs:'book'},'')}catch(e){}};
 addEventListener('popstate',()=>{if(skip){skip--;return}popping=1;try{if($('#mbk')){dispatchEvent(new KeyboardEvent('keydown',{key:'Escape'}))}else if(!$('#sheet').hidden){shut()}else{const a=$('#amb');if(a&&!a.hidden){const h=$('#ambhide');if(h)h.click()}}}finally{popping=0}})}
/* ---- barcode scanning with the camera where the phone's browser can read barcodes (Chrome on Android) ---- */
{const can='BarcodeDetector' in window&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia;
 const st=document.createElement('style');st.textContent=`.scanb{white-space:nowrap}.scanov{position:fixed;inset:0;z-index:60;background:#000d;display:grid;place-items:center;padding:20px}
.scanbox{position:relative;width:min(92vw,420px);aspect-ratio:3/4;border-radius:18px;overflow:hidden;background:#000;box-shadow:0 10px 40px #000a}
.scanbox video{width:100%;height:100%;object-fit:cover}.scanbox i{position:absolute;left:12%;right:12%;top:38%;height:24%;border:2px solid #e9c77e;border-radius:10px;box-shadow:0 0 0 999px #0006}
.scanov p{color:#f3ead8;text-align:center;margin:14px 0 0;font-size:15px}.scanov .btn{margin-top:12px}`;document.head.appendChild(st);
 async function scan(){let det;try{const f=await BarcodeDetector.getSupportedFormats();det=new BarcodeDetector({formats:['ean_13','ean_8','upc_a','upc_e'].filter(x=>f.includes(x))})}catch(e){return}
  const ov=document.createElement('div');ov.className='scanov';ov.innerHTML='<div><div class="scanbox"><video playsinline muted autoplay></video><i></i></div><p>Point the camera at the barcode on the back of the book</p><p><button class="btn" type="button">Cancel</button></p></div>';document.body.appendChild(ov);
  let stream,done=0;const stop=()=>{done=1;try{stream&&stream.getTracks().forEach(t=>t.stop())}catch(e){}ov.remove()};ov.querySelector('button').onclick=stop;
  try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false})}catch(e){ov.querySelector('p').textContent='The camera could not be opened. Allow camera access for this app, or type the ISBN instead.';return}
  const v=ov.querySelector('video');v.srcObject=stream;await v.play().catch(()=>{});
  const tick=async()=>{if(done)return;try{const r=await det.detect(v);const c=r.find(x=>/^\d{8,13}$/.test(x.rawValue));if(c){stop();try{navigator.vibrate&&navigator.vibrate(30)}catch(e){}const q=$('#fq');if(q){q.value=c.rawValue;lookup()}return}}catch(e){}setTimeout(tick,250)};tick()}
 if(can){const p=$('#panel');new MutationObserver(()=>{const row=p.querySelector('#finder .findrow');if(row&&!row.querySelector('.scanb')){row.insertAdjacentHTML('beforeend','<button class="btn scanb" type="button">Scan</button>');row.querySelector('.scanb').onclick=scan}}).observe(p,{childList:true,subtree:true})}}
/* ---- Android: an "Install app" link in the footer when Chrome offers to install the shelf ---- */
{let ev=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ev=e;const t=$('.bktools');if(t&&!$('#inst')){t.insertAdjacentHTML('beforeend',' · <button class="lnk" id="inst" type="button">Install the app</button>');$('#inst').onclick=async()=>{if(!ev)return;ev.prompt();try{await ev.userChoice}catch(x){}ev=null;const b=$('#inst');if(b)b.remove()}}});
 addEventListener('appinstalled',()=>{const b=$('#inst');if(b)b.remove()})}
/* ---- the whole page follows the look: its colours, pattern and lettering live in css/skin.css ---- */
const SKINS={m:['moody','#121816'],a:['acad','#1c0e11'],c:['classic','#4c6340'],d:['mid','#1f4a4b'],p:['pop','#2f4fae']};
function skin(H,mode){const [k,c]=SKINS[mode]||SKINS.m;if(H.dataset.skin!==k)H.dataset.skin=k;const m=$('meta[name=theme-color]');if(m&&m.content!==c)m.content=c;try{localStorage.setItem('skin'+location.pathname.split('/').pop(),k)}catch(e){}}
/* ---- hook into rendering ---- */
{const r4=render;render=function(){const ac=isAcad(),mode=ac?'a':richClassic()?'c':(window.newLook&&newLook())||'m';if(mode!==render._m){looksSwap(mode);render._m=mode;try{gMemo.clear()}catch(e){}}
 const H=document.documentElement;H.classList.toggle('t-rich',isMoody());H.classList.toggle('t-light',mode==='c');H.classList.toggle('t-acad',ac);H.classList.toggle('t-mid',mode==='d');H.classList.toggle('t-pop',mode==='p');skin(H,mode);r4();acadDress();if(window.lookDress)lookDress(mode)}}
{const v=$('.appver');if(v)v.textContent='Version 41'}
window._boot=0;render();document.documentElement.classList.add('rdy');
