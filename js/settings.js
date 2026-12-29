/* ===== Settings: everything that used to sit under the bookcase lives behind one button at the top right =====
   The original buttons and menus are moved, not copied, so they keep working as before.
   To add a setting later: SETTINGS.add('look'|'shelf'|'backup', element) */
{const q=s=>document.querySelector(s),head=q('header.band'),foot=q('.foot');
 if(head&&foot){
 {const old=q('.sprig');if(old)old.remove()}
 const btn=document.createElement('button');btn.type='button';btn.id='setbtn';btn.className='setbtn';btn.setAttribute('aria-label','Settings');btn.setAttribute('aria-haspopup','dialog');
 btn.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M10.4 3h3.2l.5 2.6 1.9 1.1 2.5-.9 1.6 2.8-2 1.7v2.200l2 1.700-1.600 2.800-2.500-.900-1.900 1.100-.500 2.600h-3.200l-.500-2.600L8 16.100l-2.500.900-1.600-2.800 2-1.700v-2.200l-2-1.700 1.600-2.800 2.500.900 1.900-1.100z" transform="translate(0 .600)"/><circle cx="12" cy="12" r="2.900"/></svg>';
 head.appendChild(btn);
 const wsk=!!(window.SHELF&&window.SHELF.cabinet),sh=document.createElement('div');sh.className='sheet';sh.id='setsheet';sh.hidden=true;
 const I=p=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
 const MEAN=[['Ribbon','Still to read','<path d="M8 3h8v17l-4-3.500L8 20z"/>'],['Tilted book','You are reading it now','<path d="M9 4l6 1.500-3.800 15-6-1.500zM19 5v15"/>'],['Gold star','Bought','<path d="M12 3l2.500 6.500L21 12l-6.500 2.500L12 21l-2.500-6.500L3 12l6.500-2.500z"/>'],['Gold edges','A paper copy','<path d="M6 4h12v16H6zM6 7.500h12M6 16.500h12"/>'],['Ivy','A leaf for every day you read, a flower for every book you finish','<path d="M12 21C11 14 12 8 15 3M12.500 13C8 13 6 11 5.500 8c4 0 6.500 1.500 7 5M13 9.500c3.500.500 5.500-.500 6.500-3-3.500-.500-5.500.500-6.500 3"/>'],['The dragon','Tap to wake it','<path d="M12 21c-4 0-6.500-2.500-6.500-6 0-4 4-5.500 4.500-11 4 2 5 5 4.500 7.500 1-.500 1.500-1.500 1.500-2.500 2 2 2.500 4 2.500 6 0 3.500-2.500 6-6.500 6z"/>']];
 if(wsk)MEAN.push(['The decanter','Tap for the whisky cabinet','<path d="M10 3h4v5l3 4v9H7v-9l3-4zM7 15h10"/>']);
 sh.innerHTML=`<div class="panel setp" role="dialog" aria-modal="true" aria-labelledby="seth"><button class="close" id="setx" type="button" aria-label="Close">\u00d7</button><h2 id="seth">Settings</h2>
 <h3>Look</h3><div class="setg" data-g="look"></div>
 <h3>My shelf</h3><div class="setg" data-g="shelf"></div>
 <h3>Backup</h3><div class="setg" data-g="backup"></div>
 <details class="setg setm"><summary>What the shelf details mean</summary><ul>${MEAN.map(([a,b,p])=>`<li>${I(p)}<span><b>${a}</b>${b}</span></li>`).join('')}</ul></details>
 <p class="setv"></p></div>`;
 const main=q('#sheet');main.parentNode.insertBefore(sh,main);/* cards opened from here lie on top, and closing them comes back to the settings */
 const G=k=>sh.querySelector(`[data-g=${k}]`),V=sh.querySelector('.setv');
 const pick=(sel,label)=>{const s=q(sel);if(!s)return;const l=document.createElement('label');l.className='setr';l.innerHTML=`<span>${label}</span>`;l.appendChild(s);G('look').appendChild(l)};
 pick('#shelflook','Shelf look');pick('#season','Season');
 const mv=(id,g,label)=>{const b=q(id);if(b){b.textContent=label;G(g).appendChild(b)}};
 mv('#frames','look','Picture frames');
 const T=q('.bktools');mv('#bkup','backup','Save a backup');mv('#rest','backup','Restore a backup');
 for(const [id,l] of [['#nm','Your name on the shelf'],['#mnames','Names of the animals']]){const b=q(id);if(b)b.textContent=l}
 const bi=q('#bkinfo');if(bi){const p=document.createElement('p');p.className='setr setnote';p.appendChild(bi);G('backup').prepend(p)}
 G('shelf').appendChild(T);const av=q('.appver');if(av)V.appendChild(av);const sv=q('#save');if(sv)V.appendChild(sv);
 foot.replaceChildren();foot.setAttribute('aria-hidden','true');
 window.SETTINGS={add:(g,el)=>(G(g)||G('shelf')).appendChild(el)};
 const st=()=>history.state&&history.state.bs;if(st()==='set')try{history.replaceState(null,'')}catch(e){}
 const hide=()=>{if(sh.hidden)return;sh.hidden=true;document.body.style.overflow='';btn.focus({preventScroll:true})};
 const show=()=>{sh.hidden=false;sh.firstElementChild.scrollTop=0;document.body.style.overflow='hidden';try{history.pushState({bs:'set'},'')}catch(e){}q('#setx').focus({preventScroll:true})};
 const close=()=>{hide();if(st()==='set')try{history.back()}catch(e){}};
 btn.onclick=show;q('#setx').onclick=close;sh.addEventListener('click',e=>{if(e.target===sh)close()});
 addEventListener('popstate',()=>{if(st()!=='set')hide()});
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!sh.hidden&&main.hidden&&!q('.rcov'))close()});
 {const s0=shut;shut=function(){s0.apply(this,arguments);if(!sh.hidden)document.body.style.overflow='hidden'}}
 const css=document.createElement('style');css.textContent=`
html .sheet{z-index:8}
/* books lying down never get longer than the shelf, also when zoomed in */
.t-moody #shelves .cell.stack{max-width:calc(100% - 8px)}.t-moody #shelves .bk.flat.m{max-width:100%}
html:has(#setsheet:not([hidden])) body{overflow:hidden!important}.setp{overscroll-behavior:contain}
/* on a phone the soft blur behind the clock reaches about 40px below it, so the title starts under that */
header.band{position:relative;--ht:max(20px,min(50px,env(safe-area-inset-top,0px)));padding-top:var(--ht)}header.band h1{margin-right:50px}
.setbtn{position:absolute;top:calc(var(--ht) - 6px);right:max(4vw,16px,env(safe-area-inset-right,0px));width:44px;height:44px;border-radius:50%;border:1.5px solid var(--line);background:var(--card);color:var(--ink);display:grid;place-items:center;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
.setbtn svg{width:23px;height:23px;transition:transform .4s}.setbtn:active svg{transform:rotate(45deg)}.setbtn:focus-visible{outline:3px solid var(--ochre);outline-offset:2px}
html[data-skin=acad] .setbtn{border-radius:8px;border-color:#8a6a3f}html[data-skin=pop] .setbtn{border-width:2.5px;box-shadow:2px 2px 0 #26233a}
.setp h3{margin:18px 4px 7px;font-size:14px;font-weight:700;color:var(--soft)}.setp h2+h3{margin-top:12px}
.setg{background:var(--card2);border:1px solid var(--line);border-radius:14px;overflow:hidden}html[data-skin=acad] .setg{border-radius:5px}
.setg .bktools{display:block;font-size:0}.setg .mnsep{display:none}
.setg .setr,.setg button.lnk{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;min-height:50px;margin:0;padding:4px 14px;font-size:16px;font-weight:600;color:var(--ink);text-align:left;text-decoration:none;border-top:1px solid var(--line)}
.setg>:first-child:not(.bktools),.setg .bktools>button:first-child{border-top:0}
.setg button.lnk::after{content:'';flex:none;width:8px;height:8px;border:solid var(--soft);border-width:2px 2px 0 0;transform:rotate(45deg);margin-right:3px}
.setg button.lnk:active{background:var(--chip)}.setg button.lnk:focus-visible{outline:3px solid var(--ochre);outline-offset:-3px}
.setg select{min-width:0;max-width:62%;font-weight:600}.setg .setnote{min-height:42px;font-weight:500;font-size:15px}.setg .setnote #bkinfo{color:var(--soft)}
.setm{margin-top:18px}.setm summary{padding:13px 14px;font-weight:600;cursor:pointer;min-height:50px}.setm ul{list-style:none;margin:0;padding:0 14px 10px}
.setm li{display:flex;gap:12px;padding:8px 0;border-top:1px solid var(--line);font-size:15px;line-height:1.35}.setm li svg{flex:none;width:24px;height:24px;color:var(--ochre)}.setm b{display:block}
.setv{display:flex;justify-content:space-between;gap:12px;margin:16px 4px 0;font-size:13px;color:var(--soft)}.setv .appver{margin:0;opacity:1;font-size:13px}`;document.head.appendChild(css)}}

/* ---- the ivy grows out of a little pot on the left corner of the bookcase, next to the whisky ---- */
window.IVYPOT=x0=>{const m=(window.render&&render._m)||'m',L=MD.ivyLeaf,K='#0c0907',S=`stroke="${K}" stroke-width="1.2" stroke-linejoin="round"`;
 const [b,r,o,band]={m:['#2f4a3e','#3d5d4e','#c9a55e','M-9.6 -13q9.6 4 19.2 0'],a:['#5a1f26','#70303a','#c9a55e','M-9.6 -13q9.6 4 19.2 0'],c:['#c47b52','#d59068','#f6ecd6','M-9.4 -13l3.1 4 3.1-4 3.2 4 3.2-4 3.1 4 3.1-4'],d:['#d9962f','#e6ab4c','#1f4a4b','M-9.6 -14.500h19.2M-8.8 -8.500h17.6'],p:['#3f5fb5','#5b7bd0','#f7c948','M-7 -12.500h.01M0 -12.500h.01M7 -12.500h.01M-3.500 -7h.01M3.500 -7h.01']}[m]||[];
 const C=['#203a24','#2f5532','#35603a','#4a7a48'],x=30,y=-33;
 return `<g class="ivypot"><path d="M${x-2} ${y-20}C${x-6} ${y-33} ${x0+1} ${y-34} ${x0-.5} ${y-17}C${x0-2} ${y-6} ${x0+1} ${y+16} ${x0} 1" stroke="#2a2014" stroke-width="2.2" fill="none" stroke-linecap="round"/>
 <path d="M${x+2} ${y-20}q5 -13 11 -13M${x} ${y-20}q-1 -14 4 -21" stroke="#4a3b28" stroke-width="1.2" fill="none"/>
 ${[[x-9,y-27,.62,-50,1],[x-1,y-33,.66,-14,2],[x+4,y-40,.6,12,3],[x+8,y-29,.6,38,0],[x+13,y-32,.55,70,2],[x+1,y-24,.62,4,1],[x-6,y-22,.5,-80,0],[x+9,y-21,.5,95,3]].map(([a,c,s,g,i])=>L(a,c,s,g,C[i])).join('')}
 <g transform="translate(${x} ${y})"><path d="M-12 0h24l-1.500 -3h-21z" fill="${r}" ${S}/><path d="M-10.500 -18h21l-3 16h-15z" fill="${b}" ${S}/><path d="M5 -17h4.500l-2.600 14h-3.400z" fill="#000" opacity=".18"/><path d="${band}" stroke="${o}" stroke-width="${m==='p'?3:1.5}" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="-12.500" y="-22" width="25" height="5.500" rx="1.500" fill="${r}" ${S}/><path d="M-10 -20h8" stroke="#fff" stroke-opacity=".35" stroke-width="1.1" stroke-linecap="round"/></g>
 ${[[x0-2,y-10,.55,-70,1],[x0+2,y+3,.42,80,2],[x0-2,y+12,.62,-85,0],[x0+1.5,y+22,.4,95,3]].map(([a,c,s,g,i])=>L(a,c,s,g,C[i])).join('')}</g>`};
{const st=document.createElement('style');st.textContent='@media(max-width:600px){.cabinet{left:36px!important}}';document.head.appendChild(st);try{ivy()}catch(e){}}
