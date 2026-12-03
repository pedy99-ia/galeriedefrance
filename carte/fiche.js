/* 28/11/2026 (2) : sur écran large, la carte, la barre du haut et le quiz restent fixes pendant le défilement.
   28/11/2026 : sur écran large, la région remplace la carte dans son cadre ; quiz des régions : explication de la région touchée en cas d'erreur.
   Fiche région plein écran — 24/11/2026 : quand on touche une région, elle se détache de la carte, prend la place de la carte et affiche toutes ses informations.
   Utilisée par « Carte de France et régions » (Apprendre) et par le mode Explorer du jeu de la carte. */
(function(){try{
const E=s=>String(s==null?"":s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]);
const INFO={"ara":{"hist":["52 av. J.-C. : Vercingétorix bat les légions de César à Gergovie, près de Clermont-Ferrand.","Sous les Romains, Lyon (Lugdunum) est la capitale des Gaules.","1943 : Jean Moulin, chef de la Résistance, est arrêté à Caluire, près de Lyon."],"unesco":["Site historique de Lyon (1998)","Grotte Chauvet-Pont-d'Arc, Ardèche (2014)","Chaîne des Puys – faille de Limagne (2018)","Vichy, l'une des grandes villes d'eaux d'Europe (2021)"],"pers":["Blaise Pascal, savant et philosophe, né à Clermont-Ferrand","Les frères Lumière, inventeurs du cinématographe à Lyon","Antoine de Saint-Exupéry, auteur du Petit Prince, né à Lyon"],"lang":"Francoprovençal (arpitan) et occitan (auvergnat, vivaro-alpin)","plats":"Quenelles, gratin dauphinois, fondue savoyarde, saint-nectaire et cantal","fetes":"La Fête des Lumières à Lyon, autour du 8 décembre"},"bfc":{"hist":["52 av. J.-C. : défaite de Vercingétorix à Alésia (Côte-d'Or) : la Gaule passe sous domination romaine.","910 : fondation de l'abbaye de Cluny, l'une des plus puissantes d'Europe au Moyen Âge.","XIVe-XVe siècles : les ducs de Bourgogne rivalisent avec les rois de France."],"unesco":["Basilique et colline de Vézelay (1979)","Abbaye cistercienne de Fontenay (1981)","Salines de Salins-les-Bains et d'Arc-et-Senans (1982)","Les climats du vignoble de Bourgogne (2015)"],"pers":["Louis Pasteur, savant, né à Dole","Victor Hugo, écrivain, né à Besançon","Gustave Eiffel, ingénieur, né à Dijon"],"lang":"Bourguignon-morvandiau et franc-comtois","plats":"Bœuf bourguignon, escargots, moutarde de Dijon, comté","fetes":"La vente des vins des Hospices de Beaune, en novembre"},"bre":{"hist":["Il y a plus de 6 000 ans : les hommes du Néolithique dressent les menhirs de Carnac.","Anne de Bretagne, duchesse, devient deux fois reine de France (1491 et 1499).","1532 : la Bretagne est rattachée au royaume de France."],"unesco":["Mégalithes de Carnac et des rives du Morbihan (2025)","Fortifications de Vauban : la tour de Camaret-sur-Mer (2008)"],"pers":["Jacques Cartier, explorateur du Canada, né à Saint-Malo","Chateaubriand, écrivain, né à Saint-Malo"],"lang":"Breton et gallo","plats":"Crêpes et galettes, kouign-amann, far breton, cidre","fetes":"Le fest-noz, bal traditionnel inscrit au patrimoine immatériel de l'UNESCO (2012), et le Festival interceltique de Lorient"},"cvl":{"hist":["1429 : Jeanne d'Arc délivre Orléans, assiégée par les Anglais.","Renaissance : les rois s'installent dans le Val de Loire ; François Ier fait construire Chambord à partir de 1519.","1519 : Léonard de Vinci meurt à Amboise, invité par François Ier."],"unesco":["Val de Loire entre Sully-sur-Loire et Chalonnes, avec Chambord (2000)","Cathédrale de Chartres (1979)","Cathédrale de Bourges (1992)"],"pers":["Jeanne d'Arc, « la Pucelle d'Orléans »","Honoré de Balzac, écrivain, né à Tours","Léonard de Vinci, qui y finit sa vie"],"lang":"","plats":"Tarte Tatin, rillettes de Tours, crottin de Chavignol, vins de Loire","fetes":"Les Fêtes johanniques d'Orléans, chaque printemps, en l'honneur de Jeanne d'Arc"},"cor":{"hist":["1755 : Pascal Paoli crée une République corse indépendante.","1768 : la Corse devient française par le traité de Versailles.","1769 : Napoléon Bonaparte naît à Ajaccio."],"unesco":["Golfe de Porto : calanche de Piana, golfe de Girolata, réserve de Scandola (1983)"],"pers":["Napoléon Bonaparte, empereur des Français","Pascal Paoli, « père de la patrie » corse"],"lang":"Corse (corsu)","plats":"Charcuterie (figatellu, lonzu), brocciu, canistrelli, châtaigne","fetes":"Les polyphonies corses (cantu in paghjella), inscrites au patrimoine immatériel de l'UNESCO (2009)"},"ges":{"hist":["Vers 500 : Clovis est baptisé à Reims, où seront ensuite sacrés les rois de France.","1871-1918 : l'Alsace et la Moselle sont annexées par l'Allemagne ; elles gardent aujourd'hui un droit local.","1916 : la bataille de Verdun, symbole de la Première Guerre mondiale."],"unesco":["Strasbourg, Grande Île et Neustadt (2017)","Places Stanislas, de la Carrière et d'Alliance à Nancy (1983)","Cathédrale Notre-Dame, abbaye Saint-Remi et palais du Tau, Reims (1991)","Coteaux, maisons et caves de Champagne (2015)"],"pers":["Jeanne d'Arc, née à Domrémy (Vosges)","Arthur Rimbaud, poète, né à Charleville","Charles de Gaulle, qui vécut et repose à Colombey-les-Deux-Églises"],"lang":"Alsacien et francique lorrain","plats":"Choucroute, quiche lorraine, madeleines de Commercy, champagne","fetes":"Les marchés de Noël (Strasbourg depuis 1570) et la Saint-Nicolas, le 6 décembre"},"hdf":{"hist":["1916 : la bataille de la Somme, l'une des plus meurtrières de la Première Guerre mondiale.","1940 : à Dunkerque, plus de 300 000 soldats alliés sont évacués vers l'Angleterre.","Pendant près de trois siècles, le bassin minier extrait le charbon ; la dernière mine ferme en 1990."],"unesco":["Beffrois de Belgique et de France (1999)","Bassin minier du Nord-Pas de Calais (2012)","Cathédrale d'Amiens (1981)","Sites funéraires et mémoriels de la Première Guerre mondiale (2023)"],"pers":["Charles de Gaulle, né à Lille","Jean de La Fontaine, fabuliste, né à Château-Thierry","Alexandre Dumas, écrivain, né à Villers-Cotterêts"],"lang":"Picard (ch'ti) et flamand","plats":"Carbonade flamande, welsh, maroilles, frites","fetes":"Le Carnaval de Dunkerque, la Braderie de Lille et les géants du Nord, inscrits au patrimoine immatériel de l'UNESCO (2005)"},"idf":{"hist":["Vers 508 : Clovis fait de Paris sa capitale.","14 juillet 1789 : la prise de la Bastille ouvre la Révolution française.","25 août 1944 : libération de Paris."],"unesco":["Paris, rives de la Seine (1991)","Palais et parc de Versailles (1979)","Palais et parc de Fontainebleau (1981)","Provins, ville de foire médiévale (2001)"],"pers":["Molière, dramaturge, né à Paris","Marie Curie, deux fois prix Nobel, qui travailla à Paris","Louis XIV, qui fit de Versailles le siège du pouvoir"],"lang":"","plats":"Brie de Meaux, macarons, baguette (savoir-faire inscrit au patrimoine immatériel de l'UNESCO en 2022)","fetes":"Le défilé militaire du 14 Juillet sur les Champs-Élysées"},"nor":{"hist":["911 : les Vikings (Normands) reçoivent la Normandie.","1066 : Guillaume le Conquérant, duc de Normandie, devient roi d'Angleterre.","1431 : Jeanne d'Arc est brûlée à Rouen. 6 juin 1944 : débarquement allié sur les plages normandes."],"unesco":["Mont-Saint-Michel et sa baie (1979)","Le Havre, ville reconstruite par Auguste Perret (2005)","Les plages du Débarquement, Normandie, 1944 (2026)"],"pers":["Guillaume le Conquérant, né à Falaise","Claude Monet, peintre, qui vécut à Giverny","Gustave Flaubert, écrivain, né à Rouen"],"lang":"Normand","plats":"Camembert, cidre, calvados, teurgoule","fetes":"Les commémorations du D-Day chaque 6 juin et l'Armada de Rouen"},"naq":{"hist":["Il y a plus de 17 000 ans : les peintures de la grotte de Lascaux (Dordogne).","XIIe siècle : Aliénor d'Aquitaine, reine de France puis d'Angleterre.","10 juin 1944 : massacre d'Oradour-sur-Glane, village martyr conservé en ruines."],"unesco":["Bordeaux, Port de la Lune (2007)","Grottes ornées de la vallée de la Vézère, dont Lascaux (1979)","Juridiction de Saint-Émilion (1999)","Le phare de Cordouan (2021)"],"pers":["Aliénor d'Aquitaine","Michel de Montaigne, philosophe","Montesquieu, penseur de la séparation des pouvoirs"],"lang":"Occitan, basque et poitevin-saintongeais","plats":"Cannelés, huîtres, piment d'Espelette, cognac","fetes":"Les fêtes de Bayonne et le Festival de la bande dessinée d'Angoulême"},"occ":{"hist":["XIIIe siècle : la croisade contre les Albigeois (cathares) ; le Languedoc passe au roi de France.","1666-1681 : Pierre-Paul Riquet construit le canal du Midi, de Toulouse à la Méditerranée.","Aujourd'hui, Toulouse est la capitale européenne de l'aéronautique (Airbus)."],"unesco":["Ville fortifiée de Carcassonne (1997)","Canal du Midi (1996)","Pont du Gard (1985) et Maison Carrée de Nîmes (2023)","Cité épiscopale d'Albi (2010)","Forteresses royales capétiennes du Languedoc (2026)"],"pers":["Jean Jaurès, homme politique, né à Castres","Henri de Toulouse-Lautrec, peintre, né à Albi","Pierre-Paul Riquet, créateur du canal du Midi"],"lang":"Occitan et catalan","plats":"Cassoulet, roquefort, aligot, fougasse","fetes":"Les ferias (Nîmes, Béziers) et la passion du rugby"},"pdl":{"hist":["1598 : Henri IV signe à Nantes l'édit qui accorde la liberté de culte aux protestants.","XVIIIe siècle : Nantes est le premier port français de la traite négrière (Mémorial de l'abolition de l'esclavage).","1793 : les guerres de Vendée opposent royalistes et républicains."],"unesco":["Val de Loire entre Sully-sur-Loire et Chalonnes : Saumur, abbaye de Fontevraud (2000)"],"pers":["Jules Verne, écrivain, né à Nantes","Georges Clemenceau, « le Tigre », né en Vendée"],"lang":"","plats":"Rillettes du Mans, beurre blanc nantais, berlingots, muscadet","fetes":"Les 24 Heures du Mans, course automobile créée en 1923"},"pac":{"hist":["Vers 600 av. J.-C. : des Grecs fondent Marseille (Massalia), la plus ancienne ville de France.","1309-1377 : les papes résident à Avignon.","1792 : les volontaires marseillais font connaître La Marseillaise. 15 août 1944 : débarquement de Provence."],"unesco":["Centre historique d'Avignon : palais des Papes et pont (1995)","Arles, monuments romains et romans (1981)","Théâtre antique et arc de triomphe d'Orange (1981)","Nice, ville de la villégiature d'hiver (2021)"],"pers":["Paul Cézanne, peintre, né à Aix-en-Provence","Marcel Pagnol, écrivain et cinéaste, né à Aubagne","Simone Veil, née à Nice"],"lang":"Provençal (occitan) et niçois","plats":"Bouillabaisse, ratatouille, tapenade, calissons d'Aix","fetes":"Le Festival de Cannes, le Festival d'Avignon et la tradition des santons à Noël"},"Guadeloupe":{"hist":["1635 : la Guadeloupe devient française.","1848 : abolition définitive de l'esclavage, grâce notamment à Victor Schœlcher.","1946 : la Guadeloupe devient un département français."],"unesco":["Réserve de biosphère de l'archipel de la Guadeloupe (programme de l'UNESCO)"],"pers":["Le chevalier de Saint-Georges, musicien et escrimeur","Saint-John Perse, poète, prix Nobel de littérature 1960"],"lang":"Créole guadeloupéen","plats":"Colombo, accras, boudin créole, rhum","fetes":"Le Carnaval et le gwoka, musique inscrite au patrimoine immatériel de l'UNESCO (2014)"},"Martinique":{"hist":["1635 : la Martinique devient française.","1902 : l'éruption de la montagne Pelée détruit la ville de Saint-Pierre.","1946 : la Martinique devient un département français."],"unesco":["Volcans et forêts de la montagne Pelée et des pitons du nord de la Martinique (2023)"],"pers":["Aimé Césaire, poète et homme politique","Frantz Fanon, psychiatre et penseur"],"lang":"Créole martiniquais","plats":"Accras, féroce d'avocat, colombo, rhum agricole","fetes":"Le Carnaval et le Tour des yoles rondes"},"Guyane":{"hist":["1852-1953 : le bagne de Guyane (Saint-Laurent-du-Maroni, îles du Salut).","1946 : la Guyane devient un département français.","1964 : création du Centre spatial guyanais à Kourou."],"unesco":[],"pers":["Félix Éboué, gouverneur, rallié à la France libre dès 1940","Gaston Monnerville, président du Sénat"],"lang":"Créole guyanais, langues amérindiennes et bushinengué","plats":"Bouillon d'awara (à Pâques), couac, blaff","fetes":"Le Carnaval de Guyane et ses Touloulous, l'un des plus longs du monde"},"La Réunion":{"hist":["1663 : début du peuplement de l'île, alors appelée île Bourbon.","20 décembre 1848 : abolition de l'esclavage, fêtée chaque année.","1946 : La Réunion devient un département français."],"unesco":["Pitons, cirques et remparts de l'île de la Réunion (2010)"],"pers":["Roland Garros, aviateur, né à Saint-Denis","Leconte de Lisle, poète"],"lang":"Créole réunionnais","plats":"Cari, rougail saucisse, samoussas, vanille","fetes":"La fête du 20 Décembre et le maloya, musique inscrite au patrimoine immatériel de l'UNESCO (2009)"},"Mayotte":{"hist":["1841 : Mayotte devient française.","1974 et 1976 : les Mahorais choisissent de rester français.","2011 : Mayotte devient le 101e département français."],"unesco":[],"pers":["Zéna M'Déré, figure des « chatouilleuses », militantes pour Mayotte française"],"lang":"Shimaoré et kibushi","plats":"Mataba, brochettes, banane et manioc","fetes":"Le debaa (chants et danses de femmes) et le masque de beauté msindzano"}},PREF={"01":"Bourg-en-Bresse","02":"Laon","03":"Moulins","04":"Digne-les-Bains","05":"Gap","06":"Nice","07":"Privas","08":"Charleville-Mézières","09":"Foix","10":"Troyes","11":"Carcassonne","12":"Rodez","13":"Marseille","14":"Caen","15":"Aurillac","16":"Angoulême","17":"La Rochelle","18":"Bourges","19":"Tulle","21":"Dijon","22":"Saint-Brieuc","23":"Guéret","24":"Périgueux","25":"Besançon","26":"Valence","27":"Évreux","28":"Chartres","29":"Quimper","2A":"Ajaccio","2B":"Bastia","30":"Nîmes","31":"Toulouse","32":"Auch","33":"Bordeaux","34":"Montpellier","35":"Rennes","36":"Châteauroux","37":"Tours","38":"Grenoble","39":"Lons-le-Saunier","40":"Mont-de-Marsan","41":"Blois","42":"Saint-Étienne","43":"Le Puy-en-Velay","44":"Nantes","45":"Orléans","46":"Cahors","47":"Agen","48":"Mende","49":"Angers","50":"Saint-Lô","51":"Châlons-en-Champagne","52":"Chaumont","53":"Laval","54":"Nancy","55":"Bar-le-Duc","56":"Vannes","57":"Metz","58":"Nevers","59":"Lille","60":"Beauvais","61":"Alençon","62":"Arras","63":"Clermont-Ferrand","64":"Pau","65":"Tarbes","66":"Perpignan","67":"Strasbourg","68":"Colmar","69":"Lyon","70":"Vesoul","71":"Mâcon","72":"Le Mans","73":"Chambéry","74":"Annecy","75":"Paris","76":"Rouen","77":"Melun","78":"Versailles","79":"Niort","80":"Amiens","81":"Albi","82":"Montauban","83":"Toulon","84":"Avignon","85":"La Roche-sur-Yon","86":"Poitiers","87":"Limoges","88":"Épinal","89":"Auxerre","90":"Belfort","91":"Évry-Courcouronnes","92":"Nanterre","93":"Bobigny","94":"Créteil","95":"Pontoise","971":"Basse-Terre","972":"Fort-de-France","973":"Cayenne","974":"Saint-Denis","976":"Mamoudzou"};
const RED=(()=>{try{return matchMedia("(prefers-reduced-motion: reduce)").matches;}catch(e){return false;}})();
function css(){if(document.getElementById("gfcss"))return;const T=`
.gf{position:fixed;inset:0;z-index:80;overflow:hidden;color:#1b2433;font-family:var(--body,system-ui)}
.gf .bg{position:absolute;inset:0;background:radial-gradient(120% 70% at 50% 10%,#2f4a72 0%,#182740 55%,#0f1a2e 100%);opacity:0;transition:opacity .35s ease}
.gf.on .bg{opacity:1}
.gf .sc{position:absolute;inset:0;overflow-y:auto;-webkit-overflow-scrolling:touch}
.gf .top{position:relative;height:min(42vh,380px)}
.gf .x{all:unset;cursor:pointer;position:absolute;left:14px;top:max(12px,env(safe-area-inset-top));z-index:3;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.16);color:#fff;display:grid;place-items:center;font-size:18px;opacity:0;transition:opacity .3s .15s}
.gf.on .x{opacity:1}
.gf .shape{position:fixed;z-index:2;transform-origin:0 0;filter:drop-shadow(0 18px 26px rgba(0,0,0,.45));will-change:transform;pointer-events:none}
.gf .shape path{stroke:#fff;stroke-linejoin:round;vector-effect:non-scaling-stroke;stroke-width:1.5}
.gf .glow{position:absolute;left:50%;top:52%;width:70vw;max-width:420px;aspect-ratio:1;transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,rgba(217,179,91,.35),rgba(217,179,91,0) 65%);opacity:0;transition:opacity .6s .2s}
.gf.on .glow{opacity:1}
.gf .info{position:relative;background:#fbf8f1;border-radius:26px 26px 0 0;min-height:calc(100vh - min(42vh,380px));padding:20px 18px 40px;transform:translateY(105%);transition:transform .5s cubic-bezier(.2,.8,.25,1) .18s;box-shadow:0 -10px 30px rgba(0,0,0,.25)}
.gf.on .info{transform:none}
.gf .info .eye{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#7a6a4f;margin:0}
.gf .info h2{font-family:var(--display,Georgia,serif);font-size:30px;line-height:1.1;margin:4px 0 12px}
.gf .ph{margin:0 0 14px;border-radius:16px;overflow:hidden;background:#e9e3d6}.gf .ph img{display:block;width:100%;max-height:230px;object-fit:cover}
.gf .ph small{display:block;font-size:11px;color:#6b6b6b;padding:6px 10px;line-height:1.35}
.gf .kv{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 14px}
.gf .kv div{background:#fff;border-radius:14px;padding:10px 12px;box-shadow:0 1px 0 rgba(0,0,0,.06)}
.gf .kv div.w{grid-column:1/-1}
.gf .kv span{display:block;font-size:12px;color:#7a6a4f;text-transform:uppercase;letter-spacing:.06em}
.gf .kv b{display:block;font-size:17px;margin-top:2px;line-height:1.3}
.gf .deps{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 16px}
.gf .deps span{background:#fff;border-radius:999px;padding:6px 10px;font-size:14px;box-shadow:0 1px 0 rgba(0,0,0,.06)}
.gf .deps span i{font-style:normal;font-weight:800;color:#7a6a4f;margin-right:4px}
.gf .sec{margin:18px 0 0}.gf .sec h3{font-family:var(--display,Georgia,serif);font-size:21px;margin:0 0 10px;display:flex;align-items:center;gap:8px}
.gf .tl{list-style:none;margin:0;padding:0 0 0 14px;border-left:3px solid #d9b35b}.gf .tl li{position:relative;margin:0 0 10px;font-size:15px;line-height:1.45}
.gf .tl li:before{content:"";position:absolute;left:-21px;top:6px;width:11px;height:11px;border-radius:50%;background:#d9b35b;box-shadow:0 0 0 3px #fbf8f1}
.gf .ul{list-style:none;margin:0;padding:0}.gf .ul li{background:#fff;border-radius:12px;padding:9px 12px;margin:0 0 6px;font-size:15px;line-height:1.4;box-shadow:0 1px 0 rgba(0,0,0,.06)}
.gf .cu{display:grid;gap:8px}.gf .cu div{background:#fff;border-radius:14px;padding:10px 12px;box-shadow:0 1px 0 rgba(0,0,0,.06)}.gf .cu span{display:block;font-size:12px;color:#7a6a4f;text-transform:uppercase;letter-spacing:.06em}.gf .cu b{display:block;font-weight:600;font-size:15px;line-height:1.4;margin-top:2px}
.gf .deps button{all:unset;cursor:pointer;background:#fff;border-radius:12px;padding:7px 10px;font-size:14px;box-shadow:0 1px 0 rgba(0,0,0,.06);line-height:1.3}
.gf .deps button i{font-style:normal;font-weight:800;color:#7a6a4f;margin-right:4px}.gf .deps button small{display:block;font-size:12px;color:#6b6b6b}
.gf .deps button.on{background:#1b2433;color:#fff}.gf .deps button.on i,.gf .deps button.on small{color:#d9b35b}
.gf .shape.tap{pointer-events:auto}.gf .shape.tap path{cursor:pointer;transition:fill .25s}.gf .shape path.on{fill:#d9b35b!important}
.gf .tip{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);z-index:3;background:rgba(255,255,255,.95);color:#1b2433;border-radius:999px;padding:7px 14px;font-size:14px;font-weight:700;white-space:nowrap;box-shadow:0 6px 16px rgba(0,0,0,.3);opacity:0;transition:opacity .2s;max-width:92vw;overflow:hidden;text-overflow:ellipsis}
.gf .tip.on{opacity:1}
.gf .row{display:flex;gap:10px}.gf .row button{all:unset;cursor:pointer;flex:1;text-align:center;border-radius:14px;padding:12px;font-weight:800;font-size:15px}
.gf .row .a{background:#1b2433;color:#fff}.gf .row .b{background:#e9e3d6;color:#1b2433}
@media (prefers-reduced-motion:reduce){.gf *{transition:none!important}}
`;document.head.insertAdjacentHTML("beforeend","<style id=\"gfcss\">"+T+"\n"+
  T.split("\n").filter(l=>/^\.gf \.(info |ph|kv|deps|sec|tl|ul|cu)/.test(l)).map(l=>l.replace(/\.gf \.info /g,".gfi ").replace(/\.gf \./g,".gfi .")).join("\n")+
  `\n.gfi{background:#fbf8f1;color:#1b2433;border-radius:14px;padding:16px;margin:-4px}.gfi .eye{font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:#7a6a4f;margin:0}.gfi h2{font-family:var(--display,Georgia,serif);font-size:30px;line-height:1.1;margin:4px 0 12px;color:#1b2433}
.gfi .row{display:flex;gap:10px}.gfi .row button{all:unset;cursor:pointer;flex:1;text-align:center;border-radius:14px;padding:12px;font-weight:800;font-size:15px}.gfi .row .a{background:#1b2433;color:#fff}.gfi .row .b{background:#e9e3d6;color:#1b2433}
#map.gfmap{position:relative}
@media (min-width:1024px){
 .focus .inner:has(#map) > .fbar{position:sticky;top:0;z-index:5;background:var(--tab2,#2c6f8e);margin-top:-10px;padding-top:10px;padding-bottom:10px;box-shadow:0 6px 14px rgba(0,0,0,.18)}
 .focus .inner:has(#map) > .card:has(#map){position:sticky;top:76px;align-self:start;z-index:3;grid-row:2 / span 30}
 .focus .inner.gfquiz > .card:not(:has(#map)):not(#minfo){display:none}}#map .gfshape{display:block;width:100%;transform-origin:0 0}#map .gfshape path{stroke:#fff;stroke-width:1.2;vector-effect:non-scaling-stroke;cursor:pointer;transition:fill .25s}#map .gfshape path.on{fill:#d9b35b!important}
#map .gfback{position:absolute;left:8px;top:8px;z-index:2;border:0;border-radius:999px;background:#1b2433;color:#fff;font-weight:700;padding:8px 14px;cursor:pointer;font-size:14px}
#map .gftip{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);background:#1b2433;color:#fff;border-radius:999px;padding:7px 14px;font-size:14px;font-weight:700;white-space:nowrap;opacity:0;transition:opacity .2s;pointer-events:none}#map .gftip.on{opacity:1}
</style>`);}

/* Contenu d'une région (données de l'appli) */
function infoMetro(k){const r=REGIONS.find(x=>x.k===k);if(!r)return null;
  let sup="",rank="";try{const s=SUPER[k];sup=km2(s);const rk=Object.values(SUPER).sort((a,b)=>b-a).indexOf(s)+1;
    rank=`${(s/METRO_KM2*100).toFixed(1).replace(".",",")} % de la métropole · ${rk===1?"la plus vaste région":rk===13?"la plus petite région":rk+"e région par la taille"}`;}catch(e){}
  const deps=r.d.map(id=>{const d=DEPTS.find(x=>x.id===id);return [id,d?d.n:id,PREF[id]||""];});
  const ph=r.photo&&PHOTOS[r.photo];
  return {eye:"Région de France métropolitaine",nom:r.nom,col:r.col,ph,
    key:k,kv:[["Chef-lieu",r.chef],["Superficie",sup],["Taille",rank,1],["Emblème",r.emb,1]],deps,say:`${r.nom}. Chef-lieu : ${r.chef}. ${r.d.length} départements.`};}
function infoDrom(name){let x=null;try{x=DROM.find(d=>d[0]===name);}catch(e){}if(!x)return null;
  let ph=null;try{const d=Object.values(window.GDF_DROMPH||{}).find(d=>d.n===name);ph=d&&PHOTOS[d.k];}catch(e){}
  const code={"Guadeloupe":"971","Martinique":"972","Guyane":"973","La Réunion":"974","Mayotte":"976"}[name];
  return {eye:"Département et région d'outre-mer",nom:x[0],ph,kv:[["Chef-lieu",x[1]],["Superficie",(typeof km2==="function"?km2(x[4]):x[4]+" km²")],["Situation",x[2],1],["Emblème",x[3],1]],key:name,deps:code?[[code,x[0],PREF[code]||""]]:[],say:`${x[0]}. Chef-lieu : ${x[1]}.`};}

function infoInner(info){return `<p class="eye">${E(info.eye)}</p><h2>${E(info.nom)}</h2>
   ${info.ph?`<figure class="ph" style="margin:0 0 14px"><img src="${info.ph.src}" alt="${E(info.ph.cap)}"><small>${E(info.ph.cap)}</small></figure>`:""}
   <div class="kv">${info.kv.filter(k=>k[1]).map(([a,b,w])=>`<div class="${w?"w":""}"><span>${E(a)}</span><b>${E(b)}</b></div>`).join("")}</div>
   ${info.deps.length?`<p class="eye">${info.deps.length>1?info.deps.length+" départements · touchez-en un":"Département"}</p><div class="deps">${info.deps.map(([id,n,p])=>`<button data-d="${E(id)}"><i>${E(id)}</i>${E(n)}${p?`<small>Préfecture : ${E(p)}</small>`:""}</button>`).join("")}</div>`:""}
   ${(()=>{const X=INFO[info.key];if(!X)return "";const li=a=>a.map(t=>`<li>${E(t)}</li>`).join("");
     return `${X.hist&&X.hist.length?`<div class="sec"><h3>📜 Repères d'histoire</h3><ul class="tl">${li(X.hist)}</ul></div>`:""}
     ${X.unesco&&X.unesco.length?`<div class="sec"><h3>🏛️ Patrimoine mondial de l'UNESCO</h3><ul class="ul">${li(X.unesco)}</ul></div>`:""}
     ${X.pers&&X.pers.length?`<div class="sec"><h3>⭐ Personnalités</h3><ul class="ul">${li(X.pers)}</ul></div>`:""}
     <div class="sec"><h3>🎭 Culture et traditions</h3><div class="cu">${[["Langue régionale",X.lang],["Spécialités",X.plats],["Fêtes et traditions",X.fetes]].filter(x=>x[1]).map(([a,b])=>`<div><span>${a}</span><b>${E(b)}</b></div>`).join("")}</div></div>`;})()}
   <div style="height:18px"></div>
`;}
/* Ouvre la fiche : srcEl = élément SVG (g ou path) de la région touchée, fill = couleur */
window.gdfFiche=function(info,srcEl,fill,depShapes){if(!info)return;css();try{speechSynthesis.cancel();}catch(e){}
  document.querySelectorAll(".gf").forEach(x=>x.remove());
  const svg0=srcEl&&srcEl.ownerSVGElement;let bb=null,sr=null;try{bb=srcEl.getBBox();sr=srcEl.getBoundingClientRect();}catch(e){}
  const paths=srcEl?(srcEl.tagName.toLowerCase()==="path"?[srcEl]:[...srcEl.querySelectorAll("path")]):[];
  const col=fill||info.col||"#d9b35b";
  const root=document.createElement("div");root.className="gf";root.setAttribute("role","dialog");root.setAttribute("aria-label",info.nom);
  root.innerHTML=`<div class="bg"></div><div class="sc"><div class="top"><button class="x" aria-label="Revenir à la carte">✕</button><div class="glow"></div><div class="tip"></div></div>
   <div class="info">${infoInner(info)}
   <div class="row"><button class="b" data-a="say">🔊 Écouter</button><button class="a" data-a="back">Revenir à la carte</button></div></div></div>`;
  document.body.appendChild(root);
  let shape=null;
  if(bb&&sr&&paths.length&&sr.width>0){const pad=Math.max(bb.width,bb.height)*0.02;
    shape=document.createElementNS("http://www.w3.org/2000/svg","svg");shape.setAttribute("class","shape");
    shape.setAttribute("viewBox",`${bb.x-pad} ${bb.y-pad} ${bb.width+2*pad} ${bb.height+2*pad}`);
    const list=depShapes&&depShapes.length?depShapes:paths.map(p=>{const t=p.querySelector&&p.querySelector("title"),m=t&&t.textContent.match(/\(([^)]+)\)\s*$/);return {id:m?m[1]:(info.deps.length===1?info.deps[0][0]:""),d:p.getAttribute("d")};});
    list.forEach(p=>{const c=document.createElementNS("http://www.w3.org/2000/svg","path");c.setAttribute("d",p.d);c.setAttribute("fill",col);if(p.id)c.dataset.d=p.id;shape.appendChild(c);});
    root.appendChild(shape);
    const ratio=(bb.width+2*pad)/(bb.height+2*pad);
    const top=root.querySelector(".top").getBoundingClientRect();
    const mh=top.height*0.78,mw=Math.min(innerWidth*0.86,560);let tw=mw,th=tw/ratio;if(th>mh){th=mh;tw=th*ratio;}
    const tx=(innerWidth-tw)/2,ty=top.top+(top.height-th)/2+10;
    const sw=sr.width,sh=sr.height;
    Object.assign(shape.style,{left:tx+"px",top:ty+"px",width:tw+"px",height:th+"px"});
    const from=`translate(${sr.left-tx}px,${sr.top-ty}px) scale(${sw/tw},${sh/th})`;
    shape._from=from;shape._t=[tx,ty];
    if(!RED){shape.style.transform=from;shape.getBoundingClientRect();
      shape.animate([{transform:from,filter:"drop-shadow(0 0 0 rgba(0,0,0,0))"},
                     {transform:`translate(${sr.left-tx}px,${sr.top-ty-14}px) scale(${sw/tw*1.08},${sh/th*1.08})`,offset:.22,filter:"drop-shadow(0 12px 16px rgba(0,0,0,.4))"},
                     {transform:"none",filter:"drop-shadow(0 18px 26px rgba(0,0,0,.45))"}],{duration:720,easing:"cubic-bezier(.3,.7,.2,1)",fill:"forwards"});}
    else shape.style.transform="none";
    /* la forme suit le défilement de la fiche */
    const sc=root.querySelector(".sc");sc.addEventListener("scroll",()=>{shape.style.top=(ty-sc.scrollTop)+"px";},{passive:true});}
  requestAnimationFrame(()=>root.classList.add("on"));
  const tip=root.querySelector(".tip");let tt=0;
  const pick=id=>{const d=info.deps.find(x=>x[0]===id);if(!d)return;
    root.querySelectorAll(".deps button").forEach(b=>b.classList.toggle("on",b.dataset.d===id));
    if(shape)shape.querySelectorAll("path").forEach(p=>p.classList.toggle("on",p.dataset.d===id));
    tip.textContent=`${d[1]} (${d[0]})${d[2]?" · préfecture : "+d[2]:""}`;tip.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>tip.classList.remove("on"),3500);
    try{navigator.vibrate&&navigator.vibrate(6);}catch(e){}};
  root.querySelectorAll(".deps button").forEach(b=>b.onclick=()=>{pick(b.dataset.d);const sc=root.querySelector(".sc");if(sc&&sc.scrollTop>40)sc.scrollTo({top:0,behavior:"smooth"});});
  if(shape&&info.deps.length>1){setTimeout(()=>shape.classList.add("tap"),RED?0:750);shape.addEventListener("click",e=>{const p=e.target.closest&&e.target.closest("path");if(p&&p.dataset.d)pick(p.dataset.d);});}
  try{navigator.vibrate&&navigator.vibrate(10);}catch(e){}
  const close=()=>{try{speechSynthesis.cancel();}catch(e){}root.classList.remove("on");
    if(shape&&!RED&&shape._from){const sc=root.querySelector(".sc");if(sc)sc.scrollTop=0;shape.style.top=shape._t[1]+"px";
      shape.animate([{transform:"none",opacity:1},{transform:shape._from,opacity:.9}],{duration:420,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});}
    setTimeout(()=>root.remove(),RED?0:430);};
  root.querySelector(".x").onclick=close;root.querySelector('[data-a="back"]').onclick=close;
  root.querySelector('[data-a="say"]').onclick=()=>{try{if(typeof speak==="function")speak(info.say);}catch(e){}};
  root._close=close;};

/* Écran large (≥ 1024 px) : la région remplace la carte dans son cadre, et sa fiche s'affiche à droite, sans changer de page */
const WIDE=()=>{try{return matchMedia("(min-width:1024px)").matches;}catch(e){return false;}};
const INTRO=`<p class="eyebrow">13 régions en métropole</p><p style="margin:0">Touchez une région pour voir son chef-lieu, ses départements et son emblème.</p>`;
window.gdfInlineBack=function(quick){const m=document.getElementById("map");if(!m||!m.classList.contains("gfmap"))return;
  const sh=m.querySelector(".gfshape"),fin=()=>{m.querySelectorAll(".gfshape,.gfback,.gftip").forEach(x=>x.remove());const s0=m.querySelector("svg");if(s0)s0.style.display="";m.classList.remove("gfmap");
    document.querySelectorAll("#map g[data-r]").forEach(g=>g.classList.remove("sel"));const mi=document.getElementById("minfo");if(mi)mi.innerHTML=INTRO;};
  if(!quick&&sh&&sh._from&&!RED){sh.animate([{transform:"none"},{transform:sh._from}],{duration:380,easing:"cubic-bezier(.4,0,.2,1)",fill:"forwards"});setTimeout(fin,370);}else fin();};
function inline(info,g,col){const m=document.getElementById("map"),svg0=m&&m.querySelector("svg"),mi=document.getElementById("minfo");if(!m||!svg0||!mi)return false;
  css();gdfInlineBack(true);
  const bb=g.getBBox(),sr=g.getBoundingClientRect(),mr=m.getBoundingClientRect(),W=mr.width,H=mr.height,pad=Math.max(bb.width,bb.height)*.04;
  const vw=bb.width+2*pad,vh=bb.height+2*pad,sc=Math.min(W/vw,H/vh),cw=vw*sc,ch=vh*sc,cx=(W-cw)/2,cy=(H-ch)/2;
  const sh=document.createElementNS("http://www.w3.org/2000/svg","svg");sh.setAttribute("class","gfshape");sh.setAttribute("viewBox",`${bb.x-pad} ${bb.y-pad} ${vw} ${vh}`);sh.style.height=H+"px";
  [...g.querySelectorAll("path")].forEach(p=>{const t=p.querySelector("title"),mm=t&&t.textContent.match(/\(([^)]+)\)\s*$/);const c=document.createElementNS("http://www.w3.org/2000/svg","path");
    c.setAttribute("d",p.getAttribute("d"));c.setAttribute("fill",col);if(mm)c.dataset.d=mm[1];sh.appendChild(c);});
  m.classList.add("gfmap");svg0.style.display="none";m.appendChild(sh);
  m.insertAdjacentHTML("beforeend",`<button class="gfback">← Toute la carte</button><div class="gftip"></div>`);
  sh.style.transformOrigin=`${cx}px ${cy}px`;
  sh._from=`translate(${sr.left-mr.left-cx}px,${sr.top-mr.top-cy}px) scale(${sr.width/cw})`;
  if(!RED)sh.animate([{transform:sh._from},{transform:"none"}],{duration:650,easing:"cubic-bezier(.3,.7,.2,1)"});
  mi.innerHTML=`<div class="gfi">${infoInner(info)}<div class="row"><button class="b" data-a="say">🔊 Écouter</button><button class="a" data-a="back">← Toute la carte</button></div></div>`;
  const tip=m.querySelector(".gftip");let tt=0;
  const pick=id=>{const d=info.deps.find(x=>x[0]===id);if(!d)return;mi.querySelectorAll(".deps button").forEach(b=>b.classList.toggle("on",b.dataset.d===id));
    sh.querySelectorAll("path").forEach(p=>p.classList.toggle("on",p.dataset.d===id));
    tip.textContent=`${d[1]} (${d[0]})${d[2]?" · préfecture : "+d[2]:""}`;tip.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>tip.classList.remove("on"),3500);};
  sh.addEventListener("click",e=>{const p=e.target.closest&&e.target.closest("path");if(p&&p.dataset.d)pick(p.dataset.d);});
  mi.querySelectorAll(".deps button").forEach(b=>b.onclick=()=>pick(b.dataset.d));
  m.querySelector(".gfback").onclick=()=>gdfInlineBack();mi.querySelector('[data-a="back"]').onclick=()=>gdfInlineBack();
  mi.querySelector('[data-a="say"]').onclick=()=>{try{if(typeof speak==="function")speak(info.say);}catch(e){}};
  return true;}
window.gdfFicheMetro=infoMetro;window.gdfFicheDrom=infoDrom;

/* 1) « Carte de France et régions » : toucher une région ouvre la fiche (le quiz des régions reste inchangé) */
const sr0=showRegion;showRegion=function(r){sr0.apply(this,arguments);try{
  const g=document.querySelector(`#map g[data-r="${r.k}"]`);if(WIDE()&&inline(infoMetro(r.k),g,r.col))return;gdfFiche(infoMetro(r.k),g,r.col);}catch(e){}};

/* Quiz des régions : on peut le quitter à tout moment (le bouton du haut devient « Quitter le quiz ») */
const oc0=openCarte;openCarte=function(){const r=oc0.apply(this,arguments);try{css();const mq=document.getElementById("mq"),mi=document.getElementById("minfo");if(!mq||!mi)return r;
  const sync=()=>{mq.textContent=MAPQ?"Quitter le quiz":"Quiz des régions";const In=mi.closest(".inner");if(In){const was=In.classList.contains("gfquiz");In.classList.toggle("gfquiz",!!MAPQ);if(MAPQ&&!was&&WIDE()){const f=In.closest(".focus");if(f)f.scrollTo({top:0,behavior:"smooth"});}}};
  mq.onclick=()=>{try{gdfInlineBack(true);}catch(e){}if(MAPQ){MAPQ=null;const l=document.getElementById("labels");if(l)l.style.display="";document.querySelectorAll("#map g[data-r]").forEach(g=>g.classList.remove("sel"));
      mi.innerHTML=`<p class="eyebrow">13 régions en métropole</p><p style="margin:0">Touchez une région pour voir son chef-lieu, ses départements et son emblème.</p>`;sync();}
    else{startMapQ();sync();}};
  new MutationObserver(sync).observe(mi,{childList:true});}catch(e){}return r;};
/* Quiz des régions : en cas d'erreur, on explique la région qu'on vient de toucher */
const am0=answerMapQ;answerMapQ=function(r){const q=MAPQ&&MAPQ.order[MAPQ.i];const out=am0.apply(this,arguments);try{
  if(q&&r&&r.k!==q.k){const b=document.getElementById("mqn");if(b)b.insertAdjacentHTML("beforebegin",`<p class="small" style="margin:0 0 10px;padding:10px 12px;border-radius:12px;background:var(--bad-bg,#fbeeee)">Vous avez touché la région <b>${E(r.nom)}</b> : son chef-lieu est <b>${E(r.chef)}</b>. Emblème : ${E(r.emb)}.</p>`);}}catch(e){}return out;};
/* fermer la carte ferme aussi la fiche */
const cf0=closeFocus;closeFocus=function(){document.querySelectorAll(".gf").forEach(x=>x.remove());return cf0.apply(this,arguments);};
}catch(e){}})();
