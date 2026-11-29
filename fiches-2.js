/* Curio — fiches, lot 2 : Techniques et Sciences. */
(function () {
  "use strict";

  function primes() {
    var g = "", n, isP = function (k) { if (k < 2) return false; for (var d = 2; d * d <= k; d++) if (k % d === 0) return false; return true; };
    for (n = 1; n <= 100; n++) {
      var i = (n - 1) % 10, j = Math.floor((n - 1) / 10), x = 31 + i * 30, y = 6 + j * 23, p = isP(n);
      g += '<rect x="' + x + '" y="' + y + '" width="27" height="20" rx="4" class="' + (p ? "fa" : "nb") + '"/>' +
        '<text x="' + (x + 13.5) + '" y="' + (y + 14) + '" text-anchor="middle" class="ts tb" style="fill:' + (p ? "#16120e" : "var(--mut)") + '">' + n + "</text>";
    }
    return g;
  }
  function periodic() {
    var g = "", r, c, cols = [[1, 18], [1, 2, 13, 14, 15, 16, 17, 18], [1, 2, 13, 14, 15, 16, 17, 18]], full = [];
    for (c = 1; c <= 18; c++) full.push(c);
    cols.push(full, full, full, full);
    var lab = { "1,1": "H", "1,18": "He", "2,6": "", "2,14": "C", "2,15": "N", "2,16": "O", "2,18": "Ne", "3,1": "Na", "3,17": "Cl", "4,8": "Fe", "4,11": "Cu", "5,11": "Ag", "6,11": "Au", "6,14": "Pb", "7,18": "Og" };
    for (r = 0; r < 7; r++) for (var k = 0; k < cols[r].length; k++) {
      c = cols[r][k];
      var x = 9 + (c - 1) * 19, y = 26 + r * 25;
      var cls = c <= 2 ? "fa" : c <= 12 ? "pl" : c <= 17 ? "nb" : "fs";
      g += '<rect x="' + x + '" y="' + y + '" width="17" height="22" rx="2" class="' + cls + '"' + (c === 18 ? ' style="stroke:var(--acc);stroke-width:1.2"' : "") + "/>";
      var t = lab[(r + 1) + "," + c];
      if (t) g += '<text x="' + (x + 8.5) + '" y="' + (y + 15) + '" text-anchor="middle" class="tb" style="font-size:9.5px;' + (c <= 2 ? "fill:#16120e" : "") + '">' + t + "</text>";
    }
    g += '<rect x="20" y="214" width="12" height="10" rx="2" class="fa"/><text x="37" y="223" class="ts tm">très réactifs</text>' +
      '<rect x="120" y="214" width="12" height="10" rx="2" class="pl"/><text x="137" y="223" class="ts tm">métaux de transition</text>' +
      '<rect x="262" y="214" width="12" height="10" rx="2" class="fs" style="stroke:var(--acc)"/><text x="279" y="223" class="ts tm">gaz nobles</text>';
    return g;
  }
  function neural() {
    var L = [[40, 3], [130, 4], [220, 4], [300, 2]], pos = [], g = "", a, b, i, j;
    L.forEach(function (l) { var col = []; for (i = 0; i < l[1]; i++) col.push([l[0], 120 + (i - (l[1] - 1) / 2) * 44]); pos.push(col); });
    for (a = 0; a < pos.length - 1; a++) for (i = 0; i < pos[a].length; i++) for (j = 0; j < pos[a + 1].length; j++)
      g += '<line x1="' + pos[a][i][0] + '" y1="' + pos[a][i][1] + '" x2="' + pos[a + 1][j][0] + '" y2="' + pos[a + 1][j][1] + '" class="m"/>';
    pos.forEach(function (col, a2) { col.forEach(function (p) { g += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="11" class="' + (a2 === 0 ? "fs" : a2 === 3 ? "fa" : "nb") + '"/>'; }); });
    g += '<text x="320" y="102" class="ts tb">chat</text><text x="320" y="146" class="ts tb">chien</text>';
    g += '<text x="40" y="226" text-anchor="middle" class="ts tm">entrées</text><text x="175" y="226" text-anchor="middle" class="ts tm">couches cachées</text><text x="300" y="226" text-anchor="middle" class="ts tm">sortie</text>';
    return g;
  }
  function young() {
    var g = '<circle cx="30" cy="120" r="9" fill="#e9c46a"/>', r, y;
    for (r = 20; r <= 90; r += 18) g += '<path d="M' + (30 + 0.697 * r).toFixed(1) + " " + (120 - 0.717 * r).toFixed(1) + " A" + r + " " + r + " 0 0 1 " + (30 + 0.697 * r).toFixed(1) + " " + (120 + 0.717 * r).toFixed(1) + '" class="m"/>';
    [[101], [139]].forEach(function (s) {
      for (r = 18; r <= 180; r += 18) g += '<path d="M' + (130 + 0.454 * r).toFixed(1) + " " + (s[0] - 0.891 * r).toFixed(1) + " A" + r + " " + r + " 0 0 1 " + (130 + 0.454 * r).toFixed(1) + " " + (s[0] + 0.891 * r).toFixed(1) + '" class="a" style="opacity:.35;stroke-width:1.2"/>';
    });
    g += '<rect x="0" y="0" width="0" height="0"/>';
    g += '<rect x="126" y="20" width="8" height="76" class="pl"/><rect x="126" y="106" width="8" height="28" class="pl"/><rect x="126" y="144" width="8" height="76" class="pl"/>';
    g += '<rect x="318" y="20" width="26" height="200" style="fill:var(--bg)"/><line x1="320" y1="20" x2="320" y2="220" class="k"/>';
    for (y = 20; y < 220; y += 4) {
      var d = y + 2 - 120, I = Math.pow(Math.cos(d * 0.11), 2) * Math.exp(-Math.pow(d / 85, 2));
      g += '<rect x="322" y="' + y + '" width="20" height="4" fill="#e9c46a" opacity="' + I.toFixed(2) + '"/>';
    }
    g += '<text x="30" y="146" text-anchor="middle" class="ts tm">source</text><text x="130" y="14" text-anchor="middle" class="ts tb">deux fentes</text><text x="332" y="14" text-anchor="middle" class="ts tb">écran</text><text x="314" y="236" text-anchor="end" class="ts ta">bandes claires et sombres</text>';
    return g;
  }
  var AC = [];
  for (var xx = 0; xx <= 10.001; xx += 0.25) AC.push([xx, 3.4 + 2 * Math.sin(2 * Math.PI * xx / 2.5)]);

  var AVION4 = '<path d="M90 120Q90 106 120 106L262 108Q284 110 292 120Q284 130 262 132L120 134Q90 134 90 120Z" class="pl"/>' +
    '<path d="M96 108L104 80H118L128 107Z" class="pl"/><path d="M150 122H225L232 128H158Z" class="pl"/>' +
    '<path d="M268 112Q282 114 286 119H270Z" class="fs"/>' +
    '<g class="fm"><circle cx="140" cy="114" r="1.8"/><circle cx="152" cy="114" r="1.8"/><circle cx="164" cy="114" r="1.8"/><circle cx="176" cy="114" r="1.8"/><circle cx="188" cy="114" r="1.8"/><circle cx="200" cy="114" r="1.8"/><circle cx="212" cy="114" r="1.8"/><circle cx="224" cy="114" r="1.8"/><circle cx="236" cy="114" r="1.8"/><circle cx="248" cy="114" r="1.8"/></g>' +
    '<path d="M186 102V40" class="a ln"/><path d="M186 30L180 42H192Z" class="fa"/><text x="198" y="40" class="ta tb">portance</text>' +
    '<path d="M186 140V200" class="k" style="stroke-width:2.4"/><path d="M186 210L180 198H192Z" class="fk"/><text x="198" y="206" class="tb">poids</text>' +
    '<path d="M296 120H334" class="a ln"/><path d="M346 120L334 114V126Z" class="fa"/><text x="346" y="104" text-anchor="end" class="ta tb">poussée</text>' +
    '<path d="M86 120H28" class="m" style="stroke-width:2.4"/><path d="M16 120L28 114V126Z" class="fm"/><text x="16" y="104" class="tm tb">traînée</text>';
  var LEVIER = '<path d="M14 180H346" class="m"/><path d="M120 124L102 180H138Z" class="pl"/>' +
    '<rect x="30" y="118" width="300" height="6" rx="2" class="fk"/>' +
    '<rect x="45" y="68" width="50" height="50" rx="4" class="pl"/><text x="70" y="98" text-anchor="middle" class="tb">40 kg</text>' +
    '<path d="M320 40V104" class="a ln"/><path d="M320 116L314 104H326Z" class="fa"/><text x="320" y="32" text-anchor="middle" class="ta tb">10 kg</text>' +
    '<path d="M70 124V198M320 124V198" class="m dash"/><path d="M70 200H118M122 200H320" class="k"/><path d="M70 194V206M120 194V206M320 194V206" class="k"/>' +
    '<text x="95" y="216" text-anchor="middle" class="ts">0,5 m</text><text x="220" y="216" text-anchor="middle" class="ts">2 m</text>' +
    '<text x="146" y="170" class="ts tm">point d’appui</text><text x="180" y="236" text-anchor="middle" class="ta tb">40 kg × 0,5 m = 10 kg × 2 m</text>';

  window.FICHES = (window.FICHES || []).concat([
    /* =============== TECHNIQUES =============== */
    {
      id: "machine-vapeur", th: "tech", t: "La machine à vapeur",
      hook: "Faire bouillir de l’eau pour soulever des tonnes : la machine à vapeur a lancé la révolution industrielle et changé le rythme du monde.",
      cover: { k: "wimg", t: "Machine à vapeur", cap: "Wikipédia · Machine à vapeur" },
      s: [
        { h: "Une idée simple", x: "Quand l’eau devient vapeur, son volume est multiplié par plus de **1 600**. Enfermée dans un cylindre, cette vapeur pousse un piston. Un système de bielle et de manivelle transforme ensuite ce va-et-vient en rotation.", v: { k: "flow", steps: ["Le charbon chauffe l’eau de la chaudière", "La vapeur pousse le piston", "Bielle et manivelle : le va-et-vient devient rotation", "La rotation entraîne pompes, métiers à tisser, roues"] } },
        { h: "Newcomen, puis Watt", x: "En **1712**, Thomas Newcomen construit une machine pour pomper l’eau des mines de charbon anglaises, mais elle gaspille beaucoup d’énergie. En **1769**, James Watt la perfectionne avec un **condenseur séparé** : sa machine consomme environ quatre fois moins de charbon.", v: { k: "timeline", ev: [["1712", "Machine de Newcomen pour pomper l’eau des mines"], ["1769", "Brevet du condenseur séparé de James Watt"], ["1804", "Première locomotive à vapeur, de Richard Trevithick"], ["1830", "Ligne Liverpool–Manchester, premier chemin de fer moderne"]] } },
        { h: "La révolution industrielle", x: "Les usines n’ont plus besoin d’être au bord d’une rivière : la vapeur permet de produire partout et en masse. Trains et bateaux à vapeur raccourcissent les distances. Le Royaume-Uni, puis l’Europe et les États-Unis basculent dans l’ère industrielle.", v: { k: "compare", a: { t: "Avant", i: ["Énergie des muscles, du vent et de l’eau", "Ateliers au bord des rivières", "Voyages lents"] }, b: { t: "Avec la vapeur", i: ["Énergie du charbon", "Usines en ville", "Trains et bateaux rapides"] } } },
        { h: "Toujours là", x: "La vapeur n’a pas disparu : la plupart des centrales électriques, au charbon, au gaz ou nucléaires, chauffent de l’eau pour faire tourner des turbines à vapeur. Et l’unité de puissance, le **watt**, rend hommage à James Watt.", v: { k: "flow", steps: ["Source de chaleur : charbon, gaz ou uranium", "L’eau devient vapeur sous pression", "La vapeur fait tourner une turbine", "L’alternateur produit l’électricité"] } }
      ],
      deep: [
        "Dès le Iᵉʳ siècle, Héron d’Alexandrie avait décrit l’éolipile, une sphère que la vapeur faisait tourner, mais elle resta une curiosité. En 1690, le Français Denis Papin imagina un piston mû par la vapeur, ouvrant la voie aux machines de Savery puis de Newcomen.",
        "Watt travaillait comme fabricant d’instruments à l’université de Glasgow quand on lui confia une maquette de machine de Newcomen à réparer. Il comprit que refroidir puis réchauffer le même cylindre à chaque coup gaspillait la chaleur : d’où l’idée de condenser la vapeur dans une chambre séparée.",
        "La révolution industrielle a aussi eu un coût : conditions de travail très dures, travail des enfants, villes enfumées. Et la combustion massive de charbon a amorcé la hausse du CO₂ dans l’atmosphère, toujours mesurable aujourd’hui."
      ],
      wiki: "Machine à vapeur"
    },
    {
      id: "guerre-courants", th: "tech", t: "Courant continu contre courant alternatif",
      hook: "À la fin du XIXᵉ siècle, Edison d’un côté, Tesla et Westinghouse de l’autre, se livrent une « guerre des courants ». L’enjeu : quel courant allait éclairer le monde ?",
      cover: { k: "plot", yl: "tension", xl: "temps", lines: [{ p: [[0, 8], [10, 8]], c: "k", n: "continu", lp: [0.3, 8.8] }, { p: AC, sm: true, c: "a", n: "alternatif", lp: [0.3, 6.3] }] },
      s: [
        { h: "Deux façons de faire circuler le courant", x: "Dans le courant **continu**, les électrons avancent toujours dans le même sens. Dans le courant **alternatif**, ils oscillent d’avant en arrière : en Europe, le courant fait **50 allers-retours par seconde** (50 hertz).", v: { k: "compare", a: { t: "Courant continu", i: ["Toujours dans le même sens", "Piles, batteries, électronique"] }, b: { t: "Courant alternatif", i: ["Change de sens 100 fois par seconde", "Réseau électrique, prises"] } } },
        { h: "Le transformateur fait la différence", x: "Pour transporter l’électricité loin sans trop de pertes, il faut une **très haute tension**. Or, à l’époque, seul le courant alternatif peut être élevé puis abaissé simplement, grâce au **transformateur**. Le système de Tesla et Westinghouse l’emporte dans les années 1890.", v: { k: "flow", steps: ["Centrale : environ 20 000 volts", "Transformateur : jusqu’à 400 000 volts pour le transport", "Lignes à très haute tension", "Transformateurs successifs : 230 volts à la prise"] } },
        { h: "Une bataille d’image", x: "Thomas Edison mène campagne contre l’alternatif en insistant sur ses dangers. Mais en **1893**, Westinghouse éclaire en alternatif l’Exposition universelle de Chicago, puis équipe la centrale des chutes du Niagara. La bataille est gagnée.", v: { k: "timeline", ev: [["1882", "Edison ouvre à New York une centrale à courant continu"], ["1888", "Tesla dépose ses brevets de moteur à courant alternatif"], ["1893", "L’Exposition de Chicago éclairée en alternatif"], ["1896", "Le courant des chutes du Niagara alimente Buffalo"]] } },
        { h: "Le retour du continu", x: "Le continu n’a pas dit son dernier mot : panneaux solaires, batteries et appareils électroniques fonctionnent en continu. Et pour relier des pays par de très longs câbles, notamment sous la mer, on utilise aujourd’hui des lignes **à courant continu à haute tension**.", v: { k: "table", head: ["Usage", "Courant"], rows: [["Prises de la maison", "alternatif, 230 V, 50 Hz"], ["Téléphone, ordinateur", "continu (via le chargeur)"], ["Panneaux solaires, batteries", "continu"], ["Grandes liaisons sous-marines", "continu à haute tension"]] } }
      ],
      deep: [
        "Nikola Tesla, né en 1856 dans l’actuelle Croatie, avait brièvement travaillé pour Edison avant de développer ses propres inventions. Ses brevets sur le moteur à induction et les systèmes polyphasés furent achetés par l’industriel George Westinghouse.",
        "La fréquence du réseau n’est pas la même partout : 50 hertz en Europe et dans la plupart des pays, 60 hertz en Amérique du Nord et dans une partie du Japon. La tension domestique varie aussi : 230 volts en France, 120 volts aux États-Unis.",
        "Sur un réseau électrique, production et consommation doivent être égales à chaque instant. Si la fréquence s’écarte trop de 50 hertz, c’est le signe d’un déséquilibre, que les gestionnaires du réseau corrigent en permanence."
      ],
      wiki: "Guerre des courants"
    },
    {
      id: "avion", th: "tech", t: "Comment un avion tient en l’air",
      hook: "Un Airbus A380 peut décoller à plus de 500 tonnes. Ce qui le soutient ? De l’air qui passe autour de ses ailes.",
      cover: { k: "svg", s: AVION4 },
      s: [
        { h: "Quatre forces", x: "En vol, quatre forces s’affrontent : le **poids** tire l’avion vers le bas, la **portance** des ailes le pousse vers le haut, la **poussée** des moteurs le fait avancer et la **traînée** de l’air le freine. En vol stable, elles s’équilibrent deux à deux.", v: { k: "table", head: ["Force", "Direction", "Origine"], rows: [["Poids", "vers le bas", "la gravité"], ["Portance", "vers le haut", "les ailes"], ["Poussée", "vers l’avant", "les moteurs"], ["Traînée", "vers l’arrière", "la résistance de l’air"]] } },
        { h: "D’où vient la portance ?", x: "L’aile est inclinée et bombée : elle **dévie l’air vers le bas**. En réaction, l’air pousse l’aile vers le haut. Au passage, l’air accélère au-dessus de l’aile et sa pression y baisse : l’aile est aspirée par le dessus autant que poussée par le dessous.", v: { k: "flow", steps: ["L’avion avance : l’air arrive sur l’aile", "L’aile, inclinée et bombée, dévie l’air vers le bas", "Pression plus basse au-dessus, plus haute en dessous", "Résultat : une force vers le haut, la portance"] } },
        { h: "Le mythe du « chemin plus long »", x: "On entend souvent que l’air du dessus va plus vite « parce qu’il a un chemin plus long et doit rejoindre l’air du dessous ». C’est faux : rien ne l’oblige à se retrouver au même moment, et il arrive même **avant**. D’ailleurs, des avions de voltige volent sur le dos.", v: { k: "compare", a: { t: "Explication fausse", i: ["L’air du dessus doit « rattraper » celui du dessous", "Seule la forme bombée compte"] }, b: { t: "Ce qui se passe vraiment", i: ["L’aile dévie l’air vers le bas", "L’inclinaison (l’angle d’attaque) est essentielle"] } } },
        { h: "Des Wright à aujourd’hui", x: "Le **17 décembre 1903**, Orville Wright vole 12 secondes sur 37 mètres à bord du Flyer. Soixante-six ans plus tard, le Concorde et le Boeing 747 font leur premier vol ; aujourd’hui, des dizaines de milliers de vols commerciaux décollent chaque jour.", v: { k: "timeline", ev: [["1890", "L’Éole de Clément Ader fait un bond d’une cinquantaine de mètres"], ["1903", "Premier vol motorisé et contrôlé des frères Wright"], ["1909", "Louis Blériot traverse la Manche"], ["1927", "Lindbergh traverse l’Atlantique sans escale"], ["1969", "Premiers vols du Concorde et du Boeing 747"]] } }
      ],
      deep: [
        "La portance augmente avec le carré de la vitesse, avec la surface des ailes, la densité de l’air et l’angle d’attaque. C’est pourquoi un avion a besoin d’une longue piste pour prendre de la vitesse, et pourquoi il sort ses volets à l’atterrissage, pour augmenter la surface de l’aile à basse vitesse.",
        "Si l’angle d’attaque devient trop grand, l’air ne suit plus la surface de l’aile et la portance s’effondre brutalement : c’est le décrochage. Les pilotes s’entraînent à le reconnaître et à en sortir.",
        "Les oiseaux utilisent les mêmes principes. C’est en les observant que des pionniers comme l’Allemand Otto Lilienthal, qui réalisa environ 2 000 vols en planeur dans les années 1890, ont compris comment contrôler un engin volant."
      ],
      wiki: "Portance (aérodynamique)"
    },
    {
      id: "moteur", th: "tech", t: "Le moteur à quatre temps",
      hook: "Admission, compression, combustion, échappement : depuis près de 150 ans, la plupart des voitures avancent au rythme de ce cycle.",
      cover: { k: "cycle", steps: ["Admission : air et carburant entrent", "Compression : le piston remonte", "Combustion : l’étincelle enflamme le mélange", "Échappement : les gaz sont expulsés"], c: "Le cycle à quatre temps" },
      s: [
        { h: "Le principe", x: "Dans un cylindre, un **piston** monte et descend. Un mélange d’air et de carburant y est comprimé puis enflammé : les gaz chauds poussent violemment le piston. Une bielle et un **vilebrequin** transforment ce va-et-vient en rotation, qui entraîne les roues.", v: { k: "flow", steps: ["Le mélange s’enflamme", "Le piston est poussé vers le bas", "La bielle fait tourner le vilebrequin", "La boîte de vitesses transmet la rotation aux roues"] } },
        { h: "Une invention franco-allemande", x: "Le Français **Alphonse Beau de Rochas** décrit le cycle à quatre temps en 1862, et l’Allemand **Nicolaus Otto** construit en 1876 le premier moteur qui l’applique avec succès. En 1886, Carl Benz fait breveter sa voiture à moteur.", v: { k: "timeline", ev: [["1862", "Beau de Rochas décrit le cycle à quatre temps"], ["1876", "Moteur à quatre temps de Nicolaus Otto"], ["1886", "Carl Benz brevette sa voiture à moteur"], ["1893", "Premier prototype du moteur de Rudolf Diesel"], ["1908", "Lancement de la Ford T"]] } },
        { h: "Essence ou diesel", x: "Dans un moteur à essence, une **bougie** produit l’étincelle. Dans un moteur **Diesel**, l’air est tellement comprimé qu’il devient brûlant : le gazole injecté s’enflamme tout seul. Le diesel consomme moins, mais sans filtres il émet davantage de particules et d’oxydes d’azote.", v: { k: "compare", a: { t: "Essence", i: ["Allumage par une bougie", "Compression modérée"] }, b: { t: "Diesel", i: ["Allumage spontané par compression", "Compression beaucoup plus forte"] } } },
        { h: "Un rendement limité", x: "Un moteur thermique de voiture ne transforme au mieux qu’environ **30 à 40 %** de l’énergie du carburant en mouvement ; le reste part en chaleur. Un moteur électrique, lui, dépasse souvent **90 %**.", v: { k: "bar", items: [["Moteur à essence", 35, "≈ 30–38 %"], ["Moteur diesel", 40, "≈ 35–42 %"], ["Moteur électrique", 92, "90 % et plus"]], hl: 2, cap: "Rendement maximal approximatif" } }
      ],
      deep: [
        "Les moteurs à deux temps, plus simples et plus légers, réalisent le cycle en un seul tour de vilebrequin. On les trouve sur certaines tronçonneuses, débroussailleuses ou petits scooters, mais ils polluent davantage.",
        "Le moteur à quatre temps a fait naître l’automobile de masse : en 1913, Henry Ford introduit la chaîne de montage mobile, qui réduit fortement le temps d’assemblage de la Ford T et son prix.",
        "Les transports représentent environ 15 % des émissions mondiales de gaz à effet de serre (GIEC, 2022). Le passage aux moteurs électriques, plus efficaces, est l’un des grands chantiers industriels de ce siècle."
      ],
      wiki: "Moteur à quatre temps"
    },
    {
      id: "chiffrement", th: "tech", t: "L’art de chiffrer les messages",
      hook: "De Jules César à ton appli de messagerie, cacher un message à ceux qui l’interceptent est un jeu vieux de deux mille ans.",
      cover: { k: "table", head: ["Message clair", "Message chiffré"], rows: [["VENI", "YHQL"], ["VIDI", "YLGL"], ["VICI", "YLFL"]], hl: [[1, 1], [2, 1], [3, 1]], cap: "Le chiffre de César : chaque lettre est décalée de 3 rangs (V→Y, E→H…)" },
      s: [
        { h: "Le chiffre de César", x: "Selon l’historien Suétone, Jules César remplaçait chaque lettre par celle située **trois rangs plus loin** dans l’alphabet. Efficace contre un lecteur pressé… mais il n’existe que 25 décalages possibles : on le casse en quelques minutes.", v: { k: "stat", v: "25", l: "clés possibles seulement pour un chiffre de César : il suffit de toutes les essayer" } },
        { h: "Casser un code par les fréquences", x: "Au IXᵉ siècle, le savant arabe **Al-Kindi** décrit l’analyse des fréquences : dans un long texte, certaines lettres reviennent plus que d’autres. En français, le **E** est de loin la plus fréquente. Il suffit de repérer la lettre la plus courante du message chiffré.", v: { k: "bar", items: [["E", 14.7], ["S", 7.9], ["A", 7.6], ["I", 7.5], ["T", 7.2], ["N", 7.1]], unit: " %", hl: 0, cap: "Fréquence des lettres les plus courantes en français" } },
        { h: "Enigma et Alan Turing", x: "Pendant la Seconde Guerre mondiale, l’armée allemande chiffre ses messages avec la machine **Enigma**, réputée inviolable. À Bletchley Park, en Angleterre, Alan Turing et son équipe, s’appuyant sur les travaux de cryptologues polonais, parviennent à la casser.", v: { k: "wimg", t: "Enigma (machine)" } },
        { h: "La clé publique", x: "En 1976-1977, une révolution : la **cryptographie à clé publique**. Chacun possède une clé publique, qui sert à chiffrer, et une clé privée, la seule capable de déchiffrer. C’est elle qui protège tes paiements en ligne et le petit cadenas des sites « https ».", v: { k: "flow", steps: ["Alice publie sa clé publique, comme un cadenas ouvert", "Bob s’en sert pour verrouiller son message", "Le message circule, illisible pour les autres", "Seule la clé privée d’Alice peut l’ouvrir"] } }
      ],
      deep: [
        "La cryptographie (l’art de chiffrer) et la cryptanalyse (l’art de casser les chiffres) progressent ensemble. Au XVIᵉ siècle, le chiffre dit de Vigenère, qui utilise un mot-clé pour faire varier le décalage, résista près de trois siècles avant d’être cassé au XIXᵉ, notamment par Charles Babbage et Friedrich Kasiski.",
        "Le système RSA, du nom de ses inventeurs Rivest, Shamir et Adleman (1977), repose sur une propriété des nombres premiers : multiplier deux grands nombres premiers est facile, mais retrouver ces deux nombres à partir de leur produit est extrêmement long, même pour un ordinateur.",
        "Les ordinateurs quantiques pourraient un jour casser ce type de chiffrement. Des algorithmes dits « post-quantiques » sont déjà en cours de déploiement pour s’en protéger."
      ],
      wiki: "Cryptographie"
    },
    {
      id: "nucleaire", th: "tech", t: "Comment marche une centrale nucléaire",
      hook: "En France, environ deux tiers de l’électricité viennent de l’atome. Au cœur de chaque centrale : une réaction en chaîne soigneusement contrôlée.",
      cover: { k: "wimg", t: "Centrale nucléaire", cap: "Wikipédia · Centrale nucléaire" },
      s: [
        { h: "La fission", x: "Quand un neutron percute un noyau d’**uranium 235**, celui-ci se casse en deux, libère de l’énergie… et deux ou trois nouveaux neutrons. Ceux-ci peuvent casser d’autres noyaux : c’est la **réaction en chaîne**.", v: { k: "flow", steps: ["Un neutron frappe un noyau d’uranium 235", "Le noyau se casse en deux et libère de la chaleur", "2 ou 3 neutrons sont libérés", "Ils cassent d’autres noyaux : réaction en chaîne"] } },
        { h: "Contrôler la réaction", x: "Dans un réacteur, la réaction doit rester stable : en moyenne, chaque fission doit en provoquer exactement une autre. Des **barres de contrôle**, qui absorbent les neutrons, permettent de la ralentir ou de l’arrêter. Une bombe, elle, laisse la réaction s’emballer.", v: { k: "compare", a: { t: "Réacteur", i: ["Réaction stable et contrôlée", "Uranium peu enrichi (environ 3 à 5 %)"] }, b: { t: "Bombe", i: ["Réaction qui s’emballe en un instant", "Matière très fortement enrichie"] } } },
        { h: "Une grosse bouilloire", x: "Au fond, une centrale nucléaire chauffe de l’eau : la fission produit de la chaleur, l’eau devient vapeur, la vapeur fait tourner une turbine reliée à un alternateur. Les grandes tours de refroidissement rejettent surtout… de la vapeur d’eau.", v: { k: "flow", steps: ["Fission dans le cœur du réacteur", "L’eau chauffée produit de la vapeur", "La vapeur fait tourner la turbine", "L’alternateur produit l’électricité"] } },
        { h: "Atouts et débats", x: "Le nucléaire émet très peu de CO₂ et produit beaucoup d’électricité en continu. En contrepartie, il génère des **déchets radioactifs**, dont certains restent dangereux pendant des centaines de milliers d’années, et le risque d’accident grave, comme à Tchernobyl (1986) ou Fukushima (2011), doit être maîtrisé.", v: { k: "compare", a: { t: "Atouts", i: ["Très peu de CO₂", "Production stable et pilotable", "Peu de place au sol"] }, b: { t: "Défis", i: ["Déchets à très long terme", "Risque d’accident à maîtriser", "Coût et durée des chantiers"] } } }
      ],
      deep: [
        "La première réaction en chaîne contrôlée a été obtenue le 2 décembre 1942 à Chicago par l’équipe d’Enrico Fermi, dans une pile de graphite et d’uranium construite sous les gradins d’un stade.",
        "La France compte 57 réacteurs en service, répartis dans 18 centrales, dont l’EPR de Flamanville raccordé au réseau en décembre 2024. En 2025, le nucléaire a fourni environ 68 % de l’électricité produite en France métropolitaine.",
        "La fusion nucléaire, qui alimente le Soleil, libérerait encore plus d’énergie sans déchets à vie longue. Le projet international ITER, en construction à Cadarache (Bouches-du-Rhône), doit démontrer sa faisabilité, mais une production d’électricité commerciale reste lointaine."
      ],
      wiki: "Centrale nucléaire"
    },
    {
      id: "photographie", th: "tech", t: "L’invention de la photographie",
      hook: "Il a fallu des heures de pose pour la première photographie. Aujourd’hui, l’humanité en prend des milliards chaque jour.",
      cover: { k: "wimg", t: "Point de vue du Gras", cap: "Nicéphore Niépce, Point de vue du Gras (vers 1827)" },
      s: [
        { h: "La chambre noire", x: "Le principe est connu depuis l’Antiquité : dans une pièce obscure percée d’un petit trou, l’image de l’extérieur se projette à l’envers sur le mur d’en face. C’est la **camera obscura**. Restait à **fixer** cette image.", v: { k: "flow", steps: ["La lumière entre par un petit trou", "L’image se projette à l’envers", "Une surface sensible à la lumière l’enregistre", "Il faut ensuite la fixer pour qu’elle ne noircisse pas"] } },
        { h: "Niépce et Daguerre", x: "Vers **1827**, Nicéphore Niépce obtient la plus ancienne photographie conservée, prise depuis sa fenêtre en Bourgogne, avec une pose de plusieurs heures, voire plusieurs jours. Son associé **Louis Daguerre** met au point le daguerréotype, rendu public en **1839**.", v: { k: "timeline", ev: [["≈ 1827", "*Point de vue du Gras*, de Niépce"], ["1839", "Le daguerréotype est rendu public à Paris"], ["1888", "Kodak : « Appuyez sur le bouton, nous faisons le reste »"], ["1936", "Pellicule couleur Kodachrome pour les photos"], ["1975", "Premier appareil photo numérique, chez Kodak"]] } },
        { h: "Du film au capteur", x: "Les appareils argentiques utilisaient une pellicule couverte de sels d’argent, qui noircissent à la lumière. Un appareil numérique remplace la pellicule par un **capteur** couvert de millions de photosites, qui transforment la lumière en signal électrique.", v: { k: "compare", a: { t: "Argentique", i: ["Pellicule aux sels d’argent", "Développement chimique", "Nombre de vues limité"] }, b: { t: "Numérique", i: ["Capteur à photosites", "Image visible tout de suite", "Stockage presque illimité"] } } },
        { h: "Les trois réglages de base", x: "Trois réglages contrôlent la lumière : l’**ouverture** (la taille du trou, qui joue aussi sur le flou de l’arrière-plan), la **vitesse** (la durée d’exposition, qui fige ou rend flou le mouvement) et la **sensibilité ISO** (qui éclaircit l’image mais ajoute du bruit).", v: { k: "table", head: ["Réglage", "Pour plus de lumière", "Effet secondaire"], rows: [["Ouverture (f/)", "ouvrir davantage", "arrière-plan plus flou"], ["Vitesse", "pose plus longue", "mouvement flou"], ["ISO", "valeur plus haute", "grain, bruit"]] } }
      ],
      deep: [
        "Le Britannique William Henry Fox Talbot inventa à la même époque le calotype (1841), qui produisait un négatif sur papier permettant de tirer plusieurs épreuves positives. C’est ce principe négatif-positif, et non le daguerréotype, une image unique, qui a dominé la photographie argentique.",
        "Le mot « photographie » vient du grec et signifie « écrire avec la lumière ». Il a été popularisé vers 1839 par l’astronome britannique John Herschel, entre autres.",
        "Le premier appareil photo numérique, construit en 1975 par l’ingénieur Steven Sasson chez Kodak, pesait près de 4 kilos et enregistrait en 23 secondes des images de 0,01 mégapixel sur une cassette. Kodak ne sut pas tirer parti de cette invention."
      ],
      wiki: "Photographie"
    },
    {
      id: "levier", th: "tech", t: "Donnez-moi un point d’appui",
      hook: "« Donnez-moi un point d’appui et je soulèverai le monde. » La phrase prêtée à Archimède résume le principe des machines simples.",
      cover: { k: "svg", s: LEVIER },
      s: [
        { h: "La loi du levier", x: "Une barre posée sur un **point d’appui** permet de soulever une lourde charge avec une petite force, à condition d’appuyer loin du pivot. Archimède l’a énoncé au IIIᵉ siècle av. J.-C. : force × distance d’un côté = force × distance de l’autre.", v: { k: "formula", f: "F₁ × d₁ = F₂ × d₂", leg: [["F", "force ou poids"], ["d", "distance au point d’appui"], ["exemple", "10 kg à 2 m équilibrent 40 kg à 50 cm"]] } },
        { h: "Rien n’est gratuit", x: "Le levier ne crée pas d’énergie : ce qu’on gagne en force, on le perd en distance. Si le bras où tu appuies est 4 fois plus long, tu forces 4 fois moins… mais ta main doit descendre de 4 cm pour soulever la charge de 1 cm.", v: { k: "compare", a: { t: "On gagne", i: ["De la force : 4 fois moins d’effort"] }, b: { t: "On perd", i: ["De la distance : 4 fois plus de chemin"] } } },
        { h: "Les machines simples", x: "On recense traditionnellement six **machines simples** : le levier, la poulie, le plan incliné, le coin, la vis et le treuil. Toutes les machines mécaniques plus complexes en sont des combinaisons.", v: { k: "table", head: ["Machine", "Exemple"], rows: [["Levier", "pied-de-biche, balançoire"], ["Poulie", "grue, store"], ["Plan incliné", "rampe, route en lacets"], ["Coin", "hache, couteau"], ["Vis", "tire-bouchon, cric"], ["Treuil", "puits, manivelle"]] } },
        { h: "Les leviers de ton corps", x: "Ton squelette est un ensemble de leviers. Quand tu plies le bras, le biceps tire sur l’avant-bras tout près du coude, qui sert de pivot. Il doit fournir une force bien supérieure à la charge tenue dans la main, mais celle-ci se déplace vite et loin.", v: { k: "stat", v: "≈ × 8", l: "force fournie par le biceps par rapport au poids tenu dans la main (ordre de grandeur)" } }
      ],
      deep: [
        "La célèbre phrase est rapportée par des auteurs bien postérieurs à Archimède, notamment Pappus d’Alexandrie. Archimède, tué en 212 av. J.-C. lors de la prise de Syracuse par les Romains, a laissé un traité sur l’équilibre des plans où il démontre la loi du levier.",
        "On classe les leviers selon la place du point d’appui : entre la force et la charge (balançoire, pied-de-biche), avec la charge au milieu (brouette, casse-noix) ou avec la force au milieu (pince à épiler, avant-bras).",
        "La même idée se retrouve dans les engrenages et les vélos : un petit pignon à l’arrière fait aller vite mais demande plus d’effort, un grand pignon facilite les montées au prix de pédaler plus souvent."
      ],
      wiki: "Levier (mécanique)"
    },
    {
      id: "reseaux-neurones", th: "tech", t: "Comment une machine apprend",
      hook: "On ne programme pas une IA règle par règle : on lui montre des exemples, et elle ajuste elle-même des millions de réglages.",
      cover: { k: "svg", s: neural() },
      s: [
        { h: "Un neurone artificiel", x: "Inspiré de loin du neurone biologique, un **neurone artificiel** reçoit des nombres, multiplie chacun par un **poids**, additionne le tout et « s’active » plus ou moins. Seul, il ne sait pas grand-chose ; par millions, il devient puissant.", v: { k: "flow", steps: ["Entrées : par exemple les pixels d’une image", "Chaque entrée est multipliée par un poids", "Le neurone additionne et s’active plus ou moins", "Sa sortie alimente les neurones de la couche suivante"] } },
        { h: "Apprendre, c’est corriger ses erreurs", x: "Au départ, les poids sont tirés au hasard et le réseau se trompe. On lui montre des milliers d’exemples avec la bonne réponse (« chat », « chien »). À chaque erreur, un algorithme ajuste légèrement tous les poids pour la réduire : c’est l’**entraînement**.", v: { k: "cycle", steps: ["Le réseau fait une prédiction", "On la compare à la bonne réponse", "On mesure l’erreur", "On ajuste un peu les poids"], c: "Répété des millions de fois" } },
        { h: "Une longue histoire", x: "L’idée date de **1958** avec le perceptron de Frank Rosenblatt. Elle connaît des hauts et des bas, puis explose dans les années **2010**, grâce à d’énormes quantités de données et aux processeurs graphiques capables de calculer très vite.", v: { k: "timeline", ev: [["1943", "McCulloch et Pitts : premier modèle mathématique du neurone"], ["1958", "Le perceptron de Frank Rosenblatt"], ["1986", "La rétropropagation du gradient se diffuse"], ["2012", "AlexNet domine la reconnaissance d’images"], ["2016", "AlphaGo bat le champion de go Lee Sedol"]] } },
        { h: "Forces et limites", x: "Ces systèmes excellent à repérer des régularités : reconnaître des images, traduire, produire du texte. Mais ils peuvent se tromper avec aplomb, reproduire les biais de leurs données d’entraînement, et il est souvent difficile de savoir **pourquoi** ils donnent une réponse.", v: { k: "compare", a: { t: "Ce qu’ils font bien", i: ["Reconnaître des formes", "Traduire, résumer", "Repérer des régularités"] }, b: { t: "Leurs limites", i: ["Des erreurs dites avec assurance", "Les biais des données", "Un raisonnement difficile à expliquer"] } } }
      ],
      deep: [
        "Les grands modèles de langage, qui font fonctionner les assistants conversationnels, sont des réseaux de neurones entraînés à prédire la suite d’un texte sur d’immenses quantités de données, avec des milliards de paramètres. Ils sont ensuite ajustés pour répondre de façon utile.",
        "L’expression « intelligence artificielle » a été proposée en 1956 lors d’un atelier au Dartmouth College, aux États-Unis. Les approches de l’époque reposaient surtout sur des règles logiques écrites à la main, plutôt que sur l’apprentissage à partir d’exemples.",
        "En 2024, le prix Nobel de physique a été attribué à John Hopfield et Geoffrey Hinton pour leurs travaux fondateurs sur les réseaux de neurones artificiels."
      ],
      wiki: "Réseau de neurones artificiels"
    },
    {
      id: "batterie", th: "tech", t: "La batterie lithium-ion",
      hook: "Téléphone, ordinateur, voiture électrique : presque tout ce qui se recharge fonctionne grâce à des ions lithium qui font des allers-retours.",
      cover: { k: "wimg", t: "Accumulateur lithium-ion", cap: "Wikipédia · Accumulateur lithium-ion" },
      s: [
        { h: "Des ions qui voyagent", x: "Une batterie a deux électrodes séparées par un électrolyte. Pendant la **charge**, les ions lithium migrent vers l’électrode en graphite et s’y logent. Pendant la **décharge**, ils repartent vers l’autre électrode, tandis que les électrons passent par le circuit… et alimentent ton téléphone.", v: { k: "compare", a: { t: "Charge", i: ["Le chargeur pousse les électrons", "Les ions lithium vont se loger dans le graphite"] }, b: { t: "Décharge", i: ["Les ions repartent vers l’oxyde métallique", "Les électrons passent par l’appareil"] } } },
        { h: "Pourquoi le lithium ?", x: "Le lithium est le **métal le plus léger**, et il cède très facilement un électron. Résultat : une batterie lithium-ion stocke beaucoup d’énergie pour son poids, bien plus que les anciennes batteries au plomb ou au nickel.", v: { k: "bar", items: [["Plomb-acide", 35, "≈ 30–40 Wh/kg"], ["Nickel-métal hydrure", 80, "≈ 60–120 Wh/kg"], ["Lithium-ion", 220, "≈ 150–270 Wh/kg"]], hl: 2, cap: "Énergie stockée par kilo (ordres de grandeur)" } },
        { h: "Un prix Nobel", x: "Le prix Nobel de chimie **2019** a récompensé John Goodenough, Stanley Whittingham et Akira Yoshino pour son invention. Sony commercialise la première batterie lithium-ion en **1991**. Son prix a depuis été divisé par plus de 10, ce qui a rendu possibles les voitures électriques.", v: { k: "timeline", ev: [["années 1970", "Whittingham conçoit une première batterie au lithium"], ["1980", "Goodenough propose la cathode à l’oxyde de cobalt"], ["1985", "Yoshino met au point un prototype commercialisable"], ["1991", "Sony lance la première batterie lithium-ion"], ["2019", "Prix Nobel de chimie pour les trois inventeurs"]] } },
        { h: "Usure et recyclage", x: "À chaque cycle, une petite partie du lithium se retrouve piégée : la batterie perd peu à peu de sa capacité. La chaleur et les longues périodes à 100 % accélèrent l’usure. Le recyclage, qui récupère lithium, cobalt et nickel, devient un enjeu majeur.", v: { k: "flow", steps: ["Extraction : lithium, cobalt, nickel, graphite", "Fabrication des cellules", "Usage : des centaines à des milliers de cycles", "Recyclage des métaux"] } }
      ],
      deep: [
        "John Goodenough a reçu le prix Nobel à 97 ans, ce qui fait de lui le lauréat le plus âgé de l’histoire de ce prix. Il est mort en 2023, à 100 ans.",
        "Une batterie lithium-ion peut prendre feu si elle est percée, écrasée ou surchauffée, car son électrolyte est inflammable. C’est pourquoi on la transporte en cabine dans les avions, et pourquoi de nouvelles technologies, comme les batteries « tout solide », sont à l’étude.",
        "Pour ménager la batterie de ton téléphone, mieux vaut éviter de la laisser longtemps à 0 % ou à 100 % et la protéger de la chaleur. La plupart des téléphones récents proposent d’ailleurs une option de charge optimisée."
      ],
      wiki: "Accumulateur lithium-ion"
    },

    /* =============== SCIENCES =============== */
    {
      id: "gravitation", th: "sciences", t: "La gravitation de Newton",
      hook: "La même force fait tomber une pomme et tourner la Lune autour de la Terre. En 1687, Isaac Newton l’a mise en équation.",
      cover: { k: "formula", f: "F = G × m₁ × m₂ / d²", leg: [["F", "force d’attraction"], ["m₁, m₂", "masses des deux corps"], ["d", "distance entre eux"], ["G", "constante de gravitation"]] },
      s: [
        { h: "Une loi universelle", x: "Dans ses *Principia* (**1687**), Newton affirme que deux corps s’attirent avec une force proportionnelle à leurs masses et inversement proportionnelle au **carré** de leur distance. La même loi vaut sur Terre et dans le ciel : une révolution.", v: { k: "bar", items: [["À la distance d", 100, "100 %"], ["À 2 d", 25, "25 %"], ["À 3 d", 11.1, "11 %"], ["À 4 d", 6.25, "6 %"]], hl: 0, cap: "Force d’attraction quand la distance augmente" } },
        { h: "La Lune tombe", x: "La Lune tombe vers la Terre en permanence… mais elle avance si vite qu’elle « rate » la Terre à chaque instant : c’est une **orbite**. Newton l’illustrait avec un boulet de canon tiré du haut d’une montagne, de plus en plus fort.", v: { k: "flow", steps: ["Boulet tiré doucement : il tombe au pied de la montagne", "Plus fort : il tombe plus loin", "Encore plus fort : la Terre courbe sous lui", "Assez vite : il tourne autour sans jamais toucher le sol"] } },
        { h: "Le poids n’est pas la masse", x: "La **masse** mesure la quantité de matière et ne change pas. Le **poids** est la force avec laquelle un astre t’attire. Sur la Lune, ta masse reste la même, mais tu pèses environ **six fois moins** que sur Terre.", v: { k: "bar", items: [["Terre", 100, "100 %"], ["Lune", 16.5, "≈ 17 %"], ["Mars", 38, "≈ 38 %"], ["Jupiter", 253, "≈ 253 %"]], hl: 1, cap: "Poids d’une même personne selon l’astre" } },
        { h: "Les limites de Newton", x: "La loi de Newton suffit pour envoyer des sondes vers Mars. Mais elle n’explique pas tout : l’orbite de Mercure s’écarte légèrement de ses prédictions. En **1915**, la relativité générale d’Einstein décrit la gravitation comme une **courbure de l’espace-temps** et résout ce mystère.", v: { k: "compare", a: { t: "Newton (1687)", i: ["Une force qui agit à distance", "Très précise à notre échelle"] }, b: { t: "Einstein (1915)", i: ["Une courbure de l’espace-temps", "Indispensable près des astres très massifs"] } } }
      ],
      deep: [
        "L’histoire de la pomme tombée sur la tête de Newton est sans doute embellie. Mais selon son ami William Stukeley, Newton racontait que la chute d’une pomme dans son jardin l’avait fait réfléchir à la gravitation, vers 1666.",
        "La constante G n’a été mesurée qu’en 1798 par Henry Cavendish, grâce à une balance de torsion capable de détecter l’attraction minuscule entre des boules de plomb. Cette mesure a permis d’en déduire la masse de la Terre.",
        "En 1846, Urbain Le Verrier calcula la position d’une planète inconnue à partir des perturbations de l’orbite d’Uranus, en appliquant la loi de Newton. Neptune fut observée quelques semaines plus tard, presque exactement à l’endroit prévu."
      ],
      wiki: "Loi universelle de la gravitation"
    },
    {
      id: "big-bang", th: "sciences", t: "Le Big Bang",
      hook: "Il y a 13,8 milliards d’années, l’Univers était infiniment plus chaud et plus dense qu’aujourd’hui. Depuis, il ne cesse de s’étendre.",
      cover: { k: "timeline", ev: [["0", "Big Bang : l’Univers est extrêmement chaud et dense"], ["≈ 3 minutes", "Formation des premiers noyaux : hydrogène, hélium"], ["≈ 380 000 ans", "L’Univers devient transparent"], ["≈ 200 millions d’années", "Premières étoiles"], ["≈ 9,2 milliards d’années", "Naissance du Soleil et de la Terre"], ["13,8 milliards d’années", "Aujourd’hui"]] },
      s: [
        { h: "Un Univers en expansion", x: "En **1927**, le prêtre et physicien belge **Georges Lemaître** propose que l’Univers est en expansion. En **1929**, Edwin Hubble observe que les galaxies lointaines s’éloignent d’autant plus vite qu’elles sont loin. En remontant le film, tout était concentré dans un état très dense.", v: { k: "flow", steps: ["Les galaxies s’éloignent les unes des autres", "Plus elles sont loin, plus elles s’éloignent vite", "En remontant le temps, elles étaient plus proches", "Au départ : un état extrêmement chaud et dense"] } },
        { h: "Pas une explosion", x: "Le Big Bang n’est pas une bombe qui aurait explosé à un endroit précis : c’est **l’espace lui-même** qui s’étire, partout à la fois. Comme des points dessinés sur un ballon qu’on gonfle : chacun voit les autres s’éloigner, sans qu’aucun soit au centre.", v: { k: "compare", a: { t: "Idée reçue", i: ["Une explosion en un point", "Un centre de l’Univers"] }, b: { t: "Ce que dit la théorie", i: ["L’espace s’étire partout", "Aucun centre"] } } },
        { h: "La plus vieille lumière", x: "En **1965**, Arno Penzias et Robert Wilson captent par hasard un faible rayonnement venant de toutes les directions : le **fond diffus cosmologique**, la plus ancienne lumière de l’Univers, émise 380 000 ans après le Big Bang. Il leur vaut le prix Nobel en 1978.", v: { k: "wimg", t: "Fond diffus cosmologique" } },
        { h: "Ce qu’on ignore encore", x: "La matière ordinaire, celle des étoiles et de nos corps, ne forme qu’environ **5 %** du contenu de l’Univers. Le reste est attribué à une **matière noire** invisible et à une mystérieuse **énergie noire**, qui accélère l’expansion.", v: { k: "bar", items: [["Énergie noire", 68], ["Matière noire", 27], ["Matière ordinaire", 5]], unit: " %", hl: 2, cap: "Composition de l’Univers selon la mission Planck" } }
      ],
      deep: [
        "Le nom « Big Bang » a été lancé en 1949 à la radio de la BBC par l’astronome Fred Hoyle, qui défendait une théorie concurrente : un Univers stationnaire, sans commencement. L’expression, d’abord moqueuse, est restée.",
        "Ce qui s’est passé à l’instant zéro reste inconnu : nos théories cessent de fonctionner quand la densité devient extrême. Le Big Bang décrit l’évolution de l’Univers depuis un état très chaud et dense, pas son origine absolue.",
        "Le télescope spatial James-Webb, lancé fin 2021, observe des galaxies formées quelques centaines de millions d’années seulement après le Big Bang, ce qui permet de tester les modèles de formation des premières étoiles."
      ],
      wiki: "Big Bang"
    },
    {
      id: "tableau-periodique", th: "sciences", t: "Le tableau périodique",
      hook: "Tout ce qui t’entoure est fait d’à peine une centaine d’éléments. En 1869, Mendeleïev les a rangés… en laissant des cases vides pour ceux qu’on ne connaissait pas encore.",
      cover: { k: "svg", s: periodic(), cap: "Le tableau simplifié, sans les lanthanides et actinides" },
      s: [
        { h: "Le pari de Mendeleïev", x: "En **1869**, le chimiste russe **Dmitri Mendeleïev** range les 63 éléments alors connus par masse croissante et remarque que leurs propriétés reviennent **périodiquement**. Il ose laisser des cases vides et prédire les éléments manquants.", v: { k: "wimg", t: "Dmitri Mendeleïev" } },
        { h: "Des prédictions vérifiées", x: "Mendeleïev annonce notamment un « eka-aluminium » et un « eka-silicium ». Le **gallium** (1875) et le **germanium** (1886) sont découverts peu après, avec des propriétés très proches de ses prédictions. Le tableau devient incontournable.", v: { k: "table", head: ["Prédit par Mendeleïev", "Découvert", "Année"], rows: [["Eka-aluminium", "Gallium", "1875"], ["Eka-bore", "Scandium", "1879"], ["Eka-silicium", "Germanium", "1886"]] } },
        { h: "Comment le lire", x: "Les éléments sont rangés par **numéro atomique**, le nombre de protons du noyau. Chaque ligne est une **période**, chaque colonne une **famille** aux propriétés voisines : métaux alcalins très réactifs à gauche, gaz nobles presque inertes à droite.", v: { k: "table", head: ["Famille", "Exemples", "Caractère"], rows: [["Métaux alcalins (col. 1)", "sodium, potassium", "très réactifs"], ["Métaux de transition", "fer, cuivre, or", "solides, conducteurs"], ["Halogènes (col. 17)", "fluor, chlore", "très réactifs"], ["Gaz nobles (col. 18)", "hélium, néon, argon", "presque inertes"]] } },
        { h: "118 éléments", x: "Le tableau compte aujourd’hui **118 éléments**. Les plus légers existent dans la nature ; les plus lourds ont été fabriqués en laboratoire et ne vivent souvent qu’une fraction de seconde. Le dernier nommé, l’oganesson, a reçu son nom en 2016.", v: { k: "stat", v: "118", l: "éléments connus, du plus léger, l’hydrogène, au plus lourd, l’oganesson" } }
      ],
      deep: [
        "Mendeleïev n’était pas seul : l’Allemand Lothar Meyer proposa une classification proche à la même époque, et l’Anglais John Newlands avait remarqué dès 1865 une « loi des octaves », moquée à l’époque. La force de Mendeleïev fut d’oser prédire.",
        "L’élément 101 a été baptisé mendélévium en son honneur. D’autres noms rendent hommage à des savants (curium, einsteinium), à des lieux (francium, ou gallium, qui évoque la Gaule) ou à des mythes (titane, prométhium).",
        "L’Univers est composé en masse d’environ trois quarts d’hydrogène et d’un quart d’hélium. Presque tous les autres éléments, comme le carbone de ton corps ou le fer de ton sang, ont été fabriqués au cœur des étoiles ou lors de leur explosion."
      ],
      wiki: "Tableau périodique des éléments"
    },
    {
      id: "quantique", th: "sciences", t: "L’étrange monde quantique",
      hook: "À l’échelle des atomes, la lumière se comporte tantôt comme une onde, tantôt comme une particule. Et la matière aussi.",
      cover: { k: "svg", s: young() },
      s: [
        { h: "Les fentes de Young", x: "Vers **1801**, Thomas Young fait passer de la lumière par deux fentes très fines. Sur l’écran apparaissent des **bandes** claires et sombres, comme quand deux vagues se croisent sur l’eau : la lumière se comporte comme une **onde**.", v: { k: "flow", steps: ["Une source de lumière", "Deux fentes très fines", "Les deux ondes se superposent", "Bandes claires et sombres : des interférences"] } },
        { h: "Mais aussi des grains", x: "En **1905**, Einstein explique l’effet photoélectrique en supposant que la lumière est faite de grains d’énergie, les **photons**. Et si l’on envoie les photons un par un à travers les deux fentes, les bandes réapparaissent peu à peu : chaque grain se comporte aussi comme une onde.", v: { k: "compare", a: { t: "Comme une onde", i: ["Interférences", "Diffraction"] }, b: { t: "Comme une particule", i: ["Arrive en un point précis", "Énergie par paquets : les photons"] } } },
        { h: "La matière aussi", x: "En **1924**, Louis de Broglie propose que les particules de matière, comme les électrons, se comportent aussi comme des ondes. C’est confirmé en 1927 : les électrons font eux aussi des interférences. C’est le cœur de la **mécanique quantique**.", v: { k: "timeline", ev: [["1900", "Max Planck : l’énergie s’échange par paquets"], ["1905", "Einstein et les photons"], ["1924", "Louis de Broglie : la matière est aussi une onde"], ["1925–1927", "Heisenberg, Schrödinger : la mécanique quantique"], ["1935", "Le chat de Schrödinger"]] } },
        { h: "Le chat de Schrödinger", x: "En **1935**, Erwin Schrödinger imagine un chat enfermé avec un mécanisme déclenché par un atome radioactif. Tant qu’on n’observe pas, l’atome est dans une **superposition** d’états… et le chat serait à la fois mort et vivant. Une façon de montrer combien la théorie heurte l’intuition.", v: { k: "compare", a: { t: "Monde quotidien", i: ["Un objet est ici ou là", "Le chat est mort ou vivant"] }, b: { t: "Monde quantique", i: ["Superposition de plusieurs états", "La mesure fait apparaître un résultat"] } } }
      ],
      deep: [
        "La mécanique quantique est l’une des théories les mieux vérifiées de la physique. Elle explique la stabilité des atomes, la chimie, le fonctionnement des lasers, des transistors et des panneaux solaires.",
        "Son interprétation reste débattue. Einstein, qui avait pourtant contribué à la fonder, n’acceptait pas son caractère probabiliste et aurait résumé ses doutes ainsi : « Dieu ne joue pas aux dés. »",
        "En 2022, le prix Nobel de physique a récompensé Alain Aspect, John Clauser et Anton Zeilinger pour leurs expériences sur l’intrication, un phénomène où deux particules restent liées quelle que soit la distance qui les sépare."
      ],
      wiki: "Mécanique quantique"
    },
    {
      id: "nombres-premiers", th: "sciences", t: "Les nombres premiers",
      hook: "2, 3, 5, 7, 11, 13… Divisibles seulement par 1 et par eux-mêmes, ils sont les « atomes » des nombres. Et ils protègent tes paiements en ligne.",
      cover: { k: "svg", s: primes(), cap: "Les 25 nombres premiers entre 1 et 100" },
      s: [
        { h: "Les briques des nombres", x: "Tout nombre entier supérieur à 1 se décompose d’une seule façon en produit de nombres premiers : 60 = 2 × 2 × 3 × 5. C’est le **théorème fondamental de l’arithmétique**. Les nombres premiers sont les briques de tous les autres.", v: { k: "formula", f: "60 = 2 × 2 × 3 × 5", leg: [["premier", "divisible seulement par 1 et par lui-même"], ["1", "n’est pas considéré comme premier"], ["2", "le seul nombre premier pair"]] } },
        { h: "Il y en a une infinité", x: "Vers 300 av. J.-C., **Euclide** démontre qu’il n’existe pas de plus grand nombre premier. L’idée : multiplie tous les nombres premiers d’une liste et ajoute 1. Le résultat n’est divisible par aucun d’eux : il existe donc forcément un autre nombre premier.", v: { k: "flow", steps: ["Supposons une liste finie : 2, 3, 5", "2 × 3 × 5 + 1 = 31", "31 n’est divisible ni par 2, ni par 3, ni par 5", "Il existe un nombre premier hors de la liste"] } },
        { h: "Le crible d’Ératosthène", x: "Pour trouver les nombres premiers, Ératosthène (IIIᵉ siècle av. J.-C.) écrivait tous les nombres, puis barrait les multiples de 2, de 3, de 5, de 7… Ceux qui restent sont premiers. Entre 1 et 100, il en reste **25**.", v: { k: "stat", v: "25", l: "nombres premiers entre 1 et 100, de 2 à 97" } },
        { h: "Ils protègent Internet", x: "Multiplier deux grands nombres premiers est facile ; retrouver ces deux nombres à partir du résultat est extrêmement long. Le chiffrement **RSA** repose sur cette difficulté. Le plus grand nombre premier connu, trouvé en 2024, compte plus de **41 millions de chiffres**.", v: { k: "compare", a: { t: "Facile", i: ["Multiplier : 61 × 53 = 3 233"] }, b: { t: "Difficile", i: ["Retrouver 61 et 53 à partir de 3 233", "Avec des centaines de chiffres : hors de portée"] } } }
      ],
      deep: [
        "La répartition des nombres premiers semble irrégulière, mais elle suit une loi statistique : le théorème des nombres premiers, démontré en 1896 par Jacques Hadamard et Charles-Jean de La Vallée Poussin, indique qu’autour d’un grand nombre n, environ un nombre sur ln(n) est premier.",
        "L’hypothèse de Riemann (1859), qui précise cette répartition, est l’un des plus célèbres problèmes non résolus des mathématiques. Le Clay Mathematics Institute offre un million de dollars à qui la démontrera.",
        "Les records de grands nombres premiers sont presque tous des nombres de Mersenne, de la forme 2ⁿ − 1. Ils sont découverts par le projet collaboratif GIMPS, auquel chacun peut participer avec son ordinateur."
      ],
      wiki: "Nombre premier"
    },
    {
      id: "exoplanetes", th: "sciences", t: "Les exoplanètes",
      hook: "Pendant des siècles, on s’est demandé si d’autres étoiles avaient des planètes. Depuis 1995, on en a découvert des milliers.",
      cover: { k: "wimg", t: "Exoplanète", cap: "Wikipédia · Exoplanète" },
      s: [
        { h: "La découverte de 1995", x: "En **1995**, les Suisses **Michel Mayor** et **Didier Queloz** détectent la première planète tournant autour d’une étoile semblable au Soleil : 51 Pegasi b, une géante gazeuse si proche de son étoile qu’elle en fait le tour en un peu plus de 4 jours. Ils reçoivent le prix Nobel en 2019.", v: { k: "stat", v: "4,2 jours", l: "durée de l’« année » de 51 Pegasi b, la première exoplanète trouvée autour d’une étoile comme le Soleil" } },
        { h: "Comment les voir ?", x: "Les exoplanètes sont presque toujours invisibles directement. On les repère par leurs effets : l’étoile **oscille** légèrement sous leur attraction (méthode des vitesses radiales), ou sa lumière **baisse** un peu quand la planète passe devant (méthode des transits).", v: { k: "compare", a: { t: "Vitesses radiales", i: ["L’étoile oscille", "Donne une idée de la masse"] }, b: { t: "Transits", i: ["La lumière de l’étoile baisse", "Donne la taille de la planète"] } } },
        { h: "Des milliers de mondes", x: "Les télescopes spatiaux Kepler, puis TESS, ont fait exploser les découvertes. En 2025, le nombre d’exoplanètes confirmées a dépassé **6 000** : « Jupiter chauds », super-Terres, planètes de lave ou peut-être couvertes d’océans.", v: { k: "timeline", ev: [["1992", "Premières exoplanètes, autour d’un pulsar"], ["1995", "51 Pegasi b, autour d’une étoile comme le Soleil"], ["2009", "Lancement du télescope Kepler"], ["2018", "Lancement de TESS"], ["2025", "Plus de 6 000 exoplanètes confirmées"]] } },
        { h: "Chercher la vie", x: "Les astronomes s’intéressent surtout aux planètes de la **zone habitable** de leur étoile, où l’eau pourrait être liquide. Le télescope James-Webb analyse déjà la lumière qui traverse leur atmosphère pour y chercher de l’eau, du méthane ou du CO₂.", v: { k: "flow", steps: ["Trouver une planète rocheuse", "Dans la zone habitable de son étoile", "Analyser son atmosphère", "Chercher des signes chimiques de vie"] } }
      ],
      deep: [
        "Le système TRAPPIST-1, à une quarantaine d’années-lumière, compte sept planètes de la taille de la Terre, dont plusieurs dans la zone habitable de leur petite étoile rouge. C’est l’une des cibles favorites du télescope James-Webb.",
        "Proxima b, découverte en 2016, tourne autour de Proxima du Centaure, l’étoile la plus proche du Soleil, à 4,2 années-lumière. Même à la vitesse de nos sondes les plus rapides, il faudrait des milliers d’années pour l’atteindre.",
        "Dès 1584, le philosophe italien Giordano Bruno défendait l’idée d’une infinité de mondes autour d’autres soleils. Il fut brûlé à Rome en 1600, condamné pour hérésie pour un ensemble d’idées religieuses et philosophiques."
      ],
      wiki: "Exoplanète"
    }
  ]);
})();
