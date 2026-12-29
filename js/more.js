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
/* spread the picture frames over the whole bookcase, leaning a little towards the lower shelves */
function framesSync(){framesSeed();const rest=DEC.filter(d=>!(typeof d==='string'&&/id="hlsky"|id="absky"|class="dec frame"/.test(d)));
 const fr=state.frames.map(f=>frameSVG(f));if(state.frames.length<framesEarned())fr.push(frameSVG(EMPTYF));
 const n=rest.length+fr.length,F=fr.length;let sdl=0;try{sdl=SEASONS[curSeason()].dec.length}catch(e){}
 const rank=[...Array(n).keys()].sort((a,b)=>hash('d'+(a+sdl))-hash('d'+(b+sdl)));
 const k=Math.min(n+sdl,Math.max(sdl+2,Math.floor(shelfBooks()/12)));const kd=Math.max(F,Math.min(n,k-sdl));
 const pos=[];for(let i=0;i<F;i++){let r=Math.min(kd-1,Math.floor((i+.65)*kd/F));while(pos.includes(r))r=(r+1)%kd;pos.push(r)}
 const out=new Array(n);pos.forEach((r,i)=>out[rank[r]]=fr[i]);let j=0;for(let i=0;i<n;i++)if(out[i]===undefined)out[i]=rest[j++];DEC.length=0;DEC.push(...out)}
framesSync();
render();
/* ---- more painted scenes for picture frames ---- */
Object.assign(SCENES,{
 cottage:{n:'Cottage garden',o:'L',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#b8d0dc"/><stop offset="1" stop-color="#eef0dc"/></linearGradient></defs><rect width="104" height="82" fill="url(#s${u})"/>
<ellipse cx="24" cy="14" rx="14" ry="3" fill="#fff" opacity=".6"/><path d="M0 46c20-8 44-8 64-2s30 2 40-2v40H0z" fill="#8fae6a"/><path d="M0 58c26-6 60-6 104-2v26H0z" fill="#7f9a5a"/>
<path d="M30 36h40v22H30z" fill="#f3ecdc"/><path d="M26 38c4-14 44-14 48 0z" fill="#c9a96a"/><path d="M28 36c6-10 38-10 44 0" stroke="#a8894a" stroke-width="1.4" fill="none"/><path d="M46 46h8v12h-8z" fill="#5f7a6a"/><path d="M34 42h7v6h-7zM59 42h7v6h-7z" fill="#ffe2a0"/><path d="M37.5 42v6M34 45h7M62.5 42v6M59 45h7" stroke="#f3ecdc" stroke-width=".8"/><path d="M62 26h5v8h-5z" fill="#a86a4a"/>
<path d="M50 58c-4 8-10 16-14 24h28c-4-8-10-16-14-24z" fill="#e6d6b0"/><g stroke="#f3ecdc" stroke-width="1.4">${[4,10,16,22,72,78,84,90,96].map(x=>`<path d="M${x} 70v-9"/>`).join('')}</g><path d="M2 64h26M70 64h32" stroke="#f3ecdc" stroke-width="1.2"/>
<g>${[[30,56],[34,52],[66,54],[70,57],[38,58],[62,58],[28,50],[72,50]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#6f8a4c"/><circle cx="${x}" cy="${y-1}" r="1.4" fill="${['#d9707e','#f0a8b4','#c4553c'][i%3]}"/>`).join('')}</g>`},
 lake:{n:'Mountain lake',o:'P',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8fb4cc"/><stop offset="1" stop-color="#e6eef0"/></linearGradient><linearGradient id="w${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4f8a8a"/><stop offset="1" stop-color="#2f5a5e"/></linearGradient></defs><rect width="92" height="108" fill="url(#s${u})"/>
<path d="M0 50l16-24 10 10 16-24 14 18 10-8 26 28v8H0z" fill="#7a8a9a"/><path d="M42 12l6 8-3-1-3 3-2-3-3 1zM16 26l4 6-2 0-2-2-2 2-2 0z" fill="#f6f8f8"/>
<path d="M0 54c14-6 30-4 46-2s32 0 46-4v10H0z" fill="#4f6b45"/>${[[6,54],[12,52],[80,50],[86,52]].map(([x,y])=>`<path d="M${x} ${y-14}l-5 14h10z" fill="#2f4a3a"/>`).join('')}
<path d="M0 58h92v50H0z" fill="url(#w${u})"/><path d="M0 58l16 20 10-8 16 22 14-16 10 8 26-26z" fill="#6a7a8a" opacity=".35"/><path d="M8 66h16M50 70h22M20 84h20M60 92h18" stroke="#cfe2e6" stroke-width="1" opacity=".55"/>
<path d="M34 86h22l-3 5H37z" fill="#8a5a36"/><path d="M36 86l12-6" stroke="#4a3220" stroke-width="1.2"/><path d="M34 92h22" stroke="#cfe2e6" stroke-width=".8" opacity=".6"/>`},
 paris:{n:'Paris rooftops',o:'L',cap:'Paris',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e9b8a8"/><stop offset="1" stop-color="#f6e2c6"/></linearGradient></defs><rect width="104" height="82" fill="url(#s${u})"/>
<circle cx="22" cy="22" r="7" fill="#fff2d0" opacity=".9"/><path d="M76 66L82 20l6 46z" fill="#6e5a6e"/><path d="M79 44h6M78 54h8M80 32h4" stroke="#6e5a6e" stroke-width="1.6"/><path d="M82 20v-6" stroke="#6e5a6e" stroke-width="1"/><path d="M76 66c2-6 10-6 12 0" fill="#f6e2c6"/>
<path d="M0 56h104v26H0z" fill="#e9dccb"/><path d="M0 56l6-8h26l6 8zM36 56l6-10h22l6 10zM66 58l4-6h24l4 6z" fill="#7a8494"/>
<g fill="#f3ecdc">${[4,14,24,40,50,60,70,82,92].map(x=>`<path d="M${x} 60h6v8h-6z"/>`).join('')}</g><g fill="#ffd98a">${[[5,61],[25,61],[51,61],[83,61]].map(([x,y])=>`<path d="M${x} ${y}h4v6h-4z"/>`).join('')}</g>
<g fill="#9a6a52">${[[10,44],[22,46],[48,42],[58,44],[80,48]].map(([x,y])=>`<path d="M${x} ${y}h4v6h-4z"/>`).join('')}</g><path d="M0 72h104v10H0z" fill="#c9b49a"/><g stroke="#6e5a4e" stroke-width="1">${[6,22,38,54,70,86].map(x=>`<path d="M${x} 72v-3h8v3"/>`).join('')}</g>`},
 village:{n:'Snowy village',o:'L',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1f2c4a"/><stop offset="1" stop-color="#4a5a7a"/></linearGradient></defs><rect width="104" height="82" fill="url(#s${u})"/>
<circle cx="84" cy="14" r="6" fill="#f6efd8"/><path d="M0 50c20-10 40-12 60-6s34 4 44 0v38H0z" fill="#dfe6ee"/><path d="M0 62c30-6 70-6 104 0v20H0z" fill="#f3f6f8"/>
<path d="M50 44V22l4-10 4 10v22z" fill="#6a5a6e"/><path d="M50 22h8l-4-10z" fill="#f3f6f8"/><path d="M53 30h2v4h-2z" fill="#ffd98a"/>
${[[14,52,16,'#8a5a36'],[34,54,14,'#a8693f'],[64,52,16,'#6e5a7a'],[84,56,14,'#8a5a36']].map(([x,y,w,c])=>`<path d="M${x} ${y}h${w}v10h-${w}z" fill="${c}"/><path d="M${x-2} ${y+1}l${w/2+2}-8 ${w/2+2} 8z" fill="#f3f6f8"/><path d="M${x+3} ${y+3}h3v3h-3zM${x+w-6} ${y+3}h3v3h-3z" fill="#ffd98a"/>`).join('')}
<g fill="#fff">${[[8,10],[20,24],[36,8],[46,30],[66,22],[74,34],[92,28],[28,40],[98,44],[12,36]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1"/>`).join('')}</g>`},
 meadow:{n:'Wildflower meadow',o:'L',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9cc0dc"/><stop offset="1" stop-color="#e6eedc"/></linearGradient></defs><rect width="104" height="82" fill="url(#s${u})"/>
<ellipse cx="70" cy="14" rx="18" ry="4" fill="#fff" opacity=".7"/><path d="M0 40c24-6 50-6 74-2s24 2 30 0v44H0z" fill="#a9b878"/><path d="M80 40V22" stroke="#4a3a2a" stroke-width="2.4"/><circle cx="80" cy="20" r="11" fill="#6f8a4c"/><circle cx="74" cy="24" r="7" fill="#7f9a5a"/>
<path d="M0 52c30-4 70-4 104 0v30H0z" fill="#8fa864"/>${Array.from({length:46},(_,i)=>{const x=(i*37)%104,y=54+((i*23)%26);return `<path d="M${x} ${y+4}v-4" stroke="#5f7a45" stroke-width=".8"/><circle cx="${x}" cy="${y}" r="${1.2+(i%3)*.4}" fill="${['#c4553c','#f3ecdc','#e4b64a','#9a7ac4','#d9707e'][i%5]}"/>`}).join('')}`},
 moonsea:{n:'Moonlit sea',o:'P',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#1a2440"/><stop offset="1" stop-color="#3a4a6a"/></linearGradient></defs><rect width="92" height="108" fill="url(#s${u})"/>
<circle cx="58" cy="24" r="10" fill="#f6efd8"/><circle cx="54" cy="22" r="2" fill="#e6dcc0"/><g fill="#f3ebd6">${[[10,10],[24,30],[80,12],[84,40],[16,44],[40,8]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".7"/>`).join('')}</g>
<path d="M0 60h92v48H0z" fill="#22304a"/>${[64,70,77,85,94].map((y,i)=>`<path d="M${52-i*3} ${y}h${12+i*6}" stroke="#f6efd8" stroke-width="1.2" opacity="${.8-i*.12}"/>`).join('')}
<path d="M0 46c8 0 14 4 18 14H0z" fill="#2a2638"/><path d="M8 40h5v12H8z" fill="#efe6cf"/><path d="M7 40l3-4 3 4z" fill="#3a332c"/><path d="M13 42l40-8v3z" fill="#fff2d0" opacity=".25"/>
<path d="M0 96c10-4 22-2 30 2s14 6 16 10H0z" fill="#2a2638"/>`},
 cows:{n:'Highland cows',o:'L',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#b4c4cc"/><stop offset="1" stop-color="#eee2c8"/></linearGradient></defs><rect width="104" height="82" fill="url(#s${u})"/>
<path d="M0 34c14-10 30-14 44-8s22 8 34 2 20-6 26-4v58H0z" fill="#8e8aa0" opacity=".7"/><path d="M0 48c24-8 54-8 104-2v36H0z" fill="#8a9a5a"/><path d="M0 62c30-4 70-4 104 0v20H0z" fill="#9aa864"/>
<g transform="translate(34 50)"><path d="M4 8c0-8 30-8 34 0v10H4z" fill="#b5653f"/><path d="M6 18v8M12 18v8M30 18v8M36 18v8" stroke="#7a4a2e" stroke-width="3"/><path d="M2 4c-6 0-10 4-8 10 2 4 8 4 10 0z" fill="#c97a4a"/><path d="M-2 2c-4-4-8-2-10-6M2 2c4-4 8-2 10-6" stroke="#efe6cf" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-6 6c2-3 8-3 10 0" stroke="#e09a6a" stroke-width="2.4" fill="none"/><path d="M38 6c4 0 6 4 4 8" stroke="#b5653f" stroke-width="2" fill="none"/></g>
<g transform="translate(76 58) scale(.6)"><path d="M4 8c0-8 30-8 34 0v10H4z" fill="#d9a066"/><path d="M6 18v8M36 18v8" stroke="#8a5a36" stroke-width="3"/><path d="M2 4c-6 0-10 4-8 10 2 4 8 4 10 0z" fill="#e0b07a"/><path d="M-2 2c-4-4-8-2-10-6M2 2c4-4 8-2 10-6" stroke="#efe6cf" stroke-width="2" fill="none"/></g>`},
 library:{n:'Cosy library',o:'P',cap:'',art:u=>`<rect width="92" height="108" fill="#3a2b1e"/>
${[14,34,54].map(y=>`<path d="M4 ${y}h44" stroke="#5a3a24" stroke-width="2.4"/>`+Array.from({length:10},(_,i)=>`<path d="M${6+i*4} ${y-1}v-${10+(i*7)%5}" stroke="${['#a8693f','#5f6b45','#c99b49','#6e5a7a','#b9786d','#4f6b6a'][(i+y)%6]}" stroke-width="3.2"/>`).join('')).join('')}
<path d="M56 6h32v40H56z" fill="#2a3a5a"/><path d="M72 6v40M56 26h32" stroke="#5a3a24" stroke-width="2"/><circle cx="80" cy="14" r="3" fill="#f6efd8"/>
<path d="M54 64h34v34H54z" fill="#8a5a36"/><path d="M60 72h22v26H60z" fill="#1f1812"/><path d="M64 98c0-10 6-14 7-20 3 6 8 10 7 20z" fill="#e8823a"/><path d="M67 98c0-6 3-8 4-12 2 4 4 6 4 12z" fill="#ffd98a"/><path d="M52 62h38v4H52z" fill="#6e4a2c"/>
<path d="M8 74c0-8 30-8 30 0v16H8z" fill="#9a4a32"/><path d="M4 80h8v16H4zM34 80h8v16h-8z" fill="#b5653f"/><path d="M10 90h26v8H10z" fill="#8a3f2a"/><path d="M0 100h92v8H0z" fill="#5a3a24"/><circle cx="62" cy="80" r="30" fill="#ffb060" opacity=".08"/>`}
});
ADD_SCENES.push('cottage','lake','paris','village','meadow','moonsea','cows','library');
/* ---- your photos, illustrated to match the shelf ---- */
const ILLPAL=[[58,43,30],[90,58,36],[122,82,54],[168,105,63],[201,155,73],[230,220,195],[243,236,220],[201,138,127],[185,120,109],[163,173,134],[111,138,76],[79,107,69],[63,90,58],[143,168,176],[127,166,196],[79,138,138],[47,74,94],[110,90,122],[167,140,196],[217,112,126],[196,85,60],[228,182,74],[155,154,160],[42,38,56]];
function illustrate(src){return new Promise((res,rej)=>{const im=new Image();im.onload=()=>{try{const W=416,H=328;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');x.drawImage(im,0,0,W,H);
 const d=x.getImageData(0,0,W,H),p=d.data,N=W*H;
 /* 1. light levels: stretch the darkest and brightest 2% so the picture is bright and clear */
 const hist=new Uint32Array(256);for(let i=0;i<p.length;i+=4)hist[Math.round(p[i]*.3+p[i+1]*.59+p[i+2]*.11)]++;let lo=0,hi=255,acc=0;for(;lo<255;lo++){acc+=hist[lo];if(acc>N*.02)break}acc=0;for(;hi>0;hi--){acc+=hist[hi];if(acc>N*.015)break}
 const span=Math.max(40,hi-lo);for(let i=0;i<p.length;i+=4)for(let ch=0;ch<3;ch++){let v=(p[i+ch]-lo)/span;v=Math.min(1,Math.max(0,v));v=Math.pow(v,.85);p[i+ch]=v*255}
 /* 2. soft painterly brush strokes */
 const o=new Uint8ClampedArray(p.length),r=4;
 for(let y=0;y<H;y++)for(let X=0;X<W;X++){let best=1e9,br=0,bg=0,bb=0;for(const [dx,dy] of [[-r,-r],[0,-r],[-r,0],[0,0]]){let sr=0,sg=0,sb=0,sl=0,sl2=0,n=0;for(let j=0;j<=r;j++)for(let i=0;i<=r;i++){const xx=Math.min(W-1,Math.max(0,X+dx+i)),yy=Math.min(H-1,Math.max(0,y+dy+j)),k=(yy*W+xx)*4;const R=p[k],G=p[k+1],B=p[k+2],L=R*.3+G*.59+B*.11;sr+=R;sg+=G;sb+=B;sl+=L;sl2+=L*L;n++}const v=sl2/n-(sl/n)**2;if(v<best){best=v;br=sr/n;bg=sg/n;bb=sb/n}}
  /* 3. richer, warmer colour, nudged a little towards the shelf's painted palette */
  const m=(br+bg+bb)/3;let R=m+(br-m)*1.15+8,G=m+(bg-m)*1.15+4,B=m+(bb-m)*1.1-2;let q=ILLPAL[0],qd=1e9;for(const c2 of ILLPAL){const dd=(R-c2[0])**2+(G-c2[1])**2+(B-c2[2])**2;if(dd<qd){qd=dd;q=c2}}
  const k=(y*W+X)*4;o[k]=R*.78+q[0]*.22;o[k+1]=G*.78+q[1]*.22;o[k+2]=B*.78+q[2]*.22;o[k+3]=255}
 {const t2=new Uint8ClampedArray(o);for(let y=1;y<H-1;y++)for(let X=1;X<W-1;X++)for(let ch=0;ch<3;ch++){let s2=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)s2+=t2[((y+j)*W+X+i)*4+ch]*(i||j?(i&&j?1:2):4);o[(y*W+X)*4+ch]=s2/16}}
 /* 4. fine ink outlines, paper grain and a warm glow */
 const lum=i=>o[i]*.3+o[i+1]*.59+o[i+2]*.11;const f=new Uint8ClampedArray(o);let s=12345;const rnd=()=>(s=s*16807%2147483647)/2147483647;
 for(let y=0;y<H;y++)for(let X=0;X<W;X++){const k=(y*W+X)*4;let e=0;if(y>0&&X>0&&y<H-1&&X<W-1){const a=(dx,dy)=>lum(((y+dy)*W+X+dx)*4);const gx=a(1,-1)+2*a(1,0)+a(1,1)-a(-1,-1)-2*a(-1,0)-a(-1,1),gy=a(-1,1)+2*a(0,1)+a(1,1)-a(-1,-1)-2*a(0,-1)-a(1,-1);e=Math.min(.38,Math.max(0,(Math.hypot(gx,gy)-90)/220))}
  const dx=(X-W*.5)/(W*.6),dy=(y-H*.42)/(H*.6),glow=1+.07*Math.max(0,1-(dx*dx+dy*dy)),n=(rnd()-.5)*7;
  f[k]=(o[k]*(1-e)+70*e)*glow+n+3;f[k+1]=(o[k+1]*(1-e)+52*e)*glow+n+1;f[k+2]=(o[k+2]*(1-e)+40*e)*glow+n-2}
 x.putImageData(new ImageData(f,W,H),0,0);res(c.toDataURL('image/jpeg',.86))}catch(err){rej(err)}};im.onerror=rej;im.src=src})}
{const e0=frameEdit;frameEdit=function(id){e0(id);if(!fdraft||!$('#fphoto'))return;const lbl=$('.fphoto span:last-child');if(lbl)lbl.textContent='From your photos';
 if(fdraft.sc==='photo'&&!fdraft.pm)fdraft.pm='photo';
 $('.fscenes').insertAdjacentHTML('afterend',`<div class="fstyles fpm" id="fpm"${fdraft.sc==='photo'&&fdraft.raw?'':' hidden'}><button type="button" class="chip" data-fpm="ill" aria-pressed="${fdraft.pm==='ill'}">Painted to match my shelf</button><button type="button" class="chip" data-fpm="photo" aria-pressed="${fdraft.pm!=='ill'}">Photo as it is</button></div>`);
 const redraw=()=>{const pv=$('#fprev');if(pv)pv.innerHTML=frameSVG(fdraft,{noattr:1,u:'p'});document.querySelectorAll('[data-fsc]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fsc===fdraft.sc));document.querySelectorAll('[data-fpm]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fpm===fdraft.pm));const fp=$('#fpm');if(fp)fp.hidden=!(fdraft.sc==='photo'&&fdraft.raw)};
 $('#fpm').onclick=e=>{const b=e.target.closest('[data-fpm]');if(!b||!fdraft.raw)return;fdraft.pm=b.dataset.fpm;fdraft.ph=fdraft.pm==='ill'?fdraft.ill:fdraft.raw;redraw()};
 $('.fscenes').addEventListener('click',()=>setTimeout(redraw,0));
 $('#fphoto').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;$('#fmsg').textContent='Painting your photo to match the shelf…';try{const raw=await shrinkPhoto(file);let ill=raw;try{ill=await illustrate(raw)}catch(err){}Object.assign(fdraft,{raw,ill,pm:'ill',ph:ill,sc:'photo'});$('#fmsg').textContent='';redraw()}catch(err){$('#fmsg').textContent="That photo couldn't be opened. Try another one."}}}}
function framesSave(){if(!fdraft)return;const f={id:fdraft.id,sc:fdraft.sc,st:fdraft.st,cap:(fdraft.cap||'').trim().slice(0,18)};if(f.sc==='photo'){f.ph=fdraft.ph;if(fdraft.raw)f.raw=fdraft.raw;if(fdraft.ill)f.ill=fdraft.ill;f.pm=fdraft.pm||'photo'}const i=state.frames.findIndex(x=>x.id===f.id);if(i>=0)state.frames[i]=f;else state.frames.push(f);fdraft=null;framesSync();persist();framesList()}
/* ---- zoom the shelves in and out: pinch, or the - and + buttons. The shelves are laid out wider or narrower and scaled to fit, so books keep their shape ---- */
{const ZK='shelf-zoom',MIN=.4,MAX=1.3;let Z=1;try{Z=Math.min(MAX,Math.max(MIN,+localStorage.getItem(ZK)||1))}catch(e){}
 const sh=$('#shelves'),cs=$('.case');let T=Z,ct=0,raf=0,pend=1;
 const clamp=z=>Math.min(MAX,Math.max(MIN,z));
 const lbl=z=>{const l=$('#zlbl');if(l)l.textContent=Math.round(z*100)+'%'};
 const fitH=()=>{sh.style.marginBottom=Z===1?'':((Z-1)*sh.offsetHeight)+'px'};
 const apply=()=>{sh.style.zoom='';sh.style.setProperty('--z',Z);if(Z===1){sh.style.width='';sh.style.transform='';sh.style.transformOrigin=''}else{sh.style.width=`calc(100% / ${Z})`;sh.style.transformOrigin='0 0';sh.style.transform=`scale(${Z})`}fitH()};
 try{new ResizeObserver(fitH).observe(sh)}catch(e){}
 const origin=y=>{cs.style.transformOrigin=`50% ${y-cs.getBoundingClientRect().top}px`};
 const preview=(s,anim)=>{pend=s;if(raf)return;raf=requestAnimationFrame(()=>{raf=0;cs.style.transition=anim?'transform .18s ease-out':'none';cs.style.transform=pend===1?'':`scale(${pend})`})};
 const commit=anchorY=>{const z=Math.round(clamp(T)*100)/100;cancelAnimationFrame(raf);raf=0;cs.style.transition='none';
  let el=document.elementFromPoint(innerWidth/2,anchorY);el=el&&el.closest('.cell,.bk,.tag');cs.style.transform='';if(z===Z){cs.style.willChange='';return}const top=el?el.getBoundingClientRect().top:0;
  const from=T/Z;Z=z;try{localStorage.setItem(ZK,Z)}catch(e){}cs.style.transform=from===1?'':`scale(${from})`;
  (window.softly||(f=>f()))(()=>{cs.style.transform='';cs.style.willChange='';window._zoomed=performance.now();apply();fit();if(typeof isMoody==='function'&&isMoody()){moodyDecor();fitTitles()}ivy();fitH();if(el)scrollBy({top:el.getBoundingClientRect().top-top,behavior:'instant'})})};
 apply();
 cs.insertAdjacentHTML('beforebegin',`<div class="zoomctl" role="group" aria-label="Shelf size"><button type="button" id="zout" aria-label="Smaller shelves, see more">−</button><span id="zlbl"></span><button type="button" id="zin" aria-label="Bigger books">+</button></div>`);lbl(Z);
 const step=d=>{T=clamp(Math.round((T+d)*10)/10);lbl(T);origin(innerHeight/2);preview(T/Z,true);clearTimeout(ct);ct=setTimeout(()=>commit(innerHeight/2),260)};
 $('#zout').onclick=()=>step(-.1);$('#zin').onclick=()=>step(.1);
 let p0=0,z0=1,mid=0,pinch=false;const dist=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
 cs.addEventListener('touchstart',e=>{if(e.touches.length===2){if(e.cancelable)e.preventDefault();cs.style.willChange='transform';pinch=true;clearTimeout(ct);p0=dist(e.touches)||1;z0=T=Z;mid=(e.touches[0].clientY+e.touches[1].clientY)/2;origin(mid)}},{passive:false});
 cs.addEventListener('touchmove',e=>{if(pinch&&e.touches.length===2){T=clamp(z0*dist(e.touches)/p0);lbl(T);preview(T/Z,false)}},{passive:true});
 const end=()=>{if(!pinch)return;pinch=false;commit(mid)};
 cs.addEventListener('touchend',e=>{if(e.touches.length<2)end()});cs.addEventListener('touchcancel',end);
 for(const ev of ['gesturestart','gesturechange','gestureend'])cs.addEventListener(ev,e=>e.preventDefault(),{passive:false});
 cs.addEventListener('wheel',e=>{if(!e.ctrlKey)return;e.preventDefault();if(!ct)origin(e.clientY);T=clamp(T*(1-e.deltaY*.01));lbl(T);preview(T/Z,false);clearTimeout(ct);const y=e.clientY;ct=setTimeout(()=>{ct=0;commit(y)},200)},{passive:false})}
/* ---- real book covers in the book details ---- */
const coverMem={};
async function findCover(b,force){if(!force&&b.cv&&!b.cv.startsWith('-'))return {url:b.cv};if(!force&&b.cv&&b.cv.startsWith('-')){const d=b.cv.slice(1);if(d&&(Date.now()-Date.parse(d))<12096e5)return {url:null,why:'none'}}
 if(!force&&coverMem[b.id])return coverMem[b.id];let url=null,ok=0,fail=0;const same=a=>sur(a).toLowerCase()===sur(b.a).toLowerCase();
 const g=fetch('https://www.googleapis.com/books/v1/volumes?q='+(b.ib?'isbn:'+b.ib:'intitle:'+encodeURIComponent(b.t)+'+inauthor:'+encodeURIComponent(sur(b.a)))+'&maxResults=8&printType=books').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{ok++;const it=(j.items||[]).map(i=>i.volumeInfo||{}).find(v=>v.imageLinks&&(v.authors||[]).some(same));return it?(it.imageLinks.thumbnail||it.imageLinks.smallThumbnail).replace(/^http:/,'https:').replace('&edge=curl',''):null}).catch(()=>{fail++;return null});
 const o=fetch('https://openlibrary.org/search.json?'+(b.ib?'isbn='+b.ib:'title='+encodeURIComponent(b.t)+'&author='+encodeURIComponent(sur(b.a)))+'&limit=5&fields=cover_i,author_name').then(r=>{if(!r.ok)throw 0;return r.json()}).then(j=>{ok++;const d=(j.docs||[]).find(d=>d.cover_i&&(d.author_name||[]).some(same))||(j.docs||[]).find(d=>d.cover_i);return d?'https://covers.openlibrary.org/b/id/'+d.cover_i+'-M.jpg':null}).catch(()=>{fail++;return null});
 const [gu,ou]=await Promise.all([g,o]);url=gu||ou;
 const res={url,why:url?'':(ok?'none':'offline'),alt:gu&&ou?ou:null};coverMem[b.id]=res;
 if(url){b.cv=url}else if(ok){b.cv='-'+today()}try{localStorage.setItem(SKEY,JSON.stringify(state))}catch(e){}return res}
function coverPhoto(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file);const im=new Image();im.onload=()=>{const W=240,H=Math.round(240*im.height/im.width);const c=document.createElement('canvas');c.width=W;c.height=Math.min(H,400);c.getContext('2d').drawImage(im,0,0,W,H);URL.revokeObjectURL(u);res(c.toDataURL('image/jpeg',.8))};im.onerror=()=>{URL.revokeObjectURL(u);rej()};im.src=u})}
function showCover(b,force){const f=$('#dcover'),m=$('#dcmsg');if(!f)return;
 if(b.cvp){f.innerHTML=`<img alt="Cover of ${esc(b.t)}" src="${esc(b.cvp)}">`;if(m)m.innerHTML=`<label class="lnk">Change photo<input type="file" accept="image/*" id="dcfile" hidden></label> · <button type="button" class="lnk" id="dcdel">Remove</button>`;return}
 if(m)m.textContent='Looking for the cover…';
 findCover(b,force).then(r=>{if($('#panel').dataset.id!==b.id||!$('#dcover'))return;const msg=$('#dcmsg');
  const tail=`<label class="lnk">Use my own photo<input type="file" accept="image/*" id="dcfile" hidden></label>`;
  if(!r.url){if(msg)msg.innerHTML=(r.why==='offline'?'The cover search isn’t reachable right now. ':'No cover found for this one. ')+`<button type="button" class="lnk" id="dcretry">Try again</button> · `+tail;return}
  const im=new Image();im.alt='Cover of '+b.t;im.onload=()=>{if(im.naturalWidth<30){if(msg)msg.innerHTML='No cover found for this one. '+tail;return}const fc=$('#dcover');if(!fc)return;fc.innerHTML='';fc.appendChild(im);fc.classList.add('real');if(msg)msg.innerHTML=`<button type="button" class="lnk" id="dcretry">Wrong cover?</button> · `+tail};
  im.onerror=()=>{if(msg)msg.innerHTML='The cover picture wouldn’t load. '+`<button type="button" class="lnk" id="dcretry">Try again</button> · `+tail};im.src=r.url})}
{const d0=detail;detail=function(b,c){d0(b,c);if(!b)return;const h=$('#panel h2');if(!h)return;
 h.insertAdjacentHTML('beforebegin',`<div class="dcbox"><figure class="dcover" id="dcover">${face(b).replace('data-open','data-x')}</figure><p class="dcmsg" id="dcmsg"></p></div>`);showCover(b)}}
document.addEventListener('click',e=>{const b=find($('#panel')?.dataset.id||'');if(!b)return;
 if(e.target.closest('#dcretry')){delete b.cv;delete coverMem[b.id];showCover(b,true)}
 else if(e.target.closest('#dcdel')){delete b.cvp;try{localStorage.setItem(SKEY,JSON.stringify(state))}catch(err){}showCover(b)}});
document.addEventListener('change',async e=>{if(e.target.id!=='dcfile')return;const b=find($('#panel').dataset.id);const file=e.target.files?.[0];if(!b||!file)return;try{b.cvp=await coverPhoto(file);try{localStorage.setItem(SKEY,JSON.stringify(state))}catch(err){}showCover(b)}catch(err){const m=$('#dcmsg');if(m)m.textContent="That photo couldn't be opened."}});
