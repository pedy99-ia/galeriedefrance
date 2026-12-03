/* « Revoir mes erreurs » branché sur le carnet d'erreurs (S.errs) :
   toutes les erreurs, situations comprises, par séries de 10, les plus anciennes d'abord.
   Une erreur ne sort qu'après 3 bonnes réponses sur 3 jours différents (règle du carnet). */
(function(){
 function carnet(){
  try{if(typeof errInit==="function")errInit();}catch(e){}
  const E=S.errs||{},F=typeof findQ==="function"?findQ:(typeof lmFind==="function"?lmFind:null);if(!F)return [];
  return Object.keys(E).map(id=>({e:E[id],q:F(id)})).filter(x=>x.q)
   .sort((a,b)=>((a.e.day||0)-(b.e.day||0))||((a.e.due||0)-(b.e.due||0))).map(x=>x.q);}
 window.gdfCarnet=carnet;
 startWrong=function(){const L=carnet();
  if(!L.length){toast("Aucune erreur dans votre carnet 🎉");return;}
  runDeck(L.slice(0,10).map(q=>({kind:"qcm",q})),{title:"Mes erreurs"});};
 const V=VIEWS.entrainer;
 if(V)VIEWS.entrainer=function(){const r=V.apply(this,arguments);
  try{const b=document.querySelector('#app button.row[onclick="startWrong()"]');if(b){const n=carnet().length;
   b.disabled=!n;const sp=b.querySelector(".t > span");
   if(sp){const t=sp.textContent;sp.textContent=/à retravailler/.test(t)?n+" question"+(n>1?"s":"")+" à retravailler":t.replace(/\d+/,n);}}}catch(e){}
  return r;};
})();
