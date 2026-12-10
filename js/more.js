/* loaded after app.js: book search that also finds German books, Amazon for your country, letter bookends */
async function lookup(){const q=$('#fq').value.trim();if(!q)return;fctl?.abort();fctl=new AbortController();const out=$('#fres');
 out.innerHTML=`<p class="fmsg">Looking it up… <button class="lnk" type="button" id="fstop">Stop</button></p>`;$('#fstop').onclick=()=>fctl.abort();
 const az=`<a href="https://www.${amzHost()}/s?k=${encodeURIComponent(q)}&i=stripbooks" target="_blank" rel="noopener">Search Amazon for "${esc(q)}"</a>`;
 const digits=q.replace(/[^0-9Xx]/g,'');const isIsbn=(digits.length===10||digits.length===13)&&digits.length>=q.replace(/\s|-/g,'').length-1;
 const ol='https://openlibrary.org/search.json?'+(isIsbn?'isbn='+digits:'q='+encodeURIComponent(q))+'&limit=8&fields=title,author_name,isbn,subject,first_publish_year';
 const gb='https://www.googleapis.com/books/v1/volumes?q='+(isIsbn?'isbn:'+digits:encodeURIComponent(q))+'&maxResults=8&printType=books';
 const vibeOf=s=>{const low=s.toLowerCase();for(const [n,rx] of TAGS)if(rx.test(low))return n;return 'Romance'};
 try{const [rg,ro]=await Promise.allSettled([fetch(gb,{signal:fctl.signal}).then(r=>r.ok?r.json():{}),fetch(ol,{signal:fctl.signal}).then(r=>r.json())]);if(!$('#fres'))return;
  if(fctl.signal.aborted)throw {name:'AbortError'};if(rg.status==='rejected'&&ro.status==='rejected')throw rg.reason;
  const G=(rg.value?.items||[]).map(i=>i.volumeInfo||{}).filter(v=>v.title&&v.authors&&v.authors.length).map(v=>({title:v.title,author:v.authors[0],series:'',number:'',isbn:((v.industryIdentifiers||[]).find(x=>x.type==='ISBN_13')||{}).identifier||'',vibe:vibeOf((v.categories||[]).join(' ')+' '+v.title+' '+(v.description||'').slice(0,300)),year:(v.publishedDate||'').slice(0,4)}));
  const O=(ro.value?.docs||[]).filter(d=>d.title&&d.author_name&&d.author_name.length).map(d=>({title:d.title,author:d.author_name[0],series:'',number:'',isbn:(d.isbn||[]).find(x=>x.length===13)||'',vibe:vibeOf((d.subject||[]).slice(0,40).join(' ')+' '+d.title),year:d.first_publish_year}));
  const seen=new Set(),L=[];for(const x of [...G,...O]){const k=x.title.toLowerCase().replace(/\W/g,'')+'|'+sur(x.author).toLowerCase();if(seen.has(k))continue;seen.add(k);L.push(x);if(L.length>=6)break}
  if(!L.length){out.innerHTML=`<p class="fmsg">Couldn't find that one. Type it in below, or ${az}.</p>`;return}
  out.innerHTML=`<p class="fmsg">Tap the right one, then check the details:</p>`+L.map((x,i)=>`<button type="button" class="hit" data-i="${i}"><b>${esc(x.title)}</b><span>${esc(x.author)}${x.year?' · '+esc(x.year):''}</span></button>`).join('')+`<p class="fmsg">${az}</p>`;
  out.querySelectorAll('.hit').forEach(el=>el.onclick=()=>pick(L[+el.dataset.i]))}
 catch(err){if(!$('#fres'))return;if(err&&err.name==='AbortError'){out.innerHTML='';return}out.innerHTML=`<p class="fmsg">The book search isn't reachable right now${navigator.onLine===false?' (you seem to be offline)':''}. Type it in below, or ${az}.</p>`}}
document.addEventListener('click',e=>{const a=e.target.closest('a[href*="//www.amazon.co.uk/"]');if(a){const h=amzHost();if(h!=='amazon.co.uk')a.href=a.href.replace('//www.amazon.co.uk/','//www.'+h+'/')}},true);
{const r0=render;render=function(){r0();document.querySelectorAll('#shelves .tag:not(.v):not(.bend)').forEach(t=>{t.outerHTML=bookend(t.textContent)})}}
{const s0=syncForm;const fix=()=>{const m=document.querySelector('#kmode [aria-pressed=true]');const mode=m?m.dataset.m:'lib';let g=$('#kgo');if(!g){g=document.createElement('div');g.className='amzgo';g.id='kgo';$('#ksteps').before(g)}g.innerHTML=amzLinks(mode);const li=$('#ksteps li');if(li)li.innerHTML=mode==='wish'?'Open your <b>wish list</b> with the button above and scroll to the bottom so every book loads.':'Open <b>Your books</b> or your <b>Kindle Unlimited</b> borrows with the buttons above, and scroll until everything has loaded.'};
 syncForm=function(){s0();fix();$('#kmode').addEventListener('click',fix)};$('#sync').onclick=syncForm}
render();
