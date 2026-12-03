/* Galerie de France · progression par compte et compteur « Questions vues »
   - La progression reste dans le navigateur (comme avant), et suit en plus le compte Claude connecté
     quand l'appli a le droit de l'enregistrer en ligne (capacités db + user).
   - Plusieurs comptes sur le même navigateur : chacun garde sa propre progression.
   - Compteur « Questions vues : X / N » par version, avec la liste des questions restantes. */
(function(){
"use strict";
var KEY0="gdf_v1";
var GS={mode:"local",uid:null,ref:null,last:"",busy:false,again:false,timer:null};
window.GDF_SYNC=GS;

/* ---------- Fusion de deux progressions (aucune réponse perdue) ---------- */
function num(x){return typeof x==="number"&&isFinite(x)?x:0;}
function mergeBox(a,b){if(!a)return b;if(!b)return a;var sa=num(a.seen),sb=num(b.seen);if(sa!==sb)return sa>sb?a:b;return num(a.due)>=num(b.due)?a:b;}
function gdfMerge(L,R){
  L=L||{};R=R||{};var newer=num(R._ts)>num(L._ts)?R:L, older=newer===R?L:R;
  var M=JSON.parse(JSON.stringify(older));Object.keys(newer).forEach(function(k){M[k]=JSON.parse(JSON.stringify(newer[k]));});
  var bx={};[L.boxes||{},R.boxes||{}].forEach(function(o){Object.keys(o).forEach(function(id){bx[id]=mergeBox(bx[id],o[id]);});});M.boxes=bx;
  var st={};[L.stats||{},R.stats||{}].forEach(function(o){Object.keys(o).forEach(function(k){var h=o[k]&&o[k].h||[];if(!st[k]||h.length>st[k].h.length)st[k]={h:h.slice()};});});M.stats=st;
  var ex={};(L.exams||[]).concat(R.exams||[]).forEach(function(e){if(e&&e.d)ex[e.d+"|"+e.ok+"|"+e.n]=e;});M.exams=Object.keys(ex).map(function(k){return ex[k];}).sort(function(a,b){return a.d-b.d;});
  var se={};[L.sessions||{},R.sessions||{}].forEach(function(o){Object.keys(o).forEach(function(d){se[d]=Math.max(num(se[d]),num(o[d]));});});M.sessions=se;
  M.answered=Math.max(num(L.answered),num(R.answered));M.xp=Math.max(num(L.xp),num(R.xp));
  var ld=num(L.lastDay)>=num(R.lastDay)?L:R;M.lastDay=num(ld.lastDay);M.streak=num(ld.streak);
  var memo=[];(newer.memo||[]).concat(older.memo||[]).forEach(function(id){if(memo.indexOf(id)<0)memo.push(id);});M.memo=memo;
  if(L.errs||R.errs){var er={};[L.errs||{},R.errs||{}].forEach(function(o){Object.keys(o).forEach(function(id){if(!er[id]||num(o[id].n)>num(er[id].n))er[id]=o[id];});});
    /* une erreur déjà maîtrisée d'un côté (case réussie plus récente) ne revient pas */
    Object.keys(er).forEach(function(id){var b=bx[id];if(b&&b.b>0&&num(b.due)>num(er[id].due)+86400000*7)delete er[id];});M.errs=er;}
  if(L.lecPos||R.lecPos)M.lecPos=Object.assign({},older.lecPos||{},newer.lecPos||{});
  M._ts=Math.max(num(L._ts),num(R._ts));
  return M;}
window.gdfMerge=gdfMerge;

/* ---------- Remplacer le contenu de S sans changer l'objet ---------- */
function setS(o){Object.keys(S).forEach(function(k){delete S[k];});Object.assign(S,o);
  if(!S.boxes)S.boxes={};if(!S.stats)S.stats={};if(!S.exams)S.exams=[];if(!S.sessions)S.sessions={};
  try{applyTheme();}catch(e){}}
function rawSave(){try{localStorage.setItem(KEY0,JSON.stringify(S));}catch(e){}
  if(GS.uid){try{localStorage.setItem(KEY0+":"+GS.uid,JSON.stringify(S));}catch(e){}}}
function readLocal(k){try{return JSON.parse(localStorage.getItem(k))||null;}catch(e){return null;}}
function blank(){return {exam:null,date:"",boxes:{},stats:{},answered:0,streak:0,lastDay:0,sessions:{},xp:0,exams:[],simple:false,theme:null,mystery:null,album:[]};}
function rerender(){try{if(document.querySelector("#focus .focus"))return;if(typeof VIEWS!=="undefined"&&VIEWS[CUR_TAB])VIEWS[CUR_TAB]();}catch(e){}}

/* ---------- save() : on garde l'enregistrement local et on ajoute l'envoi au compte ---------- */
window.save=save=function(){S._ts=Date.now();rawSave();schedule();};
function payload(){var o=JSON.parse(JSON.stringify(S));delete o._uid;return o;}
function schedule(){if(GS.mode!=="cloud"||!GS.ref)return;clearTimeout(GS.timer);GS.timer=setTimeout(push,2500);}
function push(){if(GS.mode!=="cloud"||!GS.ref)return;if(GS.busy){GS.again=true;return;}
  var body=payload(),js=JSON.stringify(body);if(js===GS.last)return;
  if(js.length>240000){GS.mode="local";paint();return;}
  GS.busy=true;GS.ref.set(body).then(function(){GS.last=js;GS.busy=false;GS.err=0;if(GS.again){GS.again=false;push();}paint();},
    function(e){GS.busy=false;var c=e&&e.code;
      if(c==="unavailable"&&!GS.err){GS.err=1;setTimeout(push,1500+Math.random()*1500);return;}
      GS.mode="local";GS.why=c==="invalid_argument"?"droits":"reseau";paint();});}
document.addEventListener("visibilitychange",function(){if(document.hidden){clearTimeout(GS.timer);push();}else pull();});

/* ---------- Identification du compte et récupération de sa progression ---------- */
function adopt(uid,remote){
  var cache=readLocal(KEY0+":"+uid);
  var base;
  if(S._uid&&S._uid!==uid){base=cache||blank();}               /* un autre compte utilisait ce navigateur : on ne mélange pas */
  else if(!S._uid){base=cache?gdfMerge(cache,S):S;}            /* progression faite avant la connexion : elle rejoint ce compte */
  else base=cache?gdfMerge(cache,S):S;
  var M=remote?gdfMerge(base,remote):JSON.parse(JSON.stringify(base));
  M._uid=uid;GS.uid=uid;setS(M);rawSave();
  GS.last=remote?JSON.stringify(remote):"";
}
function pull(){if(GS.mode!=="cloud"||!GS.ref)return;GS.ref.get().then(function(sn){
  var r=sn&&sn.exists?sn.data():null;if(!r)return;var js=JSON.stringify(r);if(js===GS.last)return;
  var M=gdfMerge(S,r);M._uid=GS.uid;setS(M);rawSave();GS.last=js;schedule();rerender();},function(){});}
function boot(){
  if(!window.claude||typeof window.claude.use!=="function"){paint();return;}
  var done=false,t=setTimeout(function(){if(!done){done=true;paint();}},10000);
  Promise.all([window.claude.use("db"),window.claude.use("user")]).then(function(r){
    var db=r[0],user=r[1];if(!db||!user||typeof user.id!=="function"){done=true;clearTimeout(t);paint();return null;}
    return user.id().then(function(uid){if(!uid){done=true;clearTimeout(t);paint();return null;}
      var ref=db.doc("data/users/"+uid+"/progress");
      return ref.get().then(function(sn){done=true;clearTimeout(t);
        adopt(uid,sn&&sn.exists?sn.data():null);GS.ref=ref;GS.mode="cloud";schedule();if(!(sn&&sn.exists))push();rerender();paint();});});
  }).catch(function(){done=true;clearTimeout(t);paint();});}

/* ---------- Compteur « Questions vues » ---------- */
var _NAT=null;
function qOf(o){if(!_NAT){_NAT=new Map();QUESTIONS.forEach(function(q){if(q.nat_id)_NAT.set(q.nat_id,q);});}
  return _NAT.get(o.id)||(typeof corrOf==="function"?corrOf(o):null)||QUESTIONS.find(function(q){return q.id===o.id;})||null;}
function isSeen(q){var b=q&&S.boxes&&S.boxes[q.id];return !!(b&&num(b.seen)>0);}
function gdfCoverage(ex){var L=(OFFICIAL[ex]||[]),seen=[],left=[];L.forEach(function(o){(isSeen(qOf(o))?seen:left).push(o);});return {seen:seen,left:left,total:L.length};}
window.gdfCoverage=gdfCoverage;
function syncLine(){return GS.mode==="cloud"?"☁ Progression enregistrée sur votre compte : vous la retrouvez sur vos autres appareils."
  :GS.why==="droits"?"📱 Progression enregistrée sur cet appareil seulement (ce compte n'a pas le droit d'enregistrer en ligne)."
  :"📱 Progression enregistrée sur cet appareil seulement.";}
function card(ex){var c=gdfCoverage(ex);if(!c.total)return "";
  var all=Object.keys(EXAMS).map(function(e){var k=gdfCoverage(e);return '<div><b>'+k.seen.length+'<small style="font-size:14px;font-weight:400"> / '+k.total+'</small></b><span>'+EXINFO[e].court+(e===ex?" ·&nbsp;choisie":"")+'</span></div>';}).join("");
  var pct=Math.round(c.seen.length/c.total*100);
  return '<div class="card" id="gdfCov"><p class="eyebrow">Questions vues · version '+EXINFO[ex].court+'</p>'+
   '<h2 style="margin:0 0 8px">'+c.seen.length+' / '+c.total+'</h2><div class="meter"><span style="width:'+pct+'%"></span></div>'+
   '<p class="small muted" style="margin:8px 0 10px">'+(c.left.length?c.left.length+' question'+(c.left.length>1?'s':'')+' de la liste officielle jamais posée'+(c.left.length>1?'s':'')+'. L\'examen blanc et les sessions les proposent en priorité.':'Toutes les questions de la liste officielle vous ont été posées au moins une fois. Bravo !')+'</p>'+
   '<div class="stats" style="margin:0 0 10px">'+all+'</div>'+
   (c.left.length?'<button class="btn secondary" id="gdfLeft">Voir les '+c.left.length+' questions restantes</button>':'')+
   '<p class="small muted" id="gdfSync" style="margin:10px 0 0">'+syncLine()+'</p></div>';}
function paint(){var el=document.getElementById("gdfSync");if(el)el.textContent=syncLine();}
function openLeft(ex){var c=gdfCoverage(ex);
  var ready=c.left.map(qOf).filter(Boolean);
  sheet('<h2>Questions restantes · '+EXINFO[ex].court+'</h2><p class="muted">'+c.left.length+' question'+(c.left.length>1?'s':'')+' de la liste officielle ne vous '+(c.left.length>1?'ont':'a')+' pas encore été posée'+(c.left.length>1?'s':'')+'.</p>'+
   (ready.length?'<button class="btn" id="gdfGo" style="margin:0 0 12px">M\'entraîner sur 10 de ces questions</button>':'')+
   SALLES.map(function(s){var L=c.left.filter(function(o){return o.theme===s.theme;});if(!L.length)return "";
     return '<h3 style="margin:14px 0 6px">Salle '+s.num+' · '+esc(s.nom)+' ('+L.length+')</h3>'+L.map(function(o){return '<p class="small" style="margin:0 0 8px">· '+esc(o.enonce)+(qOf(o)?'':' <span class="muted">(corrigé en préparation)</span>')+'</p>';}).join("");}).join(""));
  var g=document.getElementById("gdfGo");if(g)g.onclick=function(){closeSheet();var ten=shuffle(ready).slice(0,10);try{markSeen(ten.map(function(q){return q.id;}));}catch(e){}
    runDeck(ten.map(function(q){return {kind:"qcm",q:q};}),{title:"Questions jamais vues · "+EXINFO[ex].court});};}
window.gdfOpenLeft=openLeft;
var ent0=VIEWS.entrainer;
VIEWS.entrainer=function(){ent0.apply(this,arguments);try{var ex=S.train_exam||S.exam||"CSP";var m=document.querySelector("#app main");if(!m)return;
  m.insertAdjacentHTML("afterbegin",card(ex));var b=document.getElementById("gdfLeft");if(b)b.onclick=function(){openLeft(ex);};}catch(e){}};
if(typeof CUR_TAB!=="undefined"&&CUR_TAB==="entrainer")rerender();
boot();
})();
