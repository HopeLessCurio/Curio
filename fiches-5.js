/* Curio — fiches, lot 5 : Arts, Idées, Vivant. */
(function () {
  "use strict";

  function r1(n) { return Math.round(n * 10) / 10; }

  /* ---------- Les trois ordres grecs ---------- */
  var ORDRES = (function () {
    var s = '<rect x="18" y="206" width="324" height="8" class="pl"/>';
    function flutes(xs, y1, y2) { return xs.map(function (x) { return '<line x1="' + x + '" y1="' + y1 + '" x2="' + x + '" y2="' + y2 + '" class="m"/>'; }).join(''); }
    function leaf(x, yb, h, w) { return '<path d="M' + (x - w) + ' ' + yb + 'Q' + (x - w - 1) + ' ' + (yb - h * 0.7) + ' ' + x + ' ' + (yb - h) + 'Q' + (x + w + 1) + ' ' + (yb - h * 0.7) + ' ' + (x + w) + ' ' + yb + 'Z" class="a fs"/>'; }
    /* dorique */
    s += '<rect x="50" y="92" width="40" height="114" class="pl"/>' + flutes([58, 66, 74, 82], 96, 202);
    s += '<path d="M50 92C46 88 42 84 41 80H99C98 84 94 88 90 92Z" class="pl"/><rect x="38" y="70" width="64" height="10" class="pl"/>';
    /* ionique */
    s += '<rect x="154" y="199" width="52" height="7" class="pl"/><rect x="159" y="193" width="42" height="6" rx="3" class="pl"/>';
    s += '<rect x="164" y="94" width="32" height="99" class="pl"/>' + flutes([170, 177, 184, 191], 98, 189);
    s += '<rect x="162" y="86" width="36" height="8" class="pl"/><rect x="150" y="78" width="60" height="8" class="pl"/>';
    [150, 210].forEach(function (x) { s += '<circle cx="' + x + '" cy="90" r="11" class="pl"/><circle cx="' + x + '" cy="90" r="6" class="k"/><circle cx="' + x + '" cy="90" r="2" class="fk"/>'; });
    s += '<rect x="150" y="72" width="60" height="6" class="pl"/>';
    /* corinthien */
    s += '<rect x="264" y="199" width="52" height="7" class="pl"/><rect x="269" y="193" width="42" height="6" rx="3" class="pl"/>';
    s += '<rect x="275" y="100" width="30" height="93" class="pl"/>' + flutes([281, 287, 293, 299], 104, 189);
    s += '<path d="M275 100C273 88 271 76 268 64H312C309 76 307 88 305 100Z" class="pl"/>';
    [273, 284, 296, 307].forEach(function (x) { s += leaf(x, 88, 20, 6); });
    [279, 290, 301].forEach(function (x) { s += leaf(x, 100, 20, 7); });
    s += '<circle cx="268" cy="63" r="4" class="k"/><circle cx="312" cy="63" r="4" class="k"/><path d="M262 54H318L314 61H266Z" class="pl"/>';
    [[70, "dorique", "sobre, sans base"], [180, "ionique", "volutes"], [290, "corinthien", "feuilles d’acanthe"]].forEach(function (o) {
      s += '<text x="' + o[0] + '" y="232" text-anchor="middle" class="tb">' + o[1] + '</text><text x="' + o[0] + '" y="246" text-anchor="middle" class="ts tm">' + o[2] + '</text>';
    });
    return s;
  })();

  /* ---------- Plan d'un orchestre ---------- */
  var ORCH = (function () {
    var cx = 180, cy = 226, s = '';
    function P(r, a) { var t = a * Math.PI / 180; return r1(cx + r * Math.cos(t)) + ' ' + r1(cy - r * Math.sin(t)); }
    function sec(r1_, r2, a1, a2, cls, label, lc) {
      var d = 'M' + P(r2, a1) + 'A' + r2 + ' ' + r2 + ' 0 0 0 ' + P(r2, a2) + 'L' + P(r1_, a2) + 'A' + r1_ + ' ' + r1_ + ' 0 0 1 ' + P(r1_, a1) + 'Z';
      var m = P((r1_ + r2) / 2, (a1 + a2) / 2).split(' ');
      var L = label.split('|'), y0 = +m[1] + 4 - (L.length - 1) * 6.5;
      return '<path d="' + d + '" class="' + cls + '"/><text x="' + m[0] + '" y="' + r1(y0) + '" text-anchor="middle" class="ts ' + (lc || '') + '">' +
        L.map(function (t, i) { return '<tspan x="' + m[0] + '"' + (i ? ' dy="13"' : '') + '>' + t + '</tspan>'; }).join('') + '</text>';
    }
    s += sec(181, 212, 52, 128, 'rk', 'percussions', 'tm');
    s += sec(141, 176, 28, 152, 'nb', 'cuivres', 'tb');
    s += sec(100, 137, 48, 132, 'pl', 'bois', 'tb');
    s += sec(100, 137, 140, 178, 'pl', 'harpe', 'tm');
    s += sec(100, 137, 2, 42, 'a fs', 'contre-|basses', 'ta');
    s += sec(30, 96, 134, 178, 'a fs', 'violons|I', 'ta tb');
    s += sec(30, 96, 94, 134, 'a fs', 'violons|II', 'ta tb');
    s += sec(30, 96, 58, 94, 'a fs', 'altos', 'ta tb');
    s += sec(30, 96, 2, 58, 'a fs', 'violon-|celles', 'ta tb');
    s += '<circle cx="180" cy="' + (cy - 6) + '" r="6" class="fk"/><text x="180" y="' + (cy + 18) + '" text-anchor="middle" class="ts tb">chef</text>';
    return s;
  })();

  /* ---------- Dilemme du tramway ---------- */
  var TRAM = (function () {
    function fig(x, yb) {
      return '<circle cx="' + x + '" cy="' + (yb - 22) + '" r="4.5" class="fk"/><path d="M' + x + ' ' + (yb - 17) + 'V' + (yb - 7) + 'M' + (x - 5) + ' ' + (yb - 13) + 'H' + (x + 5) + 'M' + (x - 4) + ' ' + yb + 'L' + x + ' ' + (yb - 7) + 'L' + (x + 4) + ' ' + yb + '" class="k"/>';
    }
    var s = '<path d="M10 150H350M10 156H350" class="k"/><path d="M150 150L350 70M164 156L350 81.6" class="k"/>';
    s += '<rect x="30" y="118" width="64" height="30" rx="5" class="a fs"/><rect x="38" y="124" width="14" height="10" class="fb"/><rect x="58" y="124" width="14" height="10" class="fb"/><rect x="78" y="124" width="10" height="10" class="fb"/>';
    s += '<circle cx="44" cy="150" r="5" class="fk"/><circle cx="80" cy="150" r="5" class="fk"/>';
    s += '<path d="M12 124H24M8 132H22M12 140H24" class="m"/><path d="M100 108H128" class="a"/><path d="M134 108L126 104V112Z" class="fa"/>';
    [252, 270, 288, 306, 324].forEach(function (x) { s += fig(x, 149); });
    s += fig(300, 89);
    s += '<path d="M140 196L156 174" class="k" style="stroke-width:3"/><circle cx="157" cy="172" r="4.5" class="fa"/><rect x="130" y="194" width="22" height="6" class="pl"/>';
    s += '<text x="288" y="176" text-anchor="middle" class="tb">5 personnes</text><text x="300" y="52" text-anchor="middle" class="tb">1 personne</text>';
    s += '<text x="141" y="216" text-anchor="middle" class="ts tm">l’aiguillage : toi</text><text x="62" y="108" text-anchor="middle" class="ts ta tb">tramway fou</text>';
    return s;
  })();

  /* ---------- Double hélice ---------- */
  var HELICE = (function () {
    var cy = 100, A = 56, x0 = 24, per = 156, s = '', p1 = [], p2 = [];
    function y(x, ph) { return cy + ph * A * Math.sin(2 * Math.PI * (x - x0) / per); }
    for (var x = x0 + 6; x <= 336; x += 12) {
      var a = y(x, 1), b = y(x, -1), m = (a + b) / 2;
      if (Math.abs(a - b) < 6) continue;
      s += '<line x1="' + x + '" y1="' + r1(a) + '" x2="' + x + '" y2="' + r1(m) + '" class="a"/><line x1="' + x + '" y1="' + r1(m) + '" x2="' + x + '" y2="' + r1(b) + '" class="m" style="opacity:1;stroke-width:2"/>';
    }
    for (var t = x0; t <= 336; t += 3) { p1.push(t + ',' + r1(y(t, 1))); p2.push(t + ',' + r1(y(t, -1))); }
    s += '<path d="M' + p2.join('L') + '" class="k ln"/><path d="M' + p1.join('L') + '" class="a ln"/>';
    s += '<text x="180" y="196" text-anchor="middle" class="ts tm">Chaque barreau est une paire de bases : A avec T, G avec C</text>';
    return s;
  })();

  /* ---------- Cellule eucaryote ---------- */
  var CELL = (function () {
    var s = '<ellipse cx="180" cy="116" rx="158" ry="98" class="a fs"/>';
    s += '<path d="M188 84q9 7 0 14q-9 7 0 14q9 7 0 14q-9 7 0 14" class="m"/><path d="M198 92q8 6 0 12q-8 6 0 12q8 6 0 12" class="m"/>';
    s += '<circle cx="138" cy="116" r="42" class="pl"/><circle cx="148" cy="106" r="11" class="fm"/><text x="138" y="146" text-anchor="middle" class="ts tb">noyau</text>';
    [[262, 78, -15], [252, 160, 20]].forEach(function (m) {
      s += '<g transform="rotate(' + m[2] + ' ' + m[0] + ' ' + m[1] + ')"><ellipse cx="' + m[0] + '" cy="' + m[1] + '" rx="27" ry="12" class="pl"/><path d="M' + (m[0] - 21) + ' ' + m[1] + 'l6 -7l6 14l6 -14l6 14l6 -14l6 14l6 -7" class="m" style="opacity:1"/></g>';
    });
    s += '<text x="262" y="58" text-anchor="middle" class="ts tb">mitochondrie</text>';
    [[218, 130], [226, 140], [232, 126], [300, 112], [310, 122], [296, 126], [318, 110], [88, 62], [98, 56], [210, 60], [70, 150], [80, 168]].forEach(function (d) { s += '<circle cx="' + d[0] + '" cy="' + d[1] + '" r="2" class="fk"/>'; });
    s += '<text x="290" y="146" text-anchor="middle" class="ts tm">ribosomes</text>';
    s += '<text x="208" y="102" class="ts tm it">réticulum</text>';
    s += '<path d="M54 196L64 184" class="m"/><text x="52" y="210" text-anchor="middle" class="ts tm">membrane</text>';
    s += '<text x="214" y="192" text-anchor="middle" class="ts tm it">cytoplasme</text>';
    return s;
  })();

  /* ---------- Composition abstraite (originale) ---------- */
  var ABSTRAIT = '<circle cx="118" cy="108" r="64" class="a fs"/><circle cx="118" cy="108" r="22" class="fa"/>' +
    '<rect x="212" y="40" width="92" height="54" class="fk" transform="rotate(12 258 67)"/>' +
    '<path d="M214 204H334L292 122Z" class="fm" style="opacity:.55"/>' +
    '<path d="M28 206L252 26" class="k" style="stroke-width:3"/><path d="M58 28L342 214" class="m"/><path d="M40 60H150" class="k"/>' +
    '<path d="M36 206A42 42 0 0 1 120 206Z" class="pl"/><rect x="300" y="150" width="26" height="26" class="a"/>' +
    '<circle cx="196" cy="150" r="3.5" class="fk"/><circle cx="210" cy="164" r="3.5" class="fk"/><circle cx="224" cy="178" r="3.5" class="fk"/>';

  window.FICHES = (window.FICHES || []).concat([
    /* =============== ARTS =============== */
    {
      id: "joconde", th: "arts", t: "La Joconde",
      hook: "Elle mesure à peine 77 cm de haut, et pourtant des millions de visiteurs se pressent chaque année devant elle au Louvre. Pourquoi la Joconde est-elle si célèbre ?",
      cover: { k: "wimg", t: "La Joconde", cap: "Léonard de Vinci, La Joconde (vers 1503-1519)" },
      s: [
        { h: "Qui est-elle ?", x: "Selon l’historien de l’art Giorgio Vasari, le modèle est **Lisa Gherardini**, épouse du marchand florentin Francesco del Giocondo : d’où le nom de *Joconde*. Léonard de Vinci commence le portrait vers **1503** et le retouche pendant des années, jusqu’à sa mort en France, en 1519.", v: { k: "table", head: ["Œuvre", "La Joconde"], rows: [["Artiste", "Léonard de Vinci"], ["Date", "vers 1503–1519"], ["Technique", "huile sur panneau de peuplier"], ["Dimensions", "77 × 53 cm"], ["Lieu", "musée du Louvre, Paris"]] } },
        { h: "Le sfumato", x: "Léonard estompe les contours grâce à des couches de peinture très fines et translucides, les **glacis** : c’est le **sfumato**, « enfumé » en italien. Les coins de la bouche et des yeux restent flous, ce qui rend l’expression changeante. Au fond, le paysage bleuit au loin : c’est la perspective atmosphérique.", v: { k: "compare", a: { t: "Contours nets", i: ["Des lignes bien tracées", "Une expression figée"] }, b: { t: "Sfumato", i: ["Des passages fondus, sans trait", "Une expression ambiguë, presque vivante"] } } },
        { h: "Le vol de 1911", x: "Le **21 août 1911**, Vincenzo **Peruggia**, un vitrier italien qui avait travaillé au Louvre, décroche le tableau et repart avec. L’enquête piétine pendant plus de deux ans. Peruggia est arrêté à Florence en **décembre 1913**, en tentant de le vendre. Le tableau revient au Louvre en janvier 1914.", v: { k: "timeline", ev: [["21 août 1911", "Le tableau disparaît du Louvre"], ["Septembre 1911", "Apollinaire brièvement emprisonné, Picasso interrogé"], ["Décembre 1913", "Peruggia arrêté à Florence"], ["Janvier 1914", "Retour au Louvre"]] } },
        { h: "Pourquoi si célèbre ?", x: "Sa maîtrise technique fascine les peintres depuis la Renaissance. Mais sa célébrité mondiale doit beaucoup au vol de 1911, qui fait la une des journaux, puis aux innombrables reprises et parodies, comme la Joconde à moustache de Marcel Duchamp (1919).", v: { k: "table", head: ["Ingrédient", "Effet"], rows: [["Le génie de Léonard", "l’admiration des artistes depuis 500 ans"], ["Le vol de 1911", "une affaire suivie dans le monde entier"], ["Les reprises et parodies", "une image connue de tous"], ["Le Louvre", "le musée le plus visité au monde"]] } }
      ],
      deep: [
        "Léonard emporte le tableau en France en 1516, à l’invitation de François Iᵉʳ, qui l’acquiert. Il passe par Fontainebleau et Versailles avant d’entrer au Louvre après la Révolution ; Napoléon l’accroche un temps dans sa chambre, aux Tuileries.",
        "En 1956, le tableau est endommagé à deux reprises, par de l’acide puis par une pierre. Il est depuis protégé derrière une vitre, renforcée au fil des années.",
        "Le musée du Prado, à Madrid, possède une autre version, peinte dans l’atelier de Léonard au même moment, sans doute par un élève. Sa restauration, en 2012, a révélé derrière un fond noir un paysage semblable à celui de l’original."
      ],
      wiki: "La Joconde"
    },
    {
      id: "ordres-grecs", th: "arts", t: "Dorique, ionique, corinthien",
      hook: "Une colonne n’est pas qu’un poteau. Les Grecs ont inventé trois styles, reconnaissables à leur chapiteau, qu’on retrouve 2 500 ans plus tard sur nos monuments.",
      cover: { k: "svg", s: ORDRES, h: 250 },
      s: [
        { h: "Trois ordres", x: "Un **ordre** architectural fixe la forme et les proportions de la colonne, de sa base, de son chapiteau et de ce qu’elle porte. Le plus simple pour les reconnaître est de regarder en haut : un coussin pour le dorique, des **volutes** pour l’ionique, des **feuilles d’acanthe** pour le corinthien.", v: { k: "table", head: ["Ordre", "Chapiteau", "Allure"], rows: [["Dorique", "coussin et plateau, sans décor", "massive, sans base"], ["Ionique", "deux volutes en spirale", "élancée, avec une base"], ["Corinthien", "feuilles d’acanthe", "la plus ornée"]] } },
        { h: "Le Parthénon", x: "Construit sur l’Acropole d’Athènes entre **447 et 432 av. J.-C.**, à l’initiative de Périclès, le Parthénon est dédié à la déesse Athéna. Ses architectes, Ictinos et Callicratès, choisissent l’ordre dorique ; le sculpteur **Phidias** dirige le décor.", v: { k: "wimg", t: "Parthénon" } },
        { h: "Des illusions d’optique", x: "Le Parthénon n’a presque aucune ligne droite. Les colonnes sont légèrement **renflées**, l’entasis, et inclinées vers l’intérieur ; le sol se bombe de quelques centimètres au centre. Selon l’interprétation la plus courante, ces subtilités corrigent des illusions d’optique et rendent l’édifice plus vivant.", v: { k: "compare", a: { t: "Ce qu’on croit voir", i: ["Des colonnes parfaitement droites", "Un sol parfaitement plat"] }, b: { t: "Ce qui est construit", i: ["Des colonnes renflées, inclinées vers l’intérieur", "Un sol bombé de quelques centimètres"] } } },
        { h: "Partout autour de nous", x: "À la Renaissance, puis aux XVIIIᵉ et XIXᵉ siècles, les architectes reprennent les ordres antiques : c’est le **néoclassicisme**. Églises, parlements, banques et musées les adoptent pour évoquer la solidité, la raison… ou la démocratie athénienne.", v: { k: "table", head: ["Monument", "Ordre"], rows: [["Église de la Madeleine, Paris", "corinthien"], ["Palais Bourbon (Assemblée nationale)", "corinthien"], ["British Museum, Londres", "ionique"], ["Lincoln Memorial, Washington", "dorique"]] } }
      ],
      deep: [
        "Selon l’architecte romain Vitruve, le sculpteur Callimaque aurait imaginé le chapiteau corinthien en voyant un panier posé sur une tombe, autour duquel avait poussé une plante d’acanthe.",
        "Les temples grecs n’étaient pas blancs : sculptures et décors étaient peints de couleurs vives, dont il ne reste que des traces. Les Romains ont ajouté deux ordres, le toscan et le composite.",
        "En 1687, pendant un siège vénitien, un boulet fit exploser la poudre que les Ottomans stockaient dans le Parthénon, ruinant une grande partie de l’édifice. Une partie de ses sculptures se trouve aujourd’hui au British Museum, dont la Grèce réclame le retour."
      ],
      wiki: "Ordre architectural"
    },
    {
      id: "gothique", th: "arts", t: "Les cathédrales gothiques",
      hook: "Au XIIᵉ siècle, des bâtisseurs inventent une architecture qui monte toujours plus haut et remplace les murs par de la lumière : l’art gothique.",
      cover: { k: "wimg", t: "Cathédrale Notre-Dame d'Amiens", cap: "Wikipédia · Cathédrale Notre-Dame d’Amiens" },
      s: [
        { h: "Né à Saint-Denis", x: "Vers **1140**, l’abbé **Suger** fait reconstruire le chœur de l’abbatiale de Saint-Denis, près de Paris, avec de grandes verrières : pour lui, la lumière élève l’âme vers Dieu. Le style se diffuse dans toute l’Europe. Le mot « gothique », synonyme de « barbare », sera donné plus tard par ses détracteurs.", v: { k: "timeline", ev: [["Vers 1140", "Chœur de Saint-Denis"], ["1163", "Début de Notre-Dame de Paris"], ["1194", "Reconstruction de Chartres après un incendie"], ["1220", "Début de la cathédrale d’Amiens"], ["1248", "Consécration de la Sainte-Chapelle, à Paris"]] } },
        { h: "Le secret : l’ogive", x: "L’arc brisé et la **voûte sur croisée d’ogives** concentrent le poids de la voûte sur quelques points. À l’extérieur, des **arcs-boutants** retiennent la poussée. Les murs ne portent presque plus rien : on peut les percer d’immenses vitraux.", v: { k: "flow", steps: ["Des arcs croisés, les ogives, portent la voûte", "Le poids descend vers quelques piliers", "Des arcs-boutants extérieurs contrebalancent la poussée", "Les murs, déchargés, s’ouvrent en vitraux"] } },
        { h: "Toujours plus haut", x: "Les villes rivalisent de hauteur. À **Beauvais**, le chœur atteint environ **48 m** sous voûte, un record jamais dépassé… mais une partie de la voûte s’effondre en 1284. Faute d’argent, la nef de Beauvais n’a jamais été construite.", v: { k: "bar", items: [["Beauvais (chœur)", 48, "≈ 48 m"], ["Amiens", 42, "≈ 42 m"], ["Reims", 38, "≈ 38 m"], ["Chartres", 37, "≈ 37 m"], ["Notre-Dame de Paris", 33, "≈ 33 m"]], hl: 0, cap: "Hauteur sous voûte" } },
        { h: "Des livres d’images", x: "Sculptures des portails et vitraux racontent la Bible et la vie des saints à des fidèles qui, pour la plupart, ne savent pas lire. La cathédrale de Chartres conserve une grande partie de ses vitraux du XIIIᵉ siècle, célèbres pour leur « bleu de Chartres ».", v: { k: "table", head: ["Élément", "Rôle"], rows: [["Portails", "sculptures : Jugement dernier, vie du Christ"], ["Vitraux", "scènes de la Bible, des saints, des métiers"], ["Rosaces", "grandes roues de verre coloré"], ["Gargouilles", "évacuer l’eau de pluie loin des murs"]] } }
      ],
      deep: [
        "Le 15 avril 2019, un incendie détruit la charpente et la flèche de Notre-Dame de Paris. Après cinq ans de chantier, la cathédrale rouvre ses portes en décembre 2024.",
        "Une cathédrale gothique pouvait demander des décennies, voire des siècles de travaux. Celle de Cologne, commencée en 1248, n’a été achevée qu’en 1880.",
        "Au XIXᵉ siècle, le roman *Notre-Dame de Paris* de Victor Hugo (1831) ravive l’intérêt pour l’art gothique. L’architecte Viollet-le-Duc restaure de nombreux édifices médiévaux, dont Notre-Dame, à laquelle il ajoute une nouvelle flèche."
      ],
      wiki: "Architecture gothique"
    },
    {
      id: "orchestre", th: "arts", t: "L’orchestre symphonique",
      hook: "Près de cent musiciens, des dizaines d’instruments différents et un seul chef. Comment fonctionne un orchestre symphonique ?",
      cover: { k: "svg", s: ORCH, h: 250, cap: "Une disposition courante des musiciens, vue d’en haut" },
      s: [
        { h: "Quatre familles", x: "Les instruments se regroupent selon la façon dont ils produisent le son : on frotte ou on pince des **cordes**, on souffle dans un tuyau pour les **bois**, on fait vibrer ses lèvres dans une embouchure pour les **cuivres**, on frappe pour les **percussions**.", v: { k: "table", head: ["Famille", "Instruments", "Le son"], rows: [["Cordes", "violon, alto, violoncelle, contrebasse, harpe", "archet ou pincement"], ["Bois", "flûte, hautbois, clarinette, basson", "souffle, souvent sur une anche"], ["Cuivres", "cor, trompette, trombone, tuba", "vibration des lèvres"], ["Percussions", "timbales, grosse caisse, cymbales", "frappe"]] } },
        { h: "Les cordes, cœur de l’orchestre", x: "Les cordes représentent environ **les deux tiers** des musiciens : il en faut beaucoup pour équilibrer la puissance des cuivres. Un grand orchestre compte souvent une soixantaine de cordes, pour une douzaine de bois et à peu près autant de cuivres.", v: { k: "bar", items: [["Cordes", 60, "≈ 60"], ["Bois", 14, "≈ 12 à 16"], ["Cuivres", 12, "≈ 10 à 14"], ["Percussions et harpe", 6, "≈ 4 à 8"]], hl: 0, cap: "Musiciens d’un grand orchestre symphonique (ordres de grandeur)" } },
        { h: "Le la du hautbois", x: "Avant de jouer, l’orchestre s’accorde sur le **la** donné par le hautbois, dont le son perçant s’entend bien. La norme internationale fixe ce la à **440 Hz**, soit 440 vibrations par seconde, même si beaucoup d’orchestres jouent un peu plus haut.", v: { k: "stat", v: "440 Hz", l: "fréquence du la de référence, fixée par une norme internationale en 1955" } },
        { h: "Le chef d’orchestre", x: "Jusqu’au début du XIXᵉ siècle, c’est souvent le premier violon ou le claveciniste qui dirige. Avec des orchestres plus grands et des œuvres plus complexes, le **chef** devient indispensable : il donne le tempo, équilibre les sons et propose une interprétation.", v: { k: "timeline", ev: [["1759–1795", "Haydn compose 104 symphonies, d’où son surnom de « père de la symphonie »"], ["1824", "Neuvième Symphonie de Beethoven, avec chœur"], ["1830", "Symphonie fantastique de Berlioz"], ["XIXᵉ siècle", "Le chef d’orchestre s’impose, baguette en main"]] } }
      ],
      deep: [
        "La flûte traversière est souvent en métal, mais elle appartient à la famille des bois : ce qui compte, c’est la manière de produire le son, pas la matière de l’instrument.",
        "Le premier violon, appelé violon solo, est assis à la gauche du chef. Il joue les solos de violon, guide les cordes et salue le chef au nom de l’orchestre.",
        "Il existe plusieurs façons de placer les musiciens. Dans la disposition « à l’allemande », les premiers et seconds violons se font face, de part et d’autre du chef, ce que demandaient de nombreuses partitions anciennes."
      ],
      wiki: "Orchestre symphonique"
    },
    {
      id: "victor-hugo", th: "arts", t: "Victor Hugo",
      hook: "Poète, romancier, dramaturge, dessinateur, homme politique : Victor Hugo a traversé tout le XIXᵉ siècle. À sa mort, une foule immense suit son cercueil.",
      cover: { k: "wimg", t: "Victor Hugo", cap: "Wikipédia · Victor Hugo" },
      s: [
        { h: "« Chateaubriand ou rien »", x: "Né à Besançon en **1802**, Hugo écrit dès l’adolescence. À 14 ans, il note dans un cahier : « Je veux être Chateaubriand ou rien. » En 1841, il entre à l’Académie française. Il publie des poèmes, du théâtre et des romans, comme *Notre-Dame de Paris* (1831).", v: { k: "timeline", ev: [["1802", "Naissance à Besançon"], ["1830", "Bataille d’Hernani"], ["1831", "Notre-Dame de Paris"], ["1851–1870", "Exil, à Jersey puis à Guernesey"], ["1862", "Les Misérables"], ["1885", "Funérailles nationales, entrée au Panthéon"]] } },
        { h: "La bataille d’Hernani", x: "Le **25 février 1830**, la première de sa pièce *Hernani* tourne à l’affrontement : les jeunes romantiques, menés par Théophile Gautier et son gilet rouge, font face aux partisans du théâtre classique. Hugo y bouscule les règles héritées du XVIIᵉ siècle.", v: { k: "compare", a: { t: "Théâtre classique", i: ["Règle des trois unités : temps, lieu, action", "Tragique et comique séparés", "Langue noble"] }, b: { t: "Drame romantique", i: ["Règles assouplies", "Mélange du grotesque et du sublime", "Vers libérés, mots du quotidien"] } } },
        { h: "Dix-neuf ans d’exil", x: "Opposé au coup d’État de Louis-Napoléon Bonaparte en décembre **1851**, Hugo doit fuir. Il vit dix-neuf ans en exil, en Belgique puis à Jersey et à **Guernesey**, où il achève *Les Misérables*. Il refuse l’amnistie de 1859 et ne rentre qu’en 1870, à la chute du Second Empire.", v: { k: "stat", v: "19 ans", l: "d’exil, de 1851 à 1870, pour s’être opposé à Napoléon III" } },
        { h: "Les combats d’un écrivain", x: "Hugo met sa plume au service de ses causes : contre la **peine de mort**, contre la misère, pour l’école gratuite et obligatoire, pour la sauvegarde des monuments. Élu député puis sénateur, il défend aussi l’idée d’« États-Unis d’Europe ».", v: { k: "table", head: ["Combat", "Exemple"], rows: [["Peine de mort", "Le Dernier Jour d’un condamné (1829)"], ["Misère", "discours de 1849, Les Misérables (1862)"], ["Patrimoine", "Guerre aux démolisseurs (1825)"], ["Europe", "appel aux « États-Unis d’Europe » (1849)"]] } }
      ],
      deep: [
        "Hugo était aussi un dessinateur étonnant : il a laissé quelque 4 000 dessins à l’encre, souvent sombres et fantastiques, réalisés avec des taches, du café ou de la suie.",
        "En 1843, sa fille Léopoldine se noie dans la Seine, à Villequier, avec son mari. Ce drame hante *Les Contemplations* (1856), où figure le poème « Demain, dès l’aube ».",
        "En 1885, son corps est exposé sous l’Arc de triomphe, puis conduit au Panthéon, qui redevient pour l’occasion un lieu de sépulture laïque. On estime que des centaines de milliers, voire deux millions de personnes, ont suivi le cortège."
      ],
      wiki: "Victor Hugo"
    },
    {
      id: "shakespeare", th: "arts", t: "William Shakespeare",
      hook: "Plus de quatre siècles après sa mort, ses pièces sont jouées chaque jour quelque part dans le monde. Et l’anglais utilise encore des mots qu’il a été le premier à écrire.",
      cover: { k: "wimg", t: "William Shakespeare", cap: "Wikipédia · William Shakespeare" },
      s: [
        { h: "Un homme de théâtre", x: "Né en **1564** à Stratford-upon-Avon, William Shakespeare s’installe à Londres vers 1590. Il y est à la fois acteur, auteur et actionnaire de sa troupe, les Lord Chamberlain’s Men, devenus en 1603 les King’s Men, protégés du roi Jacques Iᵉʳ. Il meurt en **1616**.", v: { k: "stat", v: "≈ 38", l: "pièces de théâtre, et 154 sonnets, attribués à Shakespeare" } },
        { h: "Le théâtre du Globe", x: "En **1599**, sa troupe fait construire le **Globe**, un théâtre en bois à ciel ouvert qui accueille jusqu’à 3 000 spectateurs. Les plus pauvres restent debout devant la scène pour un penny. Tous les rôles, même féminins, sont joués par des hommes et de jeunes garçons.", v: { k: "wimg", t: "Théâtre du Globe" } },
        { h: "Rire, pleurer, trembler", x: "Ses pièces mêlent le comique et le tragique, les rois et les fossoyeurs, la prose et le vers. Ses personnages doutent, se contredisent et ont une vie intérieure qui fascine les acteurs et les spectateurs depuis des siècles.", v: { k: "table", head: ["Genre", "Exemples"], rows: [["Tragédies", "Roméo et Juliette, Hamlet, Othello, Macbeth, Le Roi Lear"], ["Comédies", "Le Songe d’une nuit d’été, Beaucoup de bruit pour rien"], ["Pièces historiques", "Richard III, Henri V"], ["Romances", "La Tempête, Le Conte d’hiver"]] } },
        { h: "Un trésor de mots", x: "Shakespeare est la plus ancienne source connue de centaines de mots anglais, comme *bedroom* ou *eyeball*, même s’il ne les a sans doute pas tous inventés. Et sans le **Premier Folio**, publié en 1623 par deux anciens camarades de troupe, la moitié de ses pièces auraient pu être perdues.", v: { k: "stat", v: "18 sur 36", l: "pièces du Premier Folio (1623) qui n’avaient jamais été imprimées auparavant" } }
      ],
      deep: [
        "Shakespeare et Cervantès sont morts tous deux à la date du 23 avril 1616, mais pas le même jour : l’Angleterre utilisait encore le calendrier julien. L’UNESCO a choisi cette date pour la Journée mondiale du livre.",
        "Le Globe brûle en 1613, quand un coup de canon tiré pendant une représentation enflamme le toit de chaume. Reconstruit, il est fermé en 1642 par les puritains. Une reconstitution a ouvert en 1997, près de l’emplacement d’origine.",
        "Depuis le XIXᵉ siècle, certains prétendent que les pièces auraient été écrites par un autre, comme le comte d’Oxford. L’immense majorité des historiens rejette ces hypothèses."
      ],
      wiki: "William Shakespeare"
    },
    {
      id: "cinema-lumiere", th: "arts", t: "La naissance du cinéma",
      hook: "Le 28 décembre 1895, dans un café parisien, une trentaine de spectateurs paient pour voir des images qui bougent. Le cinéma est né.",
      cover: { k: "timeline", ev: [["1894", "Kinétoscope d’Edison : un film pour un seul spectateur"], ["1895", "Cinématographe des frères Lumière"], ["1902", "Le Voyage dans la Lune, de Georges Méliès"], ["1927", "Le Chanteur de jazz : débuts du parlant"], ["1935", "Premier long métrage en Technicolor trichrome"]] },
      s: [
        { h: "Le 28 décembre 1895", x: "Au Salon indien du Grand Café, boulevard des Capucines, à Paris, a lieu la première **projection publique et payante** du Cinématographe des frères **Lumière**. Pour un franc, 33 spectateurs découvrent une dizaine de films de moins d’une minute, dont *La Sortie de l’usine Lumière à Lyon*.", v: { k: "stat", v: "33", l: "spectateurs à la première séance payante du Cinématographe, le 28 décembre 1895" } },
        { h: "Un appareil à tout faire", x: "Aux États-Unis, Thomas Edison commercialise dès 1894 le **Kinétoscope**, une boîte dans laquelle on regarde un film seul. Le **Cinématographe** de Louis et Auguste Lumière, léger et actionné par une manivelle, sert à la fois de caméra, de tireuse et de projecteur.", v: { k: "compare", a: { t: "Kinétoscope (Edison)", i: ["Une boîte où l’on regarde seul", "Appareil lourd, électrique"] }, b: { t: "Cinématographe (Lumière)", i: ["Projection sur écran, pour toute une salle", "Léger : filme, tire les copies et projette"] } } },
        { h: "L’illusion du mouvement", x: "Un film n’est qu’une suite d’images fixes. Projetées assez vite, elles sont fondues par notre cerveau en un mouvement continu. Les Lumière tournaient à environ **16 images par seconde** ; avec l’arrivée du son, la norme devient **24 images par seconde**, toujours en usage au cinéma.", v: { k: "bar", items: [["Cinématographe Lumière (1895)", 16, "≈ 16 images/s"], ["Cinéma sonore, depuis la fin des années 1920", 24, "24 images/s"]], hl: 1 } },
        { h: "Méliès, le magicien", x: "Illusionniste de métier, Georges **Méliès** comprend que le cinéma peut raconter des histoires imaginaires. Il invente des trucages, construit l’un des premiers studios et réalise *Le Voyage dans la Lune* (1902), avec sa fusée plantée dans l’œil de la Lune.", v: { k: "wimg", t: "Le Voyage dans la Lune" } }
      ],
      deep: [
        "La légende veut que les spectateurs de *L’Arrivée d’un train en gare de La Ciotat* se soient enfuis, terrifiés. Ce récit est sans doute très exagéré. Le film n’était d’ailleurs pas au programme de la séance du 28 décembre.",
        "Les Lumière envoient des opérateurs filmer et projeter dans le monde entier. Leur catalogue compte plus de 1 400 « vues » de moins d’une minute, précieux témoignages de la vie vers 1900.",
        "Les frères Lumière ont aussi mis au point l’autochrome, premier procédé industriel de photographie en couleurs, commercialisé à partir de 1907."
      ],
      wiki: "Auguste et Louis Lumière"
    },
    {
      id: "art-abstrait", th: "arts", t: "L’art abstrait",
      hook: "Un tableau peut-il ne rien représenter du tout ? Au début du XXᵉ siècle, des peintres font le pari que formes et couleurs suffisent à émouvoir.",
      cover: { k: "svg", s: ABSTRAIT, cap: "Composition abstraite originale" },
      s: [
        { h: "La rupture", x: "Vers **1910**, le peintre russe Vassily **Kandinsky**, installé à Munich, abandonne peu à peu toute représentation. Dans *Du spirituel dans l’art* (1911), il compare la peinture à la musique : une couleur, comme une note, peut toucher l’âme sans rien imiter.", v: { k: "compare", a: { t: "Art figuratif", i: ["Représente des objets, des personnes, des paysages", "On reconnaît ce qui est peint"] }, b: { t: "Art abstrait", i: ["Formes, lignes et couleurs pour elles-mêmes", "Aucun sujet reconnaissable"] } } },
        { h: "Une pionnière oubliée", x: "Dès **1906**, la Suédoise **Hilma af Klint** peint des toiles abstraites inspirées par la spiritualité. Elle ne les montre presque pas et demande qu’elles restent cachées vingt ans après sa mort. Révélée au public à partir des années 1980, elle bouscule l’histoire de l’abstraction.", v: { k: "stat", v: "1906", l: "premières peintures abstraites d’Hilma af Klint, avant celles de Kandinsky" } },
        { h: "Le Carré noir", x: "En **1915**, à Petrograd, Kasimir **Malevitch** expose un simple carré noir sur fond blanc, accroché en hauteur dans un angle de la salle, là où l’on plaçait les icônes dans les maisons russes. Aux Pays-Bas, Piet **Mondrian** réduit bientôt la peinture à des lignes noires et des aplats de couleurs primaires.", v: { k: "wimg", t: "Carré noir sur fond blanc" } },
        { h: "Après 1945", x: "Après la guerre, New York devient la capitale de l’art moderne. Jackson **Pollock** pose ses toiles au sol et y projette la peinture : c’est le *dripping*. Mark Rothko peint de grands champs de couleur. En France, Pierre Soulages explore toute sa vie la lumière reflétée par le noir.", v: { k: "table", head: ["Courant", "Artistes", "Idée"], rows: [["Premières abstractions", "af Klint, Kandinsky", "spiritualité, musique des couleurs"], ["Suprématisme", "Malevitch", "formes pures : carré, cercle"], ["Néoplasticisme", "Mondrian", "lignes droites, couleurs primaires"], ["Expressionnisme abstrait", "Pollock, Rothko", "geste, très grands formats"]] } }
      ],
      deep: [
        "À Paris, vers 1912, le Tchèque František Kupka et Robert et Sonia Delaunay peignent eux aussi des toiles abstraites, faites de disques et de rythmes colorés. Le poète Apollinaire baptise cette tendance « orphisme ».",
        "La série des arbres de Mondrian, peinte entre 1908 et 1912, montre pas à pas le passage à l’abstraction : d’un arbre reconnaissable, il ne reste bientôt qu’un réseau de lignes.",
        "Un musée consacré à Pierre Soulages a ouvert en 2014 à Rodez, sa ville natale. Ses toiles « outrenoir », à partir de 1979, jouent sur les reflets de la lumière à la surface d’une peinture entièrement noire."
      ],
      wiki: "Art abstrait"
    },

    /* =============== IDÉES =============== */
    {
      id: "socrate", th: "idees", t: "Socrate",
      hook: "Il n’a jamais écrit une ligne, et pourtant il passe pour le père de la philosophie occidentale. Sa méthode : poser des questions, encore et encore.",
      cover: { k: "wimg", t: "La Mort de Socrate", cap: "Jacques-Louis David, La Mort de Socrate (1787)" },
      s: [
        { h: "Un philosophe sans livre", x: "Socrate vit à Athènes au Vᵉ siècle av. J.-C. Il ne laisse aucun écrit : nous le connaissons surtout par les dialogues de son disciple **Platon**, par Xénophon et par une comédie d’Aristophane qui se moque de lui. Distinguer le vrai Socrate du personnage de Platon reste difficile.", v: { k: "table", head: ["Source", "Portrait de Socrate"], rows: [["Platon", "un maître qui questionne sans relâche"], ["Xénophon", "un sage moraliste et pratique"], ["Aristophane, Les Nuées", "un savant ridicule, la tête dans les nuages"]] } },
        { h: "La maïeutique", x: "Fils d’une sage-femme, Socrate dit « accoucher les esprits » : c’est la **maïeutique**. Il interroge son interlocuteur sur une notion, comme le courage ou la justice, et fait apparaître les contradictions de ses réponses. Souvent, la discussion s’achève sans réponse définitive.", v: { k: "flow", steps: ["« Qu’est-ce que le courage ? »", "Une définition : « ne pas fuir au combat »", "Une contre-question révèle une contradiction", "On cherche mieux… ou on reconnaît qu’on ne sait pas"] } },
        { h: "Savoir qu’on ne sait pas", x: "Selon Platon, l’oracle de Delphes aurait déclaré que nul n’était plus sage que Socrate. Lui en conclut que sa seule sagesse est de **savoir qu’il ne sait pas**, alors que d’autres croient savoir. Il fait sienne la maxime inscrite à Delphes : « Connais-toi toi-même ».", v: { k: "compare", a: { t: "Ceux qui croient savoir", i: ["Ils ignorent, sans le savoir", "Ils n’ont plus de raison de chercher"] }, b: { t: "Socrate", i: ["Il ignore, mais il le sait", "Il continue donc de chercher"] } } },
        { h: "Le procès", x: "En **399 av. J.-C.**, Socrate est accusé de ne pas honorer les dieux de la cité et de **corrompre la jeunesse**. Un tribunal populaire le condamne à mort. Il refuse de s’enfuir, par respect des lois, et boit la **ciguë**, un poison, entouré de ses amis.", v: { k: "bar", items: [["Coupable", 280], ["Non coupable", 220]], hl: 0, cap: "Vote des jurés sur la culpabilité, reconstitué d’après l’Apologie de Platon" } }
      ],
      deep: [
        "L’« ironie socratique » désigne sa façon de feindre l’ignorance pour amener son interlocuteur à exposer, puis à examiner, ses propres certitudes.",
        "Platon raconte le procès et la mort de Socrate dans trois dialogues : l’*Apologie de Socrate*, le *Criton* et le *Phédon*. C’est cette condamnation qui l’a rendu si méfiant envers la démocratie athénienne.",
        "Socrate a aussi été soldat : il a combattu comme hoplite pendant la guerre du Péloponnèse, où il se fit remarquer par son endurance et son courage."
      ],
      wiki: "Socrate"
    },
    {
      id: "descartes", th: "idees", t: "Descartes : « Je pense, donc je suis »",
      hook: "Peut-on être sûr de quoi que ce soit ? René Descartes décide de douter de tout… et trouve une certitude que rien ne peut ébranler.",
      cover: { k: "wimg", t: "René Descartes", cap: "Wikipédia · René Descartes (1596-1650)" },
      s: [
        { h: "Douter de tout", x: "Pour bâtir le savoir sur des bases solides, Descartes rejette provisoirement tout ce qui peut être mis en doute : les sens nous trompent parfois, nos rêves paraissent réels, et un « malin génie » pourrait même nous abuser. C’est le **doute méthodique**.", v: { k: "flow", steps: ["Les sens peuvent tromper", "Je pourrais être en train de rêver", "Un malin génie pourrait me tromper sur tout", "Mais pour douter, il faut penser : « je pense, donc je suis »"] } },
        { h: "La méthode", x: "Dans le *Discours de la méthode* (1637), écrit en français et non en latin pour être lu largement, Descartes propose quatre règles pour bien conduire sa raison.", v: { k: "table", head: ["Règle", "En résumé"], rows: [["Évidence", "n’accepter que ce qui est clair et certain"], ["Analyse", "diviser chaque difficulté en parties"], ["Ordre", "aller du plus simple au plus complexe"], ["Dénombrement", "tout vérifier, ne rien oublier"]] } },
        { h: "Inventer les coordonnées", x: "Publiée avec le *Discours*, *La Géométrie* relie l’algèbre et la géométrie : on repère un point par des nombres, et une courbe devient une équation. On parle aujourd’hui de **repère cartésien**, en son honneur.", v: { k: "plot", yl: "y", xl: "x", xt: [[0, "0"], [5, "5"], [10, "10"]], lines: [{ p: [[0, 1], [10, 9]], c: "a", n: "la droite y = 0,8 x + 1", lp: [6.4, 8.2], la: "end" }], dots: [{ x: 5, y: 5, n: "le point (5 ; 5)", l: [5.5, 3.9] }] } },
        { h: "L’âme et le corps", x: "Pour Descartes, l’homme est fait de deux substances : une **âme** qui pense et un **corps** qui fonctionne comme une machine. Ce **dualisme** pose une question redoutable : comment l’esprit agit-il sur la matière ? Les neurosciences voient plutôt la pensée comme une activité du cerveau.", v: { k: "compare", a: { t: "Dualisme cartésien", i: ["L’âme pense, le corps est une machine", "Les animaux, sans âme, sont des « machines »"] }, b: { t: "Critiques", i: ["Comment deux substances agiraient-elles l’une sur l’autre ?", "Pensée et émotions dépendent du corps"] } } }
      ],
      deep: [
        "La célèbre formule latine *cogito, ergo sum* apparaît dans les *Principes de la philosophie* (1644). Dans le *Discours de la méthode*, elle est en français : « je pense, donc je suis ».",
        "Descartes a vécu une vingtaine d’années aux Pays-Bas, plus tolérants envers les penseurs. Il meurt à Stockholm en 1650, où l’avait invité la reine Christine de Suède.",
        "Dans *L’Erreur de Descartes* (1994), le neurologue Antonio Damasio montre que les émotions sont indispensables au raisonnement : des patients privés de certaines réactions émotionnelles prennent des décisions désastreuses."
      ],
      wiki: "René Descartes"
    },
    {
      id: "lumieres", th: "idees", t: "Le siècle des Lumières",
      hook: "Au XVIIIᵉ siècle, des philosophes veulent éclairer le monde par la raison. Leurs idées inspireront les révolutions américaine et française.",
      cover: { k: "timeline", ev: [["1748", "Montesquieu, De l’esprit des lois"], ["1751–1772", "L’Encyclopédie de Diderot et d’Alembert"], ["1762", "Rousseau, Du contrat social"], ["1763", "Voltaire, Traité sur la tolérance"], ["1784", "Kant, « Qu’est-ce que les Lumières ? »"], ["1789", "Déclaration des droits de l’homme et du citoyen"]] },
      s: [
        { h: "Ose savoir !", x: "En 1784, le philosophe allemand **Kant** définit les Lumières comme la sortie de l’homme de sa « minorité » : l’incapacité de penser sans être guidé par un autre. Sa devise : *Sapere aude*, « ose savoir » : aie le courage de te servir de ta propre raison.", v: { k: "compare", a: { t: "Contre", i: ["L’absolutisme", "L’intolérance religieuse", "La torture et l’arbitraire"] }, b: { t: "Pour", i: ["La raison et l’esprit critique", "La tolérance", "La liberté et le progrès"] } } },
        { h: "L’Encyclopédie", x: "Dirigée par **Diderot** et **d’Alembert**, l’*Encyclopédie* veut rassembler tous les savoirs, y compris ceux des artisans. Interdite à plusieurs reprises, elle paraît de 1751 à 1772 : 17 volumes de texte, 11 volumes de planches et plus de 70 000 articles.", v: { k: "wimg", t: "Encyclopédie ou Dictionnaire raisonné des sciences, des arts et des métiers" } },
        { h: "Voltaire et l’affaire Calas", x: "En 1762, à Toulouse, le protestant Jean **Calas** est torturé et exécuté, accusé à tort d’avoir tué son fils, qui aurait voulu se convertir au catholicisme. **Voltaire** mène campagne, publie son *Traité sur la tolérance* et obtient la réhabilitation de Calas en 1765.", v: { k: "timeline", ev: [["1761", "Mort de Marc-Antoine Calas"], ["1762", "Jean Calas exécuté à Toulouse"], ["1763", "Traité sur la tolérance de Voltaire"], ["1765", "Réhabilitation de Jean Calas"]] } },
        { h: "Des salons aux révolutions", x: "Les idées circulent dans les salons, les cafés et les académies, et à travers toute l’Europe. On les retrouve dans la Déclaration d’indépendance américaine (1776) et dans la Déclaration des droits de l’homme et du citoyen (1789).", v: { k: "table", head: ["Idée", "Philosophe"], rows: [["Séparation des pouvoirs", "Montesquieu"], ["Souveraineté du peuple", "Rousseau"], ["Tolérance religieuse", "Voltaire"], ["Diffusion du savoir", "Diderot et d’Alembert"]] } }
      ],
      deep: [
        "Les Lumières ont leurs angles morts : la plupart des philosophes excluent les femmes de la vie politique, et si certains, comme Condorcet, condamnent fermement l’esclavage, d’autres s’en accommodent.",
        "Émilie du Châtelet, mathématicienne et physicienne, traduit et commente en français les *Principia* de Newton. Sa traduction, publiée en 1759, reste une référence.",
        "Les Lumières sont européennes : en Écosse avec David Hume et Adam Smith, en Allemagne avec Kant, en Italie avec Cesare Beccaria, dont le traité *Des délits et des peines* (1764) dénonce la torture et la peine de mort."
      ],
      wiki: "Siècle des Lumières"
    },
    {
      id: "stoicisme", th: "idees", t: "Le stoïcisme",
      hook: "Une philosophie vieille de 2 300 ans revient à la mode : distinguer ce qui dépend de nous et ce qui n’en dépend pas, pour vivre plus sereinement.",
      cover: { k: "compare", a: { t: "Dépend de nous", i: ["Nos jugements", "Nos désirs et nos choix", "Nos actions"] }, b: { t: "Ne dépend pas de nous", i: ["Notre corps et notre santé", "La réputation, la richesse", "Les événements extérieurs"] } },
      s: [
        { h: "Le Portique", x: "Vers **300 av. J.-C.**, Zénon de Kition enseigne à Athènes sous un portique décoré de peintures, la *Stoa poikilè* : ses disciples seront appelés les **stoïciens**. L’école traverse les siècles et connaît un grand succès à Rome.", v: { k: "timeline", ev: [["≈ 300 av. J.-C.", "Zénon de Kition fonde l’école à Athènes"], ["Iᵉʳ siècle", "Sénèque, conseiller de l’empereur Néron"], ["≈ 100", "Épictète, ancien esclave, enseigne à Nicopolis"], ["170–180", "L’empereur Marc Aurèle écrit ses Pensées"]] } },
        { h: "Ce qui dépend de nous", x: "Pour Épictète, nous souffrons parce que nous voulons maîtriser ce qui ne dépend pas de nous. « Ce qui trouble les hommes, ce ne sont pas les choses, mais les jugements qu’ils portent sur les choses. » Changer notre regard, en revanche, est en notre pouvoir.", v: { k: "flow", steps: ["Un événement : je rate mon train", "Mon jugement : « c’est une catastrophe »", "L’émotion : colère, angoisse", "Le stoïcien révise son jugement : « c’est contrariant, je m’adapte »"] } },
        { h: "Des exercices pour vivre", x: "Les stoïciens pratiquent des exercices quotidiens. Sénèque examine chaque soir sa journée ; on imagine à l’avance les difficultés possibles pour s’y préparer ; Marc Aurèle note ses réflexions pour lui-même, sans intention de les publier.", v: { k: "table", head: ["Exercice", "Principe"], rows: [["Examen du soir", "relire sa journée sans complaisance"], ["Prévoir les difficultés", "imaginer le pire pour ne pas être pris au dépourvu"], ["Regard d’en haut", "se rappeler l’immensité du monde pour relativiser"], ["Écriture pour soi", "noter ses pensées pour mieux les appliquer"]] } },
        { h: "Un héritage moderne", x: "Les fondateurs des **thérapies cognitives**, comme Albert Ellis et Aaron Beck, ont reconnu leur dette envers Épictète : nos émotions dépendent en grande partie de nos interprétations. Attention au contresens : être stoïque, ce n’est pas ne rien ressentir, mais ne pas se laisser gouverner par ses passions.", v: { k: "wimg", t: "Marc Aurèle" } }
      ],
      deep: [
        "Les stoïciens se disent « citoyens du monde » : tous les êtres humains partagent la raison et forment une seule communauté. Cette idée de cosmopolitisme a beaucoup influencé la pensée politique.",
        "Marc Aurèle écrivait en grec, la langue des philosophes, alors qu’il gouvernait l’Empire romain. Le titre de son livre se traduit souvent par *Pensées pour moi-même*.",
        "On oppose souvent le stoïcisme à l’épicurisme, son grand rival : pour Épicure, le but de la vie est le plaisir, compris comme l’absence de trouble ; pour les stoïciens, c’est la vertu."
      ],
      wiki: "Stoïcisme"
    },
    {
      id: "olympiens", th: "idees", t: "Les dieux de l’Olympe",
      hook: "Zeus, Athéna, Poséidon… Les dieux grecs se disputent, tombent amoureux et se vengent. Ils ont aussi laissé leur nom un peu partout dans notre langue.",
      cover: { k: "wimg", t: "Mont Olympe", cap: "Le mont Olympe, en Grèce, culmine à environ 2 918 m" },
      s: [
        { h: "Les grands dieux", x: "Selon la mythologie grecque, douze grands dieux vivent au sommet du mont **Olympe**, le plus haut de Grèce. Les Romains les ont assimilés à leurs propres dieux, d’où leurs doubles noms. La liste varie selon les auteurs.", v: { k: "table", head: ["Grec", "Romain", "Domaine"], rows: [["Zeus", "Jupiter", "roi des dieux, ciel, foudre"], ["Héra", "Junon", "mariage"], ["Poséidon", "Neptune", "mer, séismes"], ["Athéna", "Minerve", "sagesse, artisanat"], ["Apollon", "Apollon", "lumière, arts, oracles"], ["Artémis", "Diane", "chasse, nature sauvage"]] } },
        { h: "Et six autres", x: "Les dieux grecs ont l’apparence et les passions des humains : jalousie, colère, amours, rancunes. Mais ils sont immortels et puissants. Hestia, déesse du foyer, figure parfois parmi les douze, à la place de Dionysos.", v: { k: "table", head: ["Grec", "Romain", "Domaine"], rows: [["Arès", "Mars", "guerre"], ["Aphrodite", "Vénus", "amour, beauté"], ["Héphaïstos", "Vulcain", "feu, forge"], ["Hermès", "Mercure", "messager, commerce, voyageurs"], ["Déméter", "Cérès", "moissons"], ["Dionysos", "Bacchus", "vigne, vin, théâtre"]] } },
        { h: "Du Chaos à Zeus", x: "Au commencement, raconte le poète **Hésiode**, il y a le **Chaos**. Puis naissent Gaïa, la Terre, et Ouranos, le Ciel. Leur fils Cronos, chef des Titans, renverse son père et avale ses enfants pour ne pas être détrôné. Seul Zeus, caché par sa mère, lui échappe… et prend le pouvoir.", v: { k: "flow", steps: ["Chaos, le vide originel", "Gaïa, la Terre, et Ouranos, le Ciel", "Cronos et les Titans", "Zeus et les Olympiens, vainqueurs des Titans"] } },
        { h: "Ils sont partout", x: "Notre langue et notre calendrier gardent la trace de ces dieux, souvent par leur nom latin. Les planètes Mercure, Vénus, Mars, Jupiter, Saturne et Neptune portent elles aussi des noms de dieux romains.", v: { k: "table", head: ["Mot", "Origine"], rows: [["jovial", "Jupiter, astre réputé favorable"], ["céréale", "Cérès, déesse des moissons"], ["volcan", "Vulcain, dieu du feu"], ["martial, mardi", "Mars, dieu de la guerre"], ["mercredi", "Mercure, messager des dieux"], ["panique", "Pan, dieu des bergers, qui sème la terreur"]] } }
      ],
      deep: [
        "Hadès, frère de Zeus, n’est généralement pas compté parmi les Olympiens : il règne sous terre, sur le royaume des morts.",
        "Les Jeux olympiques antiques se tenaient à Olympie, en l’honneur de Zeus, et non sur le mont Olympe. Selon la tradition, ils commencent en 776 av. J.-C.",
        "Les grands récits mythologiques nous viennent surtout d’Homère (*L’Iliade*, *L’Odyssée*), d’Hésiode (*La Théogonie*) et, côté romain, des *Métamorphoses* d’Ovide."
      ],
      wiki: "Mythologie grecque"
    },
    {
      id: "langues", th: "idees", t: "Les langues du monde",
      hook: "On parle environ 7 000 langues dans le monde. Mais plus de la moitié de l’humanité en utilise à peine une vingtaine, et beaucoup d’autres sont menacées.",
      cover: { k: "bar", items: [["Anglais", 1500, "≈ 1,5 milliard"], ["Chinois mandarin", 1200, "≈ 1,2 milliard"], ["Hindi", 600, "≈ 600 millions"], ["Espagnol", 560, "≈ 560 millions"], ["Arabe", 330, "≈ 330 millions"], ["Français", 310, "≈ 310 millions"]], hl: 5, cap: "Nombre total de locuteurs, langue maternelle ou apprise (Ethnologue, estimations arrondies)" },
      s: [
        { h: "Maternelle ou apprise", x: "Tout dépend de ce qu’on compte. En **langue maternelle**, le chinois mandarin arrive largement en tête, devant l’espagnol et l’anglais. Mais si l’on ajoute ceux qui l’ont apprise, l’**anglais** devient la langue la plus parlée au monde.", v: { k: "compare", a: { t: "En langue maternelle", i: ["1. Mandarin : ≈ 950 millions", "2. Espagnol : ≈ 480 millions", "3. Anglais : ≈ 390 millions"] }, b: { t: "Au total", i: ["1. Anglais : ≈ 1,5 milliard", "2. Mandarin : ≈ 1,2 milliard", "3. Hindi : ≈ 600 millions"] } } },
        { h: "Des familles de langues", x: "Les langues évoluent et se ramifient comme les branches d’un arbre. Le français, l’anglais, le russe et le hindi descendent ainsi d’une même langue ancienne, l’**indo-européen**, reconstituée par les linguistes. Comparez : *mère*, *mother*, *Mutter*, *mat’* en russe, *mātṛ* en sanskrit.", v: { k: "table", head: ["Famille", "Exemples"], rows: [["Indo-européenne", "français, anglais, russe, hindi, persan"], ["Sino-tibétaine", "mandarin, cantonais, tibétain"], ["Afro-asiatique", "arabe, hébreu, haoussa, amharique"], ["Niger-Congo", "swahili, yoruba, zoulou, wolof"], ["Austronésienne", "indonésien, malgache, tagalog"]] } },
        { h: "Le pays aux 800 langues", x: "La **Papouasie-Nouvelle-Guinée** compte plus de 800 langues : c’est le pays le plus divers du monde sur le plan linguistique. L’Afrique en compte à elle seule plus de 2 000. À l’inverse, certaines langues n’ont plus qu’une poignée de locuteurs.", v: { k: "stat", v: "≈ 840", l: "langues parlées en Papouasie-Nouvelle-Guinée, record mondial" } },
        { h: "Des langues en danger", x: "Environ **40 %** des langues du monde sont menacées, souvent parlées par quelques milliers de personnes, voire moins. Quand une langue disparaît, des savoirs, des récits et une façon de voir le monde s’éteignent avec elle. En France, l’UNESCO considère comme menacées des langues comme le breton ou l’alsacien.", v: { k: "stat", v: "≈ 40 %", l: "des quelque 7 000 langues du monde sont menacées de disparition" } }
      ],
      deep: [
        "Le basque est un isolat : aucune parenté avec une autre langue n’a pu être démontrée. Il était parlé dans la région bien avant l’arrivée des langues indo-européennes.",
        "La frontière entre langue et dialecte est souvent politique. Le linguiste Max Weinreich l’a résumé d’une formule : « Une langue, c’est un dialecte qui a une armée et une marine. »",
        "Le français est langue officielle dans une trentaine de pays. Selon les projections de l’Organisation internationale de la francophonie, la majorité de ses locuteurs vivra bientôt en Afrique."
      ],
      wiki: "Famille de langues"
    },
    {
      id: "contrat-social", th: "idees", t: "Le contrat social",
      hook: "Pourquoi obéir à l’État ? Pour répondre, des philosophes ont imaginé un monde sans lois, puis un pacte par lequel les humains acceptent de vivre ensemble.",
      cover: { k: "table", head: ["Philosophe", "État de nature", "Le contrat crée…"], rows: [["Hobbes (1651)", "la guerre de tous contre tous", "un souverain tout-puissant"], ["Locke (1690)", "des droits naturels mal protégés", "un gouvernement limité et révocable"], ["Rousseau (1762)", "une liberté naturelle, sans société", "un peuple souverain"]] },
      s: [
        { h: "Imaginer l’état de nature", x: "Ces philosophes ne décrivent pas un épisode historique : ils font une **expérience de pensée**. À quoi ressemblerait la vie sans État, sans lois ni police ? Si ce serait pire, alors l’État se justifie, à condition de respecter certaines règles.", v: { k: "flow", steps: ["Imaginer la vie sans État : l’état de nature", "Constater ses dangers ou ses limites", "Chacun accepte un pacte : le contrat social", "Ce pacte fonde et limite le pouvoir politique"] } },
        { h: "Hobbes : la peur", x: "Témoin de la guerre civile anglaise, Thomas **Hobbes** décrit dans le *Léviathan* (1651) un état de nature où règne la guerre de chacun contre chacun, et où la vie est « courte et brutale ». Pour en sortir, les hommes confient tout leur pouvoir à un souverain absolu, garant de la paix.", v: { k: "wimg", t: "Thomas Hobbes" } },
        { h: "Locke et Rousseau", x: "Pour John **Locke** (1690), les hommes ont des **droits naturels**, la vie, la liberté et la propriété, et le gouvernement n’existe que pour les protéger : s’il les viole, le peuple peut le renverser. Pour **Rousseau** (1762), le peuple est souverain, et la loi doit exprimer la **volonté générale**.", v: { k: "compare", a: { t: "Locke", i: ["Droits naturels : vie, liberté, propriété", "Droit de résister à un pouvoir injuste", "Inspire la révolution américaine"] }, b: { t: "Rousseau", i: ["Le peuple est souverain", "La loi exprime la volonté générale", "Inspire la Révolution française"] } } },
        { h: "Le voile d’ignorance", x: "En 1971, l’Américain John **Rawls** renouvelle l’idée : quelles règles choisirions-nous si nous ignorions la place que nous occuperions dans la société, riche ou pauvre, malade ou en bonne santé ? Derrière ce **voile d’ignorance**, nous voudrions selon lui des libertés égales pour tous, et seulement des inégalités qui profitent aux plus défavorisés.", v: { k: "flow", steps: ["Tu ignores ta future place dans la société", "Tu choisis les règles de la société", "Prudent, tu protèges les libertés de chacun", "Tu n’acceptes que les inégalités qui profitent aux plus défavorisés"] } }
      ],
      deep: [
        "*Du contrat social* s’ouvre sur une phrase célèbre de Rousseau : « L’homme est né libre, et partout il est dans les fers. »",
        "La théorie de Rawls a suscité de vives critiques. Pour le libertarien Robert Nozick (1974), l’État ne doit pas redistribuer les richesses ; pour d’autres, ce « contrat » oublie les femmes, les générations futures ou les animaux.",
        "Le frontispice du *Léviathan* montre un souverain géant dont le corps est formé de centaines de petits personnages : l’État n’est puissant que parce que les citoyens lui ont transféré leur force."
      ],
      wiki: "Contrat social"
    },
    {
      id: "tramway", th: "idees", t: "Le dilemme du tramway",
      hook: "Un tramway fou fonce vers cinq personnes. Tu peux actionner un aiguillage pour le dévier vers une seule. Le fais-tu ? Cette question hante la philosophie morale.",
      cover: { k: "svg", s: TRAM, h: 222 },
      s: [
        { h: "Le dilemme", x: "Imaginé en 1967 par la philosophe britannique **Philippa Foot**, le problème est simple : laisser mourir cinq personnes, ou agir et en tuer une pour sauver les cinq. La plupart des gens répondent qu’ils actionneraient l’aiguillage.", v: { k: "compare", a: { t: "Ne rien faire", i: ["5 morts", "Tu n’as rien fait"] }, b: { t: "Actionner l’aiguillage", i: ["1 mort", "Tu as provoqué cette mort"] } } },
        { h: "La passerelle", x: "La philosophe américaine Judith Jarvis **Thomson** imagine une variante : tu es sur une passerelle, et le seul moyen d’arrêter le tramway est d’y pousser un homme très corpulent. Le calcul est identique, une vie contre cinq… mais presque tout le monde refuse.", v: { k: "bar", items: [["Actionner l’aiguillage", 89, "≈ 89 %"], ["Pousser l’homme de la passerelle", 11, "≈ 11 %"]], hl: 0, cap: "Part des répondants jugeant l’action acceptable (enquête en ligne de Marc Hauser et ses collègues, 2007)" } },
        { h: "Deux grandes morales", x: "Pour les **conséquentialistes**, comme les utilitaristes Bentham et Mill, seules comptent les conséquences : sauver cinq vies vaut mieux qu’une. Pour les **déontologistes**, dans la lignée de Kant, certaines actions sont interdites quel que soit le résultat, comme se servir d’une personne comme d’un simple moyen.", v: { k: "compare", a: { t: "Conséquentialisme", i: ["Juger un acte à ses résultats", "Sauver 5 vies plutôt qu’1", "Bentham, Mill"] }, b: { t: "Déontologie", i: ["Juger un acte selon des devoirs", "Ne jamais traiter quelqu’un comme un simple moyen", "Kant"] } } },
        { h: "Des voitures et des machines", x: "Le dilemme est devenu concret avec les voitures autonomes. L’expérience en ligne **Moral Machine**, menée par le MIT, a recueilli près de **40 millions** de décisions dans 233 pays et territoires : sauver le plus grand nombre fait consensus, mais d’autres préférences varient selon les cultures.", v: { k: "stat", v: "≈ 40 millions", l: "de décisions morales recueillies par l’expérience Moral Machine (résultats publiés en 2018)" } }
      ],
      deep: [
        "En imagerie cérébrale, le psychologue Joshua Greene a observé que la version de la passerelle active davantage des zones liées aux émotions que la version de l’aiguillage : pousser quelqu’un de ses propres mains nous révulse.",
        "Dans la variante de la « boucle », la voie secondaire rejoint la voie principale : la personne qui s’y trouve arrête le tramway par son corps. Beaucoup acceptent alors d’actionner l’aiguillage, bien que la victime soit, comme sur la passerelle, utilisée comme un moyen.",
        "La doctrine du double effet, héritée de Thomas d’Aquin, distingue le mal que l’on cause comme moyen et celui que l’on prévoit comme effet secondaire d’une bonne action. Elle est souvent invoquée pour expliquer nos intuitions."
      ],
      wiki: "Dilemme du tramway"
    },

    /* =============== VIVANT =============== */
    {
      id: "adn", th: "vivant", t: "L’ADN, la molécule de la vie",
      hook: "Dans presque chacune de tes cellules, près de deux mètres d’ADN, pelotonnés dans le noyau, contiennent les instructions pour fabriquer ton corps. Avec quatre lettres seulement.",
      cover: { k: "svg", s: HELICE, h: 210 },
      s: [
        { h: "Quatre lettres", x: "L’ADN est formé de deux brins enroulés en **double hélice**. Chaque barreau de cette échelle torsadée est une paire de bases : **A** s’associe toujours à **T**, et **G** à **C**. L’ordre de ces lettres, la séquence, porte l’information génétique.", v: { k: "table", head: ["Base", "Partenaire"], rows: [["A, adénine", "T, thymine"], ["G, guanine", "C, cytosine"]] } },
        { h: "Des gènes aux protéines", x: "Un **gène** est un passage de l’ADN qui sert de recette. Il est d’abord recopié en **ARN messager**, puis les ribosomes le lisent par groupes de trois lettres, les codons, pour assembler une **protéine**, acide aminé par acide aminé.", v: { k: "flow", steps: ["ADN : la recette, dans le noyau", "Transcription : copie en ARN messager", "Traduction : 3 lettres = 1 acide aminé", "Protéine : enzyme, hormone, anticorps…"] } },
        { h: "Un livre géant", x: "Le génome humain compte environ **3 milliards** de paires de bases, mais à peine 20 000 gènes codant des protéines, qui occupent moins de 2 % de l’ADN. Deux humains partagent environ **99,9 %** de leur séquence.", v: { k: "stat", v: "3 milliards", l: "de paires de bases dans le génome humain, pour environ 20 000 gènes" } },
        { h: "La course à la double hélice", x: "En 1953, **James Watson** et **Francis Crick** proposent la structure en double hélice. Ils s’appuient sur des données de **Rosalind Franklin**, dont la « photo 51 » révèle la forme hélicoïdale, montrée à Watson sans qu’elle le sache. Watson, Crick et Maurice Wilkins reçoivent le Nobel en 1962 ; Franklin était morte en 1958.", v: { k: "timeline", ev: [["1869", "Friedrich Miescher isole l’ADN, qu’il nomme « nucléine »"], ["1944", "Avery montre que l’ADN porte l’hérédité"], ["1953", "La double hélice"], ["2003", "Fin du séquençage du génome humain"], ["2012", "CRISPR-Cas9, des « ciseaux » pour modifier l’ADN"]] } }
      ],
      deep: [
        "Le code génétique est presque universel : bactéries, plantes et humains lisent les mêmes codons de la même façon. C’est l’un des indices les plus forts d’une origine commune de tous les êtres vivants.",
        "Le génome humain annoncé en 2003 comportait encore des trous. La première séquence vraiment complète, d’un bout à l’autre de chaque chromosome, a été publiée en 2022.",
        "Emmanuelle Charpentier et Jennifer Doudna ont reçu le prix Nobel de chimie en 2020 pour CRISPR-Cas9, un outil qui permet de couper et de modifier l’ADN avec précision."
      ],
      wiki: "Acide désoxyribonucléique"
    },
    {
      id: "cellule", th: "vivant", t: "La cellule, brique du vivant",
      hook: "Toi, un chêne, un champignon, une bactérie : tous les êtres vivants sont faits de cellules. Ton corps en compte environ 30 000 milliards.",
      cover: { k: "svg", s: CELL, cap: "Schéma simplifié d’une cellule animale" },
      s: [
        { h: "Vue au microscope", x: "En **1665**, l’Anglais Robert Hooke observe au microscope une fine tranche de liège et y voit de petites cavités qu’il nomme *cells*. Au XIXᵉ siècle, Schleiden et Schwann établissent que tous les êtres vivants sont faits de cellules, et Virchow que toute cellule naît d’une autre cellule.", v: { k: "timeline", ev: [["1665", "Robert Hooke décrit des « cellules » dans le liège"], ["1674", "Van Leeuwenhoek observe des micro-organismes vivants"], ["1838–1839", "Schleiden et Schwann : tout vivant est fait de cellules"], ["1855", "Virchow : toute cellule vient d’une cellule"]] } },
        { h: "Deux grands types", x: "Les cellules des **bactéries** et des archées n’ont pas de noyau : ce sont des **procaryotes**. Celles des animaux, des plantes ou des champignons, plus grandes et compartimentées, possèdent un noyau : ce sont des **eucaryotes**.", v: { k: "compare", a: { t: "Procaryotes", i: ["Bactéries et archées", "Pas de noyau", "≈ 1 à 5 µm"] }, b: { t: "Eucaryotes", i: ["Animaux, plantes, champignons…", "Un noyau et des organites", "≈ 10 à 100 µm"] } } },
        { h: "Une usine miniature", x: "La cellule eucaryote est divisée en compartiments spécialisés, les **organites**. Les mitochondries et les chloroplastes descendent probablement d’anciennes bactéries avalées par une autre cellule, il y a plus d’un milliard d’années : c’est la théorie de l’**endosymbiose**.", v: { k: "table", head: ["Organite", "Rôle"], rows: [["Noyau", "abrite l’ADN"], ["Mitochondries", "produisent l’énergie, par la respiration"], ["Ribosomes", "fabriquent les protéines"], ["Chloroplastes (plantes)", "réalisent la photosynthèse"], ["Membrane", "contrôle les entrées et les sorties"]] } },
        { h: "30 000 milliards", x: "Selon une étude de 2016, un adulte compte environ **30 000 milliards** de cellules humaines, dont plus de 80 % de globules rouges. Il héberge aussi à peu près autant de bactéries, surtout dans l’intestin : environ 38 000 milliards.", v: { k: "bar", items: [["Globules rouges", 25, "≈ 25 000 milliards"], ["Autres cellules humaines", 5, "≈ 5 000 milliards"], ["Bactéries, surtout intestinales", 38, "≈ 38 000 milliards"]], hl: 0, cap: "Estimations pour un homme adulte de 70 kg (Sender, Fuchs et Milo, 2016)" } }
      ],
      deep: [
        "Chaque jour, le corps humain remplace environ 1 % de ses cellules, soit quelque 330 milliards, surtout des globules rouges et des cellules de l’intestin.",
        "Certaines cellules sont géantes : le jaune d’un œuf d’autruche est une seule cellule, et chez l’humain, un neurone moteur peut mesurer environ un mètre, de la moelle épinière au pied.",
        "La biologiste américaine Lynn Margulis a défendu la théorie de l’endosymbiose à partir de 1967, contre le scepticisme de nombreux collègues. Elle est aujourd’hui largement acceptée : les mitochondries ont même leur propre ADN."
      ],
      wiki: "Cellule (biologie)"
    },
    {
      id: "vaccins", th: "vivant", t: "Les vaccins",
      hook: "En 1796, un médecin anglais inocule à un enfant une maladie bénigne de la vache. Il vient d’inventer la vaccination, l’une des plus grandes avancées de la médecine.",
      cover: { k: "wimg", t: "Edward Jenner", cap: "Wikipédia · Edward Jenner (1749-1823)" },
      s: [
        { h: "La vache de Jenner", x: "Le médecin **Edward Jenner** remarque que les vachères qui ont attrapé la **vaccine**, une maladie bénigne des vaches, n’attrapent pas la variole. En 1796, il inocule la vaccine au jeune James Phipps : l’enfant est ensuite protégé de la variole. « Vaccin » vient du latin *vacca*, la vache.", v: { k: "timeline", ev: [["1796", "Jenner : vaccin contre la variole"], ["1885", "Pasteur : vaccin contre la rage"], ["1955", "Vaccin de Salk contre la poliomyélite"], ["1980", "L’OMS déclare la variole éradiquée"], ["2020", "Premiers vaccins à ARN messager, contre le Covid-19"]] } },
        { h: "Comment ça marche", x: "Un vaccin entraîne le **système immunitaire** sans faire courir le risque de la maladie. Il lui présente un microbe affaibli ou tué, un morceau de microbe, ou les instructions pour en fabriquer un morceau, comme les vaccins à ARN messager. Le corps garde ensuite la **mémoire** de l’ennemi.", v: { k: "flow", steps: ["On présente au corps un microbe inoffensif ou un morceau de microbe", "Le système immunitaire fabrique des anticorps", "Il garde des cellules mémoire", "Face au vrai microbe, il riposte vite et fort"] } },
        { h: "L’immunité collective", x: "Quand assez de personnes sont immunisées, le microbe ne trouve plus assez d’hôtes pour circuler : même les personnes non protégées sont épargnées. Le seuil dépend de la contagiosité, notée **R₀**, le nombre moyen de personnes qu’un malade contamine : il vaut environ 1 − 1/R₀.", v: { k: "line", x: ["1,5", "2", "3", "5", "10", "15"], y: [33, 50, 67, 80, 90, 93], unit: " %", min: 0, max: 100, noend: true, notes: [[0, "grippe", "r"], [3, "variole", "b"], [5, "rougeole : 93 %", "al"]], cap: "Part de la population à immuniser selon le R₀ de la maladie" } },
        { h: "Un succès mondial", x: "La **variole**, qui a tué des centaines de millions de personnes au XXᵉ siècle, a été éradiquée en 1980. Les cas de poliomyélite ont diminué de plus de 99 % depuis 1988. Selon une étude publiée en 2024, la vaccination a sauvé environ **154 millions** de vies en cinquante ans.", v: { k: "stat", v: "≈ 154 millions", l: "de vies sauvées par la vaccination en 50 ans, en majorité des bébés (The Lancet, 2024)" } }
      ],
      deep: [
        "En 1885, Louis Pasteur administre son vaccin contre la rage au jeune Joseph Meister, mordu par un chien enragé. C’est Pasteur qui généralise le mot « vaccination », en hommage à Jenner.",
        "En France, onze vaccins sont obligatoires pour les enfants nés depuis le 1ᵉʳ janvier 2018. Leurs effets indésirables sont le plus souvent bénins ; les effets graves, très rares, font l’objet d’une surveillance.",
        "Une étude de 1998 prétendant relier le vaccin contre la rougeole, les oreillons et la rubéole à l’autisme s’est révélée frauduleuse ; elle a été retirée en 2010. De nombreuses études ont depuis écarté tout lien."
      ],
      wiki: "Vaccin"
    },
    {
      id: "recifs", th: "vivant", t: "Les récifs coralliens",
      hook: "Ils couvrent une infime partie des océans, mais abritent environ un quart des espèces marines connues. Les récifs coralliens sont les forêts tropicales de la mer.",
      cover: { k: "wimg", t: "Récif corallien", cap: "Wikipédia · Récif corallien" },
      s: [
        { h: "Un animal, pas une pierre", x: "Le corail est un **animal**, cousin des méduses. Il vit en colonies de minuscules polypes qui fabriquent un squelette de calcaire. Dans ses tissus vivent des microalgues, les **zooxanthelles** : par photosynthèse, elles lui fournissent l’essentiel de sa nourriture, en échange d’un abri.", v: { k: "flow", steps: ["Le polype, un petit animal, abrite des microalgues", "Les algues font la photosynthèse et le nourrissent", "Le polype construit un squelette de calcaire", "Des générations de colonies bâtissent le récif"] } },
        { h: "Une oasis de vie", x: "Les récifs coralliens occupent moins de **1 %** du fond des océans, mais abritent environ **un quart** des espèces marines connues. La **Grande Barrière de corail**, au large de l’Australie, s’étend sur plus de 2 300 km : c’est la plus grande structure bâtie par des êtres vivants.", v: { k: "compare", a: { t: "Surface", i: ["Moins de 1 % du fond des océans"] }, b: { t: "Biodiversité", i: ["≈ 25 % des espèces marines connues", "Poissons, mollusques, éponges, tortues…"] } } },
        { h: "Le blanchissement", x: "Quand l’eau reste trop chaude, souvent d’à peine 1 °C au-dessus des maximums habituels pendant des semaines, les coraux expulsent leurs algues et deviennent blancs : c’est le **blanchissement**. S’il dure, ils meurent de faim. Depuis 2023, le monde vit le plus vaste épisode de blanchissement jamais observé.", v: { k: "flow", steps: ["L’eau dépasse d’environ 1 °C les maximums habituels", "Stressés, les coraux expulsent leurs algues", "Ils blanchissent et s’affaiblissent", "Si la chaleur dure, ils meurent ; sinon, ils peuvent récupérer"] } },
        { h: "Ils nous protègent", x: "Les récifs nourrissent des centaines de millions de personnes, attirent les touristes et cassent la houle avant qu’elle n’atteigne les côtes. Grâce à ses outre-mer, la France abrite environ **10 %** des récifs coralliens du monde.", v: { k: "table", head: ["Service", "Exemple"], rows: [["Protection des côtes", "les vagues perdent l’essentiel de leur énergie sur le récif"], ["Alimentation", "pêche pour des centaines de millions de personnes"], ["Médicaments", "molécules étudiées contre diverses maladies"], ["Tourisme", "plongée, emplois locaux"]] } }
      ],
      deep: [
        "Les coraux grandissent lentement, de quelques millimètres à quelques centimètres par an selon les espèces. Certains récifs ont mis des milliers d’années à se former.",
        "Selon le GIEC, un réchauffement de 1,5 °C ferait disparaître 70 à 90 % des récifs coralliens tropicaux, et un réchauffement de 2 °C plus de 99 %.",
        "Chez de nombreuses espèces, les coraux se reproduisent tous en même temps, quelques nuits par an après la pleine lune : l’eau se remplit alors de milliards d’œufs et de spermatozoïdes."
      ],
      wiki: "Récif corallien"
    }
  ]);
})();
