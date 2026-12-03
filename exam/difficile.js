/* Examen blanc difficile — 20/11/2026
   L'examen blanc normal (40 questions, répartition officielle) + 8 questions de plus,
   choisies parmi les questions OFFICIELLES sur les grandes dates, l'Europe et les personnages. 48 questions, 54 minutes. */
(function(){
const R_DATE=/\b(1[0-9]{3}|20[0-2][0-9])\b|en quelle ann[ée]e|quelle date|quel si[èe]cle|depuis quand|quand (a eu lieu|ont eu lieu|a été|ont été|la France)/i;
const R_EUR=/europ|\bUE\b|Bruxelles|Strasbourg|trait[ée] de (Rome|Maastricht|Lisbonne)|\beuro\b|Schengen/i;
const R_PERS=/\bqui (était|fut|étaient)\b|\bqui a (écrit|peint|découvert|fondé|prononcé|lancé|aboli|composé|inventé|créé)\b|de Gaulle|Napol[ée]on|Louis X|Jaur[èe]s|Jean Moulin|Curie|Victor Hugo|Moli[èe]re|Simone|Veil|Jules Ferry|Mitterrand|Clemenceau|Jeanne d'Arc|Zola|Voltaire|Rousseau|Pasteur|Baker|Manouchian|Gambetta|Schuman|Monnet|P[ée]tain|Robespierre|La Fayette|Charlemagne|Clovis|Montesquieu|Camus|Beauvoir|Monet|Delacroix|Renoir|Chirac|Pompidou|Giscard|Macron|Sarkozy|Hollande/i;
const txt=q=>(q.enonce||"")+" "+((q.propositions||[])[q.bonne_reponse]||"");
const cat=q=>{const t=txt(q);return R_EUR.test(q.enonce||"")&&!/continent/i.test(q.enonce||"")?"eur":R_PERS.test(t)?"pers":R_DATE.test(t)?"date":null;};
const N=8;
function pickHard(ex,exclude){
  const prio=arr=>shuffle(arr).map(q=>{const bx=S.boxes&&S.boxes[q.id];const sc=!bx?0:(bx.b===0?1:2+bx.b);return [sc+Math.random()*1.5,q];}).sort((a,b)=>a[0]-b[0]).map(x=>x[1]);
  let pool=examQs(ex).filter(q=>!q._sit&&!exclude.has(q.id)&&cat(q));
  const by={date:[],eur:[],pers:[]};prio(pool).forEach(q=>by[cat(q)].push(q));
  const out=[];const want={date:3,eur:2,pers:3};
  Object.keys(want).forEach(k=>{out.push(...by[k].slice(0,want[k]));});
  const rest=prio(pool.filter(q=>!out.includes(q)));while(out.length<N&&rest.length)out.push(rest.shift());
  let borrowed=0;
  if(out.length<N){const ids=new Set([...exclude,...out.map(q=>q.id)]);
    const oth=prio(["CSP","CR","NAT"].filter(e=>e!==ex).flatMap(e=>examQs(e)||[]).filter(q=>!q._sit&&!ids.has(q.id)&&cat(q)));
    const seen=new Set();for(const q of oth){if(out.length>=N)break;if(seen.has(q.id))continue;seen.add(q.id);out.push(q);borrowed++;}}
  return {qs:out.slice(0,N),borrowed};}
window.startExamHard=function(ex){ex=ex||S.exam||"CSP";startExam(ex);if(!X)return;
  const ex2=X.ex||ex,{qs,borrowed}=pickHard(ex2,new Set(X.qs.map(q=>q.id)));
  X.hard=true;X.hardIds=new Set(qs.map(q=>q.id));X.hardBorrowed=borrowed;
  const all=shuffle(X.qs.concat(qs));X.qs=all;X.ans=all.map(()=>null);X.flag=all.map(()=>false);
  X.orders=all.map(q=>/^\d/.test(q.propositions[0])?[0,1,2,3]:shuffle([0,1,2,3]));X.i=0;
  X.end=Date.now()+Math.round(45*all.length/40)*60000;drawExam();};
const DE=drawExam;drawExam=function(){DE.apply(this,arguments);try{if(!X||!X.hard)return;const z=document.querySelector("#focus .qzone .tag");
  if(z){z.textContent=z.textContent.replace("Examen blanc","Examen blanc difficile");}
  const q=X.qs[X.i];if(X.hardIds.has(q.id)&&z)z.insertAdjacentHTML("afterend",`<span class="tag gold">🔥 Question difficile</span>`);}catch(e){}};
const FE=finishExam;finishExam=function(){const h=X&&X.hard?{ids:X.hardIds,qs:X.qs,ans:X.ans.slice()}:null;FE.apply(this,arguments);
  if(!h)return;try{const e=S.exams[S.exams.length-1];if(e){e.hard=true;save();}
    const idx=h.qs.map((q,j)=>h.ids.has(q.id)?j:-1).filter(j=>j>=0),ok=idx.filter(j=>h.ans[j]===h.qs[j].bonne_reponse).length;
    const ey=document.querySelector("#focus .endbox .eyebrow");if(ey)ey.textContent="Examen blanc difficile";
    const card=document.querySelector("#focus .endbox .card");if(card)card.insertAdjacentHTML("beforeend",`<p style="margin:10px 0 0;padding-top:8px;border-top:1px solid rgba(255,255,255,.15)">🔥 Questions difficiles (dates, Europe, personnages) : <b>${ok}/${idx.length}</b></p>`);}catch(e){}};
function addBtn(){try{if(CUR_TAB!=="examens")return;const g=document.querySelector('#app .card .btn[onclick="go(\'entrainer\')"]');if(!g)return;
  const ex=curEx(),card=g.closest(".card");
  card.innerHTML=`<p class="eyebrow">Examen blanc</p><button class="btn" onclick="startExam('${ex}')">Commencer l'examen blanc · version ${EXINFO[ex].court}</button><button class="btn secondary" style="margin-top:8px" onclick="startExamHard('${ex}')">🔥 Examen blanc difficile · 48 questions</button>`;}catch(e){}}
const G=go;go=function(){G.apply(this,arguments);addBtn();};
const QD=quitDeck;quitDeck=function(){QD.apply(this,arguments);addBtn();};
try{addBtn();}catch(e){}
})();
