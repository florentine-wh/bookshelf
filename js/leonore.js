/* Leonore's bookshelf: physical books (barcode scan, or a whole stack in a row), library ebooks from the Onleihe with
   due dates, Wattpad stories that are still being written, advance copies (ARC) with their release date, German books
   found through Google Books, fantasy-first genres and a monthly backup reminder. No Amazon, no Kindle, no whisky.
   Starts in the Dark academia look. Loaded only by leonore.html, just before theme4.js. */
SRC.ku='Library (Onleihe)';SRC.other='Gift or other';SRC.wattpad='Wattpad';SRC.arc='Advance copy (ARC)';
FM.kindle='eBook';
{const b=$('#sync');if(b)b.remove()}
const lToday=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const lDays=iso=>Math.round((new Date(iso+'T12:00')-new Date(lToday()+'T12:00'))/864e5);

/* ---- genres: fantasy first, then broad shelves for everything she reads for the bookshop ---- */
VIBES.splice(0,VIBES.length,'Romantasy','Epic fantasy','Dark academia','Cosy fantasy','Paranormal','Romance','Crime & thriller','Literary & classics','Young adult','Non-fiction','Other');
TAGS.splice(0,TAGS.length,
 ['Romantasy',/romantasy|fantasy romance|romance.{0,20}fantasy|fae\b|faerie|court of|empyrean|fourth wing|iron flame|onyx storm|lightlark|nightbane|crescent city|throne of glass|serpent and the wings|from blood and ash|cruel prince|powerless|quicksilver/],
 ['Dark academia',/dark academia|secret societ|academy|boarding school|scholomance|atlas six|ninth house|babel|secret history|if we were villains/],
 ['Cosy fantasy',/cozy fantasy|cosy fantasy|legends & lattes|legends and lattes|bookshops & bonedust|house in the cerulean|emily wilde/],
 ['Paranormal',/paranormal|vampire|werewolf|witch|shifter|ghost|haunt|demon|necromanc/],
 ['Crime & thriller',/thriller|crime|murder|mystery|detective|krimi|suspense|killer|psychological/],
 ['Young adult',/young adult|juvenile|teen|jugendbuch|ya fiction/],
 ['Epic fantasy',/fantasy|magic|dragon|sword|quest|kingdom|realm|empire|throne|sorcer|mage|elves/],
 ['Non-fiction',/biography|memoir|self-help|history|science|cooking|cookbook|sachbuch|essays|non-fiction|nonfiction/],
 ['Literary & classics',/classic|literary|literature|poetry|gedichte/],
 ['Romance',/romance|love story|liebesroman|romantic/]);
Object.assign(VB,{'Romantasy':'fan','Epic fantasy':'hist','Dark academia':'dark','Cosy fantasy':'cosy','Paranormal':'west','Romance':'com','Crime & thriller':'sport','Literary & classics':'cls','Young adult':'cosy','Non-fiction':'cls','Other':'cls'});
Object.assign(SUBG,{fan:'Romantasy',hist:'Epic fantasy',dark:'Dark academia',cosy:'Cosy / young adult',west:'Paranormal',com:'Romance',sport:'Crime & thriller',cls:'Classic or other'});
const lVibe=txt=>{const low=String(txt||'').toLowerCase();for(const [n,rx] of TAGS)if(rx.test(low))return n;return 'Other'};

/* ---- words: the shared app talks about Kindle and Amazon, Leonore's about the library, Wattpad and her bookshop ---- */
const LWORDS=[['Wishlist · Kindle+','Wishlist · library'],['to borrow on Kindle Unlimited','to borrow from the library'],['Kindle Unlimited','Library (Onleihe)'],['Kindle+','Library'],
 ['or fill it from your Kindle library with "Sync from Amazon"','or scan the barcodes of a whole stack of your books'],['or import your Amazon list with "Sync from Amazon"','or scan the barcode of a book you want'],
 ['Find on Amazon','Find on Thalia'],['your Kindle','your eReader'],['Gift, library or other','Gift or other']];
function lText(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode()){let t=n.nodeValue,o=t;for(const [a,b] of LWORDS)if(t.includes(a))t=t.split(a).join(b);if(t==='Kindle')t='eBook';if(/^Search Amazon for/.test(t))t=t.replace('Search Amazon for','Search Thalia for');if(t!==o)n.nodeValue=t}
 root.querySelectorAll('a[href*="amazon."]').forEach(a=>{const m=a.href.match(/[?&]k=([^&]*)/);a.href='https://www.thalia.de/suche?sq='+(m?m[1]:'')});
 root.querySelectorAll('[data-w="Kindle+"]').forEach(x=>x.dataset.w='Library')}

/* ---- filter chips: Library, Bought, Wattpad and ARC ---- */
function lChips(){const v=$('#vibes');if(!v)return;const ku=v.querySelector('.chip[data-src="ku"]');if(ku)ku.textContent='Library';const buy=v.querySelector('.chip[data-src="buy"]');
 if(buy&&!v.querySelector('.chip[data-src="wattpad"]'))buy.insertAdjacentHTML('afterend',['wattpad','arc'].map(k=>`<button class="chip" data-src="${k}" aria-pressed="${ui.src===k}">${k==='arc'?'ARC':'Wattpad'}</button>`).join(''))}

/* ---- spines: "ARC" for advance copies, "WIP" for Wattpad stories still being written ---- */
const relTxt=d=>{try{return new Date(d+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}catch(e){return d}};
function lSpines(){const by={};for(const b of state.books)if(b.src==='arc'||(b.src==='wattpad'&&b.ong))by[b.id]=b;
 document.querySelectorAll('#shelves .bk[data-id]').forEach(el=>{const b=by[el.dataset.id];const i=el.querySelector('.ini');if(b&&i&&!i.classList.contains('arcst')){const arc=b.src==='arc';i.textContent=arc?'ARC':'WIP';i.classList.add('arcst');i.setAttribute('aria-label',arc?'Advance copy':'Still being written')}})}

/* ---- extra fields in the add and edit forms: release date (ARC), due back (library), still being written (Wattpad) ---- */
function lFields(){for(const pre of ['f','e']){const s=$('#'+pre+'-src');if(!s)continue;
  if(pre==='f'&&!s.querySelector('[value=arc]')){const o=s.querySelector('[value=other]');o.insertAdjacentHTML('beforebegin','<option value="wattpad">Wattpad</option><option value="arc">Advance copy (ARC)</option>')}
  if($('#'+pre+'-xtra'))continue;const b=pre==='e'?find($('#panel').dataset.id):null;
  s.closest('.two').insertAdjacentHTML('afterend',`<div id="${pre}-xtra"><label data-for="arc" hidden>Release date<input type="date" id="${pre}-rel" value="${esc(b&&b.rel||'')}"></label>
  <label data-for="ku" hidden>Due back at the library<input type="date" id="${pre}-due" value="${esc(b&&b.due||'')}"></label>
  <label class="chk" data-for="wattpad" hidden><input type="checkbox" id="${pre}-ong"${b&&b.ong?' checked':''}> Still being written (ongoing)</label></div>`);
  const sh=()=>{$('#'+pre+'-xtra').querySelectorAll('[data-for]').forEach(l=>l.hidden=l.dataset.for!==s.value)};s.addEventListener('change',sh);sh()}}
document.addEventListener('submit',e=>{const id=e.target.id;if(id!=='af'&&id!=='ef')return;const pre=id==='af'?'f':'e';const val=k=>($('#'+pre+'-'+k)||{}).value||'';
 const rel=val('rel'),due=val('due'),ong=!!($('#'+pre+'-ong')||{}).checked;const editId=$('#panel').dataset.id;const before=new Set(state.books.map(b=>b.id));
 setTimeout(()=>{const b=id==='ef'?find(editId):state.books.find(x=>!before.has(x.id));if(!b)return;
  if(b.src==='arc'&&rel)b.rel=rel;else delete b.rel;if(b.src==='ku'&&due)b.due=due;else delete b.due;if(b.src==='wattpad'&&ong)b.ong=1;else delete b.ong;persist();render()},0)},true);

/* ---- the book card: release date, due date, ongoing ---- */
{const d0=detail;detail=function(b,c){d0(b,c);if(!b)return;const p=$('#panel');const h=p&&p.querySelector('h2');if(!h||p.querySelector('.arcline'))return;let line='';
 if(b.src==='arc'){const out=b.rel&&lDays(b.rel)>0;line=`<b>ARC</b> Advance copy${b.rel?` · ${out?'out':'published'} ${esc(relTxt(b.rel))}`:''}`}
 else if(b.src==='ku'&&b.due&&b.st!=='read'){const n=lDays(b.due);line=`<b>LOAN</b> ${n<0?`Was due back ${esc(relTxt(b.due))}`:n===0?'Due back today':n===1?'Due back tomorrow':`Due back ${esc(relTxt(b.due))}, in ${n} days`}`}
 else if(b.src==='wattpad'&&b.ong)line='<b>WIP</b> Still being written · waiting for new chapters';
 if(line)h.insertAdjacentHTML('afterend',`<p class="arcline">${line}</p>`)}}

/* ---- the nightstand: a little note when a library book is due back within a week ---- */
function lDue(){const now=$('#now');if(!now)return;now.querySelectorAll('.duenote').forEach(x=>x.remove());
 const L=state.books.filter(b=>b.src==='ku'&&b.due&&b.st!=='read'&&b.st!=='want').map(b=>[b,lDays(b.due)]).filter(([,n])=>n<=7).sort((a,b)=>a[1]-b[1]);if(!L.length)return;
 const [b,n]=L[0];const when=n<0?'is overdue':n===0?'is due back today':n===1?'is due back tomorrow':`is due back in ${n} days`;
 now.insertAdjacentHTML('afterbegin',`<button type="button" class="duenote" data-id="${esc(b.id)}"><b>Library</b> “${esc(b.t)}” ${when}${L.length>1?` · and ${L.length-1} more`:''}</button>`);
 now.querySelector('.duenote').onclick=()=>detail(b)}

/* ---- German books: when Open Library finds nothing, ask Google Books, which knows German editions well ---- */
async function gBooks(q,signal){const digits=q.replace(/[^0-9Xx]/g,'');const isbn=digits.length===10||digits.length===13;
 const r=await fetch('https://www.googleapis.com/books/v1/volumes?maxResults=5&q='+(isbn?'isbn:'+digits:encodeURIComponent(q)),{signal});const j=await r.json();
 return (j.items||[]).map(it=>it.volumeInfo||{}).filter(v=>v.title&&v.authors&&v.authors.length).map(v=>{const ib=(v.industryIdentifiers||[]).find(x=>x.type==='ISBN_13');
  return {title:v.title,author:v.authors[0],series:'',number:'',isbn:ib?ib.identifier:(isbn?digits:''),vibe:lVibe((v.categories||[]).join(' ')+' '+v.title+' '+(v.subtitle||'')+' '+(v.description||'').slice(0,400)),year:(v.publishedDate||'').slice(0,4)}})}
{const l0=lookup;lookup=async function(){await l0();const out=$('#fres');if(!out||out.querySelector('.hit'))return;const q=($('#fq')||{}).value||'';if(!q.trim())return;
 try{const L=await gBooks(q.trim());if(!L.length||!$('#fres'))return;
  out.innerHTML=`<p class="fmsg">Found it in Google Books. Tap the right one, then check the details:</p>`+L.map((x,i)=>`<button type="button" class="hit" data-i="${i}"><b>${esc(x.title)}</b><span>${esc(x.author)}${x.year?' · '+esc(x.year):''}</span></button>`).join('');
  out.querySelectorAll('.hit').forEach(el=>el.onclick=()=>pick(L[+el.dataset.i]))}catch(e){}}}
async function lFindIsbn(isbn){try{const r=await fetch('https://openlibrary.org/search.json?isbn='+isbn+'&limit=1&fields=title,author_name,subject');const j=await r.json();const d=(j.docs||[])[0];
  if(d&&d.title&&d.author_name)return {title:d.title,author:d.author_name[0],vibe:lVibe((d.subject||[]).slice(0,40).join(' ')+' '+d.title)}}catch(e){}
 try{const L=await gBooks(isbn);if(L[0])return {title:L[0].title,author:L[0].author,vibe:L[0].vibe}}catch(e){}return null}

/* ---- scan a whole stack: every barcode goes straight onto the shelf as one of her own physical books, to read ---- */
function stackScan(){const can='BarcodeDetector' in window&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia;
 const ov=document.createElement('div');ov.className='scanov stack';ov.innerHTML=`<div class="stackwrap"><h2>Scan a stack</h2>
 ${can?'<div class="scanbox"><video playsinline muted autoplay></video><i></i></div><p class="stip">Hold each book’s barcode in the frame. It beeps and goes on the shelf, then show the next one.</p>':'<p class="stip">Type or paste each ISBN from the back of the book and press Enter.</p>'}
 <div class="findrow"><input id="stq" inputmode="numeric" placeholder="ISBN" autocomplete="off" enterkeyhint="go"><button class="btn" type="button" id="stgo">Add</button></div>
 <ol class="stlist" id="stlist"></ol><p><button class="btn pri" type="button" id="stdone">Done</button></p></div>`;document.body.appendChild(ov);
 const seen=new Set(state.books.map(b=>(b.ib||'').replace(/\D/g,'')).filter(Boolean));const recent=new Map();let stream,done=0,added=0,ac;
 const beep=()=>{try{navigator.vibrate&&navigator.vibrate(40);ac=ac||new (window.AudioContext||window.webkitAudioContext)();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=880;g.gain.value=.08;o.connect(g);g.connect(ac.destination);o.start();o.stop(ac.currentTime+.09)}catch(e){}};
 const row=(html,cls)=>{const li=document.createElement('li');li.className=cls||'';li.innerHTML=html;$('#stlist').prepend(li);return li};
 async function add(code){code=String(code).replace(/[^0-9Xx]/g,'');if(code.length!==10&&code.length!==13)return;const t=Date.now();if(recent.get(code)>t-4000)return;recent.set(code,t);
  if(seen.has(code)){row(`<span>${esc(code)}</span> already on your shelf`,'dup');return}seen.add(code);beep();const li=row(`<span>${esc(code)}</span> looking it up…`);
  const x=await lFindIsbn(code);if(!x){li.className='miss';li.innerHTML=`<span>${esc(code)}</span> not found. Add it by hand later.`;seen.delete(code);return}
  const b={id:'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,5),t:x.title,a:x.author,st:'toread',src:'buy',fm:'paperback',v:x.vibe,ib:code,o:1};
  state.books.push(b);added++;persist();li.className='ok';li.innerHTML=`<b>${esc(b.t)}</b><span>${esc(b.a)} · ${esc(b.v)}</span>`}
 const close=()=>{done=1;try{stream&&stream.getTracks().forEach(t=>t.stop())}catch(e){}ov.remove();if(added)render()};
 $('#stdone').onclick=close;const q=$('#stq');const go=()=>{add(q.value);q.value='';q.focus()};$('#stgo').onclick=go;q.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();go()}};
 if(can)(async()=>{let det;try{const f=await BarcodeDetector.getSupportedFormats();det=new BarcodeDetector({formats:['ean_13','ean_8','upc_a'].filter(x=>f.includes(x))})}catch(e){return}
  try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'},audio:false})}catch(e){const p=ov.querySelector('.stip');if(p)p.textContent='The camera could not be opened. Allow camera access, or type the ISBNs instead.';return}
  const v=ov.querySelector('video');v.srcObject=stream;await v.play().catch(()=>{});
  const tick=async()=>{if(done)return;try{const r=await det.detect(v);for(const c of r)if(/^97[89]\d{10}$/.test(c.rawValue))add(c.rawValue)}catch(e){}setTimeout(tick,300)};tick()})()}
{const t=$('.bktools');if(t)t.insertAdjacentHTML('afterbegin','<button class="lnk" id="stack" type="button">Scan a stack of books</button> · ');const b=$('#stack');if(b)b.onclick=stackScan}
function lStackLink(){const f=$('#finder');if(f&&!$('#stackl')){f.insertAdjacentHTML('beforeend','<p class="fmsg" id="stackl">Adding lots of books? <button class="lnk" type="button">Scan a whole stack</button></p>');$('#stackl button').onclick=()=>{shut();stackScan()}}}

/* ---- a gentle monthly reminder to save a backup, because her books live only on this phone ---- */
function lBackupNudge(){const old=$('#bknote');if(old)old.remove();if(state.books.length<5)return;const lb=state.lastBackup,sn=state.bkSnooze;
 if(lb&&lDays(lb)>-30)return;if(sn&&lDays(sn)>-7)return;
 const h=$('header.band');if(!h)return;h.insertAdjacentHTML('afterend',`<div class="band"><div class="bknote" id="bknote"><span>Your books live only on this phone. ${lb?'It’s been a month since your last backup.':'Save a backup now and then, so nothing is ever lost.'}</span><button class="btn" type="button" id="bkn-go">Save a backup</button><button class="lnk" type="button" id="bkn-later">Later</button></div></div>`);
 $('#bkn-go').onclick=()=>{backup();setTimeout(render,300)};$('#bkn-later').onclick=()=>{state.bkSnooze=lToday();persist();const n=$('#bknote');if(n)n.parentElement.remove()}}

{const st=document.createElement('style');st.textContent=`
.bk .ini.arcst{font-size:8.5px!important;letter-spacing:.06em;line-height:1;padding:2px 3px;border:1px solid currentColor;border-radius:2px;margin:0 auto 8px;align-self:center}
.arcline{margin:-4px 0 10px;font-size:14px;opacity:.9}.arcline b{display:inline-block;font:700 11px/1 Georgia,serif;letter-spacing:.08em;padding:3px 5px;border:1px solid currentColor;border-radius:3px;margin-right:6px}
.duenote{display:block;width:100%;text-align:left;margin:0 0 10px;padding:9px 12px;border-radius:12px;border:1px solid #c9a55e88;background:#c9a55e1f;color:inherit;font:inherit;font-size:14px;cursor:pointer}
.duenote b{font:700 10px/1 Georgia,serif;letter-spacing:.08em;text-transform:uppercase;margin-right:6px;padding:3px 5px;border:1px solid currentColor;border-radius:3px}
.bknote{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;padding:10px 14px;border-radius:14px;border:1px solid #c9a55e66;background:#c9a55e17;font-size:14px}.bknote span{flex:1 1 220px}
.scanov.stack{align-items:start;overflow:auto}.stackwrap{width:min(94vw,440px);background:#2a211b;color:#f3ead8;border-radius:18px;padding:18px;margin:auto}.stackwrap h2{margin:0 0 10px}
.stackwrap .scanbox{width:100%;aspect-ratio:4/3}.stip{font-size:14px;opacity:.85;margin:10px 0}.stackwrap .findrow{display:flex;gap:8px}.stackwrap .findrow input{flex:1;min-width:0}
.stlist{list-style:none;margin:12px 0 0;padding:0;max-height:34vh;overflow:auto}.stlist li{padding:8px 0;border-bottom:1px solid #ffffff14;font-size:14px}.stlist li b{display:block}.stlist li span{opacity:.75}
.stlist li.miss,.stlist li.dup{opacity:.7}`;document.head.appendChild(st)}

{const p=$('#panel');if(p){let busy=0;new MutationObserver(()=>{if(busy)return;busy=1;lText(p);lFields();lStackLink();busy=0}).observe(p,{childList:true,subtree:true,characterData:true})}}
{const r=render;render=function(){r();lChips();lSpines();lText($('#shelves'));lDue();lBackupNudge()}}
