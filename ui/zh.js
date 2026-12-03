/* Langue d'aide : chinois (mandarin, caractères simplifiés) — 03/12/2026 */
(function(){try{
I18N_LANGS.zh="中文（普通话）";I18N_VOICE.zh="zh-CN";
I18N_L.zh={show:"🌐 中文",hide:"🌐 隐藏翻译",say:"🔊 中文",nov:"此设备上没有中文语音",n:(a,b)=>`已翻译 ${a} 道题和 ${b} 个情景题。`,tr:"试做 10 道题"};
if(S.aide==="zh"&&!I18N.zh)i18nLoad("zh",()=>{try{i18nUiBuild();VIEWS[CUR_TAB]();}catch(e){}});
}catch(e){}})();
