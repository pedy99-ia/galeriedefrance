/* Examen blanc — 20/11/2026 : la grille des numéros est remplacée par un compteur et un grand sablier,
   qui se vide doucement et n'est vide qu'à la toute fin de l'épreuve. */
(function(){
try{document.head.insertAdjacentHTML("beforeend",`<style id="xcss">.examgrid{display:none!important}
.xcount{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:10px 16px 4px;color:#fff}
.xcount b{font-size:20px}.xsab{display:flex;align-items:center;gap:10px;font-size:20px;font-weight:700}
.xsab svg{width:46px;height:68px;flex:0 0 auto}</style>`);}catch(e){}
const total=()=>Math.round(45*X.qs.length/40)*60000;
const frac=()=>Math.max(0,Math.min(1,(X.end-Date.now())/total()));
const GL="M9 5 H31 C31 19 22 26 22 30 C22 34 31 41 31 55 H9 C9 41 18 34 18 30 C18 26 9 19 9 5 Z";
function svg(){return `<svg viewBox="0 0 40 60" aria-hidden="true"><defs><clipPath id="xglass"><path d="${GL}"/></clipPath></defs>
 <path d="${GL}" fill="rgba(255,255,255,.12)"/>
 <g clip-path="url(#xglass)"><rect id="xtop" x="0" width="40" fill="#e9c46a"/><rect id="xbot" x="0" width="40" fill="#e9c46a"/><rect id="xstream" x="19.4" y="30" width="1.2" height="25" fill="#e9c46a"/></g>
 <path d="${GL}" fill="none" stroke="#fff" stroke-width="1.6"/>
 <rect x="5" y="2" width="30" height="3.5" rx="1.5" fill="#fff"/><rect x="5" y="54.5" width="30" height="3.5" rx="1.5" fill="#fff"/></svg>`;}
function paint(){try{if(!X)return;const f=frac(),t=document.getElementById("xtop"),b=document.getElementById("xbot"),s=document.getElementById("xstream"),l=document.getElementById("xt2");
  if(t){const h=25*f;t.setAttribute("y",30-h);t.setAttribute("height",h);}
  if(b){const h=25*(1-f);b.setAttribute("y",55-h);b.setAttribute("height",h);}
  if(s)s.style.display=f>0&&f<1?"":"none";
  if(l)l.textContent=fmt(X.end-Date.now());}catch(e){}}
const DE=drawExam;drawExam=function(){DE.apply(this,arguments);try{
  const bar=document.querySelector("#focus .fbar");if(!bar||!X)return;const done=X.ans.filter(a=>a!==null).length;
  bar.insertAdjacentHTML("afterend",`<div class="xcount"><span><b>Question ${X.i+1}</b> / ${X.qs.length}<span class="small" style="display:block;opacity:.8">${done} répondue${done>1?"s":""}</span></span><span class="xsab"><span id="xt2"></span>${svg()}</span></div>`);
  const t=document.getElementById("xt");if(t)t.style.display="none";paint();
}catch(e){}};
setInterval(paint,1000);
})();
