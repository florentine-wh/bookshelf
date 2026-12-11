/* Version 16: Moody library decor. Real shelf objects and plenty of plants (loosely matched to nearby books),
   a square crystal decanter set, a whimsical candle by the dragon, a fir Christmas garland, darker real ivy
   and a walnut nightstand. Only applies when the shelf look is "Moody library". Loaded after theme.js. */
{const d=document.createElement('div');d.innerHTML=`<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true">${MD.defs}</svg>`;document.body.appendChild(d.firstChild)}
const isMoody=()=>themeNow()==='moody';
/* ---- shelf objects and plants ---- */
const MDBOX={frame:[-34,-70,62,70],pothos:[-22,-52,60,52],pearls:[-16,-30,40,30],fern:[-40,-62,80,62],snake:[-18,-86,36,86],lily:[-24,-80,48,80],monstera:[-36,-76,72,76],succulent:[-16,-28,32,28],
 crystals:[-15,-36,30,36],potions:[-24,-40,52,40],jar:[-14,-34,28,34],roses:[-14,-76,30,76],cloche:[-24,-76,48,76],candlestick:[-16,-104,32,104],teapot:[-30,-42,62,42],teatin:[-13,-36,26,36],
 lantern:[-14,-62,28,62],ink:[-12,-68,40,68],letters:[-21,-18,42,18],polaroids:[-20,-40,44,40],perfume:[-10,-36,20,36],record:[-31,-20,62,20],hourglass:[-14,-50,28,50],globe:[-21,-48,42,48],trophy:[-22,-48,44,48],xtree:[-22,-84,44,84]};
const MDPLANTS=['pothos','fern','snake','lily','monstera','succulent','pearls'];
const MDBY={fan:['crystals','globe','candlestick','terrarium'],dark:['roses','candlestick','perfume','matchJar'],cosy:['teapot','teatin','lantern','diffuser'],com:['perfume','frame','roses','jewelDish'],sport:['hourglass','frame','globe','clock'],hist:['ink','hourglass','clock'],west:['lantern','matchJar'],cls:['globe','hourglass','candlestick','frame','terrarium']};
/* a little potted fir with warm lights, for Christmas */
MD.P.xtree=()=>{const{S,glow,star}=MD;let s='';for(let i=0;i<5;i++){const y=-18-i*12,w=20-i*3.4;s+=`<path d="M${-w} ${y}L0 ${y-18}L${w} ${y}q${-w} 4 ${-w*2} 0z" fill="${['#1c3326','#24402f','#2d4d38'][i%3]}" ${S} stroke-width=".8"/>`;for(let j=-w+4;j<w-2;j+=5)s+=`<path d="M${j} ${y-1}l2 -4" stroke="#3f6a4c" stroke-width=".7"/>`}
 let l='';[[-10,-24],[8,-30],[-6,-40],[6,-50],[-3,-62],[9,-20],[-12,-34]].forEach(([x,y])=>l+=glow(x,y,6,.5)+`<circle cx="${x}" cy="${y}" r="1.4" fill="#ffe3a0"/>`);
 return `<g><path d="M-12 0h24l2-16h-28z" fill="#7a3e26" ${S}/><path d="M-15 -16h30v-4h-30z" fill="#8a4a30" ${S}/><path d="M-1 -20v-4h2v4" fill="#4a3626"/>${s}${l}${star(0,-84,5,'url(#mdbrass)')}</g>`};
/* trailing plants spill over the pot rim in front, instead of starting inside the pot behind it */
{const {K,S}=MD,GR='#3f5a3a',GRL='#5f7d52';const pot=(w,h,c,band)=>`<path d="M${-w/2} 0h${w}l${w*.08} ${-h}h${-w*1.16}z" fill="${c}" ${S}/>${band?`<path d="M${-w*.56} ${-h+4}h${w*1.12}" stroke="${band}" stroke-width="1.4"/>`:''}`;
 MD.P.pothos=()=>{let l='';const leaf=(x,y,r,a)=>`<path d="M${x} ${y}c${-r} ${-r*.4} ${-r} ${-r*1.4} 0 ${-r*1.8}c${r} ${r*.4} ${r} ${r*1.4} 0 ${r*1.8}z" fill="${(a%2)?GRL:GR}" ${S} stroke-width=".8" transform="rotate(${a*37%80-40} ${x} ${y})"/>`;
  [[-8,-34,7,1],[6,-38,8,2],[-2,-44,7,3],[12,-30,6,4],[-14,-28,6,5]].forEach(v=>l+=leaf(...v));
  let t='';[[18,-18,0],[24,-6,1],[26,8,2],[24,22,3],[27,36,4]].forEach(([x,y,i])=>t+=leaf(x,y,6,i+2));
  return `<g><path d="M-15 0h30l3-22h-36z" fill="#b5a48a" ${S}/><path d="M-17 -16h34" stroke="#8a7a62" stroke-width="1.2"/><path d="M-16 -9h32" stroke="#8a7a62" stroke-width=".7"/>${l}<path d="M12 -23c8 0 14 6 14 18c0 14 0 30 1 44" stroke="${GR}" stroke-width="1.4" fill="none"/>${t}</g>`};
 MD.P.pearls=()=>{let s='';[[11,1,1],[14,.85,1],[-12,.9,-1]].forEach(([dx,k,sg])=>{let x=dx+sg*5,y=-20;let d=`M${dx-sg*6} -24Q${dx} -28 ${x} -20`;const pts=[];for(let i=0;i<13;i++){x+=sg*(Math.sin(i*.9+dx)*1.6+.8);y+=6*k;pts.push([x,y])}pts.forEach(([a,b])=>d+=`L${a} ${b}`);s+=`<path d="${d}" stroke="#4a5a3a" stroke-width=".7" fill="none"/>`+pts.map(([a,b],i)=>`<circle cx="${a+(i%2?2:-2)}" cy="${b}" r="2.3" fill="${i%3?'#7fa36a':'#6a9058'}" stroke="${K}" stroke-width=".5"/>`).join('')});
  return `<g>${pot(26,20,'#d9cfbb','#8a7a62')}${s}${[-8,-2,4,9].map(x=>`<circle cx="${x}" cy="-22" r="2.6" fill="#7fa36a" stroke="${K}" stroke-width=".5"/>`).join('')}</g>`}}
/* ---- more trinkets (V18): everyday cosy pieces, plus a small set that changes with the season ---- */
{const {K,S,glow,orange}=MD;const P=MD.P;
 const jar=(w,h,inner,lid)=>`<path d="M${-w/2} -3q0 3 3 3h${w-6}q3 0 3-3v${-h+8}q0-3-3-4h${-w+6}q-3 1-3 4z" fill="url(#mdglass)" ${S}/>${inner}<path d="M${-w/2+3} ${-h+4}v${h-10}" stroke="#fff" stroke-opacity=".22" stroke-width="2"/>${lid||''}`;
 const cork=(w,h)=>`<rect x="${-w/2+3}" y="${-h-4}" width="${w-6}" height="7" rx="2" fill="#b08a5a" ${S}/><path d="M${-w/2+5} ${-h-1}h${w-10}" stroke="#8a6a42" stroke-width=".6"/>`;
 const stick=(x,y,l,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><rect x="-2.2" y="${-l}" width="4.4" height="${l}" rx="1.2" fill="#8a4a26" ${S} stroke-width=".7"/><path d="M-.6 ${-l+2}v${l-4}" stroke="#b8703e" stroke-width=".8"/><path d="M-2 ${-l+1}q2 2 4 0" stroke="#5a2e16" stroke-width=".6" fill="none"/></g>`;
 const anise=(x,y,r)=>`<g transform="translate(${x} ${y})">${[0,1,2,3,4,5,6,7].map(i=>`<ellipse rx="${r*.28}" ry="${r*.55}" cy="${-r*.5}" fill="#6a3a22" stroke="${K}" stroke-width=".4" transform="rotate(${i*45})"/>`).join('')}<circle r="${r*.22}" fill="#3a1e10"/></g>`;
 const flame=(x,y,s)=>glow(x,y-6*s,14*s,.5)+`<path d="M${x} ${y}c${-3*s} ${-3*s} ${-2*s} ${-8*s} 0 ${-11*s}c${2*s} ${3*s} ${3*s} ${8*s} 0 ${11*s}z" fill="#ffd27a" stroke="#c9822e" stroke-width=".5"/>`;
 Object.assign(P,{
 /* everyday */
 jewelDish:()=>`<g><ellipse cx="0" cy="-3" rx="19" ry="4.5" fill="#e9e0cc" ${S}/><ellipse cx="0" cy="-4.2" rx="14" ry="2.8" fill="#d8cdb4"/><path d="M-19 -3q0 4 19 4.5q19-.5 19-4.5" fill="none" stroke="#c9a55e" stroke-width=".8"/>
  <ellipse cx="-6" cy="-7" rx="4.2" ry="2" fill="none" stroke="url(#mdsilver)" stroke-width="1.6"/><ellipse cx="3" cy="-6" rx="3.4" ry="1.6" fill="none" stroke="url(#mdsilver)" stroke-width="1.4"/><circle cx="3" cy="-7.8" r="1.3" fill="#dfe6ef" ${S} stroke-width=".4"/>
  <path d="M8 -5c3-3 7-3 9 0" stroke="#c8ccd2" stroke-width=".8" fill="none"/>${[9,11,13,15].map(x=>`<circle cx="${x}" cy="${-5.5-Math.sin((x-8)/9*Math.PI)*2.4}" r=".9" fill="#f4f1ea"/>`).join('')}</g>`,
 matchJar:()=>`<g>${jar(20,26,[-5,-2,1,4,-3,2].map((x,i)=>`<path d="M${x} -4V${-30+i%3*2}" stroke="#d9c49a" stroke-width="1.3"/><circle cx="${x}" cy="${-31+i%3*2}" r="1.6" fill="${i%2?'#8a1f2a':'#2a2a2a'}"/>`).join(''))}<rect x="-10" y="-14" width="20" height="5" fill="#6b5540" opacity=".9"/><path d="M-10 -12h20" stroke="#3a2d1e" stroke-width=".5" stroke-dasharray="1 1"/></g>`,
 clock:()=>`<g><rect x="-13" y="-4" width="26" height="4" rx="1" fill="url(#mdbrass)" ${S}/><rect x="-11" y="-30" width="22" height="26" rx="2" fill="url(#mdbrass)" ${S}/><path d="M-6 -30q6-8 12 0" fill="none" stroke="#8a6a32" stroke-width="2.2"/><path d="M-6 -30q6-8 12 0" fill="none" ${S} stroke-width=".6"/>
  <circle cx="0" cy="-18" r="8" fill="#f2ead8" ${S} stroke-width=".8"/>${[0,1,2,3,4,5,6,7,8,9,10,11].map(i=>{const a=i*Math.PI/6;return `<path d="M${(6.4*Math.sin(a)).toFixed(1)} ${(-18-6.4*Math.cos(a)).toFixed(1)}L${(7.3*Math.sin(a)).toFixed(1)} ${(-18-7.3*Math.cos(a)).toFixed(1)}" stroke="${K}" stroke-width=".5"/>`}).join('')}<path d="M0 -18l3.5 -3M0 -18v-5.5" stroke="${K}" stroke-width=".8" stroke-linecap="round"/><circle cx="0" cy="-18" r=".8" fill="${K}"/></g>`,
 diffuser:()=>`<g>${[-4,-1,2,5].map((x,i)=>`<path d="M${x*.5} -16L${x*2.2} ${-56+i%2*5}" stroke="#4a3626" stroke-width="1"/>`).join('')}<path d="M-9 -1q-3-8 2-14h14q5 6 2 14z" fill="url(#mdglass)" ${S}/><path d="M-8 -6q8 2 16 0v5h-16z" fill="#c9a55e" opacity=".45"/><rect x="-4" y="-19" width="8" height="4" fill="#141110" ${S} stroke-width=".7"/><rect x="-6" y="-11" width="12" height="5" fill="#e9e0cc" stroke="${K}" stroke-width=".5"/></g>`,
 terrarium:()=>`<g><ellipse cx="0" cy="-2" rx="14" ry="3" fill="#2e2622" ${S}/><path d="M-15 -5c0-12 6-20 15-20s15 8 15 20" fill="url(#mdglass)" ${S}/><path d="M-13 -5q13 -6 26 0z" fill="#4a3a2a"/><path d="M-12 -6q12 -5 24 0" fill="#5d7a3c" stroke="${K}" stroke-width=".5"/>
  ${[[-5,-14,-20],[0,-18,0],[5,-13,22]].map(([x,y,a])=>`<path d="M0 -7Q${x*.6} ${y*.6} ${x} ${y}" stroke="#4f6a3a" fill="none" stroke-width=".8"/>`+MD.ivyLeaf(x,y,.42,a,'#35603a')).join('')}<circle cx="6" cy="-8" r="1.6" fill="#b5a48a" stroke="${K}" stroke-width=".4"/><rect x="-2" y="-28" width="4" height="4" rx="1" fill="url(#mdbrass)" ${S} stroke-width=".6"/><path d="M-9 -20q2-4 5-5" stroke="#fff" stroke-opacity=".35" stroke-width="1.5" fill="none"/></g>`,
 /* Christmas: dried orange and cinnamon in a glass jar, with a bundle of cinnamon tied with red string */
 orangeJar:()=>`<g>${jar(28,44,orange(-3,-9,7)+orange(5,-17,7)+orange(-4,-25,6.5)+orange(4,-33,6.5)+anise(-6,-36,3.4),cork(28,44))}<rect x="-14" y="-40" width="28" height="2.4" fill="#8a1f2a"/>
  <g transform="translate(20 0)">${stick(-3,0,30,-4)+stick(1,0,32,2)+stick(4,0,27,9)}<path d="M-6 -12q5 3 11 0" stroke="#a3202a" stroke-width="1.6" fill="none"/><path d="M0 -11q-4 4-6 7M0 -11q3 4 6 6" stroke="#a3202a" stroke-width="1" fill="none"/></g>${anise(-20,-3,3.6)}</g>`,
 /* winter */
 snowglobe:()=>`<g><path d="M-14 0l2-8h24l2 8z" fill="url(#mdwood)" ${S}/><rect x="-12" y="-10" width="24" height="3" fill="url(#mdbrass)" ${S} stroke-width=".6"/><circle cx="0" cy="-25" r="15" fill="#1f2c40" fill-opacity=".55" ${S}/>
  <path d="M-11 -14q11-4 22 0" fill="#f3f1ea"/><path d="M0 -32l-6 11h12z" fill="#24402f" stroke="${K}" stroke-width=".5"/><path d="M0 -27l-7 10h14z" fill="#2d4d38" stroke="${K}" stroke-width=".5"/><rect x="-1" y="-17" width="2" height="2.5" fill="#5a3d22"/>
  ${[[-8,-32],[6,-35],[9,-24],[-9,-22],[2,-38],[-4,-27],[7,-30]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".9" fill="#fff"/>`).join('')}<path d="M-9 -33q3-5 8-6" stroke="#fff" stroke-opacity=".45" stroke-width="1.6" fill="none"/></g>`,
 cocoa:()=>`<g><path d="M-11 -1v-20h22v20q0 1-1 1h-20q-1 0-1-1z" fill="#8a1f2a" ${S}/><path d="M11 -17c8-1 8 11 0 10" stroke="#8a1f2a" stroke-width="3" fill="none"/><path d="M11 -17c8-1 8 11 0 10" ${S} fill="none" stroke-width=".6"/>
  ${[-11,-6,-1,4,9].map(x=>`<path d="M${x} -12l2.5 2.5l2.5-2.5" stroke="#f0e8d8" stroke-width=".9" fill="none"/>`).join('')}<ellipse cx="0" cy="-21" rx="11" ry="2.4" fill="#5a3422" ${S} stroke-width=".7"/><rect x="-6" y="-25" width="5" height="4" rx="1" fill="#f7f2ea" ${S} stroke-width=".5"/><rect x="1" y="-26" width="5" height="4" rx="1" fill="#f3e9f0" ${S} stroke-width=".5" transform="rotate(12 3 -24)"/>
  <path d="M-3 -30c-3-4 3-6 0-10M3 -31c-3-4 3-6 0-10" stroke="#e9e0cc" stroke-opacity=".5" stroke-width="1.2" fill="none" stroke-linecap="round"/></g>`,
 /* spring */
 tulips:()=>`<g>${[[-8,-56,-12,'#d98a9a'],[1,-62,0,'#f0e8d8'],[9,-52,14,'#c4553c']].map(([x,y,a,c])=>`<path d="M0 -18Q${x*.4} ${(y-18)/2} ${x} ${y+8}" stroke="#4f6a3a" stroke-width="1.4" fill="none"/><g transform="translate(${x} ${y}) rotate(${a})"><path d="M-5 0c0 7 2 10 5 10s5-3 5-10l-2.5 3l-2.5-4l-2.5 4z" fill="${c}" ${S} stroke-width=".7"/></g>`).join('')}
  <path d="M-3 -18c-8-8-10-20-6-28c2 10 6 18 6 28zM3 -18c7-6 10-16 8-24c-3 8-7 16-8 24z" fill="#5d7a3c" ${S} stroke-width=".6"/><path d="M-9 0c-3-6-1-14 3-18h12c4 4 6 12 3 18z" fill="#8fa3a8" ${S}/><path d="M-8 -9h16" stroke="#e9e0cc" stroke-width="1.2" stroke-dasharray="2 2"/></g>`,
 eggs:()=>`<g><path d="M-18 -8q18 12 36 0q-2 8-18 8t-18-8z" fill="#a07a4a" ${S}/>${[-11,-5,1,7,13].map(x=>`<path d="M${x} -2l3-6" stroke="#6b5540" stroke-width=".6"/>`).join('')}<ellipse cx="-8" cy="-11" rx="5" ry="6.5" fill="#cfe0dc" ${S} stroke-width=".7"/><ellipse cx="2" cy="-12" rx="5" ry="6.8" fill="#f0e8d8" ${S} stroke-width=".7"/><ellipse cx="10" cy="-10" rx="4.6" ry="6" fill="#e3c9b0" ${S} stroke-width=".7"/>${[[0,-14],[3,-10],[1,-16]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".5" fill="#6b5540"/>`).join('')}<path d="M-16 -10q-4-6 2-8M16 -9q5-5 0-9" stroke="#c9b48a" stroke-width=".7" fill="none"/></g>`,
 /* summer */
 shells:()=>`<g>${jar(24,30,`<path d="M-9 -3q9-6 18 0v-6q-9-5-18 0z" fill="#e9dcc0"/><path d="M-6 -10l3-6l3 6z" fill="#e8b8a8" stroke="${K}" stroke-width=".4"/><circle cx="4" cy="-12" r="3.5" fill="#f2ead8" stroke="${K}" stroke-width=".4"/><path d="M4 -12m-2 0a2 2 0 1 1 2 2" stroke="#b5a48a" stroke-width=".5" fill="none"/>`,cork(24,30))}<path d="M-12 -18q12 4 24 0" stroke="#6fa8a8" stroke-width="1.2" fill="none"/>
  <g transform="translate(17 0)"><path d="M-6 0c-2-8 2-12 6-12s8 4 6 12z" fill="#f0d6c8" ${S} stroke-width=".7"/>${[-3,0,3].map(x=>`<path d="M0 -12L${x*1.6} 0" stroke="#c9a08a" stroke-width=".5"/>`).join('')}</g></g>`,
 lemons:()=>`<g><path d="M-20 -12h40q-2 12-20 12t-20-12z" fill="#2c4236" ${S}/><path d="M-18 -8q18 5 36 0" stroke="#e9e0cc" stroke-width=".8" fill="none"/>${[[-9,-15],[4,-16],[12,-13],[-2,-21]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="7" ry="5.4" fill="${i==3?'#e8c24a':'#f2d86a'}" ${S} stroke-width=".7" transform="rotate(${i*25-20} ${x} ${y})"/><circle cx="${x+2}" cy="${y-2}" r="1.3" fill="#fff6c8" opacity=".6"/>`).join('')}${MD.ivyLeaf(-14,-19,.6,-60,'#4f6b45')}${MD.ivyLeaf(16,-19,.5,60,'#5d7a3c')}</g>`,
 /* autumn */
 pumpkins:()=>`<g>${[[-8,0,11,9,'#c4703a'],[10,0,8,7,'#e9e0cc']].map(([x,y,rx,ry,c])=>`<g transform="translate(${x} ${y})"><ellipse cx="0" cy="${-ry}" rx="${rx}" ry="${ry}" fill="${c}" ${S}/>${[-.5,0,.5].map(k=>`<path d="M${rx*k} ${-ry*2+1}Q${rx*k*1.6} ${-ry} ${rx*k} -.5" stroke="${K}" stroke-opacity=".45" stroke-width=".6" fill="none"/>`).join('')}<path d="M0 ${-ry*2+1}q1-4 3-5" stroke="#5a4430" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`).join('')}${MD.ivyLeaf(-1,-17,.55,40,'#b5641f')}</g>`,
 spiceCandle:()=>`<g>${flame(0,-28,.9)}<path d="M0 -28v-2" stroke="${K}" stroke-width=".8"/><path d="M-11 0v-26h22v26z" fill="url(#mdglass)" ${S}/><rect x="-10" y="-22" width="20" height="21" fill="#c48a5a" opacity=".85"/><rect x="-8" y="-17" width="16" height="9" fill="#e9e0cc" stroke="${K}" stroke-width=".5"/><path d="M-5 -13.5h10M-4 -11h8" stroke="#6b5540" stroke-width=".7"/>${MD.ivyLeaf(13,-2,.55,70,'#b5641f')}${MD.ivyLeaf(-14,-1,.5,-80,'#8a5a36')}</g>`
 });
 Object.assign(MDBOX,{jewelDish:[-22,-16,44,16],matchJar:[-13,-36,26,36],clock:[-15,-38,30,38],diffuser:[-14,-60,28,60],terrarium:[-17,-30,34,30],orangeJar:[-26,-52,58,52],snowglobe:[-16,-42,32,42],cocoa:[-13,-42,34,42],tulips:[-16,-66,34,66],eggs:[-20,-20,40,20],shells:[-14,-36,38,36],lemons:[-22,-28,44,28],pumpkins:[-20,-24,40,24],spiceCandle:[-17,-44,34,44]});
 /* every object appears once per shelf; the season's pieces are always among them */
 MD.SEASONAL={christmas:['orangeJar','xtree'],winter:['snowglobe','cocoa'],spring:['tulips','eggs'],summer:['shells','lemons'],autumn:['pumpkins','spiceCandle']};
}
function mdSvg(k){const b=MDBOX[k],s=MDPLANTS.includes(k)||k==='xtree'?1.05:b[3]<56?1.3:.95;return `<svg class="dec md" width="${(b[2]*s).toFixed(0)}" height="${(b[3]*s).toFixed(0)}" viewBox="${b.join(' ')}" aria-hidden="true">${MD.P[k]()}</svg>`}
function moodyDecor(){const xmas=curSeason()==='christmas';
 const cells=[...document.querySelectorAll('#shelves > .cell')].filter(c=>!c.querySelector('.bk')&&c.querySelector('svg.dec')&&!c.querySelector('svg.dec.frame'));
 const recent=[],seas=[...(MD.SEASONAL[curSeason()]||[])],used=new Set();cells.forEach((c,j)=>{if(j%5===2){c.remove();return}
  let p=c.previousElementSibling;while(p&&!p.querySelector('.bk'))p=p.previousElementSibling;const bk=p&&p.querySelector('.bk');const g=(bk&&(bk.className.match(/\bg-(\w+)/)||[])[1])||'cls';
  const h=hash('md'+j+(bk?bk.dataset.id:''));let k;
  const plant=()=>{const ok=MDPLANTS.filter(x=>!recent.includes(x));return ok[(h>>>4)%ok.length]};
  const obj=()=>{if(seas.length&&(h%3===0||j>cells.length*.6)){const s=seas.shift();if(!used.has(s))return s}
   const free=L=>L.filter(x=>!used.has(x)&&MDBOX[x]);let A=free(MDBY[g]||MDBY.cls);if(!A.length)A=free(Object.values(MDBY).flat());return A.length?A[(h>>>8)%A.length]:null};
  if(h%9<5)k=plant();else k=obj()||plant();if(!MDPLANTS.includes(k))used.add(k);recent.push(k);if(recent.length>5)recent.shift();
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
{const iv0=ivy;ivy=function(){if(!isMoody())return iv0();const host=$('#ivy');const cs=$('.case');if(!host||!cs)return;
  /* the vine climbs the bookcase's side frame: big leaves reach out over the wall, small ones tuck over the frame, never over the books */
  const H=Math.max(200,cs.clientHeight-70);const D=yearDays();const n=D.length;const FX=13;
  const sp=n?Math.min(17,(H-40)/n):17;const end=n?Math.min(H,26+n*sp):40;const X=y=>FX+1.6*Math.sin(y/23)+.8*Math.sin(y/7);
  let stem=`M${X(0).toFixed(1)} 0`;for(let y=8;y<=end;y+=8)stem+=` Q${(X(y-4)+.8).toFixed(1)} ${y-4} ${X(y).toFixed(1)} ${y}`;
  let g=`<path d="${stem}" stroke="#2a2014" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="${stem}" stroke="#5e4a32" stroke-width=".6" fill="none" opacity=".75"/>`;
  for(let y=10;y<end-8;y+=19){const x=X(y);g+=`<path d="M${x.toFixed(1)} ${y}q1.6 1.5 2.8 1.2M${x.toFixed(1)} ${y+1.5}q1 2.4 2.2 2.8" stroke="#6b5540" stroke-width=".45" fill="none"/>`}
  const tp=X(end);g+=`<path d="M${tp.toFixed(1)} ${end}q-2.5 5 0 8q2.5 2 1.2-1" stroke="#4f6a3a" stroke-width=".8" fill="none" stroke-linecap="round"/>`+MD.ivyLeaf(tp-3,end+3,.4,-140,'#6a9358')+MD.ivyLeaf(tp+1.5,end+5,.3,150,'#7aa366');
  const fin=new Set(state.books.filter(b=>b.st==='read'&&b.fd).map(b=>b.fd));const C=['#1b3220','#203a24','#284a2c','#2f5532','#35603a','#1f3a2a'];
  let lastM='';D.forEach((d,i)=>{const y=14+i*sp;const x=X(y);const m=d.slice(5,7);const newest=i===n-1;const hv=hash('iv'+d);
   const out=i%3!==1;/* two of every three leaves reach out over the wall, one tucks onto the frame */
   const s=out?(newest?.92:.68+(hv%24)/100):.42+(hv%10)/100,pl=out?3+(hv>>>3)%3:1.5,px=x-(out?pl:-pl),py=y-1-(hv>>>5)%3;
   const ang=out?-(55+hash('ia'+d)%45):(70+hash('ia'+d)%40);
   g+=`<path d="M${x.toFixed(1)} ${y.toFixed(1)}L${px.toFixed(1)} ${py.toFixed(1)}" stroke="#3d3020" stroke-width=".8"/>`+MD.ivyLeaf(px,py,s,ang,newest?'#4a7a48':C[hash('ic'+d)%C.length]);
   if(m!==lastM){lastM=m;g+=`<text transform="translate(6 ${(y+2).toFixed(1)}) rotate(-90)" text-anchor="end" font-family="Georgia,serif" font-style="italic" font-size="9" fill="#cdbf9f" opacity=".85">${MN[+m-1]}</text>`}
   if(fin.has(d))g+=`<g transform="translate(${(x-9).toFixed(1)} ${(y+6).toFixed(1)}) scale(.8)">${[0,1,2,3,4].map(k=>{const a=k*Math.PI*2/5;return `<circle r="1.7" cx="${(2.6*Math.cos(a)).toFixed(1)}" cy="${(2.6*Math.sin(a)).toFixed(1)}" fill="#e9e0cc"/>`}).join('')}<circle r="1.3" fill="#c9a55e"/></g>`});
  if(!n)g+=MD.ivyLeaf(X(14)-3,13,.7,-70,'#284a2c')+MD.ivyLeaf(X(26)+1.5,25,.42,95,'#203a24');
  host.innerHTML=`<svg width="44" height="${end+14}" viewBox="0 0 44 ${end+14}" style="overflow:visible" aria-hidden="true">${g}</svg>`}}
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
