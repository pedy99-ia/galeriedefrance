/* Bouton « langue d'aide » en haut de chaque onglet — 22/11/2026 */
(function(){
try{document.head.insertAdjacentHTML("beforeend",`<style id="lgcss">.gdflang{position:relative}.gdflang .lgc{position:absolute;right:-4px;bottom:-4px;background:#d9b35b;color:#1b2433;border-radius:999px;font-size:10px;font-weight:800;padding:1px 5px;line-height:1.3}</style>`);}catch(e){}
const CODE={"":"FR",en:"EN",ar:"ع",zh:"中"};
const H=hero;hero=function(){let h=H.apply(this,arguments);try{
  h=h.replace('<button class="round" onclick="openGuide()"',`<button class="round gdflang" onclick="gdfLang()" aria-label="Langue d'aide · Help language · لغة المساعدة">🌐<span class="lgc">${CODE[S.aide||""]||"FR"}</span></button><button class="round" onclick="openGuide()"`);}catch(e){}return h;};
window.gdfLang=function(){const cur=S.aide||"";const L=[["","Français","sans traduction"],...Object.entries(I18N_LANGS).map(([k,v])=>[k,v,""])];
  sheet(`<div data-noi18n><h2>Langue d'aide</h2><p class="muted" style="margin:0 0 10px">Help language · لغة المساعدة · 辅助语言</p><div class="list">${L.map(([k,n,d])=>`<button class="row" data-lg="${k}"><span class="t"><b${k==="ar"?' dir="rtl"':""}>${esc(n)}</b>${d?`<span>${esc(d)}</span>`:""}</span><span class="chev">${k===cur?"●":"○"}</span></button>`).join("")}</div></div>`);
  document.querySelectorAll("[data-lg]").forEach(b=>b.onclick=()=>{const v=b.dataset.lg;closeSheet();if(v===(S.aide||""))return;S.aide=v;save();
    const re=()=>{try{VIEWS[CUR_TAB]();}catch(e){}};
    if(!v){I18N_UI=null;i18nUiRun();re();}else i18nLoad(v,()=>{i18nUiBuild();re();});});};
try{VIEWS[CUR_TAB]();}catch(e){}
})();
