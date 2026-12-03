/* Le fil de mes erreurs — 23/11/2026 : comme le rappel du jour, la bonne réponse est affichée floutée ; on la touche pour la révéler. */
(function(){try{
document.head.insertAdjacentHTML("beforeend",`<style id="filfloucss">#focus #lmrev.filflou{display:block!important;width:100%!important;padding:12px 14px!important;margin:4px 0 0!important;
 background:rgba(127,127,127,.12)!important;color:inherit!important;border:0!important;border-radius:10px!important;box-shadow:none!important;
 font-size:16px!important;font-weight:500!important;line-height:1.4!important;text-align:left!important;cursor:pointer;
 filter:blur(6px);user-select:none;-webkit-user-select:none}</style>`);
const f0=drawFil;
drawFil=function(){f0.apply(this,arguments);try{const b=document.getElementById("lmrev"),q=FIL&&FIL.L&&FIL.L[FIL.i];
  if(b&&q&&FIL.mode==="erreurs"){b.classList.add("filflou");b.textContent="✓ "+q.propositions[q.bonne_reponse];b.setAttribute("aria-label","Voir la réponse");b.title="Voir la réponse";}}catch(e){}};
}catch(e){}})();
