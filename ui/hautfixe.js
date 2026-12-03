/* Barre du haut (titre de l'onglet + 🌐 i ☀) fixée en haut de l'écran pendant le défilement. 01/12/2026 */
(function(){try{document.head.insertAdjacentHTML("beforeend",`<style id="gdf-topfix">
.hero>.topbar.fx{position:fixed;top:0;z-index:30;box-sizing:border-box;padding:calc(10px + env(safe-area-inset-top)) 18px 10px;background:linear-gradient(165deg,var(--tab),var(--tab2));color:#fff;box-shadow:0 6px 14px rgba(0,0,0,.2);border-radius:0 0 18px 18px}
.hero>.topbar.fx h1{font-size:24px}
</style>`);}catch(e){}
function chk(){const t=document.querySelector(".hero>.topbar");if(!t)return;const hero=t.parentElement;let sp=hero.querySelector(":scope>.tfsp");
  const ref=(sp||t).getBoundingClientRect();
  if(!sp&&ref.top<0){sp=document.createElement("div");sp.className="tfsp";sp.style.height=t.offsetHeight+"px";t.after(sp);t.classList.add("fx");}
  else if(sp&&ref.top>=0){t.classList.remove("fx");t.style.left=t.style.width="";sp.remove();return;}
  if(t.classList.contains("fx")){const hr=hero.getBoundingClientRect();t.style.left=hr.left+"px";t.style.width=hr.width+"px";}}
addEventListener("scroll",chk,{passive:true});addEventListener("resize",chk);
try{const app=document.getElementById("app");if(app)new MutationObserver(()=>requestAnimationFrame(chk)).observe(app,{childList:true});}catch(e){}
})();
