/* Onglet Droits — 17/11/2026 : en arabe et en anglais, la langue d'aide passe en premier et le français reste en petit dessous ;
   les sous-titres des démarches sont traduits dans toutes les langues d'aide. Remplace drX, drOpen et VIEWS.droits. */
(function(){
const A=()=>S.aide==="ar"||S.aide==="en"||S.aide==="zh";
const L=x=>{const t=drT(x);return t?(A()?`<bdi>${esc(t)}</bdi> · <span class="drfri">${esc(x)}</span>`:`${esc(x)} · ${esc(t)}`):esc(x);};
const TR=x=>esc(A()&&drT(x)||x);
try{document.head.insertAdjacentHTML("beforeend",`<style id="drcss2">.drA .i18n{background:none!important;border:0!important;padding:0!important;margin:0!important;font-size:17px;line-height:1.65;opacity:1;color:inherit}.drAb .i18n{font-weight:700}.drfr{display:block;font-size:13px;line-height:1.4;opacity:.65;margin:3px 0 0;direction:ltr;text-align:left;font-weight:400}.drfri{opacity:.65;font-weight:400}.drsheet h2 .i18nsay{font-size:15px;padding:2px 6px;vertical-align:middle}.drpc{border:2px solid #2c4f6b;padding:14px 16px}.pchead{display:flex;align-items:center;gap:10px;width:100%;background:none;border:0;padding:0;font:inherit;color:inherit;text-align:start;cursor:pointer}.pcht{flex:1}.pcht b{display:block;font-size:18px}.pcarr{font-size:22px;flex:0 0 auto}.pcbody{margin-top:10px}.drsub{display:block;font-size:13px;opacity:.75;margin-top:2px}</style>`);}catch(e){}

drX=function(fr,tag,st){const t=drT(fr);tag=tag||"p";
  if(t&&A())return `<div class="drA${tag==="b"?" drAb":""}"${st?` style="${st}"`:""}>${i18nSpan(t,1)}<span class="drfr">${esc(fr)}</span></div>`;
  return `<${tag}${st?` style="${st}"`:""}>${esc(fr)}</${tag}>`+(t?i18nSpan(t,1):"");};

drOpen=function(i){drCss();const d=GDFDR.dem[i],T=drT(d.t),Ss=drT(d.s),H3=x=>drT(x)?(A()?`<bdi>${esc(drT(x))}</bdi> <span class="small drfri">· ${esc(x)}</span>`:`${esc(x)} <span class="small muted">· ${esc(drT(x))}</span>`):esc(x);
  const head=A()&&T
    ?`<h2 style="margin-right:80px"${i18nRtl()}>${d.ico} ${esc(T)} <button class="i18nsay" aria-label="${I18N_L[S.aide].say}" data-say="${esc(T)}">🔊</button></h2><span class="drfr">${esc(d.t)}</span>`
    :`<h2 style="margin-right:80px">${d.ico} ${esc(d.t)}</h2>${T?i18nSpan(T,1):""}`;
  const sub=A()&&Ss?`<p${i18nRtl()} style="margin:8px 0 0">${esc(Ss)}</p>`:`<p class="small muted" style="margin:6px 0 0">${esc(d.s)}</p>${Ss?`<span class="drsub"${i18nRtl()}>${esc(Ss)}</span>`:""}`;
  sheet(`<div class="drsheet" data-noi18n>${head}${sub}
   ${d.y?`<h3>${H3("Pourquoi c'est important")}</h3>${drX(d.y,"p")}`:""}
   <h3>${H3("Comment faire")}</h3><ol>${d.p.map(x=>`<li>${drX(x,"span")}</li>`).join("")}</ol>
   ${d.o?`<h3>🖥️ ${H3("Où faire votre CV facilement (gratuit)")}</h3><ul>${d.o.map(x=>`<li>${drX(x,"span")}</li>`).join("")}</ul>`:""}
   <h3>⚠️ ${H3("À savoir")}</h3><ul>${d.w.map(x=>`<li>${drX(x,"span")}</li>`).join("")}</ul>
   <h3>${H3("Liens officiels")}</h3><p>${d.l.map(([n,u])=>`<a class="drlink" href="${u}" target="_blank" rel="noopener">${TR(n)} ↗</a>`).join("")}</p>
   <div class="small muted" style="margin-top:14px">${drX(GDFDRN,"p","margin:0")}</div></div>`);i18nBindSay(document.getElementById("sheet"));};

VIEWS.droits=function(){drCss();if(S.aide&&!I18N[S.aide]){i18nLoad(S.aide,()=>{if(CUR_TAB==="droits")VIEWS.droits();});}
  const H=x=>`<p class="eyebrow" style="margin:16px 4px 0">${L(x)}</p>`;
  const row=(d,i)=>{const T=drT(d.t),Ss=drT(d.s);
    const tt=A()&&T?`<b${i18nRtl()} style="display:block">${esc(T)}</b><span class="drfr">${esc(d.t)}</span>`:`<b>${esc(d.t)}${T?`<span class="i18n"${i18nRtl()} style="font-weight:600">${esc(T)}</span>`:""}</b>`;
    const ss=A()&&Ss?`<span${i18nRtl()}>${esc(Ss)}</span>`:`<span>${esc(d.s)}</span>${Ss?`<span class="drsub">${esc(Ss)}</span>`:""}`;
    return `<button class="row" onclick="drOpen(${i})"><span class="drico">${d.ico}</span><span class="t">${tt}${ss}</span><span class="chev">›</span></button>`;};
  const right=r=>{if(Array.isArray(r))r={t:r[0],x:r[1],a:[],c:[],d:null};const di=r.d?GDFDR.dem.findIndex(z=>z.id===r.d):-1;
    const go=di<0?"":A()?`<button class="drgo"${i18nRtl()} onclick="drOpen(${di})">${S.aide==="ar"?"←":"→"} ${TR("Voir la fiche")} : ${TR(GDFDR.dem[di].t)}</button>`:`<button class="drgo" onclick="drOpen(${di})">→ ${L("Voir la fiche")} : ${esc(GDFDR.dem[di].t)}</button>`;
    return `<div class="card" style="margin-bottom:10px">${drX(r.t,"b")}${drX(r.x,"p","margin:4px 0 0")}${r.a.length?`<p class="drif">${L("Si ce droit n'est pas respecté")}</p><ul class="drul">${r.a.map(x=>`<li>${drX(x,"span")}</li>`).join("")}</ul>`:""}<div>${r.c.map(([n,tel])=>`<a class="drtel" href="tel:${tel.replace(/\s/g,"")}">📞 ${esc(tel)} · ${A()?TR(n):L(n)}</a>`).join("")}</div>${go}</div>`;};
  $("#app").innerHTML=hero("Mes droits et démarches","Les démarches de l'arrivée, vos droits et l'aide gratuite, au même endroit.")+
  `<main class="fade" data-noi18n>
   <div class="card drpc" id="drrt"><button class="pchead" aria-expanded="false" onclick="drRtToggle(this)"><span class="pcht"><b>⚖️ ${A()&&drT("Vos droits en France")?`<bdi>${esc(drT("Vos droits en France"))}</bdi>`:esc("Vos droits en France")}</b>${A()&&drT("Vos droits en France")?`<span class="drfr">${esc("Vos droits en France")}</span>`:""}<span class="small muted">${TR("Ce que dit la loi, et quoi faire si un de ces droits n\'est pas respecté.")}</span></span><span class="pcarr">▾</span></button><div class="pcbody" hidden>${GDFDR.droits.map(right).join("")}</div></div>
   <div class="card drwarn"><p class="eyebrow">⚠️ ${L("Attention aux arnaques")}</p>${drX("Les démarches officielles se font sur des sites qui finissent par .gouv.fr (ou les sites officiels comme ameli.fr, caf.fr, francetravail.fr). Un rendez-vous en préfecture est gratuit : ne payez jamais un intermédiaire pour l'obtenir. Signalez un site frauduleux sur internet-signalement.gouv.fr.","p","margin:0")}</div>
   ${H("Mes démarches")}<div class="list">${GDFDR.dem.map(row).join("")}</div>
   ${H("Où trouver de l'aide gratuite")}${GDFDR.aide.map(([t,tel,x,u])=>`<div class="card" style="margin-bottom:10px">${drX(t,"b")}${drX(x,"p","margin:6px 0 0")}<div>${tel?tel.split(" · ").map(n=>`<a class="drtel" href="tel:${n.replace(/\s/g,"")}">📞 ${esc(n)}</a>`).join(""):""}${u?`<a class="drlink" href="${u}" target="_blank" rel="noopener">${esc(u.replace(/^https?:\/\/(www\.)?/,""))} ↗</a>`:""}</div></div>`).join("")}
   <div class="small muted" style="margin:12px 4px">${drX(GDFDRN,"p","margin:0")}</div>
  </main>${legal()}`;i18nBindSay(document.getElementById("app"));window.scrollTo({top:0});};
window.drRtToggle=function(b){const o=b.getAttribute("aria-expanded")!=="true";b.setAttribute("aria-expanded",o);b.nextElementSibling.hidden=!o;b.querySelector(".pcarr").textContent=o?"▴":"▾";};
try{if(typeof CUR_TAB!=="undefined"&&CUR_TAB==="droits")VIEWS.droits();}catch(e){}
})();
