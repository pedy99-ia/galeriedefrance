/* Lexique bilingue (dictionnaire de traduction) : quand une langue d'aide est choisie,
   chaque mot français affiche sa traduction et sa définition traduite. Recherche dans les deux langues. 01/12/2026 */
(function(){
function G(){const l=S.aide,d=l&&I18N[l];return d&&d.g?d.g:null;}
function tr(k){const g=G(),t=g&&g[k];return t&&GLOSS[k]&&t.h===i18nH(GLOSS[k])?t:null;}
const LBL={en:["Dictionary French → English","Search in French or English"],ar:["قاموس فرنسي ← عربي","ابحث بالفرنسية أو بالعربية"],zh:["法语 → 中文词典","可用法语或中文搜索"]};
function css(){if(document.getElementById("lexbicss"))return;document.head.insertAdjacentHTML("beforeend",`<style id="lexbicss">.lexeq{opacity:.55;margin:0 4px}.lextr{color:#d9b35b}.lexbi{margin-top:8px}.lexbi .i18n{margin-top:4px}</style>`);}
const O=openLexique;
openLexique=function(filter){const g=G();if(!g)return O.apply(this,arguments);
  const l=S.aide,L=LBL[l]||["",""],rtl=l==="ar"?' dir="rtl"':"";css();try{i18nCss();}catch(e){}
  sheet(`<h2>Lexique civique</h2><p class="muted" style="margin:0 0 8px"${rtl}>${L[0]}</p><input id="lexq" placeholder="Chercher un mot · ${esc(L[1])}" value="${esc(filter||"")}" aria-label="Chercher un mot"><div id="lexl" style="margin-top:10px"></div>`);
  const draw=()=>{const f=$("#lexq").value.toLowerCase();
    $("#lexl").innerHTML=Object.entries(GLOSS).sort((a,b)=>a[0].localeCompare(b[0],"fr")).map(([k,v])=>[k,v,tr(k)])
      .filter(([k,v,t])=>!f||k.toLowerCase().includes(f)||v.toLowerCase().includes(f)||(t&&(t.t.toLowerCase().includes(f)||t.d.toLowerCase().includes(f))))
      .map(([k,v,t])=>`<div style="padding:10px 0;border-bottom:1px solid var(--line)"><b>${k}</b>${t?`<span class="lexeq">→</span><b class="lextr"${rtl}>${esc(t.t)}</b>`:""} <button class="chip" data-sp="${esc(k+". "+v)}">Écouter</button><br>${v}${t?i18nSpan(t.d,1):""}</div>`).join("")||"<p class='muted'>Aucun mot trouvé.</p>";
    $("#lexl").querySelectorAll("[data-sp]").forEach(b=>b.onclick=()=>speak(b.dataset.sp));try{i18nBindSay($("#lexl"));}catch(e){}};
  $("#lexq").oninput=draw;draw();};
const B=bindGloss;
bindGloss=function(){B.apply(this,arguments);if(!G())return;css();
  document.querySelectorAll("#cz .chip.word").forEach(b=>{const o=b.onclick;b.onclick=function(e){o&&o.call(this,e);const d=$("#def"),t=tr(b.dataset.w);
    if(t&&d&&!d.classList.contains("hidden")){try{i18nCss();}catch(x){}d.insertAdjacentHTML("beforeend",`<div class="lexbi"><span class="lexeq">→</span><b class="lextr"${S.aide==="ar"?' dir="rtl"':""}>${esc(t.t)}</b>${i18nSpan(t.d,1)}</div>`);try{i18nBindSay(d);}catch(x){}}};});};
})();
