/* ===== Settings: everything that used to sit under the bookcase lives behind one button at the top right =====
   The original buttons and menus are moved, not copied, so they keep working as before.
   To add a setting later: SETTINGS.add('look'|'shelf'|'backup', element) */
{const q=s=>document.querySelector(s),head=q('header.band'),foot=q('.foot');
 if(head&&foot){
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
html:has(#setsheet:not([hidden])) body{overflow:hidden!important}.setp{overscroll-behavior:contain}
header.band{position:relative}header.band h1{margin-right:46px}
.setbtn{position:absolute;top:10px;right:max(4vw,16px,env(safe-area-inset-right,0px));width:44px;height:44px;border-radius:50%;border:1.5px solid var(--line);background:var(--card);color:var(--ink);display:grid;place-items:center;padding:0;cursor:pointer;-webkit-tap-highlight-color:transparent}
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
