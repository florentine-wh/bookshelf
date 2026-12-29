/* Version 33: "Your year in books", a set of story pages (1080 x 1920) made from the shelf, to flip through and save.
   Which books belong to the year: books finished in it, bought books that arrived in it, and then the newest Kindle
   loans, up to the number Kindle counted (the Kindle list is in the order the books were borrowed). A book that
   doesn't belong can be taken out by hand. Everything is drawn on the phone. Loaded before theme4.js. */
const rcYear=()=>{const d=new Date();return d.getMonth()===0?d.getFullYear()-1:d.getFullYear()};
const rcKeep=y=>{state.rc=state.rc||{};return state.rc[y]=state.rc[y]||{fav:[],out:[]}};
function rcData(y){const Y=String(y),k=(state.rc||{})[y]||{fav:[],out:[]},out=new Set(k.out),kb=state.kb&&String(state.kb.y)===Y?state.kb:null,yc=yearCount(y);
 const R=state.books.filter(b=>b.st==='read'&&!out.has(b.id)),new_=(a,b)=>(b.o||0)-(a.o||0);
 const here=R.filter(b=>(b.fd||'').startsWith(Y)&&(!kb||isPaper(b)||b.fd>kb.asOf));let L=here.slice();
 if(kb){const H=new Set(here),K=R.filter(b=>!H.has(b)&&!isPaper(b));const sure=K.filter(b=>(b.fd||b.d||'').startsWith(Y));const S=new Set(sure);
  const loans=K.filter(b=>!S.has(b)&&b.src==='ku'&&!(b.fd||'').match(/^\d/)).sort(new_);L=L.concat(sure.concat(loans).slice(0,kb.n))}
 L.sort(new_);const top=(key,min)=>{const M=new Map();for(const b of L){const v=key(b);if(!v)continue;(M.get(v)||M.set(v,[]).get(v)).push(b)}return [...M].filter(e=>e[1].length>=min).sort((a,b)=>b[1].length-a[1].length)};
 const S=typeof streakOf==='function'?streakOf():{weeks:0,days:0,best:0};
 return {y,L,n:yc.total,guess:!!kb,authors:top(b=>b.a,1).slice(0,5),genres:top(b=>b.v,1).slice(0,5),series:top(b=>b.s?b.s+'|'+b.a:'',2).slice(0,4),
  fav:k.fav.map(id=>state.books.find(b=>b.id===id)).filter(Boolean).slice(0,5),weeks:S.weeks,best:S.best,mins:y===new Date().getFullYear()?yearMins():0,
  nA:new Set(L.map(b=>b.a)).size,who:String((document.querySelector('#title')||{}).textContent||'').trim()}}

/* ---- drawing ---- */
const RCW=1080,RCH=1920;
const RCP={moody:{bg:'#141a17',bg2:'#0c100e',pat:'#c9a55e14',ink:'#f2e8d0',soft:'#c9bda0',gold:'#d9b46a',w1:'#5a3c26',w2:'#3a2618',w3:'#1c120b'},
 acad:{bg:'#241014',bg2:'#130709',pat:'#c9a55e17',ink:'#f2e8d0',soft:'#cdb9a4',gold:'#d9b46a',w1:'#5a3c26',w2:'#38231a',w3:'#1a0f0a'},
 light:{bg:'#f3ead6',bg2:'#e6d8ba',pat:'#7e94792b',ink:'#33241a',soft:'#6b543c',gold:'#8a4a22',w1:'#c99a66',w2:'#a87a4b',w3:'#6f4c2c'}};
const rcPal=()=>{const H=document.documentElement.classList;return RCP[H.contains('t-mid')?'mid':H.contains('t-pop')?'pop':H.contains('t-acad')?'acad':H.contains('t-light')?'light':'moody']};
const RF={num:'700 {}px "Bodoni Moda",Didot,Georgia,serif',cap:'500 {}px Cinzel,Georgia,serif',txt:'400 {}px "Crimson Text",Georgia,serif',it:'italic 400 {}px Lora,Georgia,serif',ty:'700 {}px "American Typewriter","Courier New",monospace'};
function rcT(c,t,x,y,f,size,color,max,align){t=String(t);let s=size;c.textAlign=align||'center';c.textBaseline='alphabetic';c.font=RF[f].replace('{}',s);
 while(max&&s>22&&c.measureText(t).width>max){s-=2;c.font=RF[f].replace('{}',s)}c.fillStyle=color;c.fillText(t,x,y);return c.measureText(t).width}
function rcWrap(c,t,x,y,f,size,color,max,lh,lines){c.font=RF[f].replace('{}',size);const W=String(t).split(' '),L=[];let l='';for(const w of W){const q=l?l+' '+w:w;if(c.measureText(q).width>max&&l){L.push(l);l=w}else l=q}L.push(l);
 if(L.length>lines)return rcWrap(c,t,x,y,f,size-4,color,max,lh*(size-4)/size,lines);L.forEach((s,i)=>rcT(c,s,x,y+i*lh,f,size,color,max));return y+L.length*lh}
function rcBack(c,P){const g=c.createRadialGradient(540,560,80,540,900,1250);g.addColorStop(0,P.bg);g.addColorStop(1,P.bg2);c.fillStyle=g;c.fillRect(0,0,RCW,RCH);
 c.strokeStyle=P.pat;c.lineWidth=2.5;for(let r=0;r<17;r++)for(let i=0;i<10;i++){const x=i*120+(r%2?60:0),y=r*120+20;c.beginPath();c.moveTo(x,y-34);c.quadraticCurveTo(x+26,y,x,y+34);c.quadraticCurveTo(x-26,y,x,y-34);c.moveTo(x-46,y);c.quadraticCurveTo(x-24,y-14,x-14,y);c.moveTo(x+46,y);c.quadraticCurveTo(x+24,y-14,x+14,y);c.stroke()}
 c.strokeStyle=P.gold;c.lineWidth=3;c.strokeRect(44,44,RCW-88,RCH-88);c.lineWidth=1.2;c.strokeRect(56,56,RCW-112,RCH-112);
 for(const [x,y,a,b] of [[44,44,1,1],[RCW-44,44,-1,1],[44,RCH-44,1,-1],[RCW-44,RCH-44,-1,-1]]){c.save();c.translate(x,y);c.scale(a,b);c.fillStyle=P.bg2;c.fillRect(-4,-4,52,52);c.beginPath();c.moveTo(0,64);c.quadraticCurveTo(8,8,64,0);c.moveTo(0,64);c.quadraticCurveTo(34,34,64,0);c.lineWidth=3;c.stroke();c.beginPath();c.arc(20,20,5,0,7);c.fillStyle=P.gold;c.fill();c.restore()}}
function rcFoot(c,P,d){rcT(c,d.who,540,1808,'cap',30,P.soft,820)}
function rcPlank(c,P,y,x,w){x=x===undefined?90:x;w=w||900;const g=c.createLinearGradient(0,y,0,y+26);g.addColorStop(0,P.w1);g.addColorStop(1,P.w2);c.fillStyle='#0005';c.fillRect(x+6,y+26,w-12,12);c.fillStyle=g;c.fillRect(x,y,w,26);c.fillStyle='#ffffff22';c.fillRect(x,y,w,3);c.fillStyle=P.w3;c.fillRect(x,y+24,w,3)}
/* a standing book: the same cloth colour and lettering as on the shelf */
function rcSpine(c,b,x,yb,w,h,title){const [col,ink]=mcol(b);c.save();c.beginPath();c.roundRect(x,yb-h,w,h,Math.min(5,w*.12));c.fillStyle=col;c.fill();c.clip();
 const g=c.createLinearGradient(x,0,x+w,0);g.addColorStop(0,'#0006');g.addColorStop(.25,'#ffffff24');g.addColorStop(.5,'#0000');g.addColorStop(1,'#0007');c.fillStyle=g;c.fillRect(x,yb-h,w,h);
 c.fillStyle=ink;const t=Math.max(1,h*.008);for(const k of [.07,.095,.9,.925])c.fillRect(x,yb-h+h*k,w,t);
 if(title&&w>=26){let s=Math.min(w*.52,46);c.font=RF.txt.replace('{}',s);const tw=c.measureText(b.t).width,m=h*.76;if(tw>m)s*=m/tw;if(s>=13){c.translate(x+w/2,yb-h*.5);c.rotate(Math.PI/2);c.textAlign='center';c.font=RF.txt.replace('{}',s);c.fillStyle=ink;c.fillText(b.t,0,s*.33)}}c.restore();
 c.strokeStyle='#0009';c.lineWidth=1.2;c.strokeRect(x+.5,yb-h+.5,w-1,h-1)}
/* a lying book with its label */
function rcFlat(c,b,x,y,w,h,label,right){const [col,ink]=mcol(b);c.save();c.beginPath();c.roundRect(x,y,w,h,8);c.fillStyle=col;c.fill();c.clip();const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,'#ffffff2e');g.addColorStop(.35,'#0000');g.addColorStop(1,'#0008');c.fillStyle=g;c.fillRect(x,y,w,h);
 c.fillStyle=ink;for(const k of [22,30,w-32,w-24])c.fillRect(x+k,y,2.5,h);c.restore();c.strokeStyle='#000a';c.lineWidth=1.5;c.strokeRect(x,y,w,h);
 const rw=right?rcT(c,right,x+w-50,y+h*.66,'num',h*.44,ink,140,'right')+26:0;rcT(c,label,x+50,y+h*.64,'txt',h*.42,ink,w-100-rw,'left')}
const rcSeed=s=>()=>(s=s*16807%2147483647)/2147483647;
function rcRow(c,P,B,yb,x,w,hmin,hmax,title,min){if(!B.length)return;const r=rcSeed(hash('r'+B[0].id+yb)%2147483646+1);const W=B.map(()=>.8+r()*.5),sum=W.reduce((a,b)=>a+b,0),u=Math.min(w/sum,min||90);let px=x+(w-u*sum)/2;B.forEach((b,i)=>{const bw=u*W[i];rcSpine(c,b,px,yb,bw-1.5,hmin+r()*(hmax-hmin),title);px+=bw})}
function rcLights(c,y){c.strokeStyle='#5b4a3a';c.lineWidth=3;c.beginPath();const f=x=>y+42*Math.sin(x/1080*Math.PI*3)**2;c.moveTo(70,f(70));for(let x=80;x<=1010;x+=10)c.lineTo(x,f(x));c.stroke();for(let x=100,i=0;x<=990;x+=74,i++){const yy=f(x)+14,g=c.createRadialGradient(x,yy,0,x,yy,46);g.addColorStop(0,'#ffe2a0aa');g.addColorStop(1,'#ffe2a000');c.fillStyle=g;c.fillRect(x-46,yy-46,92,92);c.beginPath();c.ellipse(x,yy,8,11,0,0,7);c.fillStyle='#fff1c4';c.fill()}}
const rcHead=(c,P,a,y)=>rcT(c,a,540,y||270,'cap',46,P.gold,860);

const RCS={
 cover(c,P,d){rcLights(c,150);const own=d.who.replace(/\s*bookshelf$/i,'');rcT(c,own&&own!==d.who?own:'My',540,440,'it',76,P.ink,860);rcT(c,d.y,540,790,'num',380,P.gold,900);rcT(c,'IN BOOKS',540,920,'cap',84,P.ink,860);
  const B=(d.fav.length?d.fav:[]).concat(d.L.filter(b=>!d.fav.includes(b))).slice(0,11);rcRow(c,P,B,1600,110,860,430,540,true,92);rcPlank(c,P,1600)},
 count(c,P,d){rcHead(c,P,'I READ');rcT(c,d.n,540,560,'num',320,P.ink,900);const days=Math.max(1,Math.min(365,Math.ceil((Date.now()-new Date(d.y,0,1))/864e5))),per=days/d.n;
  rcT(c,d.n===1?'book':'books',540,650,'cap',62,P.gold,800);rcT(c,per<1.3?'That\u2019s a new book almost every day':`That\u2019s about one every ${Math.round(per)} days`,540,730,'it',42,P.soft,860);
  const rows=d.L.length>120?6:d.L.length>60?5:d.L.length>25?3:d.L.length>10?2:1,h=(1690-800)/rows,per2=Math.ceil(d.L.length/rows);for(let r=0;r<rows;r++){const yb=800+h*(r+1)-30;rcRow(c,P,d.L.slice(r*per2,(r+1)*per2),yb,100,880,(h-40)*.78,(h-40)*.97,rows<3,96);rcPlank(c,P,yb)}},
 authors(c,P,d){rcHead(c,P,'MOST READ AUTHORS');const n=d.authors.length,h=1330/n;d.authors.forEach(([a,B],i)=>{const y=330+i*h;rcT(c,i+1,150,y+88,'num',84,P.gold,90);const w=rcT(c,a,220,y+84,'txt',64,P.ink,560,'left');rcT(c,B.length+(B.length===1?' book':' books'),960,y+82,'it',38,P.soft,190,'right');
   const m=B.slice(0,20);rcRow(c,P,m,y+h-52,100,880,(h-170)*.82,h-160,false,72);rcPlank(c,P,y+h-52)})},
 genres(c,P,d){const [g,B]=d.genres[0];rcHead(c,P,'MY FAVOURITE CORNER');const yb=rcWrap(c,g,540,440,'num',104,P.ink,880,116,2);rcT(c,`${Math.round(B.length/d.L.length*100)}% of my ${d.y}`,540,yb-20,'it',46,P.soft,800);
  const L=d.genres,m=L[0][1].length,h=Math.min(196,940/L.length);let y=1600-L.length*h;L.slice().reverse().forEach(([t,X],i)=>{const w=430+430*X.length/m;rcFlat(c,X[0],540-w/2+(i%2?14:-10),y,w,h-4,t,X.length);y+=h});rcPlank(c,P,1600)},
 series(c,P,d){const [k,B]=d.series[0],[s,a]=k.split('|');rcHead(c,P,'BIGGEST SERIES BINGE');const y=rcWrap(c,s,540,430,'num',96,P.ink,880,108,2);rcT(c,'by '+a,540,y-20,'it',46,P.soft,800);rcT(c,`${B.length} books`,540,y+60,'cap',52,P.gold,800);
  const S=B.slice().sort((x,z)=>(+x.n||99)-(+z.n||99)).slice(0,9);rcRow(c,P,S,1250,110,860,410,480,true,104);rcPlank(c,P,1250);
  if(d.series.length>1){rcT(c,'I also loved my time in',540,1390,'it',40,P.soft,800);d.series.slice(1,4).forEach(([q,X],i)=>rcT(c,`${q.split('|')[0]}  \u00b7  ${X.length}`,540,1470+i*76,'txt',54,P.ink,860))}},
 weeks(c,P,d){rcHead(c,P,'AND I NEVER STOPPED');c.save();c.shadowColor='#0009';c.shadowBlur=40;c.shadowOffsetY=16;const g=c.createLinearGradient(110,340,970,1640);g.addColorStop(0,'#faf3df');g.addColorStop(.6,'#efe3c6');g.addColorStop(1,'#dfcca2');c.fillStyle=g;c.beginPath();c.roundRect(110,340,860,1300,22);c.fill();c.restore();
  rcT(c,d.weeks,540,640,'ty',270,'#2a211b',780);rcT(c,'weeks in a row',540,730,'ty',62,'#a92a22',780);const yr=Math.floor(d.weeks/52.18*2)/2;if(yr>=1)rcT(c,`over ${yr%1?(yr>1?Math.floor(yr)+'\u00bd':'1\u00bd'):yr} year${yr===1?'':'s'} of reading`,540,800,'it',42,'#5a4632',780);
  c.fillStyle='#a92a22';c.fillRect(110,850,860,3);c.fillRect(110,858,860,2);const n=Math.min(d.weeks,400),cols=n>120?16:n>40?10:7,rows=Math.ceil(n/cols),q=Math.min(780/cols,730/rows),x0=540-q*cols/2,r=rcSeed(77),I=['#46307f','#2b3f86','#7a2348','#3a3478'];
  for(let i=0;i<n;i++){const s=q*.76;c.save();c.translate(x0+(i%cols+.5)*q+(r()-.5)*q*.08,885+(Math.floor(i/cols)+.5)*q);c.rotate((r()-.5)*.24);c.strokeStyle=c.fillStyle=I[Math.floor(r()*4)];c.globalAlpha=.16;c.beginPath();c.roundRect(-s/2,-s/2,s,s,s*.12);c.fill();c.globalAlpha=.92;c.lineWidth=q*.05;c.stroke();c.beginPath();c.moveTo(-s*.22,0);c.lineTo(-s*.05,s*.2);c.lineTo(s*.25,-s*.2);c.lineWidth=q*.075;c.lineCap='round';c.stroke();c.restore()}},
 favs(c,P,d){rcHead(c,P,d.fav.length===1?'MY FAVOURITE BOOK':'MY FAVOURITE BOOKS');rcT(c,'of '+d.y,540,350,'it',50,P.soft,800);const n=d.fav.length,h=Math.min(230,1180/n);let y=1620-n*h;d.fav.forEach((b,i)=>{const w=[800,850,770,830,790][i],x=540-w/2+[0,-14,18,-8,10][i];const [col,ink]=mcol(b);rcFlat(c,b,x,y,w,h-5,'','');rcT(c,b.t,540+(x+w/2-540),y+h*.5,'num',h*.3,ink,w-130);rcT(c,b.a,x+w/2,y+h*.77,'txt',h*.18,ink,w-150);y+=h});rcPlank(c,P,1620);
  if(n<4){const yy=1620-n*h-40;rcT(c,'\u2665',540,yy,'txt',120,P.gold)}},
 total(c,P,d){rcLights(c,140);rcT(c,`${d.y} IN BOOKS`,540,360,'cap',70,P.gold,860);const box=(x,y,w,a,b,f)=>{rcT(c,a,x+w/2,y+100,'num',f||120,P.ink,w-30);rcT(c,b,x+w/2,y+158,'it',36,P.soft,w-20)};
  const T=[[d.n,'books'],[d.nA,'authors']];if(d.weeks>3)T.push([d.weeks,'weeks in a row']);const w=900/T.length;T.forEach((t,i)=>box(90+i*w,420,w,t[0],t[1]));c.strokeStyle=P.gold;c.lineWidth=2;c.beginPath();c.moveTo(140,630);c.lineTo(940,630);c.stroke();
  const R=[['Author',d.authors[0]&&d.authors[0][0]],['Genre',d.genres[0]&&d.genres[0][0]],['Series',d.series[0]&&d.series[0][0].split('|')[0]]].filter(r=>r[1]);let y=720;for(const [a,b] of R){rcT(c,a,140,y,'cap',34,P.gold,220,'left');rcT(c,b,940,y+4,'txt',56,P.ink,580,'right');y+=92}
  const F=d.fav.length?d.fav:[];if(F.length){rcT(c,'FAVOURITES',540,y+40,'cap',34,P.gold,600);y+=112;for(const b of F){rcT(c,b.t,540,y,'txt',52,P.ink,820);y+=68}}
  const top=Math.max(y,1130),B=d.L.slice(0,16);rcRow(c,P,B,1640,100,880,Math.min(300,(1600-top)*.8),Math.min(400,1600-top),true,62);rcPlank(c,P,1640)}};
const rcPages=d=>['cover','count',d.L.length>=5&&'authors',d.L.length>=5&&'genres',d.series.length&&'series',d.weeks>=4&&'weeks',d.fav.length&&'favs','total'].filter(Boolean);
function rcDraw(cv,name,d){cv.width=RCW;cv.height=RCH;const c=cv.getContext('2d'),P=rcPal();rcBack(c,P);RCS[name](c,P,d);rcFoot(c,P,d)}

/* ---- the viewer ---- */
let rcOn=null;
async function rcFonts(){try{await Promise.race([Promise.all(Object.values(RF).map(f=>document.fonts.load(f.replace('{}',40),'A2'))),new Promise(r=>setTimeout(r,2500))])}catch(e){}}
async function rcOpen(y,at){if(rcOn)return;await rcFonts();const d=rcData(y),pages=rcPages(d);const ov=document.createElement('div');ov.className='rcov';ov.setAttribute('role','dialog');ov.setAttribute('aria-label',y+' in books');
 ov.innerHTML=`<div class="rcbar">${pages.map(()=>'<i></i>').join('')}</div><button type="button" class="rcx" aria-label="Close">×</button><canvas role="img"></canvas><div class="rcctl"><button type="button" data-rc="fav">${d.fav.length?'Change favourites':'Pick favourites'}</button><button type="button" data-rc="one">Save this page</button><button type="button" class="go" data-rc="all">Save all</button></div>`;
 document.body.appendChild(ov);document.body.style.overflow='hidden';const cv=ov.querySelector('canvas');const files=[];let i=Math.max(0,pages.indexOf(at)),busy=0;
 const name=k=>`${y}-in-books-${k+1}.jpg`;const toFile=(c,k)=>new Promise(r=>c.toBlob(b=>r(b?new File([b],name(k),{type:'image/jpeg'}):null),'image/jpeg',.93));
 const show=()=>{rcDraw(cv,pages[i],d);ov.querySelectorAll('.rcbar i').forEach((x,k)=>x.classList.toggle('on',k<=i));cv.setAttribute('aria-label',`Page ${i+1} of ${pages.length}`)};
 const step=n=>{const k=i+n;if(k<0||k>=pages.length)return;i=k;show()};show();
 /* the pictures are made ahead, because the phone only opens its share sheet straight after a tap */
 const ready=(async()=>{const off=document.createElement('canvas');for(let k=0;k<pages.length;k++){await new Promise(r=>setTimeout(r,60));if(!rcOn)return;rcDraw(off,pages[k],d);files[k]=await toFile(off,k)}off.width=off.height=1})();
 const give=async(F,btn)=>{F=F.filter(Boolean);if(!F.length)return;if(navigator.canShare&&navigator.canShare({files:F})){try{await navigator.share({files:F})}catch(e){if(e.name==='NotAllowedError')btn.textContent='Ready, tap again'}}
  else F.forEach((f,k)=>setTimeout(()=>{const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=f.name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000)},k*350))};
 const close=pop=>{if(!rcOn)return;rcOn=null;ov.remove();document.body.style.overflow='';removeEventListener('keydown',key,true);if(!pop&&history.state&&history.state.bs==='rcp')try{history.back()}catch(e){}};
 const key=e=>{if(e.key==='Escape'){e.stopImmediatePropagation();close()}else if(e.key==='ArrowRight')step(1);else if(e.key==='ArrowLeft')step(-1)};addEventListener('keydown',key,true);
 let sx=null;cv.addEventListener('pointerdown',e=>{sx=e.clientX});cv.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40){step(dx<0?1:-1);return}const r=cv.getBoundingClientRect();step(e.clientX<r.left+r.width*.33?-1:1)});
 ov.addEventListener('click',async e=>{if(e.target.closest('.rcx')){close();return}const b=e.target.closest('[data-rc]');if(!b||busy)return;const w=b.dataset.rc;
  if(w==='fav'){close();setTimeout(()=>rcPick(y),60);return}
  const need=()=>w==='one'?files[i]:files.filter(Boolean).length===pages.length;if(!need()){busy=1;const t=b.textContent;b.textContent='Getting ready\u2026';await ready;busy=0;b.textContent=t;if(!rcOn)return}await give(w==='one'?[files[i]]:files,b)});
 rcOn={close};try{history.pushState({bs:'rcp'},'')}catch(e){}}
addEventListener('popstate',()=>{if(rcOn)rcOn.close(true)});

/* ---- the year's books: tap for a favourite (five at most), x for a book from another year ---- */
function rcPick(y){const k=rcKeep(y),d=rcData(y);const L=d.L.slice().sort((a,b)=>k.fav.includes(b.id)-k.fav.includes(a.id)||(b.r||0)-(a.r||0));
 open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>My ${y} books</h2><p class="fmsg">Tap up to five favourites. ${d.guess?`Kindle only told us how many you read, so I took the newest ${d.L.length} on your shelf. `:''}Tap × if one isn\u2019t from ${y}.</p>
 <input type="search" id="rcq" placeholder="Find a book" aria-label="Find a book"><ul class="rclist">${L.map(b=>`<li data-k="${esc((b.t+' '+b.a).toLowerCase())}"><button type="button" data-rcf="${esc(b.id)}" aria-pressed="${k.fav.includes(b.id)}"><i>♥</i><span><b>${esc(b.t)}</b>${esc(b.a)}</span></button><button type="button" class="rcno" data-rco="${esc(b.id)}" aria-label="${esc(b.t)} isn\u2019t from ${y}">×</button></li>`).join('')}</ul><div class="rcdone"><button type="button" class="btn pri" id="rcgo">Show my ${y}</button></div>`);
 $('#rcq').oninput=e=>{const q=e.target.value.trim().toLowerCase();document.querySelectorAll('.rclist li').forEach(li=>li.hidden=!li.dataset.k.includes(q))};
 $('#rcgo').onclick=()=>{shut();setTimeout(()=>rcOpen(y,k.fav.length?'favs':'cover'),80)};
 document.querySelector('.rclist').onclick=e=>{const f=e.target.closest('[data-rcf]'),o=e.target.closest('[data-rco]');if(f){const id=f.dataset.rcf,i=k.fav.indexOf(id);if(i>=0)k.fav.splice(i,1);else if(k.fav.length<5)k.fav.push(id);else return;f.setAttribute('aria-pressed',i<0);persist()}
  else if(o){const id=o.dataset.rco;k.out.push(id);k.fav=k.fav.filter(x=>x!==id);persist();o.closest('li').remove()}}}

/* ---- the way in: a tile from mid December to the end of January, and a link at the foot of the page all year ---- */
function rcTile(){const y=rcYear(),m=new Date();const n=yearCount(y).total,side=$('.wside');let t=$('#rctile');const time=(m.getMonth()===11&&m.getDate()>=15)||m.getMonth()===0;
 if(side&&time&&n>=3){if(!t){t=document.createElement('button');t.type='button';t.id='rctile';t.className='rctile';side.prepend(t);t.onclick=()=>rcOpen(rcYear())}t.innerHTML=`<strong>${y}</strong><span><b>My year in books</b><em>${n} books, ready to look back on</em></span>`}else if(t)t.remove();
 const f=$('.bktools');if(f&&!$('#rclink')&&n>=3){f.insertAdjacentHTML('afterbegin','<button class="lnk" id="rclink" type="button">My year in books</button> \u00b7 ');$('#rclink').onclick=()=>rcOpen(rcYear())}}
{const r=render;render=function(){r.apply(this,arguments);rcTile()}}
{const st=document.createElement('style');st.textContent=`
.rctile{grid-column:1/-1;display:flex;align-items:center;gap:14px;width:100%;padding:14px 16px;border-radius:14px;border:1.5px solid #c9a55e;outline:1px solid #c9a55e66;outline-offset:-7px;background:radial-gradient(circle at 15% 0,#8a3338,#0000 60%),linear-gradient(120deg,#5a1f22,#3a1216);color:#f6e3bc;text-align:left;cursor:pointer;box-shadow:0 6px 16px -8px #000a}
.rctile strong{font:700 38px/1 "Bodoni Moda",Didot,Georgia,serif;color:#e6c27a}.rctile span{display:grid;gap:2px;min-width:0}.rctile b{font:600 18px/1.2 Georgia,serif}.rctile em{font:400 14px/1.3 Georgia,serif;opacity:.9}
.rcov{position:fixed;inset:0;z-index:60;background:#060504f5;display:grid;grid-template-rows:auto minmax(0,1fr) auto;justify-items:center;gap:10px;padding:max(10px,env(safe-area-inset-top,0px)) 12px max(12px,env(safe-area-inset-bottom,0px));user-select:none;-webkit-user-select:none}
.rcbar{display:flex;gap:5px;width:min(100%,460px);padding:6px 52px 6px 0;height:44px;align-items:center}.rcbar i{flex:1;height:3px;border-radius:3px;background:#fff3}.rcbar i.on{background:#e6c27a}
.rcx{position:absolute;right:10px;top:max(10px,env(safe-area-inset-top,0px));width:44px;height:44px;border:0;background:none;color:#f3ead8;font-size:30px;line-height:1;cursor:pointer}
.rcov canvas{height:100%;width:auto;max-width:100%;aspect-ratio:9/16;object-fit:contain;border-radius:14px;touch-action:pan-y;cursor:pointer;min-height:0}
.rcctl{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}.rcctl button{min-height:44px;padding:9px 15px;border-radius:999px;border:1.5px solid #c99b49;background:none;color:#f3ead8;font:700 15px Nunito,system-ui,sans-serif;cursor:pointer}.rcctl .go{background:#e9c77e;color:#2a211b;border-color:#e9c77e}
#rcq{width:100%;margin:4px 0 8px}.rclist{list-style:none;margin:0;padding:0;max-height:46vh;overflow:auto}.rclist li{display:flex;border-bottom:1px solid #8883}.rclist button{background:none;border:0;color:inherit;cursor:pointer;min-height:50px}
.rclist [data-rcf]{flex:1;min-width:0;display:flex;align-items:center;gap:12px;text-align:left;padding:6px 2px;font:500 14px Nunito,system-ui,sans-serif}.rclist i{font-style:normal;font-size:24px;opacity:.25}.rclist [aria-pressed=true] i{opacity:1;color:#d9707e}.rclist b{display:block;font-size:16px}.rcno{width:44px;font-size:22px;opacity:.6}.rcdone{padding-top:12px}`;document.head.appendChild(st)}
document.addEventListener('DOMContentLoaded',()=>{const v=$('.appver');if(v)v.textContent='Version 39'});
