const KEY="wbi-eigen";
let custom=[];try{custom=JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(custom))}catch(e){}};
let SET="alle",MODE="keynotes";
const all=()=>D.concat(custom).filter(m=>SET==="alle"||(m.g||"algemeen")===SET);
const ess=m=>{const e=E[m.n];if(!e)return m.h;return [...Object.entries(e.t||{}).map(([k,v])=>`${TH[k]}: ${v}`).slice(0,3),"Waarom ik zo doe: "+e.w,"Gevoel als: "+e.g]};
const hints=m=>MODE==="essentie"?ess(m):m.h;
const ookHtml=(m,txt)=>{const r=OOK.filter(([,re,ms])=>ms.includes(m.n)&&re.test(txt)).map(([l,,ms])=>[l,ms.filter(x=>x!==m.n&&D.some(d=>d.n===x))]).filter(([,o])=>o.length);return r.length?`<div class="ook"><b>Ook bij andere middelen</b>${r.map(([l,o])=>`<p><span>${esc(l)}</span> ${o.map(esc).join(", ")}</p>`).join("")}</div>`:""};
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const $=id=>document.getElementById(id);
const shuf=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const RC={plant:"var(--plant)",mineraal:"var(--mineraal)",dier:"var(--dier)"};
const RN={plant:"Plant",mineraal:"Mineraal",dier:"Dier"};
const chip=(t,c)=>`<span class="chip" style="background:${c};font:700 14px Figtree,sans-serif;vertical-align:middle">${t}</span>`;
const toast=t=>{$("toast").innerHTML=`<div class="toast">${esc(t)}</div>`;clearTimeout(toast.t);toast.t=setTimeout(()=>$("toast").innerHTML="",2200)};

const nz=x=>String(x||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const wd=x=>nz(x).split(/[^a-z]+/).filter(Boolean);
function match(inp,L=D.concat(custom)){
  const iw=wd(inp),flat=iw.join("");if(!iw.length)return{c:[],ex:null};
  const ex=L.find(m=>wd(m.n).join("")===flat||(m.k&&wd(m.k).join("")===flat))||null;
  const c=L.filter(m=>{const nw=wd(m.n);return iw[0].length>=3&&iw.length<=nw.length&&iw.every((w,i)=>nw[i].startsWith(w))});
  return{c,ex};
}
function judge(v,m){const{c,ex}=match(v);if(ex===m||(!ex&&c.length===1&&c[0]===m))return"ok";return !ex&&c.length>1&&c.includes(m)?"bijna":"nee"}
function gmsg(f,r){const s=f.querySelector(".gm");s.textContent=r==="bijna"?"Bijna! Typ iets meer van de naam.":"Nee, probeer het nog eens.";s.style.color=r==="bijna"?"var(--soft)":"var(--bad)";f.querySelector("input").value=""}
const guessForm=(n,attr)=>`<form class="gs" data-g="${esc(n)}" autocomplete="off"><input aria-label="Jouw antwoord" placeholder="Wie ben ik?" spellcheck="false"><button type="submit">Raden</button><button type="button" ${attr}="${esc(n)}">Onthul</button><span class="gm" aria-live="polite"></span></form>`;
function onGuess(e,ok){const f=e.target.closest("form.gs");if(!f)return;e.preventDefault();const v=f.querySelector("input").value.trim();if(!v)return;const m=D.concat(custom).find(x=>x.n===f.dataset.g);const r=judge(v,m);if(r==="ok")ok(m.n);else gmsg(f,r)}

let R={cur:null,score:0,round:1,done:false,recent:[]};
function newRound(){
  const pool=all().filter(m=>!R.recent.includes(m.n));
  R.cur=shuf(pool.length?pool:all())[0];
  R.recent.push(R.cur.n);if(R.recent.length>Math.min(10,all().length-1))R.recent.shift();
  R.done=false;renderR();
}
function renderR(){
  const m=R.cur;
  $("rRound").textContent=R.round;$("rScore").textContent=R.score;
  const hoest=m.g==="hoest";
  $("rH").innerHTML=(MODE==="essentie"?(hoest?"Welk hoestmiddel voelt zich zo? ":"Wie voelt zich zo? "):(hoest?"Welk hoestmiddel ben ik? ":"Welk middel ben ik? "))+(hoest?chip("Hoestmiddel","var(--cobalt)")+" ":"")+chip(RN[m.r],RC[m.r]);
  $("rHints").innerHTML=hints(m).map((h,i)=>`<li data-n="${i+1}" style="animation-delay:${i*60}ms">${esc(h)}</li>`).join("");
  $("rIn").disabled=R.done;$("rGive").disabled=R.done;$("rForm").querySelector("[type=submit]").disabled=R.done;if(!R.done){$("rIn").value="";$("rMsg").textContent=""}
  $("rStage").classList.toggle("done",R.done);
  $("rFace").hidden=!R.done;if(R.done)$("rFace").innerHTML=face(m);
  $("rRes").innerHTML="";
}
function finish(ok){
  if(ok)R.score++;
  R.done=true;renderR();
  const m=R.cur;
  $("rRes").innerHTML=`<div class="reveal"><div style="font-weight:700;color:${ok?"var(--ok)":"var(--bad)"}">${ok?"Goed geraden! +1 punt":"Opgegeven. Dit was ik:"}</div><h3>${esc(m.p)}</h3><div class="muted">${esc(m.n)}${m.k?` (${esc(m.k)})`:""} · ${RN[m.r]}</div>${m.q?`<p style="margin:6px 0 0;font-family:Fredoka,sans-serif">“${esc(m.q)}”</p>`:""}${ookHtml(m,hints(m).join(" "))}</div><div class="row" style="margin-top:12px"><button class="primary" id="rNext">Volgende middel</button></div>`;
  $("rNext").onclick=()=>{R.round++;newRound();$("rIn").focus()};
  $("rNext").focus();
}
$("rForm").onsubmit=e=>{
  e.preventDefault();if(R.done)return;
  const v=$("rIn").value.trim();if(!v)return;
  const r=judge(v,R.cur);
  if(r==="ok"){finish(true);return}
  $("rMsg").style.color=r==="bijna"?"var(--soft)":"var(--bad)";
  $("rMsg").textContent=r==="bijna"?"Bijna! Typ iets meer van de naam.":`Nee, ik ben niet "${v}". Probeer het nog eens.`;
  if(r!=="bijna")$("rIn").value="";
  $("rIn").focus();
};
$("rGive").onclick=()=>finish(false);

let F={deck:[],i:0,t:0,iv:null,got:[],pass:[],rev:false,msg:""};
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;
function fShow(){
  const m=F.deck[F.i%F.deck.length];
  const top=F.rev?`<div class="per">${esc(m.p)}</div><div class="big">${esc(m.n)}</div>`:`<div class="per">${m.g==="hoest"?"Hoestmiddel":"Wie ben ik?"}</div><div class="big">?</div>`;
  $("fCard").innerHTML=`${top}<div><span class="chip" style="background:${RC[m.r]}">${RN[m.r]}</span></div><ul>${hints(m).map(h=>`<li>${esc(h)}</li>`).join("")}</ul>${F.rev?(F.msg?`<div style="font-weight:700;color:var(--ok)">${F.msg}</div>`:""):`<form class="gs" id="fG" autocomplete="off" style="justify-content:center"><input aria-label="Jouw antwoord" placeholder="Wie ben ik?" spellcheck="false"><button type="submit" class="primary">Raden</button><button type="button" id="fRev">Onthul wie ik ben</button><span class="gm" aria-live="polite"></span></form>`}`;
  if(!F.rev){$("fRev").onclick=()=>{F.rev=true;fShow()};$("fG").onsubmit=e=>{e.preventDefault();const v=e.target.querySelector("input").value.trim();if(!v)return;const r=judge(v,m);if(r==="ok"){F.rev=true;F.msg="Goed geraden! Tik op Geraden.";fShow();return}gmsg(e.target,r)}}
}
function fStart(){
  F={deck:shuf(all()),i:0,got:[],pass:[],rev:false,msg:"",t:+$("fDur").value,iv:F.iv};
  $("fSetup").hidden=true;$("fEnd").hidden=true;$("fPlay").hidden=false;
  $("fTime").textContent=F.t?fmt(F.t):"∞";fShow();
  clearInterval(F.iv);
  if(F.t)F.iv=setInterval(()=>{F.t--;$("fTime").textContent=fmt(F.t);if(F.t<=0)fEnd()},1000);
}
function fNext(ok){(ok?F.got:F.pass).push(F.deck[F.i%F.deck.length]);F.i++;F.rev=false;F.msg="";if(F.i>=F.deck.length&&!F.t){fEnd();return}fShow()}
function fEnd(){
  clearInterval(F.iv);$("fPlay").hidden=true;$("fSetup").hidden=false;$("fEnd").hidden=false;
  $("fEnd").innerHTML=`<h2 style="font-size:32px">${F.got.length} geraden</h2><p class="muted">Geraden: ${F.got.map(m=>esc(m.n)).join(", ")||"nog geen"}</p><p class="muted">Gepast: ${F.pass.map(m=>esc(m.n)).join(", ")||"geen"}</p>`;
}
$("fStart").onclick=fStart;$("fGot").onclick=()=>fNext(true);$("fPass").onclick=()=>fNext(false);$("fStop").onclick=fEnd;

let kR="",kHide=true;const rev=new Set();
const essBlock=m=>{const e=E[m.n];return `<div class="ess"><div><b>Gevoel als</b><p class="g">${esc(e.g)}</p></div><div><b>Waarom ik zo doe</b><p>${esc(e.w)}</p></div>${Object.entries(e.t||{}).map(([k,v])=>`<div><b>${TH[k]}</b><p>${esc(v)}</p></div>`).join("")}${KL.has(m.n)?`<p class="kl">Klassiek middelbeeld, nog geen lesstof</p>`:""}</div>`};
const card=(m,del,hide)=>{const h=hide&&!rev.has(m.n);return `<article class="card">${h?`<i class="cb" aria-hidden="true">?</i>`:face(m)}<h3>${h?"Wie ben ik?":esc(m.p)}</h3><div class="nm">${h?(m.g==="hoest"?"Hoestmiddel":"Personage"):`${esc(m.n)}${m.k?` · ${esc(m.k)}`:""}${m.g==="hoest"?" · hoest":""}`}</div><span class="chip" style="background:${RC[m.r]}">${RN[m.r]}</span>${MODE==="essentie"&&E[m.n]?essBlock(m):`${m.q?`<blockquote>“${esc(m.q)}”</blockquote>`:""}<ol>${m.h.map(x=>`<li>${esc(x)}</li>`).join("")}</ol>`}${h?guessForm(m.n,"data-rev"):""}${del?`<button class="del" data-del="${esc(m.n)}">Verwijderen</button>`:""}</article>`};
function renderK(){
  const q=$("kQ").value.trim().toLowerCase();
  const list=all().filter(m=>(!kR||m.r===kR)&&(!q||(kHide&&!rev.has(m.n)?[m.q,...hints(m)]:[m.n,m.k,m.p,m.q,...hints(m)]).join(" ").toLowerCase().includes(q)));
  $("kGrid").innerHTML=list.length?list.map(m=>card(m,false,kHide)).join(""):`<p class="muted">Geen kaarten gevonden.</p>`;
}
$("kQ").oninput=renderK;
$("kHide").onclick=()=>{kHide=!kHide;rev.clear();$("kHide").setAttribute("aria-pressed",kHide);$("kHide").textContent=kHide?"Namen verborgen":"Namen zichtbaar";renderK()};
$("kGrid").onclick=e=>{const b=e.target.closest("[data-rev]");if(!b)return;rev.add(b.dataset.rev);renderK()};
$("kGrid").onsubmit=e=>onGuess(e,n=>{rev.add(n);renderK()});
document.querySelectorAll(".filt button[data-r]").forEach(b=>b.onclick=()=>{kR=b.dataset.r;document.querySelectorAll(".filt button[data-r]").forEach(x=>x.setAttribute("aria-pressed",x===b));renderK()});

let tSel="g";const trev=new Set();
function renderT(){
  const opts=[["g","Gevoel als"],["w","Waarom"],...Object.entries(TH)];
  $("tChips").innerHTML=opts.map(([k,l])=>`<button data-t="${k}" aria-pressed="${k===tSel}">${l}</button>`).join("");
  const rows=all().filter(m=>E[m.n]).map(m=>{const e=E[m.n];const v=tSel==="g"?e.g:tSel==="w"?e.w:(e.t||{})[tSel];return v?{m,v}:null}).filter(Boolean);
  $("tList").innerHTML=rows.length?rows.map(({m,v})=>{const h=!trev.has(m.n)&&$("tHide").getAttribute("aria-pressed")==="true";return `<div class="trow"><div class="tn">${h?`<span class="chip" style="background:${RC[m.r]}">${RN[m.r]}</span>`+guessForm(m.n,"data-tr"):`<b>${esc(m.n)}</b><span class="muted">${esc(m.p)}</span>`}</div><p>${esc(v)}</p></div>`}).join(""):`<p class="muted">Geen middelen met dit thema in deze set.</p>`;
}
$("tChips").onclick=e=>{const b=e.target.closest("[data-t]");if(!b)return;tSel=b.dataset.t;trev.clear();renderT()};
$("tList").onclick=e=>{const b=e.target.closest("[data-tr]");if(!b)return;trev.add(b.dataset.tr);renderT()};
$("tList").onsubmit=e=>onGuess(e,n=>{trev.add(n);renderT()});
$("tHide").onclick=()=>{const on=$("tHide").getAttribute("aria-pressed")!=="true";$("tHide").setAttribute("aria-pressed",on);$("tHide").textContent=on?"Namen verborgen":"Namen zichtbaar";trev.clear();renderT()};

function renderMk(){$("mkList").innerHTML=custom.length?custom.map(m=>card(m,true)).join(""):`<p class="muted">Nog geen eigen personages.</p>`}
$("mk").onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target);
  const h=String(f.get("h")).split("\n").map(s=>s.trim()).filter(Boolean).slice(0,5);
  if(h.length<3){$("mkMsg").textContent="Geef minstens 3 hints.";return}
  const n=String(f.get("n")).trim();
  if(D.concat(custom).some(m=>m.n.toLowerCase()===n.toLowerCase())){$("mkMsg").textContent="Dit middel bestaat al.";return}
  custom.push({n,g:f.get("g"),p:String(f.get("p")).trim(),r:f.get("r"),q:String(f.get("q")).trim(),h});
  save();e.target.reset();$("mkMsg").textContent=`${n} is toegevoegd.`;renderMk();renderK();
};
$("mkList").onclick=e=>{const b=e.target.closest("[data-del]");if(!b)return;custom=custom.filter(m=>m.n!==b.dataset.del);save();renderMk();renderK()};

const QC=[["#e21b3c","▲"],["#1368ce","◆"],["#b88600","●"],["#26890c","■"]];
const confetti=()=>`<div class="confetti" aria-hidden="true">${Array.from({length:44},(_,k)=>`<i style="left:${(k*23)%100}%;background:${QC[k%4][0]};animation-delay:${(k%11)*.13}s"></i>`).join("")}</div>`;
let Q={};
function qSetup(){
  clearInterval(Q.iv);
  $("qBox").innerHTML=`<div class="howto qset" style="max-width:760px;display:grid;gap:12px"><h2 style="font-size:32px">Quiz op één scherm</h2><p class="muted" style="margin:0">Zet de quiz op de beamer of een laptop. Elke vraag toont een hint en vier middelen. De teams roepen hun antwoord of steken een kaartje op met ▲ ◆ ● ■. Daarna tik jij aan welke teams het goed hadden. Spelsoort en kaartenset kies je bij Instellingen.</p><label>Teams, één per regel<textarea id="qT" rows="4">Team 1\nTeam 2\nTeam 3</textarea></label><div class="row"><label>Aantal vragen <select id="qN"><option>5</option><option selected>10</option><option>15</option><option>20</option></select></label><label>Tijd per vraag <select id="qS"><option value="10">10 seconden</option><option value="20" selected>20 seconden</option><option value="30">30 seconden</option></select></label></div><div><button class="primary big" id="qGo">Start de quiz</button></div></div>`;
  $("qGo").onclick=qStart;
}
function qStart(){
  const t=[...new Set($("qT").value.split("\n").map(s=>s.trim()).filter(Boolean))].slice(0,8),pool=all();
  Q={teams:(t.length?t:["Team 1"]).map(n=>({n,p:0})),n:Math.min(+$("qN").value,pool.length),t:+$("qS").value,i:0,deck:shuf(pool),iv:null};
  qAsk();
}
function qAsk(){
  const m=Q.deck[Q.i],pool=all();
  const same=shuf(pool.filter(x=>x!==m&&(x.g||"algemeen")===(m.g||"algemeen"))),rest=shuf(pool.filter(x=>x!==m&&!same.includes(x)));
  Q.cur=m;Q.opts=shuf([m,...same.concat(rest).slice(0,3)]);
  const hs=hints(m);Q.hint=hs[Math.floor(Math.random()*hs.length)];Q.left=Q.t;
  $("qBox").innerHTML=`<div class="qtop"><span>Vraag ${Q.i+1} van ${Q.n}</span><div class="qbar"><i id="qBar" style="width:100%"></i></div><span class="qtime" id="qTime">${Q.left}</span></div><h2 class="qq">${m.g==="hoest"?chip("Hoestmiddel","var(--cobalt)")+" ":""}${esc(Q.hint)}</h2><div class="qopts">${Q.opts.map((o,k)=>`<div class="qo" style="background:${QC[k][0]}"><span class="qs" aria-hidden="true">${QC[k][1]}</span>${face(o)}<b>${esc(o.n)}</b></div>`).join("")}</div><div class="row" id="qAct" style="justify-content:center;margin-top:18px"><button class="primary big" id="qShow">Toon antwoord</button></div>`;
  $("qShow").onclick=qReveal;$("qBox").scrollIntoView({block:"start"});
  clearInterval(Q.iv);
  Q.iv=setInterval(()=>{Q.left--;$("qTime").textContent=Q.left;if(Q.left<=5)$("qTime").style.color="var(--bad)";$("qBar").style.width=100*Q.left/Q.t+"%";if(Q.left<=0)qReveal()},1000);
}
function qReveal(){
  clearInterval(Q.iv);const m=Q.cur;$("qTime").textContent="✓";$("qTime").style.color="";$("qBar").style.width="0";
  document.querySelectorAll(".qo").forEach((el,k)=>el.classList.add(Q.opts[k]===m?"ok":"off"));
  $("qAct").outerHTML=`<div class="reveal" style="max-width:760px;margin:20px auto 0"><h3>${esc(m.p)}</h3><div class="muted">${esc(m.n)}${m.k?` (${esc(m.k)})`:""} · ${RN[m.r]}</div>${m.q?`<p style="margin:6px 0 0;font-family:Fredoka,sans-serif">“${esc(m.q)}”</p>`:""}${ookHtml(m,Q.hint)}</div><div style="text-align:center;margin-top:18px"><div style="font-weight:700;margin-bottom:8px">Wie had het goed?</div><div class="qteams">${Q.teams.map((t,k)=>`<button data-k="${k}" aria-pressed="false">${esc(t.n)}</button>`).join("")}</div><button class="primary big" id="qPts" style="margin-top:12px">Punten geven</button></div>`;
  document.querySelectorAll(".qteams button").forEach(b=>b.onclick=()=>b.setAttribute("aria-pressed",b.getAttribute("aria-pressed")!=="true"));
  $("qPts").onclick=()=>{Q.teams.forEach(t=>t.d=0);document.querySelectorAll(".qteams button[aria-pressed=true]").forEach(b=>{const t=Q.teams[b.dataset.k];t.p+=1000;t.d=1000});qBoard()};
}
const sbHtml=s=>{return `<div class="sb">${s.map((t,k)=>`<div style="animation-delay:${k*80}ms"><span>${esc(t.n)}</span><i class="stack">${"<b></b>".repeat(t.p/1000)}</i><span>${t.p}${t.d?` <small class="plus">+${t.d}</small>`:""}</span></div>`).join("")}</div>`};
function qBoard(){
  const s=[...Q.teams].sort((a,b)=>b.p-a.p);
  if(Q.i+1>=Q.n){
    const tie=s.length>1&&s[1].p===s[0].p;
    const pod=[s[1],s[0],s[2]].map((t,k)=>t?`<div>${esc(t.n)}<span style="height:${[90,140,60][k]}px;animation-delay:${[.3,.6,0][k]}s">${[2,1,3][k]}</span><small class="muted">${t.p} punten</small></div>`:"").join("");
    $("qBox").innerHTML=`<div class="win">${confetti()}<h2>${tie?"Gelijkspel!":`${esc(s[0].n)} wint!`}</h2><div class="podium">${pod}</div><button class="primary big" id="qAgain">Nieuwe quiz</button></div>`;
    $("qAgain").onclick=qSetup;return;
  }
  $("qBox").innerHTML=`<h2 style="font-size:36px;text-align:center;margin-bottom:18px">Tussenstand</h2>${sbHtml(s)}<div class="row" style="justify-content:center;margin-top:20px"><button class="primary big" id="qNext">Volgende vraag</button></div>`;
  $("qNext").onclick=()=>{Q.i++;qAsk()};
}

const RELAY="https://ntfy.sh/";
const QI=["Is jouw middel een plant?","Is jouw middel een mineraal?","Is jouw middel een dier?","Is jouw middel een hoestmiddel?","Is jouw middel kouwelijk?","Is jouw middel warmbloedig?","Wil jouw middel liever alleen zijn?","Is jouw middel bang in het donker?","Is jouw middel jaloers of achterdochtig?","Kropt jouw middel boosheid op?","Is jouw middel rusteloos?","Wordt jouw middel beter van beweging?","Zijn de klachten linkszijdig?","Heeft jouw middel een sterk plichtsgevoel?","Vindt jouw middel troost vervelend?","Heeft jouw middel een opvallende voedselwens?"];
const store={get:(k,d)=>{try{const v=localStorage.getItem(k);return v===null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const newCode=()=>Array.from({length:5},()=>"ABCDEFGHJKLMNPRSTUVWXYZ"[Math.floor(Math.random()*23)]).join("");
const topicOf=c=>"wiebenjij-v1-"+c.toLowerCase();
const byName=n=>D.find(m=>m.n===n);
const rng=s=>{let h=1779033703^s.length;for(const c of s){h=Math.imul(h^c.charCodeAt(0),3432918353);h=h<<13|h>>>19}return()=>{h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return((h^=h>>>16)>>>0)/4294967296}};
const shufR=(a,r)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
let N={};
const secKey=r=>`wbj-sec-${N.code}-${r}`,downKey=r=>`wbj-down-${N.code}-${r}`;

function lobby(code){
  if(N.es)N.es.close();N={};
  const name=store.get("wbj-name","");
  $("bBox").innerHTML=`<div class="intro"><div class="art" aria-hidden="true">${fan(["Lachesis","Sulphur"],`<span class="vsx">VS</span>`)}</div><h2 style="font-size:clamp(36px,6vw,56px)">Online duel</h2><p class="muted" style="margin:8px 0 0;font-size:18px">Twee spelers, ieder op een eigen telefoon of laptop. Kies in het geheim een middel en raad met ja/nee-vragen wie de ander is.</p>
  <form id="bF" class="lobby" autocomplete="off"><label>Jouw naam<input id="bN" maxlength="20" required value="${esc(name)}" placeholder="bijv. Anna"></label><label>Spelcode <span class="muted" style="font-weight:400">laat leeg om een nieuw duel te starten</span><input id="bC" maxlength="5" value="${esc(code||"")}" placeholder="ABCDE" spellcheck="false" autocapitalize="characters"></label><button class="primary big" id="bGo">${code?"Doe mee":"Start een duel"}</button></form>
  <details class="howto" style="margin-top:20px"><summary style="font-weight:700;cursor:pointer">Zo speel je</summary><ol><li>Start een duel en stuur de code of link naar je tegenspeler.</li><li>Kies allebei in het geheim een middel. Je tegenspeler ziet niet welk.</li><li>Om de beurt stel je een ja/nee-vraag. De ander tikt op Ja of Nee. Klap de middelen om die het niet meer kunnen zijn.</li><li>Weet je het? Raad het middel. Fout geraden: de beurt gaat naar de ander. Goed geraden: je wint!</li></ol><p class="muted" style="font-size:14px;margin:10px 0 0">Namen, vragen en antwoorden gaan via de openbare doorgeefdienst ntfy.sh en blijven daar 12 uur staan. Je geheime middel verlaat je toestel pas als het spel voorbij is.</p></details></div>`;
  $("bC").oninput=()=>{$("bGo").textContent=$("bC").value.trim()?"Doe mee":"Start een duel"};
  $("bF").onsubmit=e=>{e.preventDefault();const nm=$("bN").value.trim();if(!nm)return;store.set("wbj-name",nm);const c=$("bC").value.toUpperCase().replace(/[^A-Z]/g,"")||newCode();history.replaceState(null,"","#duel/"+c);connect(c,nm)};
}

async function connect(code,name){
  let id=store.get("wbj-id-"+code,null);if(!id){id=Math.random().toString(36).slice(2,10);store.set("wbj-id-"+code,id)}
  N={code,name,id,seen:new Set(),evs:[],last:"all",status:"verbinden",sent:{},dealt:-1};
  view();
  try{const t=await(await fetch(RELAY+topicOf(code)+"/json?poll=1&since=all")).text();t.split("\n").filter(Boolean).forEach(l=>{try{take(JSON.parse(l))}catch(e){}})}catch(e){N.status="weg"}
  if(N.code!==code)return;
  listen();
  const S=state();
  if(!S.players.some(p=>p.id===id)&&S.players.length<2)send({t:"join",name});
  view();act();
}
function take(msg){if(msg.event!=="message"||N.seen.has(msg.id))return false;N.seen.add(msg.id);N.last=msg.id;try{const ev=JSON.parse(msg.message);if(ev&&ev.t&&ev.id)N.evs.push(ev)}catch(e){}return true}
function listen(){
  if(N.es)N.es.close();
  const es=new EventSource(RELAY+topicOf(N.code)+"/sse?since="+N.last);N.es=es;
  es.onopen=()=>{if(N.status!=="ok"){N.status="ok";view()}act()};
  es.onmessage=e=>{let m;try{m=JSON.parse(e.data)}catch(x){return}if(take(m)){view();act()}};
  es.onerror=()=>{if(N.es!==es)return;if(N.status!=="weg"){N.status="weg";view()}if(es.readyState===2)setTimeout(()=>{if(N.es===es)listen()},2000)};
}
addEventListener("online",()=>{if(N.code)listen()});
document.addEventListener("visibilitychange",()=>{if(!document.hidden&&N.code&&N.es&&N.es.readyState===2)listen()});
function sendOnce(k,ev){if(N.sent[k])return;N.sent[k]=1;send(ev).then(ok=>{if(!ok){delete N.sent[k];setTimeout(act,5000)}})}
async function send(ev){
  const body=JSON.stringify({...ev,id:N.id});
  for(let k=0;k<4;k++){try{const r=await fetch(RELAY+topicOf(N.code),{method:"POST",body});if(r.ok)return true}catch(e){}await new Promise(r=>setTimeout(r,800*(k+1)))}
  toast("Versturen lukte niet. Controleer je internet.");return false;
}

function state(){
  const S={players:[],round:0,wins:[0,0]};
  const nr=r=>({r,picked:new Set(),turn:r%2,phase:"pick",q:null,log:[],guess:null,winner:null,rev:{},again:new Set()});
  S.rd=nr(0);
  const pi=id=>S.players.findIndex(p=>p.id===id);
  for(const e of N.evs){
    if(e.t==="join"){if(pi(e.id)<0&&S.players.length<2)S.players.push({id:e.id,name:String(e.name||"Speler").slice(0,20)});continue}
    const i=pi(e.id),d=S.rd;if(i<0)continue;
    if(e.t==="again"){if(e.r===S.round+1&&d.phase==="over"){d.again.add(e.id);if(d.again.size===2){S.round++;S.rd=nr(S.round)}}continue}
    if(e.r!==S.round)continue;
    if(e.t==="pick"){d.picked.add(e.id);if(d.picked.size===2&&d.phase==="pick")d.phase="ask"}
    else if(e.t==="ask"&&d.phase==="ask"&&i===d.turn){d.q=String(e.q||"").slice(0,140);d.phase="answer"}
    else if(e.t==="ans"&&d.phase==="answer"&&i!==d.turn){d.log.push({who:d.turn,q:d.q,a:!!e.a});d.turn=1-d.turn;d.phase="ask";d.q=null}
    else if(e.t==="guess"&&d.phase==="ask"&&i===d.turn&&byName(e.n)){d.guess=e.n;d.phase="judge"}
    else if(e.t==="verdict"&&d.phase==="judge"&&i!==d.turn){d.log.push({who:d.turn,g:d.guess,ok:!!e.ok});if(e.ok){d.phase="over";d.winner=d.turn;S.wins[d.turn]++}else{d.turn=1-d.turn;d.phase="ask"}d.guess=null}
    else if(e.t==="reveal"&&d.phase==="over"&&byName(e.n))d.rev[e.id]=e.n;
  }
  return S;
}
function act(){
  const S=state(),d=S.rd,me=S.players.findIndex(p=>p.id===N.id);if(me<0||S.players.length<2)return;
  const sec=store.get(secKey(S.round),null),k=S.round+"-"+d.log.length;
  if(d.phase==="pick"&&sec&&!d.picked.has(N.id)){sendOnce("p"+S.round,{t:"pick",r:S.round})}
  if(d.phase==="judge"&&d.turn!==me&&sec){sendOnce("v"+k,{t:"verdict",r:S.round,ok:d.guess===sec})}
  if(d.phase==="over"&&sec&&!d.rev[N.id]){sendOnce("r"+S.round,{t:"reveal",r:S.round,n:sec})}
}

function view(){
  if(!N.code)return;
  const S=state(),d=S.rd,me=S.players.findIndex(p=>p.id===N.id),op=S.players[1-me],sec=byName(store.get(secKey(S.round),""));
  const link=location.origin+location.pathname+"#duel/"+N.code;
  const status={ok:"Verbonden",verbinden:"Verbinden…",weg:"Verbinding kwijt, opnieuw verbinden…"}[N.status];
  const top=`<div class="dtop"><div aria-live="polite"><span class="dot${N.status==="ok"?" on":""}"></span>${status}</div><div class="muted">Spelcode <b class="code" style="color:var(--ink)">${N.code}</b></div><button id="dLeave">Verlaten</button></div>`;
  if(N.status==="verbinden"&&!N.evs.length){$("bBox").innerHTML=top+`<div class="wait"><h2>Verbinden…</h2></div>`;return}
  if(me<0){$("bBox").innerHTML=top+(S.players.length>=2?`<div class="howto"><h2 style="font-size:26px">Dit duel is al vol</h2><p class="muted">Er spelen al twee mensen met code ${N.code}. Start een nieuw duel.</p></div>`:`<div class="wait"><h2>Meedoen…</h2></div>`);return}
  if(S.players.length<2){$("bBox").innerHTML=top+`<div class="wait"><h2 style="font-size:32px">Wacht op je tegenspeler</h2><p class="muted" style="margin:0">Stuur deze code of de link naar je tegenspeler:</p><div class="bigcode" aria-label="${N.code}">${[...N.code].map(c=>`<i>${c}</i>`).join("")}</div><div class="row" style="justify-content:center"><button class="primary big" id="dCopy">Kopieer link</button>${navigator.share?`<button class="big" id="dShare">Delen</button>`:""}</div><p class="muted" style="font-size:14px;word-break:break-all;margin:0">${esc(link)}</p></div>`;return}
  const turnMe=d.turn===me&&["ask","answer","judge"].includes(d.phase);
  const vs=`<div class="vs"><span class="${turnMe?"act":""}">${esc(S.players[me].name)} (jij)</span><b class="score" aria-label="${S.wins[me]} tegen ${S.wins[1-me]}"><i>${S.wins[me]}</i><i>${S.wins[1-me]}</i></b><span class="${!turnMe&&["ask","answer","judge"].includes(d.phase)?"act":""}">${esc(op.name)}</span></div>`;
  if(d.phase==="over"){
    const win=d.winner===me,mine=byName(d.rev[N.id])||sec,theirs=byName(d.rev[op.id]);
    $("bBox").innerHTML=top+vs+`<div class="win">${win?confetti():""}<h2>${win?"Jij wint!":`${esc(op.name)} wint!`}</h2><p class="muted" style="margin:0;font-size:18px">${win?(theirs?`${esc(op.name)} was ${esc(theirs.n)}!`:`Je raadde het middel van ${esc(op.name)}.`):`${esc(op.name)} raadde dat jij ${mine?esc(mine.n):"…"} was.`}</p><div class="duo">${[[theirs,`${esc(op.name)} was`],[mine,"Jij was"]].map(([m,l])=>`<div>${m?face(m):`<div class="ph">?</div>`}<b>${m?esc(m.n):"…"}</b><span class="muted">${l}</span></div>`).join("")}</div>${d.again.has(N.id)?`<button class="primary big" disabled>Wacht op ${esc(op.name)}…</button>`:`<button class="primary big" id="dAgain">${d.again.size?`Nog een keer (${esc(op.name)} wil ook!)`:"Nog een keer"}</button>`}</div>`;
    return;
  }
  const L=i=>i===me?"Jij":esc(S.players[i].name);
  let p="";
  if(d.phase==="pick")p=!sec?`<div class="panel mine"><h2>Kies in het geheim jouw middel</h2><p class="muted" style="margin:0">${N.cand?`Zeker weten?`:`Tik op een kaartje. ${esc(op.name)} ziet niet welk.`}</p>${N.cand?`<button class="primary big" id="dPick" style="margin-top:10px">Kies ${esc(N.cand)}</button>`:""}</div>`:`<div class="panel"><h2>Wacht tot ${esc(op.name)} heeft gekozen…</h2></div>`;
  else if(d.phase==="ask"&&d.turn===me){const s=d.log.length*3;p=`<div class="panel mine"><h2>Jij bent aan de beurt</h2><form id="dAsk" class="row" autocomplete="off"><input id="dQ" maxlength="140" placeholder="Stel een ja/nee-vraag" aria-label="Jouw vraag"><button class="primary">Vraag</button></form><div class="sugg">${[0,1,2,3].map(k=>QI[(s+k)%QI.length]).map(q=>`<button type="button" data-s="${esc(q)}">${esc(q)}</button>`).join("")}</div><form id="dGuess" class="row" autocomplete="off" style="margin-top:6px"><input id="dG" list="dList" placeholder="Of raad het middel" aria-label="Raad het middel"><button>Raad</button></form><datalist id="dList">${D.map(m=>`<option value="${esc(m.n)}">`).join("")}</datalist><div class="gm" id="dMsg" style="font-weight:600;color:var(--bad)"></div></div>`}
  else if(d.phase==="ask"){const l=d.log[d.log.length-1];p=`<div class="panel">${l&&l.who===me?(l.g?`<p class="q" style="margin-top:0">${esc(l.g)}? <span class="ans n big">Fout!</span></p>`:`<p class="muted" style="margin:0">${esc(op.name)} zegt:</p><p class="q" style="margin-top:4px"><span class="ans ${l.a?"y":"n"} big">${l.a?"Ja":"Nee"}</span></p>`):""}<h2>${esc(op.name)} is aan de beurt…</h2><p class="muted" style="margin:0">Je krijgt zo een vraag.</p></div>`}
  else if(d.phase==="answer"&&d.turn===me)p=`<div class="panel"><p class="muted" style="margin:0">Jij vroeg:</p><p class="q">“${esc(d.q)}”</p><h2 style="font-size:20px">Wachten op antwoord…</h2></div>`;
  else if(d.phase==="answer")p=`<div class="panel mine"><p class="muted" style="margin:0">${esc(op.name)} vraagt:</p><p class="q">“${esc(d.q)}”</p><div class="bigbtns"><button class="yes" data-a="1">Ja</button><button class="no" data-a="0">Nee</button></div></div>`;
  else if(d.phase==="judge")p=`<div class="panel"><h2>${d.turn===me?`Jij raadt ${esc(d.guess)}…`:`${esc(op.name)} raadt ${esc(d.guess)}…`}</h2></div>`;
  const mineBox=sec?`<div class="panel"><div class="sec" id="dSec">${N.hid?`<div class="ph" style="width:64px;height:70px;font-size:26px;border-radius:12px">?</div><div><span class="muted" style="font-size:13px">Jouw middel</span><b>verborgen</b></div>`:`${face(sec)}<div><span class="muted" style="font-size:13px">Jouw middel</span><b>${esc(sec.n)}</b></div>`}<button id="dHide" style="margin-left:auto">${N.hid?"Toon":"Verberg"}</button></div></div>`:"";
  const log=d.log.length?`<div class="panel"><h2 style="font-size:20px">Vragen</h2><ol class="dlog">${d.log.slice().reverse().map(l=>l.g?`<li><b>${L(l.who)}</b> raadt ${esc(l.g)} <span class="ans ${l.ok?"y":"n"}">${l.ok?"Goed!":"Fout"}</span></li>`:`<li><b>${L(l.who)}</b>: ${esc(l.q)} <span class="ans ${l.a?"y":"n"}">${l.a?"Ja":"Nee"}</span></li>`).join("")}</ol></div>`:"";
  const down=new Set(store.get(downKey(S.round),[])),order=shufR(D,rng(N.code+S.round)),left=order.filter(m=>!down.has(m.n)).length;
  const deal=N.dealt!==S.round;N.dealt=S.round;
  const keep=["dQ","dG"].map(k=>$(k)&&$(k).value),focus=document.activeElement&&document.activeElement.id;
  $("bBox").innerHTML=top+vs+`<div class="dmain"><div class="side">${p}<div class="extra">${mineBox}${log}</div></div><div><div class="row" style="justify-content:space-between;margin-bottom:10px"><b id="dLeft" style="font-size:18px">Nog ${left} over</b><span class="muted" style="font-size:14px">${d.phase==="pick"&&!sec?"Tik op jouw geheime middel":"Tik om om te klappen · i = hints"}</span></div><div class="bgrid${deal?" deal":""}">${order.map((m,k)=>`<div class="bt${down.has(m.n)?" down":""}${!sec&&N.cand===m.n?" mine":""}" style="--i:${k}"><button class="f" data-n="${esc(m.n)}" aria-pressed="${down.has(m.n)}"><i class="cd">${face(m)}</i><span>${esc(m.n)}</span></button><button class="i" data-i="${esc(m.n)}" aria-label="Hints van ${esc(m.n)}">i</button></div>`).join("")}</div><div id="dInfo"></div></div></div>`;
  ["dQ","dG"].forEach((k,x)=>{if($(k)&&keep[x])$(k).value=keep[x]});if(focus&&$(focus))$(focus).focus();
  if(deal)$("bBox").scrollIntoView({block:"start"});
  const tk=S.round+"-"+d.log.length;if(d.phase==="ask"&&d.turn===me&&d.log.length&&N.tk!==tk)toast("Jij bent aan de beurt!");N.tk=tk;
}

$("bBox").addEventListener("click",e=>{
  if(!N.code)return;
  const S=state(),d=S.rd,t=e.target.closest("button");if(!t)return;
  if(t.id==="dLeave"){history.replaceState(null,"","#duel");lobby();return}
  if(t.id==="dCopy"){const link=location.origin+location.pathname+"#duel/"+N.code;navigator.clipboard.writeText(link).then(()=>toast("Link gekopieerd"),()=>toast(link));return}
  if(t.id==="dShare"){navigator.share({title:"Online duel: Wie ben ik?",text:`Doe mee met mijn duel, code ${N.code}`,url:location.origin+location.pathname+"#duel/"+N.code}).catch(()=>{});return}
  if(t.id==="dHide"){N.hid=!N.hid;view();return}
  if(t.id==="dPick"){store.set(secKey(S.round),N.cand);toast(`Jij bent ${N.cand}`);N.cand=null;view();act();return}
  if(t.id==="dInfoX"){$("dInfo").innerHTML="";return}
  if(t.id==="dAgain"){t.disabled=true;send({t:"again",r:S.round+1});return}
  if(t.dataset.a){document.querySelectorAll("[data-a]").forEach(b=>b.disabled=true);send({t:"ans",r:S.round,a:t.dataset.a==="1"});return}
  if(t.dataset.s){$("dQ").value=t.dataset.s;$("dQ").focus();return}
  if(t.dataset.i){const m=byName(t.dataset.i);$("dInfo").innerHTML=`<div class="reveal sheet"><button id="dInfoX" class="x" aria-label="Sluiten">✕</button><h3>${esc(m.n)}</h3><ul>${hints(m).map(h=>`<li>${esc(h)}</li>`).join("")}</ul></div>`;return}
  if(t.dataset.n){
    const m=byName(t.dataset.n);
    if(d.phase==="pick"&&!store.get(secKey(S.round),null)){N.cand=m.n;view();return}
    const down=new Set(store.get(downKey(S.round),[]));down.has(m.n)?down.delete(m.n):down.add(m.n);store.set(downKey(S.round),[...down]);
    t.parentElement.classList.toggle("down",down.has(m.n));t.setAttribute("aria-pressed",down.has(m.n));
    $("dLeft").textContent=`Nog ${D.length-down.size} over`;
  }
});
$("bBox").addEventListener("submit",e=>{
  e.preventDefault();if(!N.code)return;
  const S=state(),f=e.target;
  if(f.id==="dAsk"){const q=$("dQ").value.trim();if(!q)return;f.querySelector("button").disabled=true;send({t:"ask",r:S.round,q})}
  if(f.id==="dGuess"){const v=$("dG").value.trim();if(!v)return;const{c,ex}=match(v,D),m=ex||(c.length===1?c[0]:null);if(!m){$("dMsg").textContent=c.length>1?"Bijna! Typ iets meer van de naam.":"Dat middel ken ik niet.";return}f.querySelector("button").disabled=true;send({t:"guess",r:S.round,n:m.n})}
});

const fan=(ns,mid="")=>ns.map((n,k)=>(k&&k===ns.length/2?mid:"")+face(byName(n)||{}).replace("<svg",`<svg style="--k:${ns.length===1?1:k*2/(ns.length-1)};--y:${ns.length>2&&k!==1?8:0}"`)).join("");
const BOX=[["duel","Online duel","Raad elkaars geheime middel met ja/nee-vragen, ieder op een eigen telefoon.",fan(["Lachesis","Sulphur"],`<span class="vsx">VS</span>`)],["quiz","Quiz","Op de beamer: teams strijden om de meeste punten.",`<span class="shp">${QC.map(([c,s])=>`<i style="background:${c}">${s}</i>`).join("")}</span>`],["raden","Raden","Lees de hints en raad wie ik ben.",fan(["Phosphorus"])],["voorhoofd","Op je voorhoofd","Eén leest voor, de rest roept. Tegen de klok.",fan(["Rhus toxicodendron","Sepia","Causticum"])],["kaarten","Alle kaarten","Blader, zoek en print de hele stapel.",fan(["Silicea","Lycopodium","Natrum muriaticum"])],["themas","Thema's","Hoe gaat elk middel om met angst, verdriet of plicht?",fan(["Staphysagria","Stramonium"])],["eigen","Eigen persoon","Maak een nieuw personage voor de stapel.",fan(["?"])]];
const BC=[["#c2412f","#7a2418"],["#2d63c8","#1b3d80"],["#e39a1c","#9a6208"],["#7b48b8","#4c2a77"],["#2f8a45","#1b5428"],["#d15a8a","#8a2f56"],["#4a8f9c","#285a63"]];
const V=["box","duel","quiz","raden","voorhoofd","kaarten","themas","eigen"];
function route(){
  const [h,code]=location.hash.slice(1).split("/");
  const v=V.includes(h)?h:"box";
  V.forEach(x=>$("v-"+x).classList.toggle("on",x===v));
  document.body.dataset.v=v;$("opts").open=v==="box";$("gName").textContent=(BOX.find(b=>b[0]===v)||[])[1]||"";
  if(v==="duel"&&code&&code!==N.code){const c=code.toUpperCase().replace(/[^A-Z]/g,"");const nm=store.get("wbj-name","");if(nm&&store.get("wbj-id-"+c,null))connect(c,nm);else lobby(c)}
}
addEventListener("hashchange",route);
$("set").onchange=e=>{SET=e.target.value;R.recent=[];R.round=1;R.score=0;newRound();renderK();renderT()};
$("mode").onchange=e=>{MODE=e.target.value;R.recent=[];R.round=1;R.score=0;newRound();renderK();renderT();if(N.code)view()};
$("boxGrid").innerHTML=BOX.map(([h,t,s,art],k)=>`<a class="lid${k<2?" big":k>5?" wide":""}" href="#${h}" style="--i:${k};--c:${BC[k][0]};--d:${BC[k][1]}"><span class="art" aria-hidden="true">${art}</span><b>${t}</b><small>${s}</small>${h==="eigen"?`<span class="plus" aria-hidden="true">+</span>`:""}</a>`).join("");
lobby();newRound();renderK();renderMk();renderT();qSetup();route();
