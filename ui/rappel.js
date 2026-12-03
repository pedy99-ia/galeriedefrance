/* Rappel du jour — 22/11/2026 : la réponse est affichée floutée sous la question ; on la touche pour la révéler. */
(function(){
try{document.head.insertAdjacentHTML("beforeend",`<style id="rpjcss">#app .rpjrev{display:block!important;width:100%!important;min-height:0!important;padding:10px 14px!important;margin:6px 0 0!important;
 background:rgba(127,127,127,.12)!important;border:0!important;border-radius:10px!important;box-shadow:none!important;
 font-size:16px!important;font-weight:500!important;line-height:1.4!important;text-align:left!important;cursor:pointer;
 filter:blur(6px);user-select:none;-webkit-user-select:none}</style>`);}catch(e){}
const R=/^\s*Retrouvez la réponse de tête/;
function answerFor(card){try{const els=[...card.querySelectorAll("p,b,strong,h2,h3,div,span")];
  for(const el of els){const t=(el.textContent||"").trim();if(!t||t.length>300)continue;
    const q=QUESTIONS.find(x=>x.enonce===t);if(q)return q.propositions[q.bonne_reponse];
    const s=(typeof SITUATIONS!=="undefined"?SITUATIONS:[]).find(x=>x.q===t||((x.recit?x.recit+" ":"")+x.q)===t);if(s)return s.o[s.a];}}catch(e){}return null;}
function mark(){try{document.querySelectorAll("#app button,#app [onclick],#app [role=button],#app div,#app p").forEach(b=>{
  if(b.classList.contains("rpjrev")||!R.test(b.textContent)||b.textContent.length>90)return;if([...b.children].some(c=>R.test(c.textContent)))return;
  const card=b.closest(".card")||b.parentElement;const a=card&&answerFor(card);
  b.classList.add("rpjrev");b.textContent="✓ "+(a||"La bonne réponse");b.setAttribute("aria-label","Voir la réponse");b.title="Voir la réponse";});}catch(e){}}
try{const app=document.getElementById("app");new MutationObserver(mark).observe(app,{childList:true,subtree:true});mark();}catch(e){}
})();
