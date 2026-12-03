/* 03/12/2026 : traduction affichée d'office dès qu'une langue d'aide est choisie (bouton pour la masquer) ; Livret : traduction visible sous l'image de la page, hors du volet replié.
   Textes officiels traduits (langue d'aide) : titre, articles de la DDHC et de la Constitution, énoncés des listes officielles.
   Le français reste affiché ; la traduction s'ajoute dessous, avec le même bouton « afficher / masquer » que les fiches. 01/12/2026 */
(function(){
function D(){const l=S.aide,d=l&&I18N[l];return d&&(d.tx||d.o)?d:null;}
const O=openTexte;
openTexte=function(i,hl,hq){const r=O.apply(this,arguments);try{add(i,hl,hq);}catch(e){}return r;};
const LV={};
function lvLoad(l,cb){if(LV[l]!==undefined){cb(LV[l]);return;}try{fetch("i18n/livret-"+l+".json",{cache:"no-cache"}).then(r=>r.ok?r.json():null).then(j=>{LV[l]=j||null;cb(LV[l]);}).catch(()=>{LV[l]=null;cb(null);});}catch(e){cb(null);}}
function add(i,hl,hq){const d=D(),t=TEXTES[i];if(!d||!t)return;const tb=document.querySelector("#sheet .textbody");if(!tb)return;
  if(t.pages){const l=S.aide;lvLoad(l,P=>{if(!P||S.aide!==l||!document.querySelector("#sheet .textbody"))return;addLivret(i,hl,hq,P);});return;}
  const T=d.tx&&d.tx[t.id],lists=["csp","cr","nat"].includes(t.id);if(!T&&!lists)return;
  i18nCss();const L=I18N_L[S.aide],on=!S.txHide,rtl=i18nRtl();
  tb.insertAdjacentHTML("beforebegin",`<div class="i18nbar" style="margin:6px 0 10px"><button class="lmsay i18ntog" id="txtog" aria-pressed="${on}">${on?L.hide:L.show}</button></div>`);
  const b=document.getElementById("txtog");if(b)b.onclick=e=>{e.stopPropagation();const sc=document.querySelector("#sheet .sheet"),y=sc?sc.scrollTop:0;S.txHide=!S.txHide;save();openTexte(i,hl,hq);const s2=document.querySelector("#sheet .sheet");if(s2)s2.scrollTop=y;};
  if(!on)return;
  if(lists){const OFF=OFFICIAL[t.id.toUpperCase()]||[];tb.querySelectorAll("p[id]").forEach(p=>{const o=d.o&&d.o[p.id],q=OFF.find(x=>x.id===p.id);if(o&&q&&o.h===i18nH(q.enonce))p.insertAdjacentHTML("beforeend",i18nSpan(o.t));});}
  else if(T&&T.c&&t.corps&&!t.pages){t.corps.forEach(([h,p])=>{const c=T.c[h];if(!c||c.h!==i18nH(p))return;
    const hd=[...tb.querySelectorAll("h3")].find(x=>x.id===h);if(!hd)return;hd.insertAdjacentHTML("beforeend",` <span class="small" style="opacity:.7;font-weight:600"${rtl}>· ${esc(c.t)}</span>`);
    let last=hd;while(last.nextElementSibling&&last.nextElementSibling.tagName==="P")last=last.nextElementSibling;last.insertAdjacentHTML("afterend",i18nSpan(c.p,1));});}
  i18nBindSay(tb);}
function bar(tb,i,hl,hq){const L=I18N_L[S.aide],on=!S.txHide;tb.insertAdjacentHTML("beforebegin",`<div class="i18nbar" style="margin:6px 0 10px"><button class="lmsay i18ntog" id="txtog" aria-pressed="${on}">${on?L.hide:L.show}</button></div>`);
  const b=document.getElementById("txtog");if(b)b.onclick=e=>{e.stopPropagation();const sc=document.querySelector("#sheet .sheet"),y=sc?sc.scrollTop:0;S.txHide=!S.txHide;save();openTexte(i,hl,hq);const s2=document.querySelector("#sheet .sheet");if(s2)s2.scrollTop=y;};return on;}
function addLivret(i,hl,hq,P){const t=TEXTES[i],tb=document.querySelector("#sheet .textbody");if(!tb||document.getElementById("txtog"))return;i18nCss();
  const L=I18N_L[S.aide],rtl=i18nRtl();if(!bar(tb,i,hl,hq))return;const txt={};(t.corps||[]).forEach(([h,p])=>txt[h]=p);
  tb.querySelectorAll("section.lvpage").forEach(sec=>{const h=sec.id,tr=P[h],fr=txt[h],box=sec.querySelector(".lvtx");if(!tr||!fr||!box||tr.h!==i18nH(fr))return;
    const sm=sec.querySelector("details summary");if(sm&&!sm.dataset.tr){sm.dataset.tr=1;sm.insertAdjacentHTML("beforeend",` · 🌐`);}
    const det=box.closest("details");(det||box).insertAdjacentHTML(det?"beforebegin":"afterend",`<div class="i18n"${rtl} style="margin:8px 0 4px">${String(tr.t).split("\n\n").map(x=>`<p style="margin:0 0 8px">${esc(x)}</p>`).join("")}<button class="i18nsay" data-say="${esc(String(tr.t).replace(/\n\n/g," "))}">🔊</button></div>`);});
  i18nBindSay(tb);}
})();
