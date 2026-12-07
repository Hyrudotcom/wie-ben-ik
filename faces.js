const FX={
"Tarentula hispanica":{h:"spiky",hc:"#1d1d1d",e:"wide",b:"raised",m:"smirk",sh:"#e23d7a",x:["zigzag","motion"]},
"Hyoscyamus":{h:"messy",hc:"#a0522d",e:"narrow",b:"one",m:"smirk",x:["clownnose","bare"]},
"Stramonium":{h:"curly",hc:"#3a2a1a",e:"wide",b:"worried",m:"o",sh:"#333a55",x:["candle"]},
"Phosphorus":{h:"long",hc:"#c8502a",t:1,e:"open",b:"raised",m:"smile",sh:"#ffb347",x:["freckles","cheeks","heart"]},
"Sepia":{h:"bun",hc:"#3b2a20",e:"tired",b:"angry",m:"flat",sh:"#6c7a89",x:["saddle","darkcircles"]},
"Phosphoricum acidum":{h:"short",hc:"#b7b7b7",e:"tired",b:"flat",m:"flat",sh:"#8fa3b0",x:["book"]},
"Lachesis":{h:"long",hc:"#2b1b2e",e:"narrow",b:"one",m:"open",lip:"#7b3b7b",sh:"#7a3d8f",x:["collaropen","talk"]},
"Naja":{h:"long",hc:"#111111",e:"open",b:"worried",m:"frown",sh:"#4a5d4f",x:["heartache"]},
"Elaps":{h:"curly",hc:"#5a3b22",e:"open",b:"worried",m:"smile",sh:"#e5a3b5",x:["umbrella","nosebleed"]},
"Silicea":{h:"parted",hc:"#e3c27a",sk:"#f8e6da",e:"open",b:"worried",m:"tight",sh:"#cfd8e3",x:["crown"]},
"Calcarea carbonica":{h:"short",hc:"#c9a26b",sk:"#f8e6da",w:1,e:"open",b:"flat",m:"smile",sh:"#e8d9b0",x:["sweat","egg","cheeks"]},
"Rhus toxicodendron":{h:"short",hc:"#7a4a2a",e:"open",b:"raised",m:"smile",sh:"#d65f3a",x:["motion","blister"]},
"Bryonia":{h:"short",hc:"#2e2e2e",e:"narrow",b:"angry",m:"frown",sh:"#5b6770",x:["glass"]},
"Cistus canadensis":{h:"long",hc:"#8b5a2b",e:"open",b:"worried",m:"flat",sh:"#9db8d9",x:["coldcheeks","scarf","snow","cheese"]},
"Staphysagria":{h:"parted",hc:"#4a3020",e:"open",b:"angry",m:"smile",sh:"#3f5fa8",x:["stye"]},
"Causticum":{h:"short",hc:"#5a5a5a",e:"open",b:"angry",m:"shout",sh:"#b2402a",x:["sign"]},
"Natrum muriaticum":{h:"long",hc:"#3a2a1a",e:"open",b:"worried",m:"tight",sh:"#8aa0c8",x:["crack","tear"]},
"Natrum carbonicum":{h:"bun",hc:"#a87b4f",e:"open",b:"worried",m:"smile",sh:"#bcd4c0",x:["notes"]},
"Sulphur":{h:"messy",hc:"#4b3621",e:"open",b:"raised",m:"smirk",lip:"#d33",sh:"#e0b100",x:["cheeks","flame","stain"]},
"Lycopodium":{h:"bald",hc:"#6b4a2a",e:"open",b:"one",m:"smirk",sh:"#2f4f7a",x:["wrinkle","tie"]},
"Sambucus nigra":{h:"short",hc:"#c49a6c",e:"closed",b:"worried",m:"o",lip:"#5a6fb0",sh:"#7f9bb0",x:["sweat","zzz"]},
"Kali bichromicum":{h:"short",hc:"#222222",e:"narrow",b:"flat",m:"tight",sh:"#e0762b",x:["dot"]},
"Hydrastis":{h:"short",hc:"#d1b06b",e:"tired",b:"worried",m:"o",sh:"#d6c15a",x:["drip"]},
"Baptisia":{h:"messy",hc:"#555555",e:"dizzy",b:"worried",m:"open",sh:"#5b4a8f",x:["stink","cheeks"]},
"Spongia":{h:"curly",hc:"#3a3a3a",e:"wide",b:"worried",m:"none",sh:"#3a8fb7",x:["straw"]},
"Drosera":{h:"long",hc:"#b5651d",e:"closed",b:"angry",m:"open",sh:"#c0392b",x:["cough","cheeks"]}
};
const CAP="<path d='M24 48C24 27 36 20 50 20S76 27 76 48C70 37 61 32 50 32S30 37 24 48Z'/>";
const HAIR={short:CAP,long:CAP,
parted:CAP+"<path d='M45 21q-2 7-9 12' stroke='#0003' stroke-width='1.6' fill='none'/>",
bun:CAP+"<circle cx='50' cy='16' r='8'/>",
spiky:"<path d='M23 48L27 26L33 32L37 14L44 27L50 10L56 27L63 14L67 32L73 26L77 48C70 36 61 31 50 31S30 36 23 48Z'/>",
messy:CAP+"<path d='M30 31l-7-8M41 23l-3-10M56 22l5-9M69 29l8-6' stroke='currentColor' stroke-width='3.2' stroke-linecap='round'/>",
bald:"<path d='M24 54q-1-12 6-17v14zM76 54q1-12-6-17v14z'/>",
curly:[[26,42],[28,32],[34,24],[42,19],[50,17],[58,19],[66,24],[72,32],[74,42]].map(([x,y])=>`<circle cx='${x}' cy='${y}' r='7'/>`).join("")};
const PU="#2a1d14";
const EYES={
open:`<circle cx='40' cy='50' r='2.6' fill='${PU}'/><circle cx='60' cy='50' r='2.6' fill='${PU}'/>`,
wide:`<g stroke='${PU}' stroke-width='1.2' fill='#fff'><circle cx='40' cy='50' r='5'/><circle cx='60' cy='50' r='5'/></g><circle cx='40' cy='50' r='2.2' fill='${PU}'/><circle cx='60' cy='50' r='2.2' fill='${PU}'/>`,
tired:`<circle cx='40' cy='51' r='2.3' fill='${PU}'/><circle cx='60' cy='51' r='2.3' fill='${PU}'/><path d='M35.5 49.5h9M55.5 49.5h9' stroke='${PU}' stroke-width='1.8'/>`,
narrow:`<path d='M36 50h8M56 50h8' stroke='${PU}' stroke-width='2.4' stroke-linecap='round'/>`,
closed:`<path d='M36 49q4 4 8 0M56 49q4 4 8 0' stroke='${PU}' stroke-width='1.8' fill='none' stroke-linecap='round'/>`,
dizzy:`<g stroke='${PU}' stroke-width='1.3' fill='none'><circle cx='40' cy='50' r='4'/><circle cx='40' cy='50' r='1.4'/><circle cx='60' cy='50' r='4'/><circle cx='60' cy='50' r='1.4'/></g>`};
const BROWS={flat:"M35 43h10M55 43h10",angry:"M35 41l10 3M65 41l-10 3",worried:"M35 44l10-3M65 44l-10-3",raised:"M35 43q5-4 10 0M55 43q5-4 10 0",one:"M35 42q5-5 10 0M55 44h10"};
const mouth=(k,lip)=>{const s=d=>`<path d='${d}' stroke='${lip}' stroke-width='2.2' fill='none' stroke-linecap='round'/>`;return({smile:s("M42 62q8 7 16 0"),flat:s("M43 64h14"),frown:s("M42 67q8-6 16 0"),smirk:s("M43 64q8 3 15-4"),tight:`<path d='M45 64h10' stroke='${lip}' stroke-width='3' stroke-linecap='round'/>`,open:`<ellipse cx='50' cy='65' rx='5' ry='3.6' fill='#5a1f1f' stroke='${lip}' stroke-width='1.5'/>`,o:`<circle cx='50' cy='65' r='2.8' fill='#5a1f1f' stroke='${lip}' stroke-width='1.2'/>`,shout:`<path d='M43 62h14q-1 8-7 8t-7-8z' fill='#5a1f1f' stroke='${lip}' stroke-width='1.2'/>`})[k]||""};
const XS={
cheeks:"<circle cx='36' cy='59' r='4.5' fill='#e5707a' opacity='.55'/><circle cx='64' cy='59' r='4.5' fill='#e5707a' opacity='.55'/>",
coldcheeks:"<circle cx='36' cy='59' r='4.5' fill='#6fa8e0' opacity='.5'/><circle cx='64' cy='59' r='4.5' fill='#6fa8e0' opacity='.5'/>",
freckles:"<g fill='#b5653a' opacity='.6'><circle cx='38' cy='56' r='.9'/><circle cx='41' cy='58' r='.9'/><circle cx='36' cy='58.5' r='.9'/><circle cx='62' cy='56' r='.9'/><circle cx='59' cy='58' r='.9'/><circle cx='64' cy='58.5' r='.9'/></g>",
saddle:"<path d='M36 55q14 6 28 0q-4 7-14 7t-14-7z' fill='#a8772e' opacity='.45'/>",
darkcircles:"<path d='M36 54q4 2 8 0M56 54q4 2 8 0' stroke='#8a6a7a' stroke-width='1.4' fill='none' opacity='.8'/>",
crack:"<path d='M50 63l-1.2 2.2 1.6 1.6' stroke='#b11' stroke-width='1.1' fill='none'/>",
tear:"<path d='M63 55q-2.5 4 0 5.5q2.5-1.5 0-5.5z' fill='#6fb6ff'/>",
flame:"<path d='M84 32c-7-6-2-14 1-18 1 5 7 7 5 13 2-1 3-3 3-5 3 5 1 10-4 11z' fill='#ff7a1a'/>",
stain:"<g fill='#7a4a1a' opacity='.5'><circle cx='36' cy='98' r='3'/><circle cx='62' cy='102' r='2.2'/></g>",
notes:"<text x='78' y='30' font-size='16' fill='#2346d1'>♪</text><text x='86' y='44' font-size='12' fill='#2346d1'>♫</text>",
zigzag:"<path d='M10 30l6 4-4 3 7 4M90 30l-6 4 4 3-7 4' stroke='#e2b000' stroke-width='2' fill='none'/>",
motion:"<path d='M8 80q-4 8 0 16M14 78q-4 9 0 19M92 80q4 8 0 16M86 78q4 9 0 19' stroke='#999' stroke-width='1.5' fill='none'/>",
clownnose:"<circle cx='50' cy='57' r='4.5' fill='#e0262b'/>",
candle:"<rect x='82' y='34' width='7' height='16' rx='1' fill='#fff6d8' stroke='#c9b27a'/><path d='M85.5 33c-3-3 0-7 0-8 0 1 3 5 0 8z' fill='#ffb000'/>",
heart:"<path d='M64 90c-4-4-9 1-4 6l4 4 4-4c5-5 0-10-4-6z' fill='#e0245e'/>",
heartache:"<path d='M35 92c-4-4-9 1-4 6l4 4 4-4c5-5 0-10-4-6z' fill='#d33'/><path d='M35 92l-1 3 2 2-1 3' stroke='#fff' stroke-width='.8' fill='none'/>",
umbrella:"<path d='M78 24q9-9 18 0z' fill='#2346d1'/><path d='M87 24v12q0 3-3 2' stroke='#333' fill='none'/><path d='M80 40l-1 3M85 44l-1 3M92 41l-1 3' stroke='#6fb6ff' stroke-width='1.4'/>",
nosebleed:"<path d='M48 61q-1.5 3 0 4q1.5-1 0-4z' fill='#d11'/>",
crown:"<path d='M40 22l3-8 4 5 3-7 3 7 4-5 3 8z' fill='#f2c200' stroke='#b88a00' stroke-width='.8'/>",
sweat:"<path d='M27 40q-2.5 4 0 5.5q2.5-1.5 0-5.5zM73 38q-2.5 4 0 5.5q2.5-1.5 0-5.5zM70 30q-2 3 0 4.5q2-1.5 0-4.5z' fill='#7fc4ff'/>",
egg:"<ellipse cx='84' cy='96' rx='6' ry='8' fill='#fff8e8' stroke='#d8c6a0'/><circle cx='84' cy='97' r='3' fill='#ffc21a'/>",
blister:"<circle cx='57' cy='65' r='1.8' fill='#f2a0a0' stroke='#c44' stroke-width='.5'/>",
glass:"<path d='M79 86h11l-1.5 18h-8z' fill='#cfe9ff' stroke='#7aa'/><path d='M80 93h9' stroke='#5aa0e0' stroke-width='5' opacity='.5'/>",
scarf:"<path d='M34 76q16 8 32 0v7q-16 8-32 0z' fill='#2a6fd1'/><path d='M58 82l3 14h6l-3-14z' fill='#2a6fd1'/>",
snow:"<text x='78' y='28' font-size='16' fill='#6fb6ff'>❄</text>",
cheese:"<path d='M76 104l16-10v10z' fill='#ffd34d' stroke='#d9a800'/><circle cx='85' cy='101' r='1.5' fill='#d9a800'/>",
stye:"<circle cx='61' cy='53.5' r='1.6' fill='#e44'/>",
sign:"<path d='M88 46v40' stroke='#7a5a3a' stroke-width='2'/><rect x='76' y='20' width='24' height='18' rx='2' fill='#fff' stroke='#b2402a' stroke-width='1.5'/><text x='88' y='34' font-size='14' text-anchor='middle' fill='#b2402a' font-weight='700'>!</text>",
tie:"<path d='M50 84l-3 4 3 18 3-18z' fill='#b2402a'/>",
wrinkle:"<path d='M40 34q10-3 20 0M42 38q8-2 16 0' stroke='#b98d6a' fill='none'/>",
zzz:"<text x='76' y='26' font-size='11' fill='#555' font-weight='700'>z</text><text x='83' y='18' font-size='14' fill='#555' font-weight='700'>Z</text>",
dot:"<circle cx='50' cy='49' r='2' fill='#e0262b'/>",
drip:"<path d='M47 60q-2 5 0 7q2-2 0-7z' fill='#e3c63a'/>",
stink:"<path d='M70 62q3-3 0-6t0-6M76 64q3-3 0-6t0-6' stroke='#7aa34a' stroke-width='1.5' fill='none'/>",
straw:"<path d='M52 64l26-10' stroke='#e23d3d' stroke-width='2.5'/>",
cough:"<text x='68' y='72' font-size='9' fill='#b2402a' font-weight='700'>kuch!</text>",
talk:"<path d='M66 62l6-2M66 66h7M66 70l6 2' stroke='#7a3d8f' stroke-width='1.4'/>",
book:"<rect x='34' y='94' width='32' height='14' rx='2' fill='#2346d1'/><path d='M50 94v14' stroke='#fff'/>"};
function face(m){
  const f=FX[m.n]||{h:"short",e:"open",b:"flat",m:"smile"},x=f.x||[];
  const sk=f.sk||"#f1c7a3",hc=f.hc||"#6b4423",lip=f.lip||"#9a4a3a",rx=f.w?29:25,ry=f.t?30:27,sh=x.includes("bare")?sk:(f.sh||"#8a7a6a");
  let g=x.includes("glow")?"<circle cx='50' cy='48' r='40' fill='#ffd84d' opacity='.45'/>":"";
  g+=`<path d='M12 110c2-20 16-28 38-28s36 8 38 28z' fill='${sh}'/>`;
  if(x.includes("bare"))g+="<path d='M34 92q8 3 14 0M52 92q8 3 14 0' stroke='#c99a7a' stroke-width='1.3' fill='none'/>";
  if(x.includes("collaropen"))g+=`<path d='M38 83l12 15 12-15z' fill='${sk}'/>`;
  if(f.h==="long")g+=`<path d='M23 50C23 24 36 17 50 17S77 24 77 50V90H23Z' fill='${hc}'/>`;
  g+=`<rect x='44' y='66' width='12' height='18' fill='${sk}'/><circle cx='${50-rx}' cy='52' r='4.5' fill='${sk}'/><circle cx='${50+rx}' cy='52' r='4.5' fill='${sk}'/><ellipse cx='50' cy='50' rx='${rx}' ry='${ry}' fill='${sk}'/>`;
  g+=`<g transform='translate(50 0) scale(${rx/25} 1) translate(-50 0)' fill='${hc}' color='${hc}'>${HAIR[f.h]||HAIR.short}</g>`;
  g+=`<path d='${BROWS[f.b]||BROWS.flat}' stroke='${hc}' stroke-width='2.2' fill='none' stroke-linecap='round'/>`+(EYES[f.e]||EYES.open)+"<path d='M50 52q-3 5 0 6' stroke='#b5826a' stroke-width='1.3' fill='none'/>"+mouth(f.m,lip)+x.map(k=>XS[k]||"").join("");
  if(m.s)g=`<g transform='translate(50 110) scale(${m.s}) translate(-50 -110)'>${g}</g>`;
  return `<svg viewBox='0 0 100 110' class='face' aria-hidden='true'><rect width='100' height='110' rx='14' fill='#f3e6d6'/>${g}</svg>`;
}
