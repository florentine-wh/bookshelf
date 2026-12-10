const DECANTER=`<svg viewBox="0 0 120 96" width="120" height="96" aria-hidden="true"><defs><linearGradient id="wk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d8902e"/><stop offset="1" stop-color="#8a4a16"/></linearGradient></defs>
 <path d="M30 14h14v8l2 4c12 6 18 18 18 34 0 20-10 32-26 32S12 80 12 60c0-16 6-28 18-34l0-4z" fill="#e8f0ea" fill-opacity=".1" stroke="#efe6cf" stroke-opacity=".7" stroke-width="2"/>
 <path d="M14 58c4-4 44-4 48 0 0 18-10 30-24 30S14 76 14 58z" fill="url(#wk)" opacity=".92"/><path d="M20 62c10 2 26 2 36 0" stroke="#f2c070" stroke-width="1.4" opacity=".7"/>
 <path d="M22 46l8 10M54 46l-8 10M38 40v14M18 70h40M24 82l28 0" stroke="#efe6cf" stroke-opacity=".35" stroke-width="1.4"/>
 <path d="M28 4h18v10H28z" fill="#e8f0ea" fill-opacity=".18" stroke="#efe6cf" stroke-opacity=".7" stroke-width="2"/><circle cx="37" cy="4" r="6" fill="#e8f0ea" fill-opacity=".2" stroke="#efe6cf" stroke-opacity=".7" stroke-width="2"/>
 <path d="M18 40c2-6 6-10 10-12" stroke="#fff" stroke-opacity=".45" stroke-width="2.4" fill="none" stroke-linecap="round"/>
 <path d="M72 62h36l-3 30H75z" fill="#e8f0ea" fill-opacity=".1" stroke="#efe6cf" stroke-opacity=".7" stroke-width="2"/><path d="M74 76h32l-1.6 14H75.6z" fill="url(#wk)" opacity=".9"/>
 <path d="M80 78h6v6h-6zM92 79h6v6h-6z" fill="#dfeef2" fill-opacity=".55" stroke="#fff" stroke-opacity=".5"/><path d="M76 68h28" stroke="#efe6cf" stroke-opacity=".3" stroke-width="1.4"/>
 <path d="M4 94h112" stroke="#6e5439" stroke-width="3"/></svg>`;
const REG=['Speyside','Highland','Islay','Lowland','Campbeltown','Islands','Irish','Bourbon & American','Japanese','Other'];
const WHO=['Florentine','Nathan'];
let wf='all';
const stars=(n)=>n?'★'.repeat(n)+'☆'.repeat(5-n):'';
function whiskyList(){const W=state.wh||[];const own=W.filter(w=>w.own).length,tried=W.filter(w=>w.rf||w.rn).length,want=W.filter(w=>w.want).length;
 const F={all:'All',own:'In the cabinet',tried:'Tried',want:'Want to try'};
 const L=W.filter(w=>wf==='all'||(wf==='own'&&w.own)||(wf==='tried'&&(w.rf||w.rn))||(wf==='want'&&w.want)).sort((a,b)=>a.n.localeCompare(b.n));
 open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>Our whisky cabinet</h2>
 <p class="fmsg">${own} bottle${own===1?'':'s'} in the cabinet · ${tried} tried · ${want} on the wishlist</p>
 <div class="row wfil">${Object.entries(F).map(([k,l])=>`<button class="chip" data-wf="${k}" aria-pressed="${wf===k}">${l}</button>`).join('')}</div>
 <div class="wlist">${L.length?L.map(w=>`<button class="wrow" data-wid="${esc(w.id)}"><span class="wn">${esc(w.n)}${w.age?` <i>${esc(w.age)}</i>`:''}</span><span class="wm">${esc([w.d,w.r].filter(Boolean).join(' · '))}</span>
  <span class="wt">${w.own?`<span class="wtag own">In the cabinet${w.lvl!=null?` · ${w.lvl}% left`:''}</span>`:''}${w.want?'<span class="wtag">Want to try</span>':''}${w.rf?`<span class="wtag">${WHO[0]} ${stars(w.rf)}</span>`:''}${w.rn?`<span class="wtag">${WHO[1]} ${stars(w.rn)}</span>`:''}</span></button>`).join('')
  :`<p class="fmsg">${W.length?'Nothing here with this filter.':'No whiskies yet. Add your first bottle, or send me your list in the chat and I\'ll fill the cabinet for you.'}</p>`}</div>
 <div class="row"><button class="btn pri" data-wadd="1">+ Add a whisky</button></div>`,'')}
function whiskyForm(w){const nw=!w;w=w||{};const rate=(k)=>`<div class="whr" role="radiogroup" aria-label="Rating">${[0,1,2,3,4,5].map(i=>`<input type="radio" name="${k}" id="${k}${i}" value="${i}"${(w[k]||0)===i?' checked':''}><label for="${k}${i}">${i?'★'.repeat(i):'Not tried'}</label>`).join('')}</div>`;
 open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>${nw?'Add a whisky':'Edit whisky'}</h2><form class="form" id="wform" data-wid="${esc(w.id||'')}">
 <label>Whisky<div class="findrow"><input id="w-n" required autocomplete="off" value="${esc(w.n||'')}" placeholder="e.g. Lagavulin 16"><button class="btn" type="button" id="wlook" hidden>Look it up</button></div></label><p class="fmsg" id="wmsg" hidden></p>
 <div class="two"><label>Distillery<input id="w-d" autocomplete="off" value="${esc(w.d||'')}"></label><label>Age or style<input id="w-age" autocomplete="off" value="${esc(w.age||'')}" placeholder="16 yo, cask strength"></label></div>
 <label>Region<select id="w-r"><option value="">Choose…</option>${REG.map(r=>`<option${r===w.r?' selected':''}>${r}</option>`).join('')}</select></label>
 <label class="chk"><input type="checkbox" id="w-own"${w.own?' checked':''}> We have a bottle</label>
 <label>How full is it? <b id="w-lvl-l">${w.lvl??100}%</b><input type="range" id="w-lvl" min="0" max="100" step="5" value="${w.lvl??100}"></label>
 <label class="chk"><input type="checkbox" id="w-want"${w.want?' checked':''}> On our wishlist</label>
 <label>${WHO[0]}'s rating</label>${rate('rf')}<label>${WHO[1]}'s rating</label>${rate('rn')}
 <label>Tasting notes<textarea id="w-nt" placeholder="Smoky, sea salt, a dram for winter nights…">${esc(w.nt||'')}</textarea></label>
 <div class="row"><button class="btn pri" type="submit">Save</button><button class="btn" type="button" data-wback="1">Back to the list</button>${nw?'':'<button class="btn danger" type="button" data-wdel="1">Remove</button>'}</div></form>`,'');
 $('#w-lvl').oninput=e=>{$('#w-lvl-l').textContent=e.target.value+'%'};
 (async()=>{const s=await window.claude?.use?.('sample')?.catch?.(()=>null);const b=$('#wlook');if(!s||!b)return;b.hidden=false;b.onclick=async()=>{const q=$('#w-n').value.trim();if(!q)return;const m=$('#wmsg');m.hidden=false;m.textContent='Looking it up…';
  try{const r=await s.json(`Someone is logging a whisky in their home collection. They typed: "${q.replace(/"/g,"'")}". Reply with only a JSON object like {"name":"Lagavulin 16","distillery":"Lagavulin","age":"16 yo","region":"Islay","notes":"short tasting notes, 8 words max"}. region must be one of: ${REG.join(', ')}. If you do not recognise it, use their words for name and leave the other fields "".`,{modelTier:'quick'});
   if(!$('#wform'))return;if(r&&r.name){$('#w-n').value=r.name;if(r.distillery)$('#w-d').value=r.distillery;if(r.age)$('#w-age').value=r.age;if(REG.includes(r.region))$('#w-r').value=r.region;if(r.notes&&!$('#w-nt').value)$('#w-nt').value=r.notes;m.textContent='Filled in. Check it looks right.'}else m.textContent="Couldn't find that one. Fill it in by hand."}
  catch(e){if($('#wmsg'))$('#wmsg').textContent=e&&e.code==='not_granted'?'Lookup is switched off.':"Couldn't look that up just now."}}})()}
function saveWhisky(form){const v=id=>($('#'+id)?.value||'').trim();const n=v('w-n');if(!n)return;state.wh=state.wh||[];let w=state.wh.find(x=>x.id===form.dataset.wid);
 if(!w){w={id:'w'+Date.now().toString(36)};state.wh.push(w)}w.n=n;const set=(k,val)=>{if(val)w[k]=val;else delete w[k]};set('d',v('w-d'));set('age',v('w-age'));set('r',v('w-r'));set('nt',v('w-nt'));
 w.own=$('#w-own').checked;if(w.own)w.lvl=+v('w-lvl');else delete w.lvl;if(!w.own)delete w.own;w.want=$('#w-want').checked;if(!w.want)delete w.want;
 const rv=k=>+(document.querySelector(`input[name=${k}]:checked`)?.value||0);set('rf',rv('rf'));set('rn',rv('rn'));persist();whiskyList()}


