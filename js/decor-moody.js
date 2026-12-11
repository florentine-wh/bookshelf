/* moody decor drawings (shared by the Moody library theme). Each piece is drawn with its base at y=0, centred on x=0. */
const MD=(()=>{let R=7;const rnd=()=>(R=R*16807%2147483647)/2147483647;
const K='#0c0907',S=`stroke="${K}" stroke-width="1.2" stroke-linejoin="round"`;
const BR='#b8924e',BRH='#e0c27a',SI='#a8acb2',SIH='#dde0e4',CR='#ece3cf',WA='#4e3725',WAD='#3a281b',GR='#3f5a3a',GRL='#5f7d52';
const star=(x,y,r,f)=>{let d='';for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,R=i%2?r*.45:r;d+=(i?'L':'M')+(x+R*Math.cos(a)).toFixed(1)+' '+(y+R*Math.sin(a)).toFixed(1)}return`<path d="${d}z" fill="${f}" ${S}/>`};
const glow=(x,y,r,o=.35)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="url(#mdgl)" opacity="${o}"/>`;
const defs=`<defs><radialGradient id="mdgl"><stop offset="0" stop-color="#ffc66a" stop-opacity=".9"/><stop offset=".45" stop-color="#ffb04a" stop-opacity=".25"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient>
<linearGradient id="mdglass" x1="0" x2="1"><stop offset="0" stop-color="#cfe0da" stop-opacity=".35"/><stop offset=".3" stop-color="#ffffff" stop-opacity=".55"/><stop offset=".5" stop-color="#cfe0da" stop-opacity=".15"/><stop offset="1" stop-color="#9fb7b0" stop-opacity=".35"/></linearGradient>
<linearGradient id="mdwhisky" x1="0" x2="1"><stop offset="0" stop-color="#8a4a1c"/><stop offset=".4" stop-color="#d0843a"/><stop offset="1" stop-color="#7a3e16"/></linearGradient>
<linearGradient id="mdbrass" x1="0" x2="1"><stop offset="0" stop-color="#8a6a32"/><stop offset=".4" stop-color="${BRH}"/><stop offset="1" stop-color="#7a5a28"/></linearGradient>
<linearGradient id="mdsilver" x1="0" x2="1"><stop offset="0" stop-color="#7d8187"/><stop offset=".4" stop-color="${SIH}"/><stop offset="1" stop-color="#6f7378"/></linearGradient>
<radialGradient id="mdball" cx=".38" cy=".35"><stop offset="0" stop-color="#e9e2ff"/><stop offset=".35" stop-color="#8f7bc9"/><stop offset="1" stop-color="#2e2350"/></radialGradient>
<linearGradient id="mdwood" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5b4230"/><stop offset="1" stop-color="#3a281b"/></linearGradient></defs>`;
// ---------- pieces (each drawn with its base at y=0, centred on x=0) ----------
const P={
decanter:()=>`<g><path d="M-14 -118h28l-2 8h-24z" fill="url(#mdglass)" ${S}/><path d="M-9 -134l9-10l9 10l-9 8z" fill="url(#mdglass)" ${S}/><path d="M-4 -110h8v14c16 6 26 20 26 40c0 22-6 40-10 56h-40c-4-16-10-34-10-56c0-20 10-34 26-40z" fill="url(#mdglass)" ${S}/>
 <path d="M-25 -50c0 18 4 32 8 50h34c4-18 8-32 8-50z" fill="url(#mdwhisky)" opacity=".92"/><path d="M-25 -50h50" stroke="#f0b060" stroke-width="1"/>
 <path d="M-17 -80v70M0 -84v80M17 -80v70" stroke="#fff" stroke-opacity=".28" stroke-width="1"/><path d="M-20 -60c-2 18 0 34 3 50" stroke="#fff" stroke-opacity=".6" stroke-width="2" fill="none"/>
 <path d="M-4 -110h8v14c16 6 26 20 26 40c0 22-6 40-10 56h-40c-4-16-10-34-10-56c0-20 10-34 26-40z" fill="none" ${S}/>
 <path d="M-12 -92h24v10h-24z" fill="${SI}" ${S}/><text x="0" y="-84.5" text-anchor="middle" font-size="5.5" font-family="Georgia" fill="${K}">SINGLE MALT</text></g>`,
tumbler:()=>`<g><path d="M-13 -30h26l-2 30h-22z" fill="url(#mdglass)" ${S}/><path d="M-12 -16h24l-1 16h-22z" fill="url(#mdwhisky)" opacity=".9"/><rect x="-7" y="-22" width="8" height="8" rx="1.5" fill="#eef5f3" opacity=".75" ${S} stroke-width=".8"/><path d="M-9 -26v24M9 -26v24" stroke="#fff" stroke-opacity=".35"/><path d="M-13 -30h26l-2 30h-22z" fill="none" ${S}/></g>`,
tray:(w)=>`<g><ellipse cx="0" cy="-2" rx="${w/2}" ry="7" fill="url(#mdsilver)" ${S}/><ellipse cx="0" cy="-4" rx="${w/2-5}" ry="4.5" fill="none" stroke="#fff" stroke-opacity=".45"/><path d="M${-w/2+6} 3l-3 5M${w/2-6} 3l3 5" ${S}/></g>`,
candlestick:()=>`<g>${glow(0,-92,46,.5)}<path d="M-14 0h28l-4-7h-20z" fill="url(#mdbrass)" ${S}/><path d="M-3 -7c-2-10-2-30 0-48h6c2 18 2 38 0 48z" fill="url(#mdbrass)" ${S}/><ellipse cx="0" cy="-55" rx="11" ry="3.5" fill="url(#mdbrass)" ${S}/>
 <path d="M-5 -56v-26h10v26z" fill="${CR}" ${S}/><path d="M-5 -78c3 0 3 7 6 7c2 0 2-4 4-4" fill="none" stroke="#d9cab0" stroke-width="1.4"/><path d="M0 -82v-5" stroke="${K}"/><path d="M0 -100c5 6 4 11 0 13c-4-2-5-7 0-13z" fill="#ffcf6a" stroke="#c98a2e" stroke-width=".8"/></g>`,
ball:()=>`<g>${glow(0,-28,30,.25)}<path d="M-14 0h28l-3-8h-22z" fill="url(#mdbrass)" ${S}/><path d="M-10 -8c-4-4-6-8-3-12M10 -8c4-4 6-8 3-12M0 -8v-6" stroke="#b8924e" stroke-width="2.2" fill="none"/><circle cx="0" cy="-30" r="17" fill="url(#mdball)" ${S}/><path d="M-9 -38a10 10 0 0 1 8-5" stroke="#fff" stroke-opacity=".8" stroke-width="2" fill="none"/>${star(5,-26,2.2,'#f4ecff')}${star(-5,-22,1.4,'#f4ecff')}</g>`,
potions:()=>`<g><path d="M-22 0h14v-14c0-4 3-6 3-10h-6v-6h-8v6h-6c0 4 3 6 3 10z" fill="#3d6b5a" ${S}/><path d="M-22 -8h14" stroke="#9fd0b8" stroke-opacity=".6"/><rect x="-19.5" y="-34" width="9" height="5" fill="#7a5a3a" ${S}/>
 <path d="M-4 0h18c2-8 2-18-9-24v-6h-4v6c-9 6-7 16-5 24z" fill="#6a2a4a" ${S}/><path d="M-1 -8c3-2 8-2 12 0" stroke="#e7a3c4" stroke-opacity=".6"/><rect x="2.5" y="-35" width="5" height="5" fill="#7a5a3a" ${S}/><path d="M7 -26l10-6" stroke="${CR}" stroke-width=".8"/><rect x="15" y="-36" width="9" height="6" fill="${CR}" ${S} stroke-width=".8" transform="rotate(-25 19 -33)"/></g>`,
cloche:()=>`<g><path d="M-22 0h44v-6h-44z" fill="url(#mdwood)" ${S}/><path d="M-19 -6c-2-40 4-62 19-64c15 2 21 24 19 64z" fill="url(#mdglass)" ${S}/><circle cx="0" cy="-72" r="3" fill="url(#mdglass)" ${S}/>
 <path d="M0 -6c0-14 1-26 0-36" stroke="${GR}" stroke-width="1.6" fill="none"/><path d="M0 -20c-6-2-9 0-10 3c5 2 8 0 10-3zM0 -26c6-2 9 0 10 3c-5 2-8 0-10-3z" fill="${GRL}" ${S} stroke-width=".8"/>
 <path d="M-7 -46c0-7 4-11 7-11s7 4 7 11c-2 4-5 5-7 5s-5-1-7-5z" fill="#8a1f2a" ${S}/><path d="M-4 -48c1-4 3-6 4-6M0 -42c2-3 5-4 6-6M-6 -46c2 0 4 2 5 4" stroke="#c94a55" fill="none" stroke-width=".9"/><path d="M8 -8c2-1 4 0 4 2c-2 1-4 0-4-2z" fill="#8a1f2a" ${S} stroke-width=".7"/>
 <path d="M-14 -16c-1-20 2-38 9-46" stroke="#fff" stroke-opacity=".55" stroke-width="1.6" fill="none"/></g>`,
dagger:()=>`<g><path d="M-30 -3h40l12 2l-12 2h-40z" fill="url(#mdsilver)" ${S}/><path d="M-30 -7v10M-31 -2h-14" stroke="${BR}" stroke-width="3"/><path d="M-30 -7v10" ${S}/><circle cx="-47" cy="-2" r="2.4" fill="#8a1f2a" ${S} stroke-width=".7"/></g>`,
teapot:()=>`<g><path d="M-18 0c-6-6-8-14-6-22c4-6 26-6 30 0c2 8 0 16-6 22z" fill="#3c5a6e" ${S}/><path d="M-20 -14h34" stroke="${CR}" stroke-width="1.2" stroke-dasharray="2 2"/><path d="M6 -16c8-2 12 2 14-10" stroke="#3c5a6e" stroke-width="4" fill="none"/><path d="M6 -16c8-2 12 2 14-10" fill="none" stroke="${K}" stroke-width=".6"/><path d="M-24 -18c-8 0-8 12 0 12" stroke="#3c5a6e" stroke-width="3" fill="none"/>
 <path d="M-12 -26c0-5 14-5 14 0z" fill="#3c5a6e" ${S}/><circle cx="-5" cy="-29" r="2" fill="${BR}" ${S} stroke-width=".7"/><path d="M-14 -22c4-2 8-2 12 0" stroke="#fff" stroke-opacity=".4"/><path d="M24 -30c-2-4 2-6 0-10M28 -30c-2-4 2-6 0-10" stroke="#d8c9a8" stroke-opacity=".5" fill="none"/></g>`,
cup:()=>`<g><ellipse cx="0" cy="-1" rx="13" ry="3" fill="${CR}" ${S}/><path d="M-9 -2c-1-6-1-10 0-14h18c1 4 1 8 0 14z" fill="${CR}" ${S}/><path d="M9 -13c5-1 6 6 0 7" fill="none" ${S}/><path d="M-8 -10h16" stroke="#3c5a6e" stroke-width="1.5"/><ellipse cx="0" cy="-16" rx="9" ry="2" fill="#7a4e30" ${S} stroke-width=".8"/></g>`,
jar:()=>`<g>${glow(0,-26,28,.35)}<rect x="-10" y="-30" width="20" height="30" rx="3" fill="url(#mdglass)" ${S}/><rect x="-9" y="-18" width="18" height="17" rx="2" fill="#e4d2b0"/><rect x="-7" y="-14" width="14" height="8" fill="#5a1f22" stroke="${K}" stroke-width=".6"/><path d="M0 -18v-4" stroke="${K}"/><path d="M0 -29c3 3 3 6 0 7c-3-1-3-4 0-7z" fill="#ffcf6a"/></g>`,
lantern:()=>`<g>${glow(0,-30,40,.45)}<path d="M-12 0h24v-4h-24z" fill="#2d2a26" ${S}/><path d="M-10 -4v-40h20v40" fill="url(#mdglass)" ${S}/><path d="M-12 -44h24l-4-8h-16z" fill="#2d2a26" ${S}/><path d="M-5 -52c0-10 10-10 10 0" fill="none" stroke="#2d2a26" stroke-width="2"/><path d="M-10 -24h20M0 -44v40" stroke="#2d2a26" stroke-width="1.6"/>
 <path d="M0 -30c4 5 3 10 0 12c-3-2-4-7 0-12z" fill="#ffcf6a"/></g>`,
horseshoe:()=>`<g><path d="M-14 -40c-4 20 0 36 14 38c14-2 18-18 14-38h-7c2 16 0 28-7 30c-7-2-9-14-7-30z" fill="url(#mdsilver)" ${S}/>${[[-12,-34],[-12,-22],[12,-34],[12,-22]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1" fill="${K}"/>`).join('')}</g>`,
trophy:()=>`<g><path d="M-14 0h28v-8h-28z" fill="url(#mdwood)" ${S}/><path d="M-9 -8h18v-5h-18z" fill="url(#mdbrass)" ${S}/><path d="M-3 -13v-8h6v8z" fill="url(#mdbrass)" ${S}/><path d="M-14 -46h28c0 16-6 24-14 25c-8-1-14-9-14-25z" fill="url(#mdbrass)" ${S}/><path d="M-14 -42c-8 0-8 12 2 13M14 -42c8 0 8 12-2 13" fill="none" stroke="${BR}" stroke-width="2.2"/>${star(0,-35,5,'#8a6a32')}<path d="M-9 -44c0 8 2 14 5 18" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" fill="none"/></g>`,
puck:()=>`<g><ellipse cx="0" cy="-3" rx="11" ry="3.5" fill="#1a1716" ${S}/><path d="M-11 -3v-5h22v5" fill="#1a1716"/><ellipse cx="0" cy="-8" rx="11" ry="3.5" fill="#2e2a28" ${S}/></g>`,
ink:()=>`<g><path d="M-10 0h20v-10c0-4-4-6-4-8h-12c0 2-4 4-4 8z" fill="#1d2a3a" ${S}/><rect x="-5" y="-22" width="10" height="4" fill="url(#mdbrass)" ${S}/><path d="M-6 -6h12" stroke="#fff" stroke-opacity=".3"/>
 <path d="M0 -20c6-20 14-34 26-46c-2 14-10 30-24 44z" fill="${CR}" ${S}/><path d="M2 -24c6-12 14-26 22-38" stroke="${K}" stroke-width=".7"/><path d="M6 -34l6 2M10 -42l6 2M14 -50l5 2" stroke="#b9ab90" stroke-width=".7"/></g>`,
watch:()=>`<g><path d="M-26 -1c4-6 12-6 16-2" stroke="${BR}" stroke-width="1.2" fill="none" stroke-dasharray="1.5 1"/><ellipse cx="0" cy="-4" rx="12" ry="4.5" fill="url(#mdbrass)" ${S}/><ellipse cx="0" cy="-5" rx="9" ry="3" fill="${CR}" ${S} stroke-width=".7"/><path d="M0 -5l3-1.5M0 -5l-1 2" stroke="${K}" stroke-width=".7"/><circle cx="-13" cy="-5" r="2" fill="url(#mdbrass)" ${S} stroke-width=".7"/></g>`,
pothos:()=>{let l='';const leaf=(x,y,r,a)=>`<path d="M${x} ${y}c${-r} ${-r*.4} ${-r} ${-r*1.4} 0 ${-r*1.8}c${r} ${r*.4} ${r} ${r*1.4} 0 ${r*1.8}z" fill="${(a%2)?GRL:GR}" ${S} stroke-width=".8" transform="rotate(${a*37%80-40} ${x} ${y})"/>`;
 [[-8,-34,7,1],[6,-38,8,2],[-2,-44,7,3],[12,-30,6,4],[-14,-28,6,5]].forEach(v=>l+=leaf(...v));
 let t='';[[18,-18,0],[24,-6,1],[26,8,2],[24,22,3],[27,36,4]].forEach(([x,y,i])=>t+=leaf(x,y,6,i+2));
 return `<g><path d="M14 -22c10 6 14 20 12 60" stroke="${GR}" stroke-width="1.4" fill="none"/>${t}<path d="M-15 0h30l3-22h-36z" fill="#b5a48a" ${S}/><path d="M-17 -16h34" stroke="#8a7a62" stroke-width="1.2"/><path d="M-16 -9h32" stroke="#8a7a62" stroke-width=".7"/>${l}</g>`},
hourglass:()=>`<g><rect x="-13" y="-4" width="26" height="4" fill="url(#mdwood)" ${S}/><rect x="-13" y="-48" width="26" height="4" fill="url(#mdwood)" ${S}/><path d="M-11 -4v-40M11 -4v-40" stroke="${BR}" stroke-width="2"/><path d="M-7 -44c0 10 6 14 7 20c1-6 7-10 7-20zM-7 -4c0-10 6-14 7-20c1 6 7 10 7 20z" fill="url(#mdglass)" ${S} stroke-width=".9"/><path d="M-5 -40c1 6 4 9 5 12c1-3 4-6 5-12z" fill="#d9c08a"/><path d="M-6 -4c1-5 4-7 6-8c2 1 5 3 6 8z" fill="#d9c08a"/><path d="M0 -24v12" stroke="#d9c08a" stroke-width=".7"/></g>`,
globe:()=>`<g><path d="M-12 0h24l-3-5h-18z" fill="url(#mdwood)" ${S}/><path d="M0 -5v-6" stroke="${BR}" stroke-width="2"/><circle cx="0" cy="-30" r="17" fill="#2f4a5a" ${S}/><path d="M-10 -40c4-3 8-2 9 2c-2 4-7 3-9 6c-3-2-3-5 0-8zM3 -28c5-2 9 0 10 5c-3 5-8 5-10 2c-2-3-2-5 0-7zM-6 -22c3 0 4 3 2 6c-3 0-4-3-2-6z" fill="#b8a06a" stroke="${K}" stroke-width=".6"/><path d="M-20 -14a22 22 0 0 0 40-32" fill="none" stroke="${BR}" stroke-width="2.2"/><path d="M-8 -42a14 14 0 0 1 10-3" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" fill="none"/></g>`,
stack:(c)=>`<g><rect x="-24" y="-9" width="48" height="9" fill="#5a1f22" ${S}/><rect x="-21" y="-18" width="44" height="9" fill="#23382e" ${S}/><rect x="-25" y="-27" width="46" height="9" fill="#2a3550" ${S}/><path d="M-18 -9v-0M16 -9v0" />${[[-24,-9],[-21,-18],[-25,-27]].map(([x,y])=>`<path d="M${x+5} ${y}v9M${x+9} ${y}v9" stroke="${BRH}" stroke-width=".8"/>`).join('')}${c?`<g transform="translate(0 -27)">${P.candlestick()}</g>`:''}</g>`,
polaroids:()=>`<g><g transform="rotate(-8)"><rect x="-16" y="-34" width="24" height="28" fill="#f2ece0" ${S}/><rect x="-13" y="-31" width="18" height="17" fill="#6b5a7a"/><path d="M-13 -18l6-6l5 4l4-3l3 5" fill="#c9a0a8"/></g><g transform="rotate(9)"><rect x="-4" y="-34" width="24" height="28" fill="#f2ece0" ${S}/><rect x="-1" y="-31" width="18" height="17" fill="#3f5a6a"/><circle cx="8" cy="-24" r="4" fill="#e8b4a0"/></g></g>`,
perfume:()=>`<g><path d="M-9 0h18v-18c0-3-3-5-9-5s-9 2-9 5z" fill="#d9a3b0" fill-opacity=".75" ${S}/><rect x="-4" y="-27" width="8" height="4" fill="url(#mdbrass)" ${S}/><circle cx="0" cy="-31" r="4" fill="#8a2a4a" ${S}/><path d="M-6 -16v12" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/></g>`
};
const at=(x,y,s,svg)=>`<g transform="translate(${x} ${y}) scale(${s})">${svg}</g>`;
// ---------- book helper for context ----------
const BK=['#5a1f22','#23382e','#1f2c40','#3c2440','#4a2c3a','#2e2622','#5c4a22','#24393b','#3b3a36'];let bi=0;
const books=(x,y,n)=>{let s='';for(let i=0;i<n;i++){const w=20+((i*7+bi*3)%11),h=104+((i*13+bi*5)%30),c=BK[(bi++)%BK.length];s+=`<rect x="${x}" y="${y-h}" width="${w}" height="${h}" fill="${c}" ${S}/><path d="M${x+3} ${y-h+8}h${w-6}M${x+3} ${y-10}h${w-6}" stroke="${['#c9a55e','#b8bcc2','#f0e8d8'][i%3]}" stroke-width=".9"/>`;x+=w-1}return [s,x]};

const xdefs=`<defs><linearGradient id="mdcg" x1="0" x2="1"><stop offset="0" stop-color="#d8e6e2" stop-opacity=".28"/><stop offset=".18" stop-color="#ffffff" stop-opacity=".6"/><stop offset=".35" stop-color="#d8e6e2" stop-opacity=".14"/><stop offset=".8" stop-color="#d8e6e2" stop-opacity=".22"/><stop offset="1" stop-color="#ffffff" stop-opacity=".45"/></linearGradient>
<linearGradient id="mdwh2" x1="0" x2="1"><stop offset="0" stop-color="#9a4e16"/><stop offset=".3" stop-color="#e09a3e"/><stop offset=".6" stop-color="#c8781e"/><stop offset="1" stop-color="#8a420f"/></linearGradient>
<pattern id="mddiam" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 4L4 0L8 4L4 8z" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".6"/><path d="M4 0v8M0 4h8" stroke="#fff" stroke-opacity=".15" stroke-width=".4"/></pattern>
<pattern id="mddiamW" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M0 4L4 0L8 4L4 8z" fill="none" stroke="#ffd9a0" stroke-opacity=".65" stroke-width=".6"/><path d="M4 0v8M0 4h8" stroke="#ffe8c0" stroke-opacity=".25" stroke-width=".4"/></pattern></defs>`;
// ---- square cut-crystal decanter, base at 0 ----
P.decSq=()=>{const w=46,h=78,x=-w/2;return `<g>
 <ellipse cx="0" cy="1" rx="${w/2+4}" ry="3" fill="#000" opacity=".25"/>
 <path d="M${x} -2v-${h-12}q0-8 8-12h${w-16}q8 4 8 12v${h-12}q0 2-2 2h-${w-4}q-2 0-2-2z" fill="url(#mdcg)" ${S}/>
 <path d="M${x+1.5} -3v-${h*.55-2}h${w-3}v${h*.55-2}z" fill="url(#mdwh2)" opacity=".9"/>
 <path d="M${x+1.5} -${h*.55+1}h${w-3}" stroke="#ffcf80" stroke-width="1"/>
 <rect x="${x+2}" y="-${h*.48}" width="${w-4}" height="${h*.48-3}" fill="url(#mddiamW)"/>
 ${[-15,-8,-1,6,13].map(v=>`<path d="M${v} -${h-10}v${h*.42-8}" stroke="#fff" stroke-opacity=".35" stroke-width="1.2"/>`).join('')}
 <path d="M${x+4} -${h-14}v${h-22}" stroke="#fff" stroke-opacity=".7" stroke-width="2"/>
 <path d="M${x} -2v-${h-12}q0-8 8-12h${w-16}q8 4 8 12v${h-12}q0 2-2 2h-${w-4}q-2 0-2-2z" fill="none" ${S}/>
 <path d="M-7 -${h}v-8h14v8z" fill="url(#mdcg)" ${S}/><ellipse cx="0" cy="-${h+8}" rx="9" ry="2.6" fill="url(#mdcg)" ${S}/>
 <path d="M-10 -${h+10}h20l2 -4v-14l-3-3h-18l-3 3v14z" fill="url(#mdcg)" ${S}/><rect x="-9" y="-${h+28}" width="18" height="14" fill="url(#mddiam)"/>
 <path d="M-7 -${h+26}v10" stroke="#fff" stroke-opacity=".7" stroke-width="1.4"/></g>`};
P.tumSq=(fill=.45)=>{const w=24,h=26;return `<g><ellipse cx="0" cy="1" rx="14" ry="2.4" fill="#000" opacity=".25"/>
 <path d="M-12 -${h}h24l-1 ${h-1}q0 1-1 1h-20q-1 0-1-1z" fill="url(#mdcg)" ${S}/>
 <path d="M-11.4 -${h*fill}h22.8l-.6 ${h*fill-1.5}h-21.6z" fill="url(#mdwh2)" opacity=".9"/><path d="M-11.4 -${h*fill}h22.8" stroke="#ffcf80" stroke-width=".9"/>
 <rect x="-11" y="-11" width="22" height="9" fill="url(#mddiamW)"/>${[-8,-3,2,7].map(v=>`<path d="M${v} -${h-2}v${h*.45}" stroke="#fff" stroke-opacity=".35"/>`).join('')}
 <rect x="-5" y="-${h*fill+6}" width="8" height="7" rx="1.5" fill="#eef5f3" fill-opacity=".6" stroke="${K}" stroke-width=".6" transform="rotate(10)"/>
 <path d="M-12 -${h}h24l-1 ${h-1}q0 1-1 1h-20q-1 0-1-1z" fill="none" ${S}/><ellipse cx="0" cy="-${h}" rx="12" ry="2" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".8"/></g>`};
// ---- whimsical candle: twisted taper, wax drips running down the book stack, moth, sparkles ----
P.candleW=()=>{let s=`<g>${glow(0,-118,58,.55)}`;
 // book stack (4 books, slightly offset, one with ribbon)
 const B=[['#5a1f22',-26,52],['#23382e',-22,46],['#2a3550',-27,50],['#3c2440',-20,40]];let y=0;
 B.forEach(([c,x,w],i)=>{s+=`<rect x="${x}" y="${y-10}" width="${w}" height="10" fill="${c}" ${S}/><path d="M${x+5} ${y-10}v10M${x+9} ${y-10}v10M${x+w-6} ${y-10}v10" stroke="${['#c9a55e','#b8bcc2','#f0e8d8','#c27b55'][i]}" stroke-width=".8"/><path d="M${x+w} ${y-9}h2v8h-2" fill="#e9dfc8" stroke="${K}" stroke-width=".5"/>`;y-=10});
 s+=`<path d="M10 -20v16l2-3l2 3v-16" fill="#8a1f2a" stroke="${K}" stroke-width=".5"/>`;
 // brass dish holder
 s+=`<ellipse cx="0" cy="-41" rx="16" ry="4" fill="url(#mdbrass)" ${S}/><path d="M16 -41c6 0 8 5 3 7" fill="none" stroke="${BR}" stroke-width="2"/><path d="M-5 -43h10l-1 -6h-8z" fill="url(#mdbrass)" ${S}/>`;
 // twisted taper
 let d='';for(let yy=-49;yy>-104;yy-=7)d+=`<path d="M-5 ${yy}c3 -1 7 -4 10 -6" stroke="#cdbb98" stroke-width="1.1" fill="none"/>`;
 s+=`<path d="M-5 -49v-56h10v56z" fill="#efe4cf" ${S}/>${d}`;
 // drips: from top running down the candle, pooling on dish, one long drip down the books
 s+=`<path d="M-5 -104c-2 8 1 10-1 18c-1 4 2 5 1 9M5 -104c2 5-1 9 1 14c1 3-1 4 0 6" stroke="#f6efe0" stroke-width="2.6" stroke-linecap="round" fill="none"/>
 <path d="M-12 -42c2 3 1 6 3 7c2-1 1-4 3-6" fill="#f6efe0" stroke="#cdbb98" stroke-width=".5"/>
 <path d="M-27 -40c-1 6 1 9 0 16c-1 5 1 7 0 11" stroke="#f6efe0" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="-27" cy="-12" r="1.8" fill="#f6efe0"/>`;
 // wick + tall flame with inner glow
 s+=`<path d="M0 -105v-5" stroke="${K}" stroke-width="1"/><path d="M0 -136c8 10 7 20 0 24c-7-4-8-14 0-24z" fill="#ffcf6a" stroke="#c98a2e" stroke-width=".8"/><path d="M0 -124c3 4 3 8 0 10c-3-2-3-6 0-10z" fill="#fff3c8"/>`;
 // moth + sparkles + smoke curl
 s+=`<g transform="translate(22 -142) rotate(18)"><path d="M0 0c-6-6-11-3-9 2c2 3 6 2 9-2zM0 0c6-6 11-3 9 2c-2 3-6 2-9-2z" fill="#d9cdb4" stroke="${K}" stroke-width=".6"/><path d="M0 0c-4 4-7 6-6 9c3 0 5-4 6-9zM0 0c4 4 7 6 6 9c-3 0-5-4-6-9z" fill="#c4b799" stroke="${K}" stroke-width=".6"/><path d="M0-2v6" stroke="${K}" stroke-width="1.4"/><path d="M0-2l-2-4M0-2l2-4" stroke="${K}" stroke-width=".5"/></g>`;
 [[-24,-130,2.2],[-16,-150,1.6],[18,-118,1.4],[28,-160,1.8]].forEach(([x,y,r])=>s+=`<path d="M${x} ${y-r*2}l${r*.5} ${r*1.5}l${r*1.5} ${r*.5}l${-r*1.5} ${r*.5}l${-r*.5} ${r*1.5}l${-r*.5} ${-r*1.5}l${-r*1.5} ${-r*.5}l${r*1.5} ${-r*.5}z" fill="#ffe7a8" opacity=".9"/>`);
 return s+`</g>`};
// ---- plants ----
const G1='#3f5a3a',G2='#5f7d52',G3='#2c4630';
const pot=(w,h,c,band)=>`<path d="M${-w/2} 0h${w}l${w*.08} ${-h}h${-w*1.16}z" fill="${c}" ${S}/>${band?`<path d="M${-w*.56} ${-h+4}h${w*1.12}" stroke="${band}" stroke-width="1.4"/>`:''}`;
Object.assign(P,{
pearls:()=>{let s='';[[0,1],[8,.8],[-7,.9]].forEach(([dx,k])=>{let y=-10,x=dx;let d=`M${x} ${y}`;const pts=[];for(let i=0;i<14;i++){x+=Math.sin(i*.9+dx)*2.2+2;y+=6*k;pts.push([x,y])}pts.forEach(([a,b])=>d+=`L${a} ${b}`);s+=`<path d="${d}" stroke="#4a5a3a" stroke-width=".7" fill="none"/>`+pts.map(([a,b],i)=>`<circle cx="${a+(i%2?2:-2)}" cy="${b}" r="2.3" fill="${i%3?'#7fa36a':'#6a9058'}" stroke="${K}" stroke-width=".5"/>`).join('')});
 return `<g>${s}${pot(26,20,'#d9cfbb','#8a7a62')}${[-8,-2,4,9].map(x=>`<circle cx="${x}" cy="-22" r="2.6" fill="#7fa36a" stroke="${K}" stroke-width=".5"/>`).join('')}</g>`},
lily:()=>{let s='';[[-14,-50,-20],[-4,-62,-5],[8,-58,10],[16,-44,25],[-18,-36,-35],[4,-40,5]].forEach(([x,y,a])=>s+=`<path d="M0 -20Q${x*.3} ${y*.5} ${x} ${y}" stroke="${G1}" stroke-width="1" fill="none"/><path d="M${x} ${y}c-6 6-6 16 0 20c6-4 6-14 0-20z" fill="${a%2?G2:G1}" ${S} stroke-width=".7" transform="rotate(${a} ${x} ${y+10})"/><path d="M${x} ${y+2}v16" stroke="#8fa37a" stroke-width=".5" transform="rotate(${a} ${x} ${y+10})"/>`);
 s+=`<path d="M2 -20Q2 -60 4 -76" stroke="${G1}" stroke-width="1" fill="none"/><path d="M4 -76c-5 3-6 12 0 16c6-4 5-13 0-16z" fill="#f2ede0" ${S} stroke-width=".7"/><path d="M4 -72v8" stroke="#e8d88a" stroke-width="2"/>`;
 return `<g>${s}${pot(30,22,'#2e2a28','#b8924e')}</g>`},
monstera:()=>{let s='';[[-16,-58,-30,1],[12,-64,20,1.1],[0,-40,0,.9],[-22,-34,-50,.8],[20,-36,45,.85]].forEach(([x,y,a,k])=>{s+=`<path d="M0 -20Q${x*.4} ${y*.6} ${x} ${y}" stroke="${G1}" stroke-width="1.2" fill="none"/><g transform="translate(${x} ${y}) rotate(${a}) scale(${k})"><path d="M0 8c-14-2-16-20-2-24c2 0 3 1 3 2c1-2 3-2 4-1c12 6 8 22-5 23z" fill="${G3}" ${S} stroke-width=".7"/><path d="M-8 -6l5 3M-10 2l6 0M5 -8l-4 5M8 0l-6 1" stroke="#171c1a" stroke-width="2"/><path d="M1 -14c-1 8-1 16-1 22" stroke="#8fa37a" stroke-width=".5" fill="none"/></g>`});
 return `<g>${s}${pot(32,24,'#7a3e26','#a85a3a')}</g>`},
succulent:()=>{let s='';for(let i=0;i<9;i++){const a=-80+i*20;s+=`<path d="M0 -10c-3-6-2-14 0-16c2 2 3 10 0 16z" fill="${i%2?'#8fb3a0':'#6f9a86'}" stroke="${K}" stroke-width=".5" transform="rotate(${a} 0 -10)"/>`}
 return `<g><path d="M-14 0h28l2-10h-32z" fill="#b5a48a" ${S}/>${s}<circle cx="0" cy="-12" r="3" fill="#a8c8b4" stroke="${K}" stroke-width=".5"/></g>`}
});

Object.assign(P,{
crystals:()=>`<g><path d="M-14 0h28l-3-4h-22z" fill="#3a2d3a" ${S}/><path d="M-9 -4l2-20l5 6l-1 14z" fill="#8f7bc9" ${S}/><path d="M-3 -4l3-30l6 10l-2 20z" fill="#b6a6e6" ${S}/><path d="M4 -4l3-16l5 8l-1 8z" fill="#7a68b4" ${S}/><path d="M-1 -30l2 18" stroke="#fff" stroke-opacity=".6"/></g>`,
roses:()=>`<g><path d="M-8 0h16c2-10 0-18-4-22v-12h-8v12c-4 4-6 12-4 22z" fill="url(#mdglass)" ${S}/>${[[-10,-62,-12],[2,-70,4],[10,-56,14]].map(([x,y,a])=>`<path d="M0 -30Q${x/2} ${y/2-8} ${x} ${y}" stroke="#4a4030" stroke-width="1" fill="none"/><g transform="translate(${x} ${y}) rotate(${a})"><path d="M-4 0c0-5 2-7 4-7s4 2 4 7c-1 2-3 3-4 3s-3-1-4-3z" fill="#6a2430" ${S} stroke-width=".7"/></g>`).join('')}</g>`,
frame:()=>`<g transform="rotate(-6)"><rect x="-26" y="-64" width="52" height="64" fill="url(#mdbrass)" ${S}/><rect x="-21" y="-59" width="42" height="54" fill="#2c3a3a" ${S}/><path d="M-21 -20l12-14l9 8l10-12l11 14v19h-42z" fill="#3f5a4f"/><path d="M-21 -14l14-8l12 6l16-8v19h-42z" fill="#2a3f36"/><circle cx="10" cy="-44" r="5" fill="#e6d6b4" opacity=".8"/></g>`,
letters:()=>`<g><rect x="-20" y="-7" width="40" height="7" fill="#e9dfc8" ${S}/><rect x="-18" y="-13" width="38" height="6" fill="#ddd0b4" ${S} transform="rotate(-4)"/><circle cx="0" cy="-3" r="3" fill="#7a1a26" ${S} stroke-width=".6"/></g>`,
teatin:()=>`<g><rect x="-11" y="-30" width="22" height="30" rx="1" fill="#2f4a3f" ${S}/><rect x="-12" y="-34" width="24" height="6" rx="1" fill="url(#mdbrass)" ${S}/><rect x="-8" y="-22" width="16" height="12" fill="${CR}" ${S} stroke-width=".7"/><text x="0" y="-13.5" text-anchor="middle" font-size="4.6" font-family="Georgia" fill="${K}">EARL GREY</text></g>`,
snake:()=>{let l='';[[-6,-70],[-1,-82],[5,-66],[9,-52],[-10,-54]].forEach(([x,y])=>{l+=`<path d="M0 -20Q${x*.4} ${y*.6} ${x} ${y}Q${x+5} ${y*.5} 3 -20z" fill="#3d5a34" ${S} stroke-width=".8"/><path d="M${x} ${y}Q${x+5} ${y*.5} 3 -20" stroke="#c9b86a" stroke-width=".8" fill="none"/>`});return `<g>${l}<path d="M-14 0h28l2-22h-32z" fill="#1c1a18" ${S}/><path d="M-15 -16h30" stroke="${BR}" stroke-width="1"/></g>`},
bookend:()=>`<g><path d="M-10 0h22v-4h-22z" fill="url(#mdbrass)" ${S}/><path d="M-8 -4v-34c0-6 14-6 14 0v34z" fill="url(#mdbrass)" ${S}/></g>`,
fern:()=>{let s='';for(let i=0;i<7;i++){const a=-70+i*23,len=34+(i%3)*8;const ex=Math.sin(a*Math.PI/180)*len,ey=-Math.cos(a*Math.PI/180)*len;s+=`<path d="M0 -18Q${ex*.4} ${ey*.9-18} ${ex} ${ey-18}" stroke="#3d5a34" stroke-width=".9" fill="none"/>`;for(let t=.2;t<1;t+=.12){const x=ex*t,y=(ey)*t-18;s+=`<ellipse cx="${x}" cy="${y}" rx="${3.4*(1-t)+1}" ry="1.2" fill="#4a6e3e" transform="rotate(${a+90} ${x} ${y})"/>`}}return `<g>${s}<path d="M-13 0h26l3-20h-32z" fill="#7a3e26" ${S}/><path d="M-16 -20h32v-4h-32z" fill="#8a4a30" ${S}/></g>`}
});

Object.assign(P,{record:()=>`<g><rect x="-30" y="-14" width="60" height="14" rx="2" fill="url(#mdwood)" ${S}/><ellipse cx="-4" cy="-15" rx="20" ry="4" fill="#141110" ${S}/><ellipse cx="-4" cy="-15" rx="6" ry="1.4" fill="#8a1f2a"/><path d="M20 -15l-10 -2" stroke="${SI}" stroke-width="1.6"/><circle cx="20" cy="-16" r="2.2" fill="url(#mdsilver)" ${S} stroke-width=".6"/><circle cx="-22" cy="-7" r="1.6" fill="url(#mdbrass)"/><circle cx="-16" cy="-7" r="1.6" fill="url(#mdbrass)"/></g>`,
});
const IVY=['#203a24','#284a2c','#2f5532','#1b3220','#35603a'];
const ivyLeaf=(x,y,s,a,c)=>`<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})"><path d="M0 0C-2-1.5-6.5-1.5-8.5-4C-6.8-5.8-7-9-4.6-11.2C-3.2-9.6-1.4-9.8 0-14.5C1.4-9.8 3.2-9.6 4.6-11.2C7-9 6.8-5.8 8.5-4C6.5-1.5 2-1.5 0 0z" fill="${c}" stroke="#0c0907" stroke-width=".6"/><path d="M0 0V-12.5M0-3.5L-6.8-4.2M0-3.5L6.8-4.2M0-6.5L-3.8-10M0-6.5L3.8-10" stroke="#9fb48a" stroke-opacity=".55" stroke-width=".45" fill="none"/><path d="M-6-4.5C-4-7-3-8-3.6-10" stroke="#fff" stroke-opacity=".08" stroke-width="1.2" fill="none"/></g>`;
function ivyVine(pts,n){let d=`M${pts[0][0]} ${pts[0][1]}`;for(let i=1;i<pts.length;i++)d+=`L${pts[i][0]} ${pts[i][1]}`;let s=`<path d="${d}" stroke="#3a2d1e" stroke-width="1.1" fill="none" stroke-linejoin="round"/>`;
 const L=[];for(let i=1;i<pts.length;i++){const [x0,y0]=pts[i-1],[x1,y1]=pts[i];for(let t=0;t<1;t+=1/n){const x=x0+(x1-x0)*t,y=y0+(y1-y0)*t;const side=(L.length%2?1:-1);L.push(ivyLeaf(x+side*3,y,.75+rnd()*.5,side*(40+rnd()*40)+(rnd()*20-10),IVY[(rnd()*IVY.length)|0]))}}return s+L.join('')}
// ---- fir garland ----
const FIR=['#1c3326','#24402f','#2d4d38','#173024'];
function firBranch(x,y,len,a,c){let s=`<g transform="translate(${x} ${y}) rotate(${a})"><path d="M0 0H${len}" stroke="#4a3626" stroke-width="1"/>`;for(let t=2;t<len;t+=2.2){const l=7-(t/len)*3;s+=`<path d="M${t} 0l${l*.55} ${-l}M${t} 0l${l*.55} ${l}" stroke="${c}" stroke-width="1.15" stroke-linecap="round"/>`}return s+`<path d="M${len-6} 0l7 0" stroke="${c}" stroke-width="1.4"/></g>`}
const orange=(x,y,r)=>`<g transform="translate(${x} ${y})"><circle r="${r}" fill="#a8461a" stroke="#0c0907" stroke-width=".7"/><circle r="${r*.82}" fill="#e7a04e"/><circle r="${r*.7}" fill="#d9812e"/>${[...Array(9)].map((_,i)=>{const a=i*Math.PI*2/9;return`<path d="M0 0L${(r*.68*Math.cos(a)).toFixed(1)} ${(r*.68*Math.sin(a)).toFixed(1)}" stroke="#f6d8a0" stroke-width=".8"/>`}).join('')}<circle r="${r*.12}" fill="#f6d8a0"/><path d="M${-r*.5} ${-r*.3}a${r*.6} ${r*.6} 0 0 1 ${r*.5} ${-r*.3}" stroke="#fff" stroke-opacity=".35" fill="none"/></g>`;
const cone=(x,y,a)=>`<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="5" ry="8" fill="#5a3a22" stroke="#0c0907" stroke-width=".7"/>${[-5,-2,1,4].map((yy,i)=>`<path d="M-4.5 ${yy}q4.5 3 9 0" stroke="#8a5a34" stroke-width=".9" fill="none"/>`).join('')}<path d="M0 -8v-3" stroke="#4a3626"/></g>`;
const bow=(x,y)=>`<g transform="translate(${x} ${y})"><path d="M0 0c-6-6-12-4-10 2c2 4 8 2 10-2zM0 0c6-6 12-4 10 2c-2 4-8 2-10-2z" fill="#6e1622" stroke="#0c0907" stroke-width=".7"/><path d="M-1 1l-4 10M1 1l4 10" stroke="#6e1622" stroke-width="2.4"/><circle r="2" fill="#8a1f2a" stroke="#0c0907" stroke-width=".6"/></g>`;

return {P,defs:defs+xdefs,glow,star,ivyLeaf,firBranch,orange,cone,bow,rnd,K,S,BR,BRH,CR}})();
