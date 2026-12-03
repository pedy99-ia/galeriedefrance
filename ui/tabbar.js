/* 28/11/2026 : sur écran large (≥ 1024 px), menu vertical à gauche sans défilement. */
/* Barre de menu qui défile à l'infini (style montre) — 17/11/2026 : noms complets, la barre glisse au doigt
   et boucle sans fin, l'onglet ouvert se centre, ceux du bord rapetissent légèrement. */
(function(){try{
const bar=document.querySelector("#tabs .tabbar");if(!bar||bar.querySelector(".tabsc"))return;
document.head.insertAdjacentHTML("beforeend",`<style id="tabsccss">
#tabs .tabbar{overflow:hidden;padding:6px 0}
.tabsc{display:flex;width:100%;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-webkit-overflow-scrolling:touch;
 -webkit-mask-image:linear-gradient(90deg,transparent 0,#000 22px,#000 calc(100% - 22px),transparent 100%);mask-image:linear-gradient(90deg,transparent 0,#000 22px,#000 calc(100% - 22px),transparent 100%)}
.tabsc::-webkit-scrollbar{display:none}
.tabsc button{flex:0 0 auto!important;min-width:66px;padding:4px 7px!important;white-space:nowrap;transition:transform .12s ease-out,opacity .12s;transform-origin:50% 60%}
.tabsc button[aria-current="page"]{background:#d9b35b!important;color:#1b2433!important;border-radius:16px;font-weight:800!important;opacity:1!important;box-shadow:0 2px 10px rgba(0,0,0,.25)}
.tabsc button[aria-current="page"] svg{stroke-width:2.6;color:#1b2433!important;stroke:#1b2433}
/* Version web (écran large) : menu vertical à gauche, tous les onglets visibles, sans défilement ni copies */
@media (min-width:1024px){
 #tabs .tabbar{overflow:visible;padding:14px 10px!important}
 .tabsc{flex-direction:column;gap:4px;overflow:visible;-webkit-mask-image:none;mask-image:none}
 nav.tabs .tabbar .tabsc button.tabclone{display:none!important}
 .tabsc button{flex:0 0 auto!important;width:100%;min-width:0;transform:none!important;opacity:1!important;white-space:normal}
}
</style>`);
const sc=document.createElement("div");sc.className="tabsc";
const orig=[...bar.children];orig.forEach(b=>sc.appendChild(b));bar.appendChild(sc);
const mk=()=>orig.map(b=>{const c=b.cloneNode(true);c.classList.add("tabclone");c.setAttribute("aria-hidden","true");c.tabIndex=-1;c.removeAttribute("onclick");return c;});
let busy=false;
const rebuild=()=>{busy=true;const rel=sc.scrollLeft-orig[0].offsetLeft;sc.querySelectorAll(".tabclone").forEach(c=>c.remove());
  const A=mk(),B=mk();A.forEach(c=>sc.insertBefore(c,orig[0]));B.forEach(c=>sc.appendChild(c));
  sc.scrollLeft=orig[0].offsetLeft+rel;setTimeout(()=>busy=false,0);};
const setW=()=>orig[orig.length-1].offsetLeft+orig[orig.length-1].offsetWidth-orig[0].offsetLeft;
/* un clic sur une copie ouvre l'onglet d'origine */
sc.addEventListener("click",e=>{const c=e.target.closest(".tabclone");if(!c)return;e.preventDefault();e.stopPropagation();
  const o=orig.find(b=>b.dataset.tab===c.dataset.tab);if(o)o.click();},true);
const DESK=matchMedia("(min-width:1024px)");
const fx=()=>{if(DESK.matches)return;const r=sc.getBoundingClientRect(),cx=r.left+r.width/2,h=r.width/2||1;
  sc.querySelectorAll("button").forEach(b=>{const q=b.getBoundingClientRect(),d=Math.min(1,Math.abs(q.left+q.width/2-cx)/h);
   b.style.transform=`scale(${(1-.16*d*d).toFixed(3)})`;b.style.opacity=(1-.35*d*d).toFixed(2);});};
const loop=()=>{if(DESK.matches)return;const w=setW();if(!w)return;const s0=orig[0].offsetLeft;
  if(sc.scrollLeft<s0-w*.5)sc.scrollLeft+=w;else if(sc.scrollLeft>s0+w*.5)sc.scrollLeft-=w;};
const center=smooth=>{if(DESK.matches)return;const b=orig.find(x=>x.getAttribute("aria-current")==="page");if(!b)return;
  /* la copie de l'onglet la plus proche de la position actuelle */
  const all=[...sc.querySelectorAll(`button[data-tab="${b.dataset.tab}"]`)],mid=sc.scrollLeft+sc.clientWidth/2;
  const t=all.sort((x,y)=>Math.abs(x.offsetLeft+x.offsetWidth/2-mid)-Math.abs(y.offsetLeft+y.offsetWidth/2-mid))[0];
  sc.scrollTo({left:t.offsetLeft-(sc.clientWidth-t.offsetWidth)/2,behavior:smooth?"smooth":"auto"});};
let raf=0;sc.addEventListener("scroll",()=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;if(!busy)loop();fx();});},{passive:true});
/* l'onglet actif et les traductions se recopient sur les copies */
const sync=()=>{orig.forEach(o=>sc.querySelectorAll(`.tabclone[data-tab="${o.dataset.tab}"]`).forEach(c=>{
  if(o.getAttribute("aria-current"))c.setAttribute("aria-current","page");else c.removeAttribute("aria-current");}));};
const inClone=x=>{const n=x.target.nodeType===1?x.target:x.target.parentNode;return !!(n&&n.closest&&n.closest(".tabclone"));};
let tm=0;new MutationObserver(m=>{m=m.filter(x=>!inClone(x)&&!(x.type==="childList"&&[...x.addedNodes,...x.removedNodes].some(n=>n.classList&&n.classList.contains("tabclone"))));if(!m.length)return;
  const cur=m.some(x=>x.attributeName==="aria-current");
  clearTimeout(tm);tm=setTimeout(()=>{if(cur){sync();center(true);}else{rebuild();sync();center(false);fx();}},30);})
  .observe(sc,{subtree:true,attributes:true,attributeFilter:["aria-current"],characterData:true,childList:true});
window.addEventListener("resize",()=>{center(false);fx();});
rebuild();sync();setTimeout(()=>{sc.scrollLeft=orig[0].offsetLeft;center(false);fx();},50);
}catch(e){}})();
