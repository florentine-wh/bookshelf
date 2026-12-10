/* personalisable picture frames: earned with books, filled with a painted scene or your own photo */
const FRAME_EVERY=150;
const FSTYLE={walnut:{n:'Walnut',o:'#4a3220',l:'#c99b49',e:'#2a1c12'},oak:{n:'Oak',o:'#8a5a36',l:'#e2c48a',e:'#4a3220'},gold:{n:'Gilded',o:'#a97b2f',l:'#f0d48a',e:'#5a3d14'},cream:{n:'Painted cream',o:'#e9dfc6',l:'#b9a57e',e:'#8a7a5a'},black:{n:'Black',o:'#1d1915',l:'#8a7a5a',e:'#000'}};
const LAND={w:104,h:82},PORT={w:92,h:108};
const SCENES={
 highlands:{n:'Scottish Highlands',o:'L',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#9fb0b8"/><stop offset=".7" stop-color="#e2d6c0"/><stop offset="1" stop-color="#f0dcb8"/></linearGradient><linearGradient id="w${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8ea2a6"/><stop offset="1" stop-color="#5f7478"/></linearGradient></defs><rect width="104" height="82" fill="url(#s${u})"/>
<path d="M0 30c8-2 14-10 22-12 6 4 10 10 18 8 8-8 14-18 24-16 8 4 14 14 22 14 6-2 12-6 18-4v62H0z" fill="#8e8aa0" opacity=".75"/><path d="M56 16l4-4 4 3 3-2 3 3-4 1-3-1-4 2z" fill="#f3f0ea" opacity=".85"/>
<path d="M0 40c10-6 20-10 30-8s16 10 26 8 18-10 28-10 16 4 20 6v46H0z" fill="#6f6a7e"/><path d="M0 46c12-4 24-2 34 2s22 4 32 0 22-6 38-2v36H0z" fill="#7a5f6e" opacity=".85"/>
<path d="M0 54c16-4 32-2 52 0s36 2 52-2v30H0z" fill="url(#w${u})"/><path d="M8 60h18M40 64h22M70 60h20M22 70h16" stroke="#c4d2d4" stroke-width="1" opacity=".6"/>
<path d="M0 68c12-6 22-4 30 0s16 8 20 14H0z" fill="#8a7a3c"/><path d="M0 72c10-2 18 0 26 4" stroke="#b07a8a" stroke-width="2.4" opacity=".8" fill="none"/>
<path d="M74 82c4-8 14-12 30-12v12z" fill="#6f7a3c"/><path d="M80 78c4-3 10-4 18-4" stroke="#a86a7e" stroke-width="2" fill="none" opacity=".8"/>
<path d="M20 58h10v6H20z" fill="#efe9dc"/><path d="M19 58l6-5 6 5z" fill="#4a4a4a"/><path d="M23 60h2v2h-2z" fill="#ffd98a"/><path d="M90 74l-3-12-3 12zM96 76l-3-14-3 14z" fill="#3f4f3a"/>
<path d="M30 20c4-2 8-2 10 0M44 16c3-2 6-2 8 0" stroke="#5a5a5a" stroke-width="1" fill="none"/><ellipse cx="70" cy="10" rx="18" ry="4" fill="#fff" opacity=".45"/><ellipse cx="22" cy="8" rx="12" ry="3" fill="#fff" opacity=".35"/>`},
 adelboden:{n:'Adelboden, Swiss Alps',o:'P',cap:'Adelboden',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7fa6c4"/><stop offset="1" stop-color="#dfe8ec"/></linearGradient></defs><rect width="92" height="108" fill="url(#s${u})"/>
<path d="M0 52l10-14 8 6 14-26 6 8 6-14 8 12 10-4 12 18 8-6 10 14v60H0z" fill="#8c96a4"/>
<path d="M32 18l6 8 6-14 8 12-4 2-4-4-6 6-4-4-4 4-4-2zM62 30l12 18-6-2-4 4-4-8-4 2z" fill="#f6f8f8"/><path d="M10 38l8 6-4 2-4-2-4 2z" fill="#f6f8f8"/><path d="M80 44l10 14-6-2-4 2z" fill="#f6f8f8"/>
<path d="M38 26c-2 10-6 18-12 24M52 24c0 10 2 18 6 26" stroke="#6e7886" stroke-width="1" fill="none" opacity=".7"/>
<path d="M58 52c1 10 2 20 1 30" stroke="#eef4f6" stroke-width="2.4" opacity=".9"/><path d="M57 82c-2 2-2 4 2 6 4-2 4-4 1-6" fill="#eef4f6" opacity=".8"/>
<path d="M0 64c14-6 30-6 46-2s32 2 46-4v50H0z" fill="#5f7d4c"/><path d="M0 76c20-6 40-6 60-2s24 2 32-2v36H0z" fill="#7f9a5a"/>
<g fill="#3f5a3a">${[[6,70],[12,66],[18,72],[74,66],[80,70],[86,64]].map(([x,y])=>`<path d="M${x} ${y-12}l-4 12h8z"/>`).join('')}</g>
<path d="M18 92h22v12H18z" fill="#8a5a36"/><path d="M14 93l15-10 15 10z" fill="#5a3a24"/><path d="M22 96h4v4h-4zM32 96h4v4h-4z" fill="#ffe2a0"/><path d="M18 100h22" stroke="#c4553c" stroke-width="1.4"/>
<path d="M54 96h16v10H54z" fill="#9a6a42"/><path d="M51 97l11-8 11 8z" fill="#5a3a24"/><path d="M58 99h3v3h-3z" fill="#ffe2a0"/>
<g fill="#efe6cf">${[[44,90],[48,94],[76,92],[10,100],[82,100]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g><g fill="#e4b64a">${[[40,98],[70,100],[28,106],[86,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1"/>`).join('')}</g>
<ellipse cx="26" cy="12" rx="14" ry="3" fill="#fff" opacity=".6"/>`},
 seaside:{n:'Seaside cliffs',o:'L',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#a9c6d4"/><stop offset="1" stop-color="#f1e4c8"/></linearGradient><linearGradient id="w${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5f93a3"/><stop offset="1" stop-color="#2f5e6e"/></linearGradient></defs><rect width="104" height="82" fill="url(#s${u})"/>
<ellipse cx="80" cy="14" rx="16" ry="3.4" fill="#fff" opacity=".6"/><ellipse cx="30" cy="20" rx="12" ry="2.6" fill="#fff" opacity=".45"/>
<path d="M0 44h104v38H0z" fill="url(#w${u})"/><path d="M6 52h14M30 58h20M60 50h16M14 66h18M70 62h22" stroke="#cfe2e6" stroke-width="1" opacity=".6"/>
<path d="M58 82c2-14 8-30 20-36 10-4 20-2 26-2v38z" fill="#9a8a6a"/><path d="M62 82c2-10 6-22 14-28 6-2 12 0 16 4l-6 24z" fill="#7a6a4e"/><path d="M76 46c8-4 18-4 28-2v6c-10-2-20-2-28 0z" fill="#7f9a5a"/>
<path d="M86 34h6v12h-6z" fill="#f3efe6"/><path d="M86 38h6M86 42h6" stroke="#c4553c" stroke-width="1.6"/><path d="M85 34l4-4 4 4z" fill="#3a332c"/><circle cx="89" cy="32" r="1.4" fill="#ffd98a"/>
<path d="M66 44h10v6H66z" fill="#f3efe6"/><path d="M65 44l6-4 6 4z" fill="#5a6a6e"/><path d="M69 46h2v2h-2z" fill="#ffd98a"/>
<path d="M0 72c10-4 20-2 30 2s16 6 22 8H0z" fill="#e9d9b0"/><path d="M8 74l3-2 3 2" stroke="#fff" stroke-width=".8" fill="none" opacity=".8"/>
<path d="M22 30l3 2 3-2M34 24l2 1.4 2-1.4" stroke="#3a3a3a" stroke-width=".9" fill="none"/><path d="M40 54l6-6v6z" fill="#efe6cf"/><path d="M38 54h10l-2 2h-6z" fill="#8a5a36"/>`},
 lavender:{n:'Lavender fields',o:'L',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e9b98a"/><stop offset=".6" stop-color="#f3d9b0"/><stop offset="1" stop-color="#f6e6c8"/></linearGradient></defs><rect width="104" height="82" fill="url(#s${u})"/>
<circle cx="74" cy="30" r="9" fill="#fff2d0" opacity=".9"/><path d="M0 34c16-4 30-2 46 0s36 0 58-4v10H0z" fill="#a9a07a" opacity=".7"/>
<path d="M0 38h104v44H0z" fill="#7f6a9a"/>${Array.from({length:11},(_,i)=>{const x=-40+i*18;return `<path d="M52 38L${x} 82" stroke="#5a4a7a" stroke-width="${1.6+i%3*.4}"/><path d="M52 38L${x+6} 82" stroke="#a78cc4" stroke-width="2.2" opacity=".85"/>`}).join('')}
<path d="M20 38v-10" stroke="#4a3a2a" stroke-width="1.6"/><circle cx="20" cy="26" r="7" fill="#5f6b45"/><circle cx="16" cy="29" r="4.6" fill="#6f7a4c"/>
<path d="M60 30h14v8H60z" fill="#efd9b4"/><path d="M58 31l9-6 9 6z" fill="#b86a4a"/><path d="M63 33h2v2h-2zM69 33h2v2h-2z" fill="#6e5a7a"/>`},
 london:{n:'London at dusk',o:'L',cap:'London',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#4a4f72"/><stop offset=".55" stop-color="#c98a7f"/><stop offset="1" stop-color="#f0c48a"/></linearGradient><linearGradient id="w${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#6a5a6e"/><stop offset="1" stop-color="#2e2a3a"/></linearGradient></defs><rect width="104" height="82" fill="url(#s${u})"/>
<g fill="#f6e6c8" opacity=".8"><circle cx="14" cy="10" r=".8"/><circle cx="40" cy="6" r=".7"/><circle cx="88" cy="12" r=".8"/></g>
<g fill="#2a2638"><path d="M0 56V44h8v-6h6v18zM16 56V40h4v-4h4v20z"/><path d="M28 56V34l3-10 3 10v22z"/><path d="M30.6 26h.8v-6h-.8z"/><path d="M38 56V42c0-8 14-8 14 0v14z"/><circle cx="45" cy="34" r="2.4"/><path d="M44.6 30h.8v-3h-.8z"/><path d="M56 56V46h10v10zM68 56V38h8v18z"/><path d="M80 56L88 12l8 44z"/><path d="M96 56V46h8v10z"/></g>
<g fill="#ffd98a">${[[4,48],[18,44],[22,50],[58,50],[70,42],[72,48],[84,40],[86,48],[90,34],[98,50],[42,48],[48,48]].map(([x,y])=>`<rect x="${x}" y="${y}" width="1.6" height="1.6"/>`).join('')}</g><circle cx="31" cy="30" r="1.4" fill="#fff2d0"/>
<path d="M0 56h104v26H0z" fill="url(#w${u})"/><path d="M4 62h12M28 66h16M56 62h14M80 68h16" stroke="#f0c48a" stroke-width="1" opacity=".55"/>
<path d="M0 58c20 6 40-6 60 2s30 2 44 0" stroke="#3a3446" stroke-width="2.4" fill="none"/><g stroke="#f6e6c8" stroke-width=".8" opacity=".7"><path d="M12 59v-3M24 60v-3M36 60v-3M48 59v-3"/></g>`},
 aurora:{n:'Northern lights',o:'P',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#14203a"/><stop offset="1" stop-color="#2f4a5a"/></linearGradient><linearGradient id="a${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#7fe0b0" stop-opacity="0"/><stop offset=".5" stop-color="#7fe0b0" stop-opacity=".75"/><stop offset="1" stop-color="#4ab0a0" stop-opacity="0"/></linearGradient></defs><rect width="92" height="108" fill="url(#s${u})"/>
<g fill="#f3ebd6">${[[8,8],[20,14],[34,6],[50,12],[66,8],[80,16],[86,6],[12,30],[74,30],[44,24]].map(([x,y],i)=>`<circle cx="${x}" cy="${y}" r="${i%3?.6:1}"/>`).join('')}</g>
<path d="M-4 40C14 20 30 36 46 22s32-2 50-14v22C78 40 62 30 46 42S14 44-4 58z" fill="url(#a${u})"/><path d="M10 50c12-14 28-6 40-18s26-8 42-14" stroke="#b8f0d0" stroke-width="1" fill="none" opacity=".5"/>
<path d="M0 74l12-16 10 10 14-20 14 18 10-8 14 14 18-10v46H0z" fill="#5a6a7e"/><path d="M36 48l4 6-2 0-2-2-2 2-2 0z" fill="#e9eef0"/>
<path d="M0 84c20-6 40-4 60-2s24 0 32-4v30H0z" fill="#e9eef0"/>${[[8,84],[16,80],[70,82],[80,78],[86,84]].map(([x,y])=>`<path d="M${x} ${y-16}l-5 16h10z" fill="#1f3a3a"/><path d="M${x} ${y-16}l-2 6h4z" fill="#e9eef0"/>`).join('')}
<path d="M34 86h18v12H34z" fill="#5a3a24"/><path d="M31 87l12-8 12 8z" fill="#e9eef0"/><path d="M39 90h4v4h-4z" fill="#ffd98a"/><path d="M46 80v-4h3v5" fill="#3a2b1e"/>`},
 forest:{n:'Autumn woods',o:'P',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#f0d6a0"/><stop offset="1" stop-color="#d9a066"/></linearGradient></defs><rect width="92" height="108" fill="url(#s${u})"/>
<g opacity=".55">${[[10,40,10],[30,34,12],[56,38,11],[80,32,12]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#c98a4a"/>`).join('')}</g>
<path d="M30 108c6-30 10-50 16-70 6 20 10 40 16 70z" fill="#e9c98a"/>
${[[8,30,'#b5653f',14],[24,22,'#c99b49',12],[70,26,'#a8492f',15],[86,40,'#c97a3f',12],[14,56,'#8a3f2a',11],[78,60,'#b5703f',12]].map(([x,y,c,r])=>`<path d="M${x} 108V${y+r-2}" stroke="#4a3220" stroke-width="3"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><circle cx="${x-r/3}" cy="${y-r/3}" r="${r/2}" fill="#fff" opacity=".12"/>`).join('')}
<path d="M0 96c16-4 28 0 34 12H0zM92 94c-14-2-24 2-30 14h30z" fill="#7a5a2e"/><g fill="#c4553c">${[[20,100],[66,102],[44,90],[52,98],[12,92]].map(([x,y])=>`<path d="M${x} ${y}l2-1 1 2-2 1z"/>`).join('')}</g>
<path d="M44 64l2-3 2 3z" fill="#ffe8b8" opacity=".8"/>`},
 tuscany:{n:'Tuscan hills',o:'L',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#bcd0d6"/><stop offset="1" stop-color="#f3e2c0"/></linearGradient></defs><rect width="104" height="82" fill="url(#s${u})"/>
<path d="M0 40c20-8 40-8 60-2s30 4 44 0v44H0z" fill="#b9b07a"/><path d="M0 52c24-10 44-6 64 0s28 4 40-2v32H0z" fill="#9aa064"/><path d="M0 64c18-6 36-6 56 0s32 4 48 0v18H0z" fill="#c9a96a"/>
<path d="M0 70c20-4 40-2 60 2" stroke="#a8894a" stroke-width="1" fill="none"/><path d="M0 76c22-4 44-2 66 2" stroke="#a8894a" stroke-width="1" fill="none"/>
${[[60,40],[64,41],[68,42],[72,43],[76,44],[14,50],[18,49]].map(([x,y])=>`<path d="M${x} ${y}c-2-6-1-14 1-18 2 4 3 12 1 18z" fill="#3f5a3a"/>`).join('')}
<path d="M34 38h18v10H34z" fill="#efd9b4"/><path d="M32 39l11-5 11 5z" fill="#b86a4a"/><path d="M48 30h4v8h-4z" fill="#e6cfa4"/><path d="M47 30l3-2 3 2z" fill="#b86a4a"/><path d="M37 41h2v3h-2zM42 41h2v3h-2zM47 41h2v3h-2z" fill="#6e5a3a"/>
<ellipse cx="78" cy="14" rx="14" ry="3" fill="#fff" opacity=".55"/>`},
 blossom:{n:'Cherry blossom',o:'P',cap:'',art:u=>`<defs><linearGradient id="s${u}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#dfe8ec"/><stop offset="1" stop-color="#f6e6e0"/></linearGradient></defs><rect width="92" height="108" fill="url(#s${u})"/>
<path d="M0 86c20-6 50-6 92-2v24H0z" fill="#a9b88a"/><path d="M0 92h92v16H0z" fill="#8ea8b0" opacity=".55"/>
<path d="M92 20C70 24 56 34 46 52M60 38c-8-6-18-8-30-6M50 46c2 14 0 26-6 38" stroke="#4a3228" stroke-width="2.6" fill="none" stroke-linecap="round"/>
${[[86,18],[76,22],[66,28],[58,36],[48,46],[40,32],[30,30],[22,34],[54,58],[50,70],[46,80],[70,14],[62,22],[36,26],[80,30]].map(([x,y],i)=>`<g transform="translate(${x} ${y})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-2.6" rx="1.8" ry="2.6" fill="${i%2?'#f4b8c4':'#f8d0d8'}" transform="rotate(${a})"/>`).join('')}<circle r="1" fill="#c4556a"/></g>`).join('')}
<g fill="#f4b8c4" opacity=".8"><ellipse cx="20" cy="70" rx="1.4" ry=".9"/><ellipse cx="30" cy="84" rx="1.4" ry=".9"/><ellipse cx="70" cy="76" rx="1.4" ry=".9"/></g>`}
};
const ADD_SCENES=['highlands','adelboden','seaside','lavender','london','aurora','forest','tuscany','blossom'];
const shelfBooks=()=>state.books.filter(b=>b.st!=='want').length;
const framesEarned=()=>1+Math.floor(shelfBooks()/FRAME_EVERY);
function framesSeed(){if(Array.isArray(state.frames))return;state.frames=CABINET?[{id:'fh',sc:'highlands',st:'walnut',cap:''},{id:'fa',sc:'adelboden',st:'oak',cap:'Adelboden'}]:[]}
function frameSVG(f,opts){opts=opts||{};const S=FSTYLE[f.st]||FSTYLE.walnut;const ph=f.sc==='photo';const sc=SCENES[f.sc];const P=!ph&&sc&&sc.o==='P';const A=P?PORT:LAND;const u='f'+(opts.u||f.id);const cap=(f.cap||'').trim();
 const W=A.w+20,H=A.h+20+(cap?10:0);
 const art=ph?`<image href="${esc(f.ph||'')}" width="${A.w}" height="${A.h}" preserveAspectRatio="xMidYMid slice"/>`:sc?sc.art(u):`<rect width="${A.w}" height="${A.h}" fill="#efe6cf"/><path d="M${A.w/2} ${A.h/2-10}v20M${A.w/2-10} ${A.h/2}h20" stroke="#b9a57e" stroke-width="3" stroke-linecap="round"/>`;
 const plate=cap?`<path d="M${W/2-Math.min(40,cap.length*3+10)} ${H-14}h${2*Math.min(40,cap.length*3+10)}v8H${W/2-Math.min(40,cap.length*3+10)}z" fill="#e9dfc6"/>`:'';
 return `<svg class="dec frame" ${opts.noattr?'':`data-frame="${esc(f.id)}" role="button" aria-label="Picture frame: ${esc(cap||(ph?'your photo':sc?sc.n:'empty'))}"`} width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect x="2" y="2" width="${W-4}" height="${H-4}" rx="2" fill="${S.o}"/><rect x="6" y="6" width="${W-12}" height="${H-12-(cap?10:0)}" fill="none" stroke="${S.l}" stroke-width="1.6"/><svg x="10" y="10" width="${A.w}" height="${A.h}" viewBox="0 0 ${A.w} ${A.h}">${art}</svg><rect x="10" y="10" width="${A.w}" height="${A.h}" fill="none" stroke="${S.e}" stroke-width="1"/>${plate}<text x="${W/2}" y="${H-8}" text-anchor="middle" font-family="Amatic SC,cursive" font-weight="700" font-size="8" fill="#4a3220">${esc(cap.toUpperCase())}</text><path d="M${W/2-4} 0l4 2 4-2" stroke="${S.l}" stroke-width="1.4" fill="none"/></svg>`}
const EMPTYF={id:'new',sc:'',st:'cream',cap:'Your picture'};
function framesSync(){framesSeed();const rest=DEC.filter(d=>!(typeof d==='string'&&/id="hlsky"|id="absky"|class="dec frame"/.test(d)));
 const fr=state.frames.map(f=>frameSVG(f));if(state.frames.length<framesEarned())fr.push(frameSVG(EMPTYF));
 /* give frames the decoration slots the shelf fills first, so they always get hung */
 const n=rest.length+fr.length;let sdl=0;try{sdl=SEASONS[curSeason()].dec.length}catch(e){}const rank=[...Array(n).keys()].sort((a,b)=>hash('d'+(a+sdl))-hash('d'+(b+sdl)));
 const out=new Array(n);rank.slice(0,fr.length).forEach((slot,i)=>out[slot]=fr[i]);let r=0;for(let i=0;i<n;i++)if(out[i]===undefined)out[i]=rest[r++];DEC.length=0;DEC.push(...out)}
framesSync();
function framesList(){const E=framesEarned(),F=state.frames,next=(E)*FRAME_EVERY;open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>Picture frames</h2>
 <p class="fmsg">You get one frame to start and another for every ${FRAME_EVERY} books on your shelf. You've earned <b>${E}</b> and hung <b>${F.length}</b>. Your next frame comes at ${next} books.</p>
 <div class="fgal">${F.map(f=>`<button type="button" class="fcard" data-fedit="${esc(f.id)}">${frameSVG(f,{noattr:1,u:'g'+f.id})}<span>${esc(f.cap||(f.sc==='photo'?'Your photo':SCENES[f.sc]?.n||''))}</span></button>`).join('')}
 ${F.length<E?`<button type="button" class="fcard fnew" data-fedit="new">${frameSVG(EMPTYF,{noattr:1,u:'gnew'})}<span>Fill a new frame</span></button>`:''}</div>`)}
let fdraft=null;
function frameEdit(id){const f=id==='new'?null:state.frames.find(x=>x.id===id);if(id==='new'&&state.frames.length>=framesEarned()){framesList();return}
 fdraft=f?{...f,capTouched:!!f.cap}:{id:'f'+Date.now().toString(36),sc:'seaside',st:'walnut',cap:''};const isNew=!f;
 const draw=()=>{const pv=$('#fprev');if(pv)pv.innerHTML=frameSVG(fdraft,{noattr:1,u:'p'});document.querySelectorAll('[data-fsc]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fsc===fdraft.sc));document.querySelectorAll('[data-fst]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.fst===fdraft.st))};
 open(`<button class="close" data-act="close" aria-label="Close">×</button><h2>${isNew?'Fill a new frame':'Your frame'}</h2>
 <div class="fprev" id="fprev"></div>
 <p class="flab">Picture</p><div class="fscenes">${ADD_SCENES.map(k=>`<button type="button" class="fsc" data-fsc="${k}" aria-pressed="false">${frameSVG({id:'t'+k,sc:k,st:'walnut',cap:''},{noattr:1,u:'t'+k})}<span>${esc(SCENES[k].n)}</span></button>`).join('')}
 <label class="fsc fphoto" data-fsc="photo" aria-pressed="false"><input type="file" id="fphoto" accept="image/*" hidden><span class="fpi" aria-hidden="true">+</span><span>Your own photo</span></label></div>
 <p class="flab">Frame</p><div class="fstyles">${Object.entries(FSTYLE).map(([k,s])=>`<button type="button" class="chip" data-fst="${k}" aria-pressed="false"><i style="background:${s.o};border-color:${s.l}"></i>${s.n}</button>`).join('')}</div>
 <form class="form" id="ffrm"><label>Little name plate (optional)<input id="fcap" maxlength="18" autocomplete="off" value="${esc(fdraft.cap||'')}" placeholder="e.g. Adelboden"></label>
 <div class="row"><button class="btn pri" type="submit">${isNew?'Hang it on my shelf':'Save'}</button><button class="btn" type="button" data-fback="1">Back</button>${isNew?'':`<button class="btn" type="button" data-fdel="1">Take it down</button>`}</div><p class="fmsg" id="fmsg" aria-live="polite"></p></form>`);
 draw();
 $('#panel').querySelector('.fscenes').onclick=e=>{const b=e.target.closest('[data-fsc]');if(!b||b.dataset.fsc==='photo')return;fdraft.sc=b.dataset.fsc;if(!fdraft.capTouched){fdraft.cap=SCENES[fdraft.sc].cap||'';$('#fcap').value=fdraft.cap}draw()};
 $('#panel').querySelector('.fstyles').onclick=e=>{const b=e.target.closest('[data-fst]');if(!b)return;fdraft.st=b.dataset.fst;draw()};
 $('#fcap').oninput=e=>{fdraft.cap=e.target.value;fdraft.capTouched=1;draw()};
 $('#fphoto').onchange=async e=>{const file=e.target.files?.[0];if(!file)return;$('#fmsg').textContent='Getting your photo ready…';try{fdraft.ph=await shrinkPhoto(file);fdraft.sc='photo';$('#fmsg').textContent='';draw()}catch(err){$('#fmsg').textContent="That photo couldn't be opened. Try another one."}}}
function shrinkPhoto(file){return new Promise((res,rej)=>{const url=URL.createObjectURL(file);const im=new Image();im.onload=()=>{const W=416,H=328;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');const s=Math.max(W/im.width,H/im.height);const w=im.width*s,h=im.height*s;x.drawImage(im,(W-w)/2,(H-h)/2,w,h);URL.revokeObjectURL(url);res(c.toDataURL('image/jpeg',.78))};im.onerror=()=>{URL.revokeObjectURL(url);rej()};im.src=url})}
function framesSave(){if(!fdraft)return;const f={id:fdraft.id,sc:fdraft.sc,st:fdraft.st,cap:(fdraft.cap||'').trim().slice(0,18)};if(f.sc==='photo')f.ph=fdraft.ph;const i=state.frames.findIndex(x=>x.id===f.id);if(i>=0)state.frames[i]=f;else state.frames.push(f);fdraft=null;framesSync();persist();framesList()}
document.addEventListener('click',e=>{const fr=e.target.closest('#shelves [data-frame]');if(fr){frameEdit(fr.dataset.frame);return}
 const ed=e.target.closest('[data-fedit]');if(ed){frameEdit(ed.dataset.fedit);return}
 if(e.target.closest('[data-fback]')){framesList();return}
 const del=e.target.closest('[data-fdel]');if(del&&fdraft){if(!del.dataset.sure){del.dataset.sure=1;del.textContent='Tap again to take it down';return}state.frames=state.frames.filter(x=>x.id!==fdraft.id);fdraft=null;framesSync();persist();framesList();return}
 if(e.target.closest('#frames'))framesList()});
document.addEventListener('submit',e=>{if(e.target.id==='ffrm'){e.preventDefault();e.stopPropagation();framesSave()}},true);
window.addEventListener('DOMContentLoaded',()=>{if(typeof persist==='function'){const p0=persist;persist=function(){framesSync();p0()}}});
