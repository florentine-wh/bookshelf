function backup(){const blob=new Blob([JSON.stringify(state,null,1)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`bookshelf-backup-${today()}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},2000);state.lastBackup=today();try{localStorage.setItem(SKEY,JSON.stringify(state))}catch(e){}}
function restoreForm(){open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>Restore a backup</h2><p class="fmsg">Choose a backup file you saved earlier. It replaces what's on this shelf now.</p><label class="btn pri snap">Choose backup file<input type="file" id="rfile" accept="application/json,.json" hidden></label><p class="fmsg" id="rmsg"></p>`);
 $('#rfile').onchange=async e=>{const f=e.target.files?.[0];if(!f)return;try{const d=JSON.parse(await f.text());if(!d||!Array.isArray(d.books))throw 0;state=d;if(!CABINET)delete state.wh;state.rev=(state.rev||0)+1;persist();$('#rmsg').textContent=`Restored ${state.books.length} books.`;setTimeout(shut,1200)}catch(err){$('#rmsg').textContent="That file doesn't look like a bookshelf backup."}}}
function nameForm(first){open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>${first?'Welcome to your bookshelf':'Your name'}</h2>${first?'<p class="fmsg">Whose bookshelf is this? Then log your first book, or fill it from your Kindle library with "Sync from Amazon".</p>':''}<form class="form" id="nf"><label>Your first name<input id="n-n" autocomplete="given-name" value="${esc(state.owner||'')}"></label><button class="btn pri" type="submit">${first?'Open my bookshelf':'Save'}</button>${first?'<button class="btn" type="button" data-restore="1">I have a backup to restore</button>':''}</form>`);setTimeout(()=>$('#n-n')?.focus(),60)}
function setTitle(){const n=(state.owner||'').trim();const t=n?`${n}'s Bookshelf`:'My Bookshelf';$('#title').textContent=t;document.title=t}
function list(){let L=state.books.filter(b=>{if(ui.s==='want'){if(b.st!=='want')return false}else if(b.st==='want')return false;if(ui.fm&&(b.fm||'kindle')!==ui.fm)return false;if(ui.s==='read'&&b.st!=='read')return false;if(ui.s==='unread'&&!isUnread(b))return false;if(ui.s==='reading'&&b.st!=='reading')return false;if(ui.v&&b.v!==ui.v)return false;if(ui.src&&b.src!==ui.src)return false;
 if(ui.q){const q=ui.q.toLowerCase();return (b.t+' '+(b.f||'')+' '+(b.a2||b.a)+' '+(b.s||'')+' '+(b.nt||'')).toLowerCase().includes(q)}return true});
 const c=(x,y)=>x.localeCompare(y,'en',{sensitivity:'base'});const ser=b=>(b.s||'~')+String(b.n||0).padStart(3,'0');
 const by={author:(x,y)=>c(sur(x.a),sur(y.a))||c(x.a,y.a)||c(ser(x),ser(y))||c(x.t,y.t),title:(x,y)=>c(x.t.replace(/^(the|a) /i,''),y.t.replace(/^(the|a) /i,'')),series:(x,y)=>c(ser(x),ser(y))||c(x.t,y.t),vibe:(x,y)=>VIBES.indexOf(x.v)-VIBES.indexOf(y.v)||c(sur(x.a),sur(y.a)),recent:(x,y)=>(y.o||0)-(x.o||0)};
 L.sort(by[ui.sort]);const sk=b=>b.s?b.s.toLowerCase()+'|'+b.a.toLowerCase():null;const grp=new Map();for(const b of L){const k=sk(b);if(k){if(!grp.has(k))grp.set(k,[]);grp.get(k).push(b)}}
 for(const g of grp.values())g.sort((x,y)=>(parseFloat(x.n)||999)-(parseFloat(y.n)||999)||c(x.t,y.t));
 const out=[],done=new Set();for(const b of L){const k=sk(b);if(!k){out.push(b);continue}if(done.has(k))continue;done.add(k);out.push(...grp.get(k))}return out}
let nextOff=0;
const isPaper=b=>b.fm&&b.fm!=='kindle'&&b.fm!=='audio';
function yearCount(yr){yr=String(yr);const kb=state.kb&&String(state.kb.y)===yr?state.kb:null;
 const here=state.books.filter(b=>b.st==='read'&&(b.fd||'').startsWith(yr)&&(!kb||isPaper(b)||b.fd>kb.asOf)).length;return {total:(kb?kb.n:0)+here,kindle:kb?kb.n:0,here}}
function ring(n,g){const r=30,c=2*Math.PI*r,f=g?Math.min(1,n/g):0;return `<svg width="76" height="76" viewBox="0 0 76 76" aria-hidden="true"><circle cx="38" cy="38" r="${r}" fill="none" stroke="var(--chip)" stroke-width="9"/><circle cx="38" cy="38" r="${r}" fill="none" stroke="var(--rose)" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c*f} ${c}" transform="rotate(-90 38 38)"/><text x="38" y="44" text-anchor="middle" font-family="Caprasimo,serif" font-size="19" fill="var(--ink)">${n}</text></svg>`}
function upNext(){const U=state.books.filter(isUnread);if(!U.length)return null;
 const readIn={};for(const b of state.books)if(b.st==='read'&&b.s&&b.n)readIn[b.s+'|'+b.a]=Math.max(readIn[b.s+'|'+b.a]||0,+b.n);
 const cont=U.filter(b=>b.s&&b.n&&readIn[b.s+'|'+b.a]===+b.n-1);const pool=cont.length?cont:U;
 const day=hash(today());return pool[(day+nextOff)%pool.length]}
function renderNow(){const R=state.books.filter(b=>b.st==='reading').sort((x,y)=>(y.sd||'').localeCompare(x.sd||''));const t=today();const did=(state.days||[]).includes(t);
 const show=R.slice(0,4);
 $('#now').innerHTML=`<div class="bhead"><h2>On my nightstand</h2><button class="dayb" id="dayb" type="button" aria-pressed="${did}">${did?'Read today ✓':'I read today'}</button></div>
 <div class="scene">${scene(!R.length)}<button class="cow" id="cowb" type="button" aria-label="Start a cosy reading session">${COW}</button><div class="tbooks">${show.map(face).join('')}${R.length>4?`<span class="facemore">+${R.length-4}</span>`:''}</div></div>`+
 (R.length?`<div class="reads">${R.map(b=>{const pc=b.pc||0;return `<div class="rrow"><div><h3>${esc(b.t)}</h3><p>${esc(b.a2||b.a)}${b.sd?' · since '+esc(nice(b.sd)):''}</p></div><button class="btn ${pc>=100?'pri':''}" data-done="${esc(b.id)}">Finished</button>
 <label class="prog"><span><b data-pcl="${esc(b.id)}">${esc(progLabel(b,pc))}</b></span><input type="range" min="0" max="100" step="1" value="${pc}" data-pc="${esc(b.id)}" aria-label="How far through ${esc(b.t)}"></label></div>`}).join('')}</div>`
 :`<p class="nowempty">The cat has the table to herself. Tap a book with a ribbon and choose "Reading now", or start the pick under "Up next".</p>`);
 const yr=String(new Date().getFullYear()),mo=t.slice(0,7);const yc=yearCount(yr),fy=yc.total,fm=state.books.filter(b=>b.st==='read'&&(b.fd||'').startsWith(mo)).length;const g=state.goal||0;const nd=yearDays().length;
 $('#goal').innerHTML=`<span class="tl">${yr} goal</span>${ring(fy,g)}<span class="ts">${g?`of ${g} books${fy>=g?' · done!':''}`:'Tap to set a goal'}</span><span class="ts">${yc.kindle?`${yc.kindle} on Kindle + ${yc.here} here`:`${fm} this month`}</span><span class="ts">${nd} reading day${nd===1?'':'s'} on the ivy</span>${yearMins()?`<span class="ts">${hm(yearMins())} of cosy reading time</span>`:''}`;
 const nx=upNext();$('#next').innerHTML=`<span class="tl">Up next</span>`+(nx?`${face(nx)}<b class="nxt">${esc(nx.t)}</b><span class="ts">${esc(nx.a)}${nx.s&&nx.n?' · book '+esc(nx.n):''}</span><div class="nxb"><button class="btn pri" data-start="${esc(nx.id)}">Start it</button><button class="btn" id="another" aria-label="Show another pick">↻</button></div>`:`<span class="ts">Your to-read pile is empty.</span>`)}
const MON={january:1,february:2,march:3,april:4,may:5,june:6,july:7,august:8,september:9,october:10,november:11,december:12};
const TAGS=[['Hockey & sports',/hockey|sports|football|puck|rookie|striker|defender|keeper|f1|formula|racing|blade kings|d\.c\. stars|sin bin|face off|power play|slap shot|hat trick|wingman|behind the net|gloves off/],['Fantasy & paranormal',/romantasy|fantasy|fae|dragon|vampire|wolf|shifter|basilisk|magic|enchanted|zodiac|throne|realm|court of|wings|alchemy|elfhame|immortal|witch|villain|empyrean|crescent city/],['Cowboys & ranch',/cowboy|ranch|lasso|rodeo/],['Dark & mafia',/dark|mafia|bully|stalker|vipers|sinners|devil|ritual|haunting|deviant|\bmc\b|outlaws|reaper/],['Billionaires & bosses',/billionaire|boss|ceo|kings of sin/],['Small town & cosy',/small town|small-town|cosy|cozy|harbor|cove|mountain|creek|falls|highland|scottish|isles|pumpkin|christmas|holiday/]];
function cleanT(full){let series='',num='';const ps=[...full.matchAll(/\(([^()]*)\)/g)].map(m=>m[1]);
 if(ps.length){const p=ps[ps.length-1];const m=p.match(/(?:Book|#)\s*(\d+)/i);if(m)num=m[1];const s=p.replace(/[,~ ]*(Book|#)\s*\d+.*$/i,'').replace(/^[\s,~]+|[\s,~]+$/g,'');if(s&&s.length<45)series=s}
 const t=full.split(/\s*\(|:\s|\s:|\s\|/)[0].replace(/[\s:]+$/,'')||full;const low=(full+' '+series).toLowerCase();let v='Romance';for(const [n,rx] of TAGS)if(rx.test(low)){v=n;break}
 return {t,s:series,n:num,v}}
function parseKindle(text){const Ls=text.split(/\r?\n/).map(s=>s.trim());const out=[];const seen=new Set();
 for(let i=0;i<Ls.length;i++){let m=Ls[i].match(/^Acquired on (\d{1,2}) ([A-Za-z]+) (\d{4})$/);
  if(m&&i>=2){const full=Ls[i-2],author=Ls[i-1];let read=false,ku=false;for(let j=i+1;j<Math.min(i+16,Ls.length);j++){if(Ls[j]==='READ')read=true;if(/^Kindle\+|^Kindle Unlimited/.test(Ls[j]))ku=true;if(Ls[j]==='More actions'||/^Acquired on/.test(Ls[j]))break}
   const mo=MON[m[2].toLowerCase()];const d=mo?`${m[3]}-${String(mo).padStart(2,'0')}-${m[1].padStart(2,'0')}`:'';
   const k=full.toLowerCase();if(!seen.has(k)){seen.add(k);out.push({full,author,src:ku?'ku':'buy',read,d})}continue}
  m=Ls[i].match(/^(.*), (\d+) of (\d+)$/);
  if(m&&Ls[i+2]&&Ls[i+2].startsWith('by ')){const full=m[1].trim(),author=Ls[i+2].slice(3).trim();let loan=null;for(let j=i+3;j<Math.min(i+8,Ls.length);j++){if(Ls[j]==='Returned'){loan=false;break}if(Ls[j]==='Return'){loan=true;break}}
   const k=full.toLowerCase();if(!seen.has(k)){seen.add(k);out.push({full,author,src:'ku',read:loan===false,loan:!!loan})}}}
 return out}
const keyOf=(t,a)=>t.toLowerCase().replace(/\W/g,'')+'|'+a.split(',')[0].trim().toLowerCase();
let syncPlan=null;
function planSync(text){const E=parseKindle(text);const idx={};for(const b of state.books)idx[keyOf(b.t,b.a)]=b;const add=[],upd=[];let o=Math.max(0,...state.books.map(b=>b.o||0));
 for(const e of E){const c=cleanT(e.full);const a1=e.author.split(', ')[0];let b=idx[keyOf(c.t,a1)];if(!b){const same=state.books.filter(x=>x.t.toLowerCase()===c.t.toLowerCase());if(same.length===1)b=same[0]}
  if(b){const ch={};if(b.st==='want'){ch.st=e.read?'read':e.loan?'loan':'toread';ch.src=e.src;ch.wf=undefined;if(e.d)ch.d=e.d}else if(e.read&&b.st!=='read')ch.st='read';if(e.loan&&isUnread(b)&&b.st!=='loan')ch.st='loan';if(e.src==='buy'&&b.src==='ku'){ch.src='buy';if(e.d)ch.d=e.d}
   if(Object.keys(ch).length)upd.push([b,ch]);continue}
  const nb={id:'k'+Date.now().toString(36)+add.length,t:c.t,a:a1,st:e.read?'read':e.loan?'loan':e.src==='ku'?'read':'toread',src:e.src,o:++o,v:c.v};
  if(e.full!==c.t)nb.f=e.full;if(e.author!==a1)nb.a2=e.author;if(c.s)nb.s=c.s;if(c.n)nb.n=c.n;if(e.d)nb.d=e.d;add.push(nb);idx[keyOf(c.t,a1)]=nb}
 return {found:E.length,add,upd}}
function parseLen(s){s=String(s||'').trim().toLowerCase();if(!s)return 0;let m=s.match(/^(\d+)\s*[:h]\s*(\d{1,2})\s*m?$/);if(m)return +m[1]*60+ +m[2];m=s.match(/^(\d+)\s*h(?:rs?|ours?)?$/);if(m)return +m[1]*60;m=s.match(/^(\d+)\s*h\w*\s*(?:and\s*)?(\d+)\s*m/);if(m)return +m[1]*60+ +m[2];const f=parseFloat(s.replace(',','.'));return f>0?Math.round(f*60):0}
const fmtLen=m=>Math.floor(m/60)+':'+String(m%60).padStart(2,'0');
function progLabel(b,pc){return b&&b.fm==='audio'&&b.len?`${hm(Math.round(pc*b.len/100))} of ${hm(b.len)}`:pc+'%'}
const WFM={'kindle edition':'kindle','paperback':'paperback','mass market paperback':'paperback','hardcover':'hardback','hardback':'hardback','audible audiobook':'audio','audio cd':'audio','audiobook':'audio'};
function parseWish(text){const Ls=text.split(/\r?\n/).map(s=>s.trim());const out=[];const seen=new Set();const junk=/^(£|\$|€|\d+(\.\d+)? out of|added|kindle unlimited|buy now|add to|move to|delete|comment|priority|quantity|price|see all|item added|\d+% off|was|rrp|save|free|read for £0|£0\.00)/i;
 for(let i=1;i<Ls.length;i++){const m=Ls[i].match(/^by[:\s]+(.+?)(?:\s*\(([^)]+)\))?\s*$/i);if(!m)continue;let j=i-1;while(j>=0&&(!Ls[j]||junk.test(Ls[j])))j--;if(j<0)continue;const full=Ls[j];if(full.length<2||/^by\s/i.test(full))continue;
  let author=m[1].replace(/\s*\(.*$/,'').replace(/,\s*(narrator|translator|illustrator|editor).*$/i,'').trim();const fmt=WFM[(m[2]||'').toLowerCase().trim()]||'';
  let ku=false;for(let k=i+1;k<Math.min(i+10,Ls.length);k++){if(/^by[:\s]/i.test(Ls[k]))break;if(/kindle unlimited|£0\.00|read for free/i.test(Ls[k]))ku=true}
  const key=full.toLowerCase();if(seen.has(key))continue;seen.add(key);out.push({full,author,fmt,ku})}
 return out}
function planWish(text){const E=parseWish(text);const idx={};for(const b of state.books)idx[keyOf(b.t,b.a)]=b;const add=[],upd=[];let o=Math.max(0,...state.books.map(b=>b.o||0));
 for(const e of E){const c=cleanT(e.full);const a1=e.author.split(', ')[0];if(idx[keyOf(c.t,a1)])continue;const nb={id:'w'+Date.now().toString(36)+add.length,t:c.t,a:a1,st:'want',wf:e.ku?'ku':'buy',src:e.ku?'ku':'buy',o:++o,v:c.v};
  if(e.fmt&&e.fmt!=='kindle')nb.fm=e.fmt;if(e.full!==c.t)nb.f=e.full;if(e.author!==a1)nb.a2=e.author;if(c.s)nb.s=c.s;if(c.n)nb.n=c.n;add.push(nb);idx[keyOf(c.t,a1)]=nb}
 return {found:E.length,add,upd}}
function syncForm(){open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>Sync from Amazon</h2>
 <div class="seg" role="group" aria-label="What to paste" id="kmode"><button type="button" data-m="lib" aria-pressed="true">Kindle library</button><button type="button" data-m="wish" aria-pressed="false">Wish list</button></div>
 <ol class="steps" id="ksteps"></ol>
 <textarea id="kt" aria-label="Text copied from Amazon"></textarea>
 <div class="row"><button class="btn pri" type="button" id="kcheck">Check what's new</button></div><div id="kres" aria-live="polite"></div>`);
 let mode='lib';const setMode=m=>{mode=m;for(const x of document.querySelectorAll('#kmode button'))x.setAttribute('aria-pressed',x.dataset.m===m);$('#ksteps').innerHTML=m==='wish'?'<li>Open your Amazon <b>wish list</b> (Account, then Your Lists) on the website and scroll to the bottom so every book loads.</li><li>Select all and copy.</li><li>Paste it here. New books go on your Wishlist, marked Kindle+ when they say Kindle Unlimited, otherwise To buy.</li>':'<li>Open Amazon, go to <b>Your Books</b> (or your Kindle Unlimited borrow history) and scroll until everything has loaded.</li><li>Select all and copy.</li><li>Paste it here. Only new books and changes get added. Wishlist books you have since borrowed or bought move onto the shelf.</li>';$('#kt').placeholder=m==='wish'?'Paste your Amazon wish list here':'Paste your Kindle library here';$('#kres').innerHTML='';syncPlan=null};
 $('#kmode').onclick=e=>{const b=e.target.closest('[data-m]');if(b)setMode(b.dataset.m)};setMode('lib');
 $('#kcheck').onclick=()=>{const p=mode==='wish'?planWish($('#kt').value):planSync($('#kt').value);syncPlan=p;const r=$('#kres');
  if(!p.found){r.innerHTML=`<p class="fmsg">I couldn't find any books in that text. Copy the whole Amazon list page and try again.</p>`;return}
  if(!p.add.length&&!p.upd.length){r.innerHTML=`<p class="fmsg">Found ${p.found} books, and your shelf already has all of them. Nothing to add.</p>`;return}
  const li=(arr,f)=>arr.slice(0,8).map(f).join('')+(arr.length>8?`<li>and ${arr.length-8} more</li>`:'');
  r.innerHTML=`<p class="fmsg">Found ${p.found} books.</p>${p.add.length?`<p><b>${p.add.length} new</b></p><ul class="kl">${li(p.add,b=>`<li>${esc(b.t)} <span>${esc(b.a)}${b.st==='want'?(b.wf==='ku'?' · Kindle+':' · to buy'):''}</span></li>`)}</ul>`:''}${p.upd.length?`<p><b>${p.upd.length} updated</b></p><ul class="kl">${li(p.upd,([b,c])=>`<li>${esc(b.t)} <span>${b.st==='want'?'off the wishlist, ':''}${c.st==='read'?'now read':c.st==='loan'?'on loan':''}${c.src==='buy'?(c.st?', ':'')+'bought':''}</span></li>`)}</ul>`:''}<div class="row"><button class="btn pri" type="button" id="kapply">Add to my shelf</button></div>`;
  $('#kapply').onclick=()=>{if(!syncPlan)return;for(const [b,c] of syncPlan.upd){Object.assign(b,c);if('wf' in c&&c.wf===undefined)delete b.wf}state.books.push(...syncPlan.add);const n=syncPlan.add.length,u=syncPlan.upd.length;syncPlan=null;persist();$('#kres').innerHTML=`<p class="fmsg">Done: ${n} added, ${u} updated.</p>`;$('#kt').value=''}}}
function render(){if(window._boot)return;lights();setTitle();const lb=state.lastBackup;const bi=$('#bkinfo');if(bi)bi.textContent=state.books.length?(lb?`Last backup ${nice(lb)}`:'No backup saved yet'):'';const all=state.books;const wl=all.filter(b=>b.st==='want').length;const rd=all.filter(b=>b.st==='read').length,ur=all.filter(isUnread).length,au=new Set(all.map(b=>b.a)).size,yr=String(new Date().getFullYear()),fy=yearCount(yr).total;
 $('#counts').innerHTML=`<span><b>${all.length-wl}</b> books</span>${wl?`<span><b>${wl}</b> on the wishlist</span>`:''}<span><b>${rd}</b> read</span><span><b>${ur}</b> to read</span><span><b>${au}</b> authors</span>${fy?`<span><b>${fy}</b> finished in ${yr}</span>`:''}`;
 const srcChips=[['','All books'],['ku','Kindle Unlimited'],['buy','Bought']].map(([k,l])=>`<button class="chip" data-src="${k}" aria-pressed="${ui.src===k}">${l}</button>`).join('')+`<button class="chip" data-fm="audio" aria-pressed="${ui.fm==='audio'}">Audiobooks</button>`;
 $('#vibes').innerHTML=srcChips+'<span style="flex:none;width:1px;background:var(--line);margin:4px 4px"></span>'+['',...VIBES].filter(v=>!v||all.some(b=>b.v===v)).map(v=>`<button class="chip" data-v="${esc(v)}" aria-pressed="${ui.v===v}">${v?esc(v):'Every vibe'}</button>`).join('');
 $('#series').innerHTML=[...new Set(all.filter(b=>b.s).map(b=>b.s))].sort().map(s=>`<option value="${esc(s)}">`).join('');$('#authors').innerHTML=[...new Set(all.map(b=>b.a))].sort().map(a=>`<option value="${esc(a)}">`).join('');
 renderNow();
 const L=list();let out='',last=null;const plain=!ui.q;const gOf=b=>ui.sort==='author'?sur(b.a)[0]?.toUpperCase():ui.sort==='title'?b.t.replace(/^(the|a) /i,'')[0]?.toUpperCase():ui.sort==='vibe'?b.v:null;
 const SD=SEASONS[curSeason()].dec;const POOL=[...SD,...DEC];const k=plain?Math.min(POOL.length,Math.max(SD.length+2,Math.floor(L.length/12))):0;const step=L.length/(k+1);const at=new Map();const order=DEC.map((_,i)=>i+SD.length).sort((a,b)=>hash('d'+a)-hash('d'+b));const gap=Math.max(1,Math.floor(k/Math.max(1,SD.length)));SD.forEach((_,i)=>order.splice(Math.min(i*gap,order.length),0,i));for(let j=0;j<k;j++)at.set(Math.round(step*(j+1)),order[j]);
 for(let i=0;i<L.length;i++){const b=L[i];const g=gOf(b);
  if(g&&g!==last){out+=`<span class="tag${ui.sort==='vibe'?' v':''}">${esc(g)}</span>`;last=g}
  if(at.has(i)){const d=at.get(i);out+=`<div class="cell"${hash('f'+d+i)%2&&!/<text/.test(POOL[d])?' style="transform:scaleX(-1)"':''}>${POOL[d]}</div>`}
  const h=hash(b.id);if(plain&&h%53===0&&b.st!=='reading'){const n=2;const grp=[b];while(grp.length<n&&L[i+grp.length]&&gOf(L[i+grp.length])===g&&L[i+grp.length].st!=='reading'&&!at.has(i+grp.length))grp.push(L[i+grp.length]);
   if(grp.length>1){out+=`<div class="cell stack">${grp.map(flat).join('')}</div>`;i+=grp.length-1;continue}}
  out+=spine(b)}
 if(window.MINE)out=MINE.html(out);
 {const sh=$('#shelves'),k=curSeason()+'|'+(render._m||'')+'|'+ui.s+'|'+out;window._same=sh._k===k&&!!sh.firstElementChild;sh._k=k}
 if(!window._same)$('#shelves').innerHTML=out||(ui.s==='want'?`<p class="empty">Your wishlist is empty. Add books with "+ Log a book" and choose Wishlist, or import your Amazon list with "Sync from Amazon".</p>`:`<p class="empty">No books here yet. Try another filter, or log one.</p>`);if(!window._same)fit();ivy();renderDragon()}
function fit(){const over=()=>[...document.querySelectorAll('#shelves .bk:not(.flat) .tt')].filter(e=>e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1);
 for(let pass=0;pass<3;pass++){const o=over();if(!o.length)return;const ws=o.map(e=>e.parentElement.offsetWidth);o.forEach((e,i)=>{e.parentElement.style.width=(ws[i]+parseFloat(getComputedStyle(e).fontSize)+1)+'px'})}
 over().forEach(e=>{e.style.fontSize='13px'})}
function find(id){return state.books.find(b=>b.id===id)}
function open(html,id){const p=$('#panel');p.innerHTML=html;p.dataset.id=id||'';$('#sheet').hidden=false;document.body.style.overflow='hidden'}
function shut(){$('#sheet').hidden=true;document.body.style.overflow=''}
function setStatus(b,s){if(s==='reading'&&b.st!=='reading')b.sd=today();if(s==='read'&&!b.fd)b.fd=today();if(s!=='read')delete b.fd;b.st=s}
function detail(b,confirm){const r=b.r||0;open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>${esc(b.t)}</h2>${b.f?`<p class="full">${esc(b.f)}</p>`:''}
 <dl class="meta"><dt>Author</dt><dd>${esc(b.a2||b.a)}</dd>${b.s?`<dt>Series</dt><dd>${esc(b.s)}${b.n?' · book '+esc(b.n):''}</dd>`:''}<dt>Vibe</dt><dd>${esc(b.v)}</dd>${b.fm?`<dt>Format</dt><dd>${esc(FM[b.fm]||b.fm)}</dd>`:''}${b.st==='want'?'':`<dt>From</dt><dd>${esc(SRC[b.src]||b.src)}${b.st==='loan'?' · still on loan':''}${b.d?' · '+esc(nice(b.d)):''}</dd>`}${b.fm==='audio'&&b.len?`<dt>Length</dt><dd>${esc(hm(b.len))}</dd>`:''}${b.sd&&b.st==='reading'?`<dt>Started</dt><dd>${esc(nice(b.sd))}</dd>`:''}</dl>
 ${b.st==='want'?`<p class="fmsg">On your wishlist${b.wf==='ku'?' to borrow on Kindle Unlimited':' to buy'}.</p><div class="seg" role="group" aria-label="How you'll get it"><button data-act="wf" data-v="ku" aria-pressed="${b.wf==='ku'}">Kindle+</button><button data-act="wf" data-v="buy" aria-pressed="${b.wf!=='ku'}">To buy</button></div><div class="row"><button class="btn pri" data-act="got" data-v="${b.wf==='ku'?'ku':'buy'}">${b.wf==='ku'?'Borrowed it':'Bought it'}</button><button class="btn" data-act="st" data-v="reading">Start reading</button></div>`:`<div class="seg" role="group" aria-label="Status">${['read','toread','reading','want'].map(s=>`<button data-act="st" data-v="${s}" aria-pressed="${b.st===s||(s==='toread'&&b.st==='loan')}">${s==='reading'&&b.fm==='audio'?'Listening':s==='want'?'Wishlist':ST[s]}</button>`).join('')}</div>`}
 ${b.st==='read'?`<div class="row note"><label>Finished on<input type="date" id="d-fd" value="${esc(b.fd||'')}" data-act="none"></label></div>`:''}
 <div class="row hearts" aria-label="Rating">${[1,2,3,4,5].map(i=>`<button data-act="rate" data-v="${i}" class="${i<=r?'on':''}" aria-label="${i} hearts">♥</button>`).join('')}</div>
 <div class="note"><label>My notes<textarea id="d-nt" placeholder="Favourite bit, spice level, who it's for…">${esc(b.nt||'')}</textarea></label></div>
 <p class="row"><a class="btn" href="${amz(b)}" target="_blank" rel="noopener">Find on Amazon</a></p>
 <div class="row"><button class="btn" data-act="edit">Edit details</button></div>
 <div class="row">${confirm?`<span>Take this book off the shelf?</span><button class="btn danger" data-act="del">Yes, remove</button><button class="btn" data-act="keep">Keep it</button>`:`<button class="btn" data-act="ask">Remove from shelf</button>`}</div>`,b.id)}
const FM={kindle:'Kindle',paperback:'Paperback',hardback:'Hardback',audio:'Audiobook'};
const amz=b=>'https://www.amazon.co.uk/s?k='+encodeURIComponent((b.t||'')+' '+(b.a||''))+(b.fm&&b.fm!=='kindle'&&b.fm!=='audio'?'&i=stripbooks':b.fm==='audio'?'&i=audible':'&i=digital-text');
let finder=null;let fctl=null;
function editForm(b){const others=b.s?state.books.filter(x=>x!==b&&x.s===b.s&&x.a===b.a).length:0;const opt=(o,v)=>Object.entries(o).map(([k,l])=>`<option value="${k}"${k===v?' selected':''}>${esc(l)}</option>`).join('');
 open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>Edit details</h2><form class="form" id="ef">
 <label>Title<input id="e-t" required autocomplete="off" value="${esc(b.t)}"></label><label>Author<input id="e-a" required autocomplete="off" list="authors" value="${esc(b.a2||b.a)}"></label>
 <div class="two"><label>Series<input id="e-s" autocomplete="off" list="series" value="${esc(b.s||'')}"></label><label>Book number<input id="e-n" inputmode="decimal" autocomplete="off" value="${esc(b.n||'')}"></label></div>
 ${others?`<label class="chk"><input type="checkbox" id="e-all" checked> Also rename the series on the other ${others} book${others===1?'':'s'} in "${esc(b.s)}"</label>`:''}
 <div class="two"><label>Format<select id="e-fm">${opt(FM,b.fm||'kindle')}</select></label><label>From<select id="e-src">${opt(SRC,b.src)}</select></label></div>
 <div class="two"><label>Vibe<select id="e-v">${VIBES.map(v=>`<option${v===b.v?' selected':''}>${esc(v)}</option>`).join('')}</select></label><label>ISBN<input id="e-ib" inputmode="numeric" autocomplete="off" value="${esc(b.ib||'')}"></label></div>
 ${(b.fm==='audio')?`<label>Audiobook length<input id="e-len" inputmode="decimal" autocomplete="off" value="${b.len?fmtLen(b.len):''}" placeholder="e.g. 11:05 (hours:minutes)"></label>`:''}
 <div class="row"><button class="btn pri" type="submit">Save changes</button><button class="btn" type="button" data-act="back">Cancel</button></div></form>`,b.id)}
function addForm(){open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>Log a book</h2>
 <div class="finder" id="finder" hidden><div class="findrow"><input id="fq" type="search" placeholder="A few words, title, author or ISBN" autocomplete="off" enterkeyhint="search" aria-label="Find a book"><button class="btn" id="fgo" type="button">Find</button></div>
 <label class="snap btn" id="snapl"><input id="snap" type="file" accept="image/*" capture="environment" hidden>Snap the cover or barcode</label>
 <div id="fres" class="fres" aria-live="polite"></div></div>
 <form class="form" id="af">
 <label>Title<input id="f-t" required autocomplete="off" enterkeyhint="next"></label><label>Author<input id="f-a" required autocomplete="off" list="authors" enterkeyhint="done"></label>
 <div class="radio" role="radiogroup" aria-label="Status">${[['reading','Reading now'],['toread','To read'],['read','Finished'],['want-ku','Wishlist · Kindle+'],['want-buy','Wishlist · to buy']].map(([v,l],i)=>`<input type="radio" name="f-st" id="f-st-${v}" value="${v}"${i?'':' checked'}><label for="f-st-${v}">${l}</label>`).join('')}</div>
 <div class="radio" role="radiogroup" aria-label="Format">${Object.entries(FM).map(([v,l],i)=>`<input type="radio" name="f-fm" id="f-fm-${v}" value="${v}"${i?'':' checked'}><label for="f-fm-${v}">${l}</label>`).join('')}</div>
 <label id="f-lenl" hidden>Audiobook length<input id="f-len" inputmode="decimal" autocomplete="off" placeholder="e.g. 11:05 (hours:minutes)"></label>
 <details class="more" id="fmore"><summary>More details</summary>
 <div class="two"><label>Series<input id="f-s" autocomplete="off"></label><label>Book number<input id="f-n" inputmode="numeric" autocomplete="off"></label></div>
 <div class="two"><label>From<select id="f-src"><option value="buy">Bought</option><option value="ku">Kindle Unlimited</option><option value="other">Gift, library or other</option></select></label><label>Vibe<select id="f-v">${VIBES.map(v=>`<option>${esc(v)}</option>`).join('')}</select></label></div>
 <label>ISBN<input id="f-ib" inputmode="numeric" autocomplete="off"></label>
 <label>Notes<textarea id="f-nt"></textarea></label></details>
 <button class="btn pri" type="submit">Put it on the shelf</button></form>`);
 setupFinder();setTimeout(()=>($('#finder').hidden?$('#f-t'):$('#fq'))?.focus(),60)}
const VLIST=VIBES.join(', ');
const ASK=`Reply with only a JSON array of up to 4 books, best match first, like [{"title":"Iron Flame","author":"Rebecca Yarros","series":"The Empyrean","number":"2","isbn":"","vibe":"Fantasy & paranormal"}]. Use the book's real short title without marketing subtitles. series and number are "" when it is a standalone. isbn only if you are sure of it, else "". vibe must be one of: ${VLIST}. Add "known": true to books you recognise. If you do not recognise the book (it may be newer than you know), still reply with one entry built from their words: split what they typed into title and author as best you can, with correct capitalisation, "known": false, series and number "" unless they typed them, and your best guess for vibe. Never reply with an empty array when they typed a title.`;
async function setupFinder(){const box=$('#finder');if(!box)return;box.hidden=false;$('#snapl').hidden=true;
 $('#fgo').onclick=()=>lookup();$('#fq').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();lookup()}}}
async function lookup(){const q=$('#fq').value.trim();if(!q)return;fctl?.abort();fctl=new AbortController();const out=$('#fres');
 out.innerHTML=`<p class="fmsg">Looking it up… <button class="lnk" type="button" id="fstop">Stop</button></p>`;$('#fstop').onclick=()=>fctl.abort();
 const az=`<a href="https://www.amazon.co.uk/s?k=${encodeURIComponent(q)}&i=stripbooks" target="_blank" rel="noopener">Search Amazon for "${esc(q)}"</a>`;
 const digits=q.replace(/[^0-9Xx]/g,'');const isIsbn=(digits.length===10||digits.length===13)&&digits.length>=q.replace(/\s|-/g,'').length-1;
 const url='https://openlibrary.org/search.json?'+(isIsbn?'isbn='+digits:'q='+encodeURIComponent(q))+'&limit=8&fields=title,author_name,isbn,subject,first_publish_year';
 try{const r=await fetch(url,{signal:fctl.signal});const j=await r.json();if(!$('#fres'))return;
  const L=(j.docs||[]).filter(d=>d.title&&d.author_name&&d.author_name.length).slice(0,5).map(d=>{const low=((d.subject||[]).slice(0,40).join(' ')+' '+d.title).toLowerCase();let v='Romance';for(const [n,rx] of TAGS)if(rx.test(low)){v=n;break}
   return {title:d.title,author:d.author_name[0],series:'',number:'',isbn:(d.isbn||[]).find(x=>x.length===13)||'',vibe:v,year:d.first_publish_year}});
  if(!L.length){out.innerHTML=`<p class="fmsg">Couldn't find that one. Type it in below, or ${az}.</p>`;return}
  out.innerHTML=`<p class="fmsg">Tap the right one, then check the details:</p>`+L.map((x,i)=>`<button type="button" class="hit" data-i="${i}"><b>${esc(x.title)}</b><span>${esc(x.author)}${x.year?' · '+esc(x.year):''}</span></button>`).join('')+`<p class="fmsg">${az}</p>`;
  out.querySelectorAll('.hit').forEach(el=>el.onclick=()=>pick(L[+el.dataset.i]))}
 catch(err){if(!$('#fres'))return;if(err&&err.name==='AbortError'){out.innerHTML='';return}out.innerHTML=`<p class="fmsg">The book search isn't reachable right now${navigator.onLine===false?' (you seem to be offline)':''}. Type it in below, or ${az}.</p>`}}
function pick(x){const set=(id,v)=>{const el=$('#'+id);if(el&&v!=null)el.value=String(v)};set('f-t',x.title);set('f-a',x.author);set('f-s',x.series||'');set('f-n',x.number||'');set('f-ib',x.isbn||'');
 if(VIBES.includes(x.vibe))set('f-v',x.vibe);if(x.series)$('#fmore').open=true;
 const ex=state.books.find(b=>b.t.toLowerCase()===String(x.title).toLowerCase()&&b.a.toLowerCase()===String(x.author).toLowerCase());
 $('#fres').innerHTML=`<p class="fmsg">${ex?`Already on your shelf as "${esc(ex.t)}". <button class="lnk" type="button" id="fopen">Open it</button>`:`Filled in. <a href="${amz({t:x.title,a:x.author})}" target="_blank" rel="noopener">See it on Amazon</a>`}</p>`;
 if(ex)$('#fopen').onclick=()=>detail(ex)}
let timer;function persist(){state.rev=(state.rev||0)+1;try{localStorage.setItem(SKEY,JSON.stringify(state))}catch(e){}render();$('#save').textContent='Saving…';clearTimeout(timer);timer=setTimeout(publish,1500)}
async function publish(){$('#save').textContent='Saved on this phone'}
$('#stat').onclick=e=>{const b=e.target.closest('button');if(!b)return;ui.s=b.dataset.s;$('#stat').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));render()};
$('#sort').onchange=e=>{ui.sort=e.target.value;render()};
$('#q').oninput=e=>{ui.q=e.target.value.trim();render()};
$('#vibes').onclick=e=>{const b=e.target.closest('.chip');if(!b)return;if('fm' in b.dataset){ui.fm=ui.fm==='audio'?'':'audio';render();return}if('src' in b.dataset)ui.src=b.dataset.src;else ui.v=b.dataset.v;render()};
$('#shelves').onclick=e=>{const b=e.target.closest('.bk');if(b)detail(find(b.dataset.id))};
$('#now').onclick=e=>{if(e.target.closest('#cowb')){cowForm();return}if(e.target.closest('#dayb')){toggleDay();return}const d=e.target.closest('[data-done]');if(d){const b=find(d.dataset.done);setStatus(b,'read');b.pc=100;logDay();persist();detail(b);return}const o=e.target.closest('[data-open]');if(o)detail(find(o.dataset.open))};
$('#now').addEventListener('input',e=>{const id=e.target.dataset.pc;if(!id)return;const l=document.querySelector(`[data-pcl="${CSS.escape(id)}"]`);if(l)l.textContent=progLabel(find(id),+e.target.value)});
$('#now').addEventListener('change',e=>{const id=e.target.dataset.pc;if(!id)return;const b=find(id);if(!b)return;b.pc=+e.target.value;logDay();persist()});
$('#next').onclick=e=>{if(e.target.closest('#another')){nextOff++;renderNow();return}const s=e.target.closest('[data-start]');if(s){const b=find(s.dataset.start);setStatus(b,'reading');persist();return}const o=e.target.closest('[data-open]');if(o)detail(find(o.dataset.open))};
$('#goal').onclick=()=>{const yr=new Date().getFullYear();open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>${yr} reading goal</h2><form class="form" id="gf"><label>How many books this year?<input id="g-n" type="number" inputmode="numeric" min="1" max="1000" value="${state.goal||''}"></label><label>Already read on Kindle this year<input id="g-k" type="number" inputmode="numeric" min="0" max="2000" value="${state.kb&&state.kb.y==yr?state.kb.n:''}"></label><p class="fmsg">Your total is this Kindle number plus Kindle books you finish here from today, plus every paper book you finish this year.</p><button class="btn pri" type="submit">Save goal</button></form>`);setTimeout(()=>$('#g-n')?.focus(),60)};
$('#sync').onclick=syncForm;
$('#add').onclick=addForm;$('#fab').onclick=addForm;
$('#sheet').onclick=e=>{if(e.target.id==='sheet')shut()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#sheet').hidden)shut()});
$('#panel').onclick=e=>{const t=e.target.closest('[data-act]');if(!t)return;const act=t.dataset.act;if(act==='close'){shut();return}if(act==='back'){const bb=find($('#panel').dataset.id);if(bb)detail(bb);else shut();return}
 const b=find($('#panel').dataset.id);if(!b)return;
 if(act==='got'){b.st='toread';b.src=t.dataset.v==='ku'?'ku':'buy';b.d=today();delete b.wf;persist();detail(b)}else if(act==='wf'){b.wf=t.dataset.v;persist();detail(b)}else if(act==='st'){if(t.dataset.v==='want'&&!b.wf)b.wf='buy';setStatus(b,t.dataset.v);if(t.dataset.v!=='want')delete b.wf;persist();detail(b)}else if(act==='rate'){b.r=b.r==+t.dataset.v?0:+t.dataset.v;persist();detail(b)}else if(act==='edit')editForm(b);else if(act==='ask')detail(b,true);else if(act==='keep')detail(b);else if(act==='del'){state.books=state.books.filter(x=>x!==b);persist();shut()}};
$('#panel').addEventListener('change',e=>{const b=find($('#panel').dataset.id);if(!b)return;
 if(e.target.id==='d-nt'){const v=e.target.value.trim();if(v)b.nt=v;else delete b.nt;persist()}
 if(e.target.id==='d-fd'){if(e.target.value)b.fd=e.target.value;else delete b.fd;persist()}});
$('#panel').addEventListener('change',e=>{if(e.target.name==='f-fm'&&$('#f-lenl'))$('#f-lenl').hidden=e.target.value!=='audio'});$('#panel').addEventListener('submit',e=>{e.preventDefault();if(e.target.id==='nf'){const n=($('#n-n').value||'').trim();if(n)state.owner=n;else delete state.owner;persist();shut();return}
 if(e.target.id==='wform'){saveWhisky(e.target);return}
 if(e.target.id==='ef'){const b=find($('#panel').dataset.id);if(!b)return;const v=id=>($('#'+id)?.value||'').trim();const t=v('e-t'),au=v('e-a');if(!t||!au)return;
  const oldS=b.s||'',oldA=b.a,newS=v('e-s');if($('#e-all')?.checked&&oldS&&newS!==oldS)for(const x of state.books)if(x!==b&&x.s===oldS&&x.a===oldA){if(newS)x.s=newS;else delete x.s}
  if(t!==b.t){b.t=t;delete b.f}const a1=au.split(', ')[0];b.a=a1;if(au!==a1)b.a2=au;else delete b.a2;
  if(newS)b.s=newS;else delete b.s;if(v('e-n'))b.n=v('e-n');else delete b.n;const fm=v('e-fm');if(fm&&fm!=='kindle')b.fm=fm;else delete b.fm;if($('#e-len')){const ln=parseLen(v('e-len'));if(ln)b.len=ln;else delete b.len}b.src=v('e-src')||b.src;b.v=v('e-v')||b.v;if(v('e-ib'))b.ib=v('e-ib');else delete b.ib;
  persist();detail(b);return}
 if(e.target.id==='gf'){const n=parseInt($('#g-n').value,10);if(n>0)state.goal=n;else delete state.goal;const k=parseInt($('#g-k').value,10);if(k>=0)state.kb={y:new Date().getFullYear(),n:k,asOf:today()};else delete state.kb;persist();shut();return}const v=id=>($('#'+id)?.value||'').trim();const t=v('f-t'),a=v('f-a');if(!t||!a)return;
 const o=Math.max(0,...state.books.map(b=>b.o||0))+1;let st=($('input[name=f-st]:checked')||{}).value||'toread';let wf='';if(st.startsWith('want')){wf=st.slice(5);st='want'}
 const fm=($('input[name=f-fm]:checked')||{}).value||'kindle';const b={id:'u'+Date.now().toString(36),t,a,st:'toread',src:v('f-src')||'buy',v:v('f-v')||'Romance',o};if(fm!=='kindle')b.fm=fm;if(v('f-ib'))b.ib=v('f-ib');setStatus(b,st);if(wf){b.wf=wf;if(wf==='ku')b.src='ku'}const ln=parseLen(v('f-len'));if(ln&&fm==='audio')b.len=ln;
 if(v('f-s'))b.s=v('f-s');if(v('f-n'))b.n=v('f-n');if(v('f-nt'))b.nt=v('f-nt');
 state.books.push(b);persist();shut();if(st==='read')detail(b)});
$('#cowopen').onclick=cowForm;$('#bkup').onclick=backup;$('#rest').onclick=restoreForm;$('#nm').onclick=()=>nameForm(false);$('#panel').addEventListener('click',e=>{if(e.target.closest('[data-restore]'))restoreForm()});
if('serviceWorker' in navigator){/* the app opens from the phone's own copy; a new version is fetched in the background and swapped in at a quiet moment */
 const had=!!navigator.serviceWorker.controller,busy=()=>!$('#sheet').hidden||!$('#amb').hidden||scrollY>400;let went=0;
 const fresh=()=>{if(went)return;went=1;location.reload()};
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!had||went)return;if(performance.now()<20000&&!busy()){fresh();return}const t=document.createElement('button');t.type='button';t.className='updt';t.textContent='A new version is ready. Tap to refresh';t.onclick=fresh;document.body.appendChild(t)});
 navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>{if(!r)return;let last=Date.now();setTimeout(()=>r.update().catch(()=>{}),1500);document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-last>36e5){last=Date.now();r.update().catch(()=>{})}})}).catch(()=>{})}$('#cowscene').onclick=()=>ambOpen(true);
$('#amb').addEventListener('click',e=>{if(!e.target.closest('.ambctl'))ambPeek()});
$('#ambhide').onclick=()=>ambClose(false);$('#ambdone').onclick=()=>{const t=cowT.get();if(t)cowFinish((Date.now()-t.s)/60000);else ambClose(true)};
$('#ambsnd').onclick=()=>{AMB.on=!AMB.on;saveAmb();$('#ambsnd').setAttribute('aria-pressed',AMB.on);$('#ambsnd').textContent=AMB.on?'Music on':'Music off';const t=cowT.get();const b=t&&t.b&&find(t.b);if(AMB.on)audioStart(mood(b?b.v:'Romance'),AMB.season);else audioStop();ambPeek()};
$('#ambvol').oninput=e=>{audioVol(+e.target.value);ambPeek()};
window.addEventListener('resize',()=>{if(!$('#amb').hidden)sizeAmb()});document.addEventListener('visibilitychange',()=>{if(!document.hidden)cowRun()});
$('#panel').addEventListener('click',e=>{if(e.target.closest('[data-cowstart]')){cowStart();return}const t=cowT.get();if(e.target.closest('[data-cowdone]')&&t){cowFinish((Date.now()-t.s)/60000);return}if(e.target.closest('[data-cowcancel]')){cowT.set(null);cowRun();audioStop();shut();return}
 const f=e.target.closest('[data-cowfin]');if(f){const b=find(f.dataset.done);if(b){setStatus(b,'read');b.pc=100;persist();detail(b)}}});
$('#panel').addEventListener('input',e=>{const id=e.target.dataset.cowpc;if(!id)return;const l=$('#panel').querySelector(`[data-pcl="${CSS.escape(id)}"]`);if(l)l.textContent=e.target.value+'%'});
$('#panel').addEventListener('change',e=>{const id=e.target.dataset.cowpc;if(!id)return;const b=find(id);if(b){b.pc=+e.target.value;persist()}});
cowRun();
$('#dragon').onclick=wakeDragon;if(CABINET)$('#cabinet').innerHTML=DECANTER;if(CABINET)$('#cabinet').onclick=()=>{sleepDragon();whiskyList()};
$('#season').value=state.season||'auto';$('#season').onchange=e=>{state.season=e.target.value;persist()};
try{let lt;new ResizeObserver(()=>{clearTimeout(lt);lt=setTimeout(()=>lights(),150)}).observe($('.vine'))}catch(e){}
$('#panel').addEventListener('click',e=>{const f=e.target.closest('[data-wf]');if(f){wf=f.dataset.wf;whiskyList();return}const r=e.target.closest('.wrow');if(r){whiskyForm((state.wh||[]).find(w=>w.id===r.dataset.wid));return}
 if(e.target.closest('[data-wadd]')){whiskyForm(null);return}if(e.target.closest('[data-wback]')){whiskyList();return}const d=e.target.closest('[data-wdel]');if(d){if(d.dataset.sure){const id=$('#wform').dataset.wid;state.wh=(state.wh||[]).filter(w=>w.id!==id);persist();whiskyList()}else{d.dataset.sure=1;d.textContent='Tap again to remove'}}});$('#dbub').onclick=e=>{const s=e.target.closest('[data-dstart]'),o=e.target.closest('[data-dopen]');if(s){const b=find(s.dataset.dstart);if(b){setStatus(b,'reading');persist()}sleepDragon();return}if(o){const b=find(o.dataset.dopen);sleepDragon();if(b)detail(b);return}if(e.target.closest('[data-dday]')){toggleDay();sleepDragon();return}if(e.target.closest('[data-dnext]'))wakeDragon()};
if(!CABINET)$('#cabinet')?.remove();render();if(!state.owner&&!state.books.length)nameForm(true);try{document.fonts&&document.fonts.ready.then(()=>render())}catch(e){}try{let rt;new ResizeObserver(()=>{clearTimeout(rt);rt=setTimeout(ivy,120)}).observe($('#shelves'))}catch(e){}
