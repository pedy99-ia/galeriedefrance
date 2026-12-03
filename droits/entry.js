/* Onglet Droits plus facile à trouver — 20/11/2026 : carte d'accueil sur Objectif + fiches Droits dans la recherche */
(function(){
const TXT=["Vous venez d'arriver en France ?","Les démarches de l'arrivée, vos droits et l'aide gratuite, au même endroit."];
function card(){try{const m=document.querySelector("#app main");if(!m||document.getElementById("drhome"))return;
  m.insertAdjacentHTML("afterbegin",`<button class="card" id="drhome" onclick="go('droits')" style="display:flex;gap:12px;align-items:center;width:100%;text-align:left;cursor:pointer;font:inherit;color:inherit;border-left:4px solid #2c4f6b">
   <span style="font-size:28px;flex:0 0 auto">🛡️</span><span style="flex:1"><b style="display:block;font-size:17px">${TXT[0]}</b><span class="small muted">${TXT[1]}</span></span><span class="chev" style="font-size:22px">›</span></button>`);}catch(e){}}
const V=VIEWS.objectif;VIEWS.objectif=function(){V.apply(this,arguments);card();};
try{if(CUR_TAB==="objectif")card();}catch(e){}

/* Recherche : ajoute une rubrique « Droits et démarches » en tête des résultats */
function drResults(raw){if(typeof GDFDR==="undefined")return "";const toks=qTokens(raw);if(!toks.length)return "";const rows=[];
  GDFDR.dem.forEach((d,i)=>{const h=[d.t,d.s,...d.p,...d.w].join(" ");if(hits(h,toks))rows.push(`<button class="row" data-dr="d:${i}"><span class="t"><b>${d.ico} ${esc(d.t)}</b><span>${snip([...d.p,...d.w].join(" "),toks)}</span></span><span class="chev">›</span></button>`);});
  GDFDR.droits.forEach(r=>{if(Array.isArray(r))r={t:r[0],x:r[1],a:[]};const h=[r.t,r.x,...(r.a||[])].join(" ");if(hits(h,toks))rows.push(`<button class="row" data-dr="tab"><span class="t"><b>⚖️ ${esc(r.t)}</b><span>${snip([r.x,...(r.a||[])].join(" "),toks)}</span></span><span class="chev">›</span></button>`);});
  GDFDR.aide.forEach(([t,tel,x])=>{if(hits([t,tel,x].join(" "),toks))rows.push(`<button class="row" data-dr="tab"><span class="t"><b>📞 ${esc(t)}${tel?" · "+esc(tel):""}</b><span>${snip(x,toks)}</span></span><span class="chev">›</span></button>`);});
  return rows.length?`<div id="drsr"><p class="eyebrow" style="margin-top:14px">Droits et démarches · ${rows.length}</p><div class="list">${rows.slice(0,10).join("")}</div></div>`:"";}
const O=openSearch;openSearch=function(){O.apply(this,arguments);try{const sr=document.getElementById("sr");if(!sr)return;
  const add=()=>{if(document.getElementById("drsr"))return;const raw=($("#sq")||{}).value||"";if(!raw.trim())return;const h=drResults(raw.trim());if(!h)return;
    if(/^<p class=['"]muted['"]>Aucun résultat/.test(sr.innerHTML.trim()))sr.innerHTML=h;else sr.insertAdjacentHTML("afterbegin",h);
    sr.querySelectorAll("[data-dr]").forEach(b=>b.onclick=()=>{const a=b.dataset.dr;closeSheet();go("droits");if(a.startsWith("d:"))setTimeout(()=>drOpen(+a.slice(2)),80);});};
  new MutationObserver(add).observe(sr,{childList:true});add();}catch(e){}};
})();
