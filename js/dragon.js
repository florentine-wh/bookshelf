let dTimer=null,dLine=0;
function renderDragon(){const el=$('#dragon');if(!el)return;const yc=yearCount(new Date().getFullYear());const n=Math.max(6,Math.min(30,5+Math.floor(yc.total/10)));
 let coins='';for(let i=0;i<n;i++){const s=hash('c'+i);const x=24+(s%150),row=(s>>7)%3;const y=95-row*4-(Math.abs(x-96)<60?row*2.4:0);coins+=`<ellipse cx="${x}" cy="${y.toFixed(1)}" rx="5.4" ry="2.4" fill="${s%3?'#d8a93e':'#ecc764'}" stroke="#9c7430" stroke-width=".8"/>`}
 let sc='';for(let x=90;x<=146;x+=8)for(let y=58;y<=76;y+=7){if(((x-116)/34)**2+((y-70)/22)**2<1)sc+=`M${x} ${y}q3 3 6 0`}
 const sp=[[58,59],[68,55],[80,50],[94,46],[108,44],[122,45],[136,50],[148,58]].map(([x,y])=>`M${x-4} ${y+2}L${x+1} ${y-6}L${x+5} ${y+2}z`).join('');
 const did=(state.days||[]).includes(today());
 el.innerHTML=`<svg viewBox="0 0 190 100" width="190" height="100" aria-hidden="true">
 <path d="M6 99c12-15 44-22 90-22s78 7 90 22z" fill="#b8893a"/><path d="M30 99c10-9 36-14 66-14s56 5 66 14z" fill="#c99b49"/>${coins}
 <path d="M150 92c2-10 8-16 14-16 6 0 8 6 6 14z" fill="#d8a93e" stroke="#9c7430" stroke-width="1"/><path d="M156 76h10l-2 6h-6z" fill="#d8a93e"/>
 <path d="M146 70C172 70 188 80 183 90c-4 8-32 7-62 6-30-1-58 0-84 2 26-5 56-8 86-8 26 0 46-2 46-8 0-5-12-8-26-8z" fill="#3f5a52"/>
 <path d="M166 74l4-6 3 7zM176 80l6-4v7z" fill="#2f443e"/>
 <g class="breath"><path d="M76 86C70 62 88 46 116 46c24 0 40 14 38 40z" fill="#4d6b62"/>
 <path d="${sc}" stroke="#6f8f85" stroke-width="1" fill="none" opacity=".55"/>
 <path d="M80 86c6-9 20-13 37-13s30 4 36 13z" fill="#9c8a58"/><path d="M90 80h56M86 84h64" stroke="#7d6e44" stroke-width="1" opacity=".7"/>
 <path d="${sp}" fill="#33493f"/>
 <path d="M96 56C100 34 116 14 138 6c-4 10-4 18 0 26 6-6 14-8 22-6-6 6-8 14-6 24-18-6-40-4-58 6z" fill="#344c45"/>
 <path d="M138 6L106 56M138 32L116 54M160 26L128 52" stroke="#7fa398" stroke-width="1.2" fill="none"/><path d="M138 6l3-4 1 6z" fill="#d8c9a0"/>
 <path d="M128 86c-2-12 6-20 16-18 8 2 10 10 6 18z" fill="#3f5a52"/><path d="M134 86l2 4M140 86l2 4M146 86l1 4" stroke="#e6dcc3" stroke-width="1.6" stroke-linecap="round"/></g>
 <g class="head"><path d="M82 68C72 58 62 56 52 62c-6 4-8 10-6 16 10-4 20-6 32-2z" fill="#4d6b62"/>
 <path d="M6 82c2-7 12-11 24-13 11-2 21-4 27 0 7 5 7 13 0 17-8 4-21 4-31 4-9 0-18-2-20-8z" fill="#557a70"/>
 <path d="M10 84c11 2 26 2 38 0" stroke="#2f443e" stroke-width="1.4" fill="none"/><path d="M18 86l2 3M26 86l1 3M34 86l1 3" stroke="#e6dcc3" stroke-width="1.2"/>
 <ellipse cx="13" cy="78" rx="2" ry="1.2" fill="#22302d"/><path d="M33 70c6-3 13-3 19 0" stroke="#2f443e" stroke-width="2.2" fill="none" stroke-linecap="round"/>
 <path d="M51 66c9-6 21-10 34-10-11 4-19 9-29 15z" fill="#d8c9a0"/><path d="M47 64c4-9 12-15 23-17-6 6-12 12-18 19z" fill="#c4b384"/>
 <path d="M56 70l5-4M60 74l6-3" stroke="#2f443e" stroke-width="1.4"/>
 <g class="eyes-c"><path d="M35 75q5 3 10 0" stroke="#1b2724" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>
 <g class="eyes-o"><ellipse cx="40" cy="74.5" rx="4.6" ry="3.2" fill="#e4b64a"/><ellipse cx="40" cy="74.5" rx="1.1" ry="3" fill="#1b2724"/><circle cx="41.8" cy="73.4" r=".8" fill="#fff6dc"/></g>
 <g class="puff"><path d="M6 78c-6-4-2-10-8-14M2 82c-8 0-10-6-14-6" stroke="#d9d2c2" stroke-width="3" fill="none" stroke-linecap="round" opacity=".55"/></g></g>
 <path d="M40 92c2-6 10-8 16-6 2 4 0 8-4 10z" fill="#3f5a52"/><path d="M42 96l-2 3M47 97l-1 3M52 96l1 3" stroke="#e6dcc3" stroke-width="1.4" stroke-linecap="round"/>
 ${did?'<path d="M64 40l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" fill="#ffd98a" opacity=".9"/>':''}</svg>`}
function dragonLines(){const L=[];const yr=new Date().getFullYear();const yc=yearCount(yr);const R=state.books.filter(b=>b.st==='reading');const did=(state.days||[]).includes(today());const nd=yearDays().length;
 for(const b of R)L.push({t:`${b.t}, ${b.pc||0}% of the way through. I can wait. Dragons are patient.`});
 const nx=upNext();if(nx)L.push({t:`I've been guarding your to-read pile. ${nx.t} by ${nx.a} has been waiting longest for you.`,start:nx.id});
 L.push({t:did?`You read today. The ivy has its leaf and I can go back to sleep.`:`Nothing read today yet. Even ten pages earns a leaf on the ivy.`,day:!did});
 L.push({t:`The hoard stands at ${yc.total} books read in ${yr}. Every coin is one of them.`});
 const cnt={};for(const b of state.books)cnt[b.a]=(cnt[b.a]||0)+1;const top=Object.entries(cnt).sort((a,b)=>b[1]-a[1])[0];if(top)L.push({t:`${top[0]}: ${top[1]} books on these shelves. A worthy treasure.`});
 if(nd>1)L.push({t:`${nd} reading days this year. Keep at it and the ivy will reach the floor.`});
 return L}
function wakeDragon(){const el=$('#dragon'),bub=$('#dbub');const L=dragonLines();const l=L[dLine%L.length];dLine++;
 el.classList.add('awake');
 bub.innerHTML=`<p>${esc(l.t)}</p><div class="row">${l.start?`<button class="btn pri" data-dstart="${esc(l.start)}">Start it</button><button class="btn" data-dopen="${esc(l.start)}">Have a look</button>`:''}${l.day?`<button class="btn pri" data-dday="1">I read today</button>`:''}<button class="btn" data-dnext="1">Tell me more</button></div>`;
 bub.hidden=false;clearTimeout(dTimer);dTimer=setTimeout(sleepDragon,14000)}
function sleepDragon(){$('#dragon')?.classList.remove('awake');const b=$('#dbub');if(b)b.hidden=true}
