/* Page d'une salle — 20/11/2026 : une barre à glisser pour choisir le nombre de questions (11, 22, 33… jusqu'à toutes). */
(function(){
try{document.head.insertAdjacentHTML("beforeend",`<style id="slcss">.slnb{margin:4px 0 12px}.slnb input{width:100%;accent-color:var(--gold,#d9b35b)}
.slticks{display:flex;justify-content:space-between;font-size:13px;opacity:.8;margin-top:2px}.slticks span{min-width:24px;text-align:center}</style>`);}catch(e){}
window.startThemeN=function(k,ex,n){ex=ex||S.exam||"CSP";const s=salleByK(k);const L=examQs(ex).filter(q=>q.theme===s.theme);
  if(!L.length){toast("Pas encore de questions corrigées pour ce thème");return;}
  const qs=freshFirst(L).slice(0,n);markSeen(qs.map(q=>q.id));runDeck(qs.map(q=>({kind:"qcm",q})),{title:"Salle "+s.num+" · "+EXINFO[ex].court});};
const O=openSalle;openSalle=function(k,ex){O.apply(this,arguments);try{ex=ex||S.exam||"CSP";const s=salleByK(k);
  const b=document.querySelector('#app .btn[onclick^="startTheme("]');if(!b)return;
  const N=examQs(ex).filter(q=>q.theme===s.theme).length,nb=s.nb||10;if(!N)return;
  const st=[];for(let x=nb;N-x>=nb;x+=nb)st.push(x);st.push(N);const i0=0;
  b.insertAdjacentHTML("beforebegin",`<div class="slnb"><label for="slr" style="font-weight:600">Nombre de questions : <b id="slv">${st[i0]}</b></label>
   ${st.length>1?`<input type="range" id="slr" min="0" max="${st.length-1}" step="1" value="${i0}"><div class="slticks">${st.map(x=>`<span>${x}</span>`).join("")}</div>`:""}</div>`);
  b.textContent="S'entraîner sur cette salle";b.removeAttribute("onclick");
  let n=st[i0];const r=document.getElementById("slr");if(r)r.oninput=()=>{n=st[+r.value];document.getElementById("slv").textContent=n;};
  b.onclick=()=>startThemeN(k,ex,n);}catch(e){}};
})();
