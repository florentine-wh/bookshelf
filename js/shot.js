/* Version 29: add books from a screenshot. The text is read on the phone itself (Tesseract, loaded from jsDelivr the
   first time it's used, nothing is uploaded), then:
   - one book (an Instagram post, an Amazon page): the add form is filled in, and a future release date makes it
     Coming soon with the date filled in;
   - a list of books (a TBR post, an Amazon wish list): a checklist, added as To read or wishlist in one go; books with
     a future release date go to Coming soon.
   Loaded after soon.js in florentine.html and leonore.html. */
const SHOT_TV='5.1.1';
const SHOT_MON={jan:1,january:1,januar:1,feb:2,february:2,februar:2,mar:3,march:3,'märz':3,maerz:3,marz:3,apr:4,april:4,may:5,mai:5,jun:6,june:6,juni:6,jul:7,july:7,juli:7,aug:8,august:8,sep:9,sept:9,september:9,oct:10,october:10,okt:10,oktober:10,nov:11,november:11,dec:12,december:12,dez:12,dezember:12};
const SHOT_MRX='(jan(?:uary|uar)?|feb(?:ruary|ruar)?|mar(?:ch)?|m(?:ä|ae|a)rz|apr(?:il)?|ma[iy]|jun[ei]?|jul[yi]?|aug(?:ust)?|sep(?:t(?:ember)?)?|o[ck]t(?:ober)?|nov(?:ember)?|de[cz](?:ember)?)';
const SHOT_KEY=/releas|\bout\b|coming|publish|pub ?day|pub ?date|available|on sale|arrives|pre-?order|erschein|\bab\b/i;

/* every date in a piece of text, as ISO, with a score: higher when a release word is near it */
function shotDates(text){const T=' '+String(text).replace(/(\d)(st|nd|rd|th)\b/gi,'$1').replace(/\bof\b/gi,' ')+' ';const out=[];const tn=today();const ty=+tn.slice(0,4);
 const add=(d,m,y,at)=>{d=+d;m=+m;if(!(m>=1&&m<=12&&d>=1&&d<=31))return;let yy=y?+y:0;if(yy&&yy<100)yy+=2000;
  const mk=Y=>Y+'-'+String(m).padStart(2,'0')+'-'+String(d).padStart(2,'0');let iso;if(yy){if(yy<2000||yy>2100)return;iso=mk(yy)}else{iso=mk(ty);if(iso<tn)iso=mk(ty+1)}
  const chk=new Date(iso+'T12:00');if(chk.getDate()!==d)return;const near=T.slice(Math.max(0,at-60),at+8);out.push({iso,score:(SHOT_KEY.test(near)?3:0)+(yy?1:0),at})};
 const mon=s=>SHOT_MON[s.toLowerCase().replace(/\.$/,'')]||SHOT_MON[s.toLowerCase().slice(0,3)]||(/^m(ä|ae|a)rz/i.test(s)?3:0);
 let m;const A=new RegExp('(\\d{1,2})\\.?\\s+'+SHOT_MRX+'\\.?,?\\s*(\\d{4})?','gi');while(m=A.exec(T))add(m[1],mon(m[2]),m[3],m.index);
 const B=new RegExp(SHOT_MRX+'\\.?\\s+(\\d{1,2})\\b,?\\s*(\\d{4})?','gi');while(m=B.exec(T))add(m[2],mon(m[1]),m[3],m.index);
 const C=/\b(\d{1,2})[.\/](\d{1,2})[.\/](\d{4}|\d{2})\b/g;while(m=C.exec(T))add(m[1],m[2],m[3],m.index);
 const D=/\b(20\d\d)-(\d\d)-(\d\d)\b/g;while(m=D.exec(T))add(m[3],m[2],m[1],m.index);
 return out}
/* the release date to use: the best-scored date that is still to come, if any */
function shotRelease(text){const L=shotDates(text).filter(x=>x.iso>today());if(!L.length)return '';L.sort((a,b)=>b.score-a.score||(a.iso<b.iso?-1:1));return L[0].iso}

const SHOT_JUNK=/@|\blikes?\b|liked by|comments?|\bfollow|\bshare|\bview\b|\breply|instagram|amazon|search|deliver|basket|\bcart\b|buy now|add to|£|\$|€|\bstars?\b|ratings?|see all|formats?|\bprice|\bsend\b|\bsave\b|\bmore\b$|^\W*\d+[:.]\d+\W*$|sponsored|suggested|kindle unlimited|read for free|audible|\bsale\b|subscribe/i;
const SHOT_LIST=/\bitems?\b|wish ?list|your lists?|my lists?|\btbr\b|to be read|reading list|merkzettel|wunschliste/i;
const shotClean=s=>String(s||'').replace(/(^|\s)[a-z0-9]+(?:[._][a-z0-9]+)+(?=\s|$)/g,' ').replace(/[“”«»„"]/g,'').replace(/\b(kindle edition|paperback|hardcover|hardback|taschenbuch|gebundene ausgabe|audible audiobook|audio ?cd|ebook|e-book)\b/ig,'').replace(/^[\s\d]{0,3}[.)#:\]]\s+|^[•·*>+~\-–—|]+\s*/,'').replace(/[|_~*•·]+/g,' ').replace(/\s+/g,' ').replace(/[\s,.;:–—-]+$/,'').trim();
const shotAuthor=s=>shotClean(String(s).replace(/\([^)]*\)?/g,'').replace(/\band \d+ more\b/i,'').replace(/[,;].*$/,'').replace(/\b(out|coming|release|releases|erscheint)\b.*$/i,''));
const shotIsAuthor=s=>{const w=s.split(' ').filter(Boolean);return w.length>=2&&w.length<=4&&w.every(x=>/^[A-ZÀ-Ý][A-Za-zÀ-ÿ.'’-]*$/.test(x))&&!w.some(x=>SHOT_MON[x.toLowerCase()])&&!/\d/.test(s)};
function shotSeries(t){let m=t.match(/\(([^()]+?),?\s*(?:book|band|vol\.?|volume|#|teil)\s*(\d+)(?:\)|$)/i);if(m)return {t:t.replace(m[0],'').trim(),s:m[1].trim(),n:m[2]};return {t,s:'',n:''}}

/* list of {t,a,out} from OCR lines: "Title by Author", "Title - Author", or a title line followed by "by Author" */
function shotPairs(lines){const P=[];const L=lines.map(l=>({raw:l.text,c:shotClean(l.text)}));
 for(let i=0;i<L.length;i++){const c=L[i].c;if(!c||SHOT_JUNK.test(L[i].raw))continue;let t='',a='';
  let m=c.match(/^(?:by|von)\s+(.+)$/i);
  if(m&&i>0&&L[i-1].c&&!SHOT_JUNK.test(L[i-1].raw)&&!P.some(p=>p.li===i-1)){t=L[i-1].c;a=shotAuthor(m[1]);
   /* a series line between the title and "by" ("Die Drachenkrone Band 2", "The Empyrean Book 3") */
   if(/\b(band|book|teil|vol\.?|volume)\s*\d+\s*$/i.test(t)&&!/[()]/.test(t)&&i>1&&L[i-2].c&&!SHOT_JUNK.test(L[i-2].raw))t=L[i-2].c+' ('+t+')'}
  else if(m=c.match(/^(.{2,90}?)\s+(?:by|von)\s+(.{4,60})$/i)){t=m[1];a=shotAuthor(m[2])}
  else if(m=c.match(/^(.{2,90}?)\s+[-–—|:]\s+(.{4,60})$/)){t=m[1];a=shotAuthor(m[2]);if(!shotIsAuthor(a)&&shotIsAuthor(shotAuthor(m[1]))){const x=t;t=m[2];a=shotAuthor(x)}}
  else continue;
  t=shotClean(t);if(!t||!shotIsAuthor(a)||t.length<2||/^\d+(\s|$)/.test(t)||SHOT_LIST.test(t+' '+a))continue;
  const near=(/^(?:by|von)\s/i.test(c)&&i>0?L[i-1].raw+' ':'')+L[i].raw;const out=shotRelease(near);
  if(!P.some(p=>p.t.toLowerCase()===t.toLowerCase()))P.push({t,a,out,li:i})}
 return P}

/* the book on a one-book screenshot: "by Author" anywhere, the title from the line before it or the biggest text */
function shotSingle(lines,text){const P=shotPairs(lines);if(P.length===1)return {t:P[0].t,a:P[0].a,out:P[0].out||shotRelease(text)};
 let a='';const m=text.match(/\b(?:by|von)\s+([A-ZÀ-Ý][A-Za-zÀ-ÿ.'’-]+(?:\s+[A-ZÀ-Ý][A-Za-zÀ-ÿ.'’-]+){1,3})/);if(m)a=shotAuthor(m[1]);
 const good=lines.filter(l=>{const c=shotClean(l.text);return c.length>=3&&/[A-Za-zÀ-ÿ]{3}/.test(c)&&!SHOT_JUNK.test(l.text)&&!(a&&c.includes(a))&&!/^(by|von)\s/i.test(c)&&!shotDates(c).length});
 const big=good.slice().sort((x,y)=>y.h-x.h);let t=big[0]?shotClean(big[0].text):'';
 if(big[1]&&Math.abs(big[1].h-big[0].h)<big[0].h*.15&&Math.abs(lines.indexOf(big[1])-lines.indexOf(big[0]))===1){const two=[big[0],big[1]].sort((x,y)=>lines.indexOf(x)-lines.indexOf(y));t=shotClean(two[0].text+' '+two[1].text)}
 return {t,a,out:shotRelease(text)}}

/* Google Books: the real title, author and (for books not out yet) often the release date */
async function shotGoogle(t,a,n){const q=(t?'intitle:'+t:'')+(a?' inauthor:'+a:'');if(!q.trim())return [];
 try{const r=await fetch('https://www.googleapis.com/books/v1/volumes?printType=books&maxResults='+(n||5)+'&q='+encodeURIComponent(q));const j=await r.json();
  return (j.items||[]).map(i=>i.volumeInfo||{}).filter(v=>v.title&&v.authors&&v.authors.length).map(v=>{const ib=(v.industryIdentifiers||[]).find(x=>x.type==='ISBN_13');const low=((v.categories||[]).join(' ')+' '+v.title+' '+(v.subtitle||'')+' '+(v.description||'').slice(0,300)).toLowerCase();
   let vibe='';for(const [nm,rx] of TAGS)if(rx.test(low)){vibe=nm;break}const pd=v.publishedDate||'';
   return {title:v.title,author:v.authors[0],isbn:ib?ib.identifier:'',vibe:vibe||VIBES[0],year:pd.slice(0,4),date:/^\d{4}-\d\d-\d\d$/.test(pd)?pd:''}})}catch(e){return []}}

/* reading the picture */
let shotW=null;
const shotScript=src=>new Promise((res,rej)=>{const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)});
async function shotRead(file,say){if(!window.Tesseract){say('Getting the text reader ready. The first time takes a little longer\u2026');await shotScript(`https://cdn.jsdelivr.net/npm/tesseract.js@${SHOT_TV}/dist/tesseract.min.js`)}
 if(!shotW){say('Getting the text reader ready. The first time takes a little longer\u2026');shotW=await Tesseract.createWorker(SHELF&&SHELF.who==='leonore'?'eng+deu':'eng',1,{logger:m=>{if(m.status==='recognizing text')say(`Reading your screenshot\u2026 ${Math.round(m.progress*100)}%`)}})}
 const url=URL.createObjectURL(file);const im=new Image();await new Promise((res,rej)=>{im.onload=res;im.onerror=rej;im.src=url});
 const k=Math.min(1.5,2600/Math.max(im.naturalWidth,im.naturalHeight));const c=document.createElement('canvas');c.width=Math.round(im.naturalWidth*k);c.height=Math.round(im.naturalHeight*k);
 const g=c.getContext('2d');g.drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(url);
 /* grey, and dark mode turned light, so white-on-black text reads as well as black-on-white */
 const D=g.getImageData(0,0,c.width,c.height),p=D.data;let sum=0;for(let i=0;i<p.length;i+=4){const y=.3*p[i]+.59*p[i+1]+.11*p[i+2];p[i]=p[i+1]=p[i+2]=y;sum+=y}
 if(sum/(p.length/4)<115)for(let i=0;i<p.length;i+=4)p[i]=p[i+1]=p[i+2]=255-p[i];g.putImageData(D,0,0);
 say('Reading your screenshot\u2026');const {data}=await shotW.recognize(c);
 const lines=(data.lines||[]).map(l=>({text:l.text.trim(),h:(l.bbox.y1-l.bbox.y0)})).filter(l=>l.text);return {text:data.text||lines.map(l=>l.text).join('\n'),lines}}

/* ---- one book: fill the add form ---- */
function shotFill(x,out){pick({title:x.title,author:x.author,series:x.series||'',number:x.number||'',isbn:x.isbn||'',vibe:x.vibe});
 const s=$('#f-st-want-soon'),o=$('#f-out');if(out&&out>today()&&s&&o){o.value=out;s.checked=true;s.dispatchEvent(new Event('change',{bubbles:true}));const m=$('#f-outmsg');if(m)m.textContent=`Release date from your screenshot: ${outNice(out)}.`}
 const f=$('#af');if(f)f.scrollIntoView({behavior:'smooth',block:'start'})}
async function shotOne(r,box){const one=shotSingle(r.lines,r.text);const se=shotSeries(one.t);
 if(!one.t&&!one.a){box.innerHTML='<p class="fmsg">I couldn\u2019t find a book title in that screenshot. Try one where the title and author are written out, or type it in below.</p>';return}
 box.innerHTML='<p class="fmsg">Checking Google Books\u2026</p>';let G=await shotGoogle(se.t,one.a,5);if(!G.length&&one.a)G=await shotGoogle(se.t,'',5);
 const out=one.out||(G.find(g=>g.date>today())||{}).date||'';const raw={title:se.t,author:one.a,series:se.s,number:se.n,vibe:''};
 box.innerHTML=`<p class="fmsg">From your screenshot: <b>${esc(se.t||'(no title found)')}</b>${one.a?' by <b>'+esc(one.a)+'</b>':''}${out?` \u00b7 out ${esc(outNice(out))}`:''}${G.length?'. Tap the right book:':''}</p>`+
  G.map((g,i)=>`<button type="button" class="hit" data-i="${i}"><b>${esc(g.title)}</b><span>${esc(g.author)}${g.date&&g.date>today()?' \u00b7 out '+esc(outNice(g.date)):g.year?' \u00b7 '+esc(g.year):''}</span></button>`).join('')+
  `<p class="fmsg"><button class="lnk" type="button" id="shotraw">Use what it read as it is</button></p>`;
 box.querySelectorAll('.hit').forEach(el=>el.onclick=()=>{const g=G[+el.dataset.i];const so=shotSeries(g.title);shotFill({...g,title:so.t,series:so.s||se.s,number:so.n||se.n},one.out||(g.date>today()?g.date:out))});
 $('#shotraw').onclick=()=>shotFill(raw,out)}

/* ---- a list of books: tick, choose where, add ---- */
async function shotMany(P,box){const key=(t,a)=>(t+'|'+a).toLowerCase().replace(/[^a-z0-9|]/g,'');const have=new Set(state.books.map(b=>key(b.t,b.a)));
 box.innerHTML=`<p class="fmsg">Found ${P.length} books. Checking Google Books\u2026</p>`;
 const R=await Promise.all(P.map(async p=>{const se=shotSeries(p.t);const G=await shotGoogle(se.t,p.a,3);const lowT=se.t.toLowerCase().slice(0,12);
  const g=G.find(x=>x.title.toLowerCase().includes(lowT)||lowT.includes(x.title.toLowerCase().slice(0,12)))||null;const so=g?shotSeries(g.title):se;
  const out=p.out||(g&&g.date>today()?g.date:'');const t=g?so.t:se.t,a=g?g.author:p.a;return {t,a,s:so.s||se.s,n:so.n||se.n,v:g&&g.vibe||VIBES[0],ib:g&&g.isbn||'',out,dup:have.has(key(t,a))||have.has(key(se.t,p.a))}}));
 const ku=SHELF&&SHELF.who==='leonore'?'Library':'Kindle Unlimited',kp=SHELF&&SHELF.who==='leonore'?'Library':'Kindle+';
 box.innerHTML=`<p class="fmsg">Found ${R.length} books. Untick any you don\u2019t want:</p><ul class="shotlist">${R.map((x,i)=>`<li><label><input type="checkbox" data-i="${i}"${x.dup?'':' checked'}><span><b>${esc(x.t)}</b> ${esc(x.a)}${x.s?` \u00b7 ${esc(x.s)}${x.n?' '+esc(x.n):''}`:''}${x.out?` <i class="soonpill">out ${esc(outShort(x.out))}</i>`:''}${x.dup?' <em>already on your shelf</em>':''}</span></label></li>`).join('')}</ul>
 <div class="radio" role="radiogroup" aria-label="Add them as">${[['toread-ku','To read \u00b7 '+ku],['toread-buy','To read \u00b7 bought'],['want-ku','Wishlist \u00b7 '+kp],['want-buy','Wishlist \u00b7 to buy']].map(([v,l],i)=>`<input type="radio" name="shot-as" id="shot-as-${v}" value="${v}"${i===2?' checked':''}><label for="shot-as-${v}">${l}</label>`).join('')}</div>
 ${R.some(x=>x.out)?'<p class="fmsg">Books that aren\u2019t out yet go to Soon, and move to To read on the day they come out.</p>':''}
 <button class="btn pri" type="button" id="shotadd">Add the ticked books</button>`;
 const btn=$('#shotadd');const cnt=()=>{const n=box.querySelectorAll('.shotlist input:checked').length;btn.textContent=n?`Add ${n} book${n===1?'':'s'}`:'Tick a book to add it';btn.disabled=!n};cnt();box.querySelector('.shotlist').addEventListener('change',cnt);
 btn.onclick=()=>{const as=(box.querySelector('input[name=shot-as]:checked')||{}).value||'want-ku';const [st,how]=as.split('-');let o=Math.max(0,...state.books.map(b=>b.o||0));let n=0,soon=0;
  box.querySelectorAll('.shotlist input:checked').forEach(el=>{const x=R[+el.dataset.i];const b={id:'u'+Date.now().toString(36)+(n++),t:x.t,a:x.a,v:x.v,o:++o,d:today(),src:how==='ku'?'ku':'buy'};
   if(x.s)b.s=x.s;if(x.n)b.n=x.n;if(x.ib)b.ib=x.ib;
   if(x.out){b.st='want';b.wf=how;b.out=x.out;soon++}else if(st==='want'){b.st='want';b.wf=how}else b.st='toread';state.books.push(b)});
  persist();const go=soon===n?'soon':st==='want'?'want':'unread';ui.s=go;$('#stat').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s===go));shut();render();
  const c=$('.case');if(c)c.scrollIntoView({behavior:'smooth'})}}

async function shotGo(file){const box=$('#shotres');if(!box||!file)return;const say=t=>{if($('#shotres'))box.innerHTML=`<p class="fmsg">${esc(t)}</p>`};
 try{const r=await shotRead(file,say);if(!$('#shotres'))return;const P=shotPairs(r.lines);if(P.length>=2)await shotMany(P,box);else await shotOne(r,box)}
 catch(e){if($('#shotres'))box.innerHTML=`<p class="fmsg">The screenshot couldn\u2019t be read${navigator.onLine===false?' (you seem to be offline, and the text reader needs the internet the first time)':''}. Try again, or type the book in below.</p>`}}
function shotUI(){const f=$('#finder');if(!f||$('#shotl'))return;const r=$('#fres');if(!r)return;
 r.insertAdjacentHTML('afterend',`<div class="shotrow"><label class="btn" id="shotl"><input type="file" id="shot" accept="image/*" hidden>From a screenshot</label><span>Instagram, Amazon or a list of books: it reads the titles, authors and release dates.</span></div><div id="shotres" class="fres" aria-live="polite"></div>`);
 $('#shot').addEventListener('change',e=>{const fl=e.target.files&&e.target.files[0];e.target.value='';shotGo(fl)})}
{const p=$('#panel');if(p){let busy=0;new MutationObserver(()=>{if(busy)return;busy=1;try{shotUI()}finally{busy=0}}).observe(p,{childList:true,subtree:true})}}
/* a screenshot can also be dropped onto the add form, or pasted */
document.addEventListener('dragover',e=>{if($('#shotres'))e.preventDefault()});
document.addEventListener('drop',e=>{if(!$('#shotres'))return;const fl=[...(e.dataTransfer&&e.dataTransfer.files||[])].find(x=>/^image\//.test(x.type));if(fl){e.preventDefault();shotGo(fl)}});
document.addEventListener('paste',e=>{if(!$('#shotres'))return;const it=[...(e.clipboardData&&e.clipboardData.items||[])].find(x=>/^image\//.test(x.type));if(it){e.preventDefault();shotGo(it.getAsFile())}});
{const st=document.createElement('style');st.textContent=`
.shotrow{display:flex;flex-wrap:wrap;align-items:center;gap:6px 12px;margin:10px 0 4px}.shotrow span{flex:1 1 200px;font-size:13px;opacity:.8}
.shotlist{list-style:none;margin:6px 0 12px;padding:0;max-height:42vh;overflow:auto}.shotlist li{border-bottom:1px solid #ffffff14}
.shotlist label{display:flex;gap:10px;align-items:flex-start;padding:9px 2px;cursor:pointer}.shotlist input{width:20px;height:20px;flex:none;margin-top:2px;accent-color:#c99b49}
.shotlist b{display:block}.shotlist span{font-size:14px;min-width:0}.shotlist em{opacity:.65;font-style:italic}
.soonpill{font-style:normal;font-size:11px;font-weight:800;padding:1px 6px;border-radius:999px;background:#5b4a8a;color:#fff;white-space:nowrap}
#shotadd[disabled]{opacity:.5}`;document.head.appendChild(st)}
