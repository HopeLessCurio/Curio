/* Curio — fiches, lot 3 : Histoire et Géographie. */
(function () {
  "use strict";

  var SAISONS = '<ellipse cx="180" cy="120" rx="130" ry="40" class="m dash"/>' +
    '<path d="M158 120H74M202 120H286" stroke="#e9c46a" stroke-width="1.5" stroke-dasharray="4 4"/>' +
    '<circle cx="180" cy="120" r="22" fill="#e9c46a"/><text x="180" y="160" text-anchor="middle" class="ts tm">Soleil</text>' +
    '<circle cx="50" cy="120" r="18" fill="#3d7ea6"/><path d="M50 102A18 18 0 0 0 50 138Z" fill="#000" opacity=".55"/>' +
    '<circle cx="310" cy="120" r="18" fill="#3d7ea6"/><path d="M310 102A18 18 0 0 1 310 138Z" fill="#000" opacity=".55"/>' +
    '<path d="M39.7 143.9L60.3 96.1M299.7 143.9L320.3 96.1" class="k" style="stroke-width:2"/>' +
    '<path d="M33.5 112.8L66.5 127.2M293.5 112.8L326.5 127.2" class="m"/>' +
    '<text x="64" y="94" class="ts tb">N</text><text x="324" y="94" class="ts tb">N</text>' +
    '<text x="50" y="172" text-anchor="middle" class="tb">juin</text><text x="50" y="188" text-anchor="middle" class="ts tm">été au Nord</text>' +
    '<text x="310" y="172" text-anchor="middle" class="tb">décembre</text><text x="310" y="188" text-anchor="middle" class="ts tm">hiver au Nord</text>' +
    '<text x="180" y="40" text-anchor="middle" class="ta tb">axe incliné de 23,4°, toujours dans la même direction</text>';

  window.FICHES = (window.FICHES || []).concat([
    /* =============== HISTOIRE =============== */
    {
      id: "pyramides", th: "histoire", t: "Les pyramides de Gizeh",
      hook: "Elles ont plus de 4 500 ans, et la plus grande est restée la plus haute construction humaine pendant près de 3 800 ans.",
      cover: { k: "wimg", t: "Pyramides de Gizeh", cap: "Wikipédia · Pyramides de Gizeh" },
      s: [
        { h: "Le tombeau de Khéops", x: "Vers **2560 av. J.-C.**, le pharaon **Khéops** fait bâtir la Grande Pyramide. Elle mesurait à l’origine environ **146 mètres** et compte quelque 2,3 millions de blocs de pierre. Ses deux voisines appartiennent à Khéphren, son fils, et à Mykérinos.", v: { k: "bar", items: [["Pyramide de Khéops (à l’origine)", 146, "≈ 146 m"], ["Pyramide de Khéphren", 143.5, "≈ 143 m"], ["Statue de la Liberté, socle compris", 93, "93 m"], ["Pyramide de Mykérinos", 65, "≈ 65 m"]], hl: 0 } },
        { h: "Pas des esclaves", x: "Contrairement à une idée reçue, les pyramides n’ont pas été bâties par des foules d’esclaves. Les fouilles ont révélé des villages d’**ouvriers spécialisés**, nourris et soignés, épaulés par des paysans recrutés à tour de rôle. Leurs tombes se trouvent au pied des pyramides.", v: { k: "compare", a: { t: "Idée reçue", i: ["Des foules d’esclaves", "Fouettés par des contremaîtres"] }, b: { t: "Ce que montrent les fouilles", i: ["Des ouvriers organisés en équipes", "Villages, boulangeries, soins médicaux"] } } },
        { h: "Comment ?", x: "Les blocs de calcaire étaient taillés avec des outils de cuivre et de pierre, tirés sur des traîneaux puis hissés par des **rampes**. En 2013, on a retrouvé le « journal de Merer », un papyrus qui raconte le transport de blocs par bateau sur le Nil pour la Grande Pyramide.", v: { k: "flow", steps: ["Extraction du calcaire sur place, du granit à Assouan", "Transport par bateau sur le Nil et des canaux", "Traînage sur des traîneaux, sur un sol mouillé", "Montée par des rampes, puis ajustement"] } },
        { h: "La dernière des sept merveilles", x: "La Grande Pyramide est la plus ancienne des **Sept Merveilles du monde antique**, et la seule encore debout. Elle est restée la plus haute construction humaine pendant près de **3 800 ans**, jusqu’à la flèche de la cathédrale de Lincoln, en Angleterre, au XIVᵉ siècle.", v: { k: "table", head: ["Merveille", "Aujourd’hui"], rows: [["Pyramide de Khéops", "toujours debout"], ["Jardins suspendus de Babylone", "existence incertaine"], ["Statue de Zeus à Olympie", "disparue"], ["Phare d’Alexandrie", "détruit par des séismes"]], hl: [[1, 1]] } }
      ],
      deep: [
        "Les pyramides de l’Ancien Empire étaient le cœur d’ensembles funéraires : temples, chaussée, petites pyramides pour les reines. Le Sphinx de Gizeh, sculpté directement dans la roche, est généralement attribué au règne de Khéphren.",
        "La première pyramide d’Égypte est la pyramide à degrés du roi Djéser, à Saqqarah, conçue par l’architecte Imhotep vers 2650 av. J.-C. Les bâtisseurs ont ensuite tâtonné, comme le montre la pyramide rhomboïdale de Snéfrou, dont la pente change à mi-hauteur.",
        "En 2017, la mission ScanPyramids a détecté, grâce aux muons, des particules venues de l’espace, un grand vide inconnu au-dessus de la Grande Galerie de la pyramide de Khéops. Sa fonction reste à éclaircir."
      ],
      wiki: "Pyramide de Khéops"
    },
    {
      id: "democratie-athenes", th: "histoire", t: "La démocratie athénienne",
      hook: "Il y a 2 500 ans, des citoyens d’Athènes votaient eux-mêmes les lois et tiraient au sort leurs magistrats. Mais tout le monde n’était pas citoyen.",
      cover: { k: "wimg", t: "Périclès", cap: "Périclès, grande figure de la démocratie athénienne" },
      s: [
        { h: "Le pouvoir au peuple", x: "Vers **508 av. J.-C.**, les réformes de **Clisthène** fondent la démocratie à Athènes (de *dêmos*, le peuple, et *kratos*, le pouvoir). Les citoyens se réunissent en assemblée, l’**ecclésia**, pour voter les lois, la guerre ou la paix.", v: { k: "table", head: ["Institution", "Rôle"], rows: [["Ecclésia", "assemblée des citoyens : vote les lois"], ["Boulè", "conseil de 500 citoyens tirés au sort : prépare les lois"], ["Héliée", "tribunal populaire, jurés tirés au sort"], ["Stratèges", "10 chefs militaires élus"]] } },
        { h: "Le tirage au sort", x: "La plupart des magistrats étaient **tirés au sort** pour un an parmi les volontaires. Les Athéniens y voyaient le mode de désignation le plus démocratique : tout citoyen pouvait gouverner. Seules les fonctions demandant une compétence, comme celle de stratège, étaient électives.", v: { k: "compare", a: { t: "Tirés au sort", i: ["La plupart des magistrats", "Les membres du conseil", "Les jurés des tribunaux"] }, b: { t: "Élus", i: ["Les 10 stratèges", "Quelques postes techniques, comme les finances"] } } },
        { h: "Une démocratie très limitée", x: "Seuls les hommes adultes nés de parents athéniens étaient citoyens : sans doute **10 à 20 %** des habitants. Les femmes, les esclaves, très nombreux, et les étrangers résidents, les métèques, étaient exclus de la vie politique.", v: { k: "compare", a: { t: "Citoyens", i: ["Hommes adultes", "Nés de père et de mère athéniens (après 451 av. J.-C.)"] }, b: { t: "Exclus", i: ["Les femmes", "Les esclaves", "Les métèques, étrangers résidents"] } } },
        { h: "L’ostracisme", x: "Chaque année, les citoyens pouvaient voter pour exiler pendant **dix ans** un homme jugé dangereux pour la cité, en gravant son nom sur un tesson de poterie, l’**ostrakon**. D’où notre verbe « ostraciser ».", v: { k: "wimg", t: "Ostracisme" } }
      ],
      deep: [
        "La démocratie athénienne était directe : les citoyens votaient eux-mêmes, sans élire de représentants pour décider à leur place. Elle a fonctionné, avec des interruptions, pendant près de deux siècles, jusqu’à la domination macédonienne à la fin du IVᵉ siècle av. J.-C.",
        "Ses critiques étaient nombreux dès l’Antiquité. Platon, marqué par la condamnation à mort de Socrate par un tribunal populaire en 399 av. J.-C., y voyait le règne de l’opinion et des démagogues.",
        "Pour permettre aux plus pauvres de participer, Périclès instaura une indemnité, le misthos, versée aux citoyens qui siégeaient dans les tribunaux. Plus tard, une indemnité fut aussi versée pour la présence à l’assemblée."
      ],
      wiki: "Démocratie athénienne"
    },
    {
      id: "peste-noire", th: "histoire", t: "La peste noire",
      hook: "En cinq ans, entre 1347 et 1352, une épidémie emporte entre un tiers et la moitié des Européens. L’une des pires catastrophes de l’histoire.",
      cover: { k: "stat", v: "30 à 50 %", l: "de la population européenne emportée par la peste noire entre 1347 et 1352" },
      s: [
        { h: "Arrivée par la mer", x: "Venue d’Asie centrale, la peste atteint en **1347** les comptoirs génois de la mer Noire, puis les ports de la Méditerranée. Les navires marchands la propagent : Marseille est touchée fin 1347, Paris et l’Angleterre en 1348.", v: { k: "timeline", ev: [["1346–1347", "La peste atteint Caffa, en Crimée"], ["Fin 1347", "Messine, puis Marseille"], ["1348", "Paris, Florence, l’Angleterre"], ["1349–1350", "Scandinavie, Europe du Nord et de l’Est"], ["1351–1353", "Fin de la grande vague, en Russie"]] } },
        { h: "Le coupable : une bactérie", x: "La peste est due à la bactérie **Yersinia pestis**, découverte en **1894** par Alexandre Yersin. Elle se transmet surtout par les **puces** des rats et, sous sa forme pulmonaire, directement d’humain à humain par la toux.", v: { k: "flow", steps: ["La bactérie vit chez les rongeurs", "Les puces piquent les rats, puis les humains", "Forme bubonique : ganglions gonflés, les bubons", "Forme pulmonaire : transmission par la toux"] } },
        { h: "Une société bouleversée", x: "Faute de comprendre l’épidémie, on cherche des coupables : les **Juifs** sont accusés d’empoisonner les puits et massacrés dans de nombreuses villes, comme à Strasbourg en 1349. Des processions de **flagellants** parcourent l’Europe pour expier les péchés.", v: { k: "compare", a: { t: "Explications de l’époque", i: ["Un châtiment divin", "Un « mauvais air », les miasmes", "Un empoisonnement des puits"] }, b: { t: "Réactions", i: ["Prières et processions", "Fuite hors des villes", "Isolement des malades et des navires"] } } },
        { h: "Et après ?", x: "La main-d’œuvre étant devenue rare, les survivants obtiennent souvent de meilleurs salaires, et le servage recule en Europe de l’Ouest. La peste revient régulièrement jusqu’au XVIIIᵉ siècle, comme lors de la grande peste de Marseille, en **1720**.", v: { k: "table", head: ["Épidémie de peste", "Dates"], rows: [["Peste de Justinien", "541–549"], ["Peste noire", "1347–1352"], ["Grande peste de Londres", "1665–1666"], ["Peste de Marseille", "1720–1722"]], hl: [[2, 1]] } }
      ],
      deep: [
        "Le mot « quarantaine » vient de l’italien quaranta giorni : à Venise, au XVᵉ siècle, les navires suspects devaient attendre quarante jours avant de débarquer. Raguse, l’actuelle Dubrovnik, avait imposé dès 1377 un isolement de trente jours.",
        "L’origine de la peste noire a longtemps été discutée. En 2022, l’analyse de l’ADN de victimes enterrées vers 1338-1339 près du lac Issyk-Koul, dans l’actuel Kirghizistan, a désigné cette région d’Asie centrale comme point de départ probable.",
        "La peste existe toujours : elle circule chez des rongeurs sauvages sur plusieurs continents et provoque encore des cas chaque année. Elle se soigne désormais avec des antibiotiques, si elle est traitée tôt."
      ],
      wiki: "Peste noire"
    },
    {
      id: "grandes-decouvertes", th: "histoire", t: "Les grandes découvertes",
      hook: "En une trentaine d’années, des navigateurs européens atteignent l’Amérique, contournent l’Afrique et font le tour du monde. Le monde devient global.",
      cover: { k: "timeline", ev: [["1488", "Bartolomeu Dias franchit le cap de Bonne-Espérance"], ["1492", "Christophe Colomb atteint les Antilles"], ["1498", "Vasco de Gama arrive en Inde par la mer"], ["1500", "Cabral aborde le Brésil"], ["1519–1522", "Magellan et Elcano : premier tour du monde"]] },
      s: [
        { h: "Pourquoi partir ?", x: "Les Européens cherchent une route maritime vers les **épices** d’Asie (poivre, cannelle, clou de girofle), très chères, sans passer par les intermédiaires ottomans et vénitiens. S’y ajoutent la quête de l’or, la volonté de répandre le christianisme et de nouveaux outils de navigation.", v: { k: "table", head: ["Motivation", "Exemple"], rows: [["Commerce", "épices, soie, or"], ["Religion", "évangélisation"], ["Rivalités", "Portugal contre Castille"], ["Techniques", "caravelle, boussole, astrolabe"]] } },
        { h: "Colomb se trompe… et découvre", x: "Christophe Colomb, au service des souverains espagnols, veut rejoindre l’Asie par l’ouest. Le **12 octobre 1492**, il aborde une île des Bahamas. Il restera persuadé d’avoir atteint les Indes : c’est pourquoi on a appelé « Indiens » les peuples d’Amérique.", v: { k: "wimg", t: "Christophe Colomb" } },
        { h: "Le premier tour du monde", x: "Parti d’Espagne en **1519** avec cinq navires et environ 240 hommes, Fernand de Magellan est tué aux Philippines en 1521. Juan Sebastián **Elcano** ramène en 1522 un seul navire, la *Victoria*, avec 18 survivants : la preuve que la Terre est ronde, et immense.", v: { k: "stat", v: "18", l: "survivants sur environ 240 marins partis pour le premier tour du monde (1519–1522)" } },
        { h: "Un choc pour l’Amérique", x: "Pour les peuples d’Amérique, l’arrivée des Européens est une catastrophe : conquêtes (Empire aztèque en 1521, Empire inca à partir de 1532), travail forcé et surtout **épidémies** comme la variole, contre lesquelles ils n’ont aucune immunité. Leur population s’effondre.", v: { k: "compare", a: { t: "Échanges", i: ["Vers l’Europe : maïs, pomme de terre, tomate, cacao", "Vers l’Amérique : cheval, blé, bétail"] }, b: { t: "Drames", i: ["Effondrement des populations amérindiennes", "Essor de la traite des esclaves africains"] } } }
      ],
      deep: [
        "Les Vikings avaient atteint l’Amérique du Nord vers l’an 1000, à L’Anse aux Meadows, à Terre-Neuve, sans s’y installer durablement. Et les navigateurs polynésiens avaient exploré et peuplé des milliers d’îles du Pacifique bien avant les Européens.",
        "En 1494, le traité de Tordesillas partage le monde à découvrir entre l’Espagne et le Portugal, de part et d’autre d’une ligne nord-sud tracée dans l’Atlantique. C’est pourquoi le Brésil, à l’est de cette ligne, est devenu portugais.",
        "Le nom « Amérique » vient du navigateur florentin Amerigo Vespucci, qui comprit qu’il s’agissait d’un nouveau continent. Il apparaît pour la première fois en 1507 sur une carte du cartographe Martin Waldseemüller."
      ],
      wiki: "Grandes découvertes"
    },
    {
      id: "premiere-guerre", th: "histoire", t: "La Première Guerre mondiale",
      hook: "De 1914 à 1918, une guerre d’une violence inédite tue environ 10 millions de soldats. On l’appellera la « Grande Guerre ».",
      cover: { k: "timeline", ev: [["28 juin 1914", "Attentat de Sarajevo"], ["Août 1914", "Début de la guerre"], ["1916", "Batailles de Verdun et de la Somme"], ["1917", "Entrée en guerre des États-Unis, révolution russe"], ["11 novembre 1918", "Armistice"], ["1919", "Traité de Versailles"]] },
      s: [
        { h: "L’engrenage", x: "Le **28 juin 1914**, l’archiduc François-Ferdinand, héritier de l’Autriche-Hongrie, est assassiné à Sarajevo. Par le jeu des **alliances**, la crise devient en un mois une guerre européenne : Allemagne et Autriche-Hongrie contre France, Russie et Royaume-Uni.", v: { k: "compare", a: { t: "Triple-Entente et alliés", i: ["France", "Royaume-Uni", "Russie", "puis Italie (1915) et États-Unis (1917)"] }, b: { t: "Empires centraux", i: ["Allemagne", "Autriche-Hongrie", "Empire ottoman", "Bulgarie"] } } },
        { h: "La guerre des tranchées", x: "Après une guerre de mouvement en 1914, le front se fige de la mer du Nord à la Suisse. Les soldats vivent dans des **tranchées**, dans la boue, sous les obus. Mitrailleuses, artillerie lourde et gaz de combat rendent chaque offensive meurtrière.", v: { k: "wimg", t: "Bataille de Verdun" } },
        { h: "Verdun, 1916", x: "De février à décembre **1916**, Français et Allemands s’affrontent à **Verdun**. Environ **300 000** soldats y meurent ou disparaissent, pour un front qui a très peu bougé. Verdun est devenu, pour les Français, le symbole de la guerre.", v: { k: "stat", v: "≈ 300 000", l: "soldats français et allemands tués ou disparus à Verdun en 1916" } },
        { h: "Un bilan effroyable", x: "La guerre tue environ **10 millions de soldats**, et des millions de civils. La France perd près de **1,4 million** d’hommes. Les empires allemand, austro-hongrois, russe et ottoman s’effondrent, et le traité de Versailles (1919) nourrit de lourdes rancœurs.", v: { k: "bar", items: [["Allemagne", 2.0, "≈ 2 millions"], ["Russie", 1.8, "≈ 1,8 million"], ["France", 1.4, "≈ 1,4 million"], ["Autriche-Hongrie", 1.2, "≈ 1,2 million"], ["Royaume-Uni", 0.9, "≈ 0,9 million"]], hl: 2, cap: "Soldats morts par pays (estimations arrondies)" } }
      ],
      deep: [
        "En France, presque chaque commune possède un monument aux morts, érigé pour la plupart au début des années 1920. On y lit les noms des hommes du village tombés au front : le pays a perdu environ 10 % de sa population active masculine.",
        "La guerre a aussi mobilisé les empires coloniaux : plusieurs centaines de milliers de soldats et de travailleurs venus d’Afrique, du Maghreb ou d’Indochine ont servi la France. Le génocide des Arméniens, perpétré à partir de 1915 par le gouvernement ottoman, a fait plus d’un million de victimes.",
        "Juste après la guerre, la grippe dite espagnole (1918-1919) a tué encore davantage de personnes dans le monde que les combats eux-mêmes : entre 20 et 50 millions selon les estimations, peut-être plus."
      ],
      wiki: "Première Guerre mondiale"
    },
    {
      id: "seconde-guerre", th: "histoire", t: "La Seconde Guerre mondiale",
      hook: "De 1939 à 1945, le conflit le plus meurtrier de l’histoire fait plus de 60 millions de morts, en majorité des civils.",
      cover: { k: "timeline", ev: [["1ᵉʳ septembre 1939", "L’Allemagne envahit la Pologne"], ["Juin 1940", "Défaite de la France, appel du 18 juin"], ["Décembre 1941", "Pearl Harbor : les États-Unis entrent en guerre"], ["1942–1943", "Stalingrad, tournant de la guerre à l’Est"], ["6 juin 1944", "Débarquement en Normandie"], ["Mai–septembre 1945", "Capitulation de l’Allemagne, puis du Japon"]] },
      s: [
        { h: "Les causes", x: "Arrivé au pouvoir en **1933**, **Adolf Hitler** installe une dictature nazie, réarme l’Allemagne et veut conquérir un « espace vital » à l’Est. Après l’annexion de l’Autriche et le démembrement de la Tchécoslovaquie, l’invasion de la Pologne pousse la France et le Royaume-Uni à déclarer la guerre.", v: { k: "flow", steps: ["1933 : Hitler chancelier, dictature nazie", "1938 : annexion de l’Autriche, accords de Munich", "1939 : invasion de la Tchécoslovaquie, puis de la Pologne", "3 septembre 1939 : la France et le Royaume-Uni déclarent la guerre"] } },
        { h: "Une guerre mondiale", x: "La guerre oppose l’**Axe** (Allemagne, Italie, Japon) aux **Alliés** : Royaume-Uni, France libre, puis URSS et États-Unis en 1941, Chine… Elle se déroule en Europe, en Afrique du Nord, dans l’Atlantique et dans le Pacifique.", v: { k: "compare", a: { t: "Alliés", i: ["Royaume-Uni, France libre", "URSS, à partir de juin 1941", "États-Unis, à partir de décembre 1941", "Chine"] }, b: { t: "Axe", i: ["Allemagne nazie", "Italie fasciste", "Japon"] } } },
        { h: "La Shoah", x: "Les nazis organisent l’extermination des **Juifs** d’Europe : fusillades de masse, puis centres de mise à mort comme **Auschwitz-Birkenau**. Environ **6 millions** de Juifs sont assassinés. Les Tsiganes, les personnes handicapées et d’autres groupes sont aussi persécutés et tués.", v: { k: "stat", v: "≈ 6 millions", l: "Juifs d’Europe assassinés pendant la Shoah" } },
        { h: "La France dans la guerre", x: "Vaincue en juin 1940, la France est en partie occupée. Le régime de **Vichy**, dirigé par le maréchal Pétain, collabore avec l’Allemagne, notamment dans la déportation des Juifs. À Londres, le général **de Gaulle** appelle à poursuivre le combat ; la Résistance s’organise jusqu’à la Libération, en 1944.", v: { k: "compare", a: { t: "Vichy", i: ["Régime autoritaire de Pétain", "Collaboration avec l’occupant", "Rafles, comme celle du Vél’ d’Hiv en 1942"] }, b: { t: "Résistance", i: ["Appel du 18 juin 1940", "Réseaux et maquis", "Libération de Paris en août 1944"] } } }
      ],
      deep: [
        "La guerre s’achève en Europe le 8 mai 1945 avec la capitulation de l’Allemagne. Dans le Pacifique, après les bombardements atomiques d’Hiroshima (6 août) et de Nagasaki (9 août), le Japon capitule ; l’acte est signé le 2 septembre 1945.",
        "Depuis la France, environ 76 000 Juifs ont été déportés ; seuls quelque 2 500 sont revenus. En 1995, le président Jacques Chirac a reconnu la responsabilité de l’État français dans ces déportations.",
        "Pour éviter une nouvelle guerre mondiale, les vainqueurs créent en 1945 l’Organisation des Nations unies. Les procès de Nuremberg (1945-1946) jugent les principaux dirigeants nazis, avec une notion juridique nouvelle : le crime contre l’humanité."
      ],
      wiki: "Seconde Guerre mondiale"
    },

    /* =============== GÉOGRAPHIE =============== */
    {
      id: "climats", th: "geo", t: "Les grands climats du monde",
      hook: "Pourquoi fait-il chaud et humide à l’équateur, sec au Sahara et froid aux pôles ? Une question de soleil, de vents et d’océans.",
      cover: { k: "wimg", t: "Classification de Köppen", cap: "Carte des climats selon la classification de Köppen" },
      s: [
        { h: "Un soleil plus ou moins oblique", x: "À l’équateur, les rayons du Soleil arrivent presque à la verticale et concentrent leur énergie. Vers les pôles, ils arrivent de biais et s’étalent sur une plus grande surface : il fait plus froid. C’est la première cause des différences de climat.", v: { k: "flow", steps: ["Équateur : soleil presque vertical, énergie concentrée", "Latitudes moyennes : rayons inclinés, saisons marquées", "Pôles : rayons rasants, énergie étalée", "Il fait de plus en plus froid vers les pôles"] } },
        { h: "La classification de Köppen", x: "À partir de **1900**, le climatologue **Wladimir Köppen** classe les climats selon les températures et les pluies, en s’appuyant sur la végétation. Sa classification, mise à jour depuis, distingue cinq grands groupes.", v: { k: "table", head: ["Groupe", "Climat", "Exemple"], rows: [["A", "tropical, chaud toute l’année", "Amazonie, Congo"], ["B", "aride, très peu de pluie", "Sahara, Australie"], ["C", "tempéré", "France, Chine du Sud"], ["D", "continental, hivers froids", "Russie, Canada"], ["E", "polaire", "Groenland, Antarctique"]] } },
        { h: "Pourquoi des déserts vers 30° ?", x: "À l’équateur, l’air chaud et humide monte, se refroidit et donne de gros orages. Il redescend ensuite, asséché, vers **30° de latitude** nord et sud. C’est là que se trouvent la plupart des grands déserts chauds : Sahara, Arabie, Kalahari, Australie.", v: { k: "flow", steps: ["L’air chaud monte à l’équateur : orages", "Il se déplace en altitude vers les tropiques", "Il redescend, sec, vers 30° de latitude", "Peu de pluie : de grands déserts"] } },
        { h: "Le rôle des océans", x: "Les océans adoucissent les climats, car ils se réchauffent et se refroidissent lentement. Brest a ainsi des hivers bien plus doux que Strasbourg, presque à la même latitude. Des courants comme le **Gulf Stream** transportent aussi de la chaleur vers l’Europe.", v: { k: "compare", a: { t: "Climat océanique (Brest)", i: ["Hivers doux, étés frais", "Pluies toute l’année"] }, b: { t: "Climat semi-continental (Strasbourg)", i: ["Hivers froids, étés chauds", "Grands écarts de température"] } } }
      ],
      deep: [
        "Le climat n’est pas la météo : la météo décrit le temps qu’il fait un jour donné, le climat les moyennes et les extrêmes sur au moins 30 ans. Un hiver froid ne contredit donc pas le réchauffement climatique.",
        "L’altitude compte aussi : la température baisse en moyenne d’environ 6,5 °C par kilomètre d’altitude. C’est pourquoi le Kilimandjaro, presque sur l’équateur, porte encore des glaciers à son sommet, même s’ils fondent rapidement.",
        "Avec le réchauffement climatique, les zones climatiques se déplacent vers les pôles et en altitude. Des espèces de plantes et d’animaux suivent ce mouvement, quand elles le peuvent."
      ],
      wiki: "Climat"
    },
    {
      id: "cycle-eau", th: "geo", t: "Le cycle de l’eau",
      hook: "L’eau que tu bois a peut-être été bue par un dinosaure. Elle circule sans cesse entre océans, nuages, glaces et rivières.",
      cover: { k: "cycle", steps: ["Évaporation des océans", "Condensation en nuages", "Pluie et neige", "Ruissellement vers les rivières et les mers"], c: "Le cycle de l’eau" },
      s: [
        { h: "Une eau presque toute salée", x: "Environ **97,5 %** de l’eau de la Terre est salée. Sur les 2,5 % d’eau douce, la plus grande partie est bloquée dans les **glaces** et les **nappes souterraines**. Les lacs et les rivières n’en représentent qu’une infime partie.", v: { k: "bar", items: [["Glaces et neiges", 69, "≈ 69 %"], ["Nappes souterraines", 30, "≈ 30 %"], ["Lacs, rivières, sols, air", 1, "≈ 1 %"]], hl: 2, cap: "Répartition de l’eau douce de la planète" } },
        { h: "Le moteur : le Soleil", x: "Le Soleil chauffe les océans : l’eau s’**évapore**, monte, se refroidit et se **condense** en gouttelettes qui forment les nuages. Quand elles grossissent, elles tombent en pluie ou en neige. Les plantes rejettent aussi de la vapeur par leurs feuilles : c’est la **transpiration**.", v: { k: "flow", steps: ["Le Soleil chauffe l’eau", "Évaporation et transpiration des plantes", "Condensation en nuages", "Précipitations"] } },
        { h: "Combien de temps reste une goutte ?", x: "Une molécule d’eau reste en moyenne **environ 9 jours** dans l’atmosphère, quelques mois dans une rivière, des milliers d’années dans les océans, et jusqu’à des centaines de milliers d’années dans les glaces de l’Antarctique.", v: { k: "table", head: ["Réservoir", "Temps de séjour moyen"], rows: [["Atmosphère", "≈ 9 jours"], ["Rivières", "quelques mois"], ["Lacs", "des années à des siècles"], ["Océans", "≈ 3 000 ans"], ["Glaces de l’Antarctique", "jusqu’à des centaines de milliers d’années"]] } },
        { h: "Un cycle qui s’emballe", x: "Le réchauffement climatique accélère le cycle de l’eau : un air plus chaud peut contenir environ **7 % de vapeur d’eau en plus par degré**. Les pluies extrêmes deviennent plus intenses… et les sécheresses plus sévères ailleurs.", v: { k: "stat", v: "+ 7 %", l: "de vapeur d’eau que l’air peut contenir pour chaque degré de réchauffement" } }
      ],
      deep: [
        "L’eau de la Terre est très ancienne : une partie aurait été apportée par des astéroïdes riches en eau lors de la formation de la planète, il y a plus de 4 milliards d’années. Depuis, sa quantité totale a très peu changé.",
        "En France, l’eau douce prélevée sert surtout à refroidir les centrales électriques, à produire l’eau potable et à irriguer. C’est l’agriculture qui consomme le plus, car l’eau absorbée par les cultures ne retourne pas directement aux rivières.",
        "Les nappes souterraines se rechargent surtout en hiver, quand l’évaporation est faible et que la végétation est au repos. Les pluies d’été, même abondantes, les rechargent peu."
      ],
      wiki: "Cycle de l'eau"
    },
    {
      id: "sommets", th: "geo", t: "Les toits du monde",
      hook: "L’Everest culmine à 8 849 mètres. Mais il n’est pas forcément la plus haute montagne… tout dépend de la façon de mesurer.",
      cover: { k: "bar", items: [["Everest (Asie)", 8849, "8 849 m"], ["Aconcagua (Amérique du Sud)", 6961, "6 961 m"], ["Denali (Amérique du Nord)", 6190, "6 190 m"], ["Kilimandjaro (Afrique)", 5895, "5 895 m"], ["Elbrouz (Europe, Caucase)", 5642, "5 642 m"], ["Mont Vinson (Antarctique)", 4892, "4 892 m"], ["Puncak Jaya (Océanie)", 4884, "4 884 m"]], hl: 0, cap: "Le plus haut sommet de chaque continent" },
      s: [
        { h: "Mesurer l’Everest", x: "En **2020**, la Chine et le Népal annoncent ensemble une nouvelle hauteur officielle : **8 848,86 m**. La mesure dépend de l’épaisseur de neige au sommet et du niveau de référence choisi, car le « niveau de la mer » n’est pas le même partout.", v: { k: "stat", v: "8 848,86 m", l: "hauteur officielle de l’Everest, mesurée conjointement par la Chine et le Népal en 2020" } },
        { h: "Pourquoi les montagnes poussent", x: "L’Himalaya est né de la collision entre la **plaque indienne** et la plaque eurasienne, il y a environ **50 millions d’années**. La collision continue : l’Inde avance encore de quelques centimètres par an, et l’Himalaya s’élève toujours.", v: { k: "flow", steps: ["La plaque indienne remonte vers le nord", "Elle percute l’Asie il y a environ 50 millions d’années", "Les roches se plissent et s’empilent", "L’Himalaya s’élève encore aujourd’hui"] } },
        { h: "Le plus haut, vraiment ?", x: "Mesuré depuis sa base, au fond de l’océan, le **Mauna Kea**, à Hawaï, dépasse **10 000 m**. Et comme la Terre est renflée à l’équateur, le sommet le plus éloigné du centre de la Terre est le **Chimborazo**, en Équateur, et non l’Everest.", v: { k: "compare", a: { t: "Le plus haut au-dessus de la mer", i: ["Everest : 8 849 m"] }, b: { t: "Autres records", i: ["Mauna Kea : ≈ 10 200 m depuis sa base sous-marine", "Chimborazo : le plus loin du centre de la Terre"] } } },
        { h: "Le mont Blanc", x: "Point culminant des Alpes, le **mont Blanc** mesure environ **4 805 m**, mais sa hauteur varie d’une mesure à l’autre selon l’épaisseur de neige et de glace au sommet. Sa première ascension date de **1786**, par Jacques Balmat et Michel Paccard.", v: { k: "wimg", t: "Mont Blanc" } }
      ],
      deep: [
        "Les premiers à atteindre le sommet de l’Everest furent le Néo-Zélandais Edmund Hillary et le sherpa Tensing Norgay, le 29 mai 1953. La montagne s’appelle Chomolungma en tibétain et Sagarmatha en népalais.",
        "Au-dessus de 8 000 mètres, dans la « zone de la mort », la pression de l’air est environ trois fois plus faible qu’au niveau de la mer, et l’oxygène disponible d’autant. Le corps ne peut pas s’y acclimater : chaque heure passée là-haut l’épuise.",
        "Le sommet du mont Blanc est mesuré tous les deux ans par des géomètres. Le tracé de la frontière franco-italienne près du sommet fait l’objet d’un désaccord ancien entre les deux pays."
      ],
      wiki: "Everest"
    },
    {
      id: "fleuves", th: "geo", t: "Les grands fleuves",
      hook: "Le Nil est-il le plus long fleuve du monde ? Peut-être. Mais l’Amazone, elle, est de très loin le plus puissant.",
      cover: { k: "bar", items: [["Amazone", 209000, "≈ 209 000 m³/s"], ["Congo", 41000, "≈ 41 000 m³/s"], ["Orénoque", 35000, "≈ 35 000 m³/s"], ["Yangzi Jiang", 30000, "≈ 30 000 m³/s"], ["Mississippi", 17000, "≈ 17 000 m³/s"], ["Nil", 2800, "≈ 2 800 m³/s"], ["Rhône", 1700, "≈ 1 700 m³/s"]], hl: 0, cap: "Débit moyen près de l’embouchure (ordres de grandeur)" },
      s: [
        { h: "Nil ou Amazone ?", x: "Le Nil mesure environ **6 650 km** ; l’Amazone, entre 6 400 et 7 000 km selon les sources. Tout dépend de l’endroit où l’on place la source et de la façon de mesurer l’estuaire : le titre de plus long fleuve du monde reste disputé.", v: { k: "compare", a: { t: "Nil", i: ["≈ 6 650 km", "Bassin partagé entre 11 pays", "Débit modeste : il traverse le désert"] }, b: { t: "Amazone", i: ["≈ 6 400 à 7 000 km", "Le plus grand bassin du monde", "Un débit colossal"] } } },
        { h: "Le fleuve-mer", x: "L’Amazone déverse chaque seconde plus de **200 000 m³** d’eau dans l’Atlantique : environ **15 à 20 %** de toute l’eau douce que les fleuves apportent aux océans. Son bassin couvre plus de 6 millions de km², plus de dix fois la France.", v: { k: "stat", v: "15 à 20 %", l: "de toute l’eau douce apportée aux océans par les fleuves vient de l’Amazone" } },
        { h: "« Un don du Nil »", x: "« L’Égypte est un don du Nil », écrivait l’historien grec Hérodote. Chaque été, la crue déposait un limon fertile le long du fleuve. Depuis le **haut barrage d’Assouan**, achevé en 1970, la crue est maîtrisée… mais le limon ne passe plus.", v: { k: "wimg", t: "Nil" } },
        { h: "Les villes au bord de l’eau", x: "Eau potable, irrigation, transport, énergie : les fleuves ont attiré les premières civilisations. En France, Paris, Lyon, Bordeaux ou Nantes se sont toutes développées au bord d’un fleuve ou d’une grande rivière.", v: { k: "table", head: ["Civilisation", "Fleuve"], rows: [["Égypte ancienne", "Nil"], ["Mésopotamie", "Tigre et Euphrate"], ["Civilisation de l’Indus", "Indus"], ["Chine ancienne", "fleuve Jaune"]] } }
      ],
      deep: [
        "En français, un fleuve se jette dans la mer, alors qu’une rivière se jette dans un autre cours d’eau. La France compte cinq grands fleuves : la Loire, le plus long (environ 1 000 km), la Seine, le Rhône, la Garonne et le Rhin.",
        "Le débit d’un fleuve se mesure en mètres cubes par seconde. Celui de la Seine à Paris est en moyenne d’environ 300 m³/s, mais il a dépassé 2 000 m³/s lors de la grande crue de 1910.",
        "Les grands barrages fournissent de l’électricité et régulent les crues, mais ils retiennent les sédiments, gênent la migration des poissons et peuvent déplacer des populations entières : le barrage des Trois-Gorges, en Chine, a entraîné le déplacement de plus d’un million de personnes."
      ],
      wiki: "Fleuve"
    },
    {
      id: "deserts", th: "geo", t: "Les déserts",
      hook: "Le plus grand désert du monde n’est pas le Sahara. C’est l’Antarctique : un désert de glace.",
      cover: { k: "wimg", t: "Sahara", cap: "Wikipédia · Sahara" },
      s: [
        { h: "Qu’est-ce qu’un désert ?", x: "Un désert se définit par le manque de pluie, pas par la chaleur ni le sable : on parle de désert quand il tombe moins d’environ **250 mm** de précipitations par an. Paris, à titre de comparaison, en reçoit environ 640 mm.", v: { k: "bar", items: [["Paris", 640, "≈ 640 mm"], ["Seuil du désert", 250, "≈ 250 mm"], ["Sahara central", 20, "< 25 mm"], ["Désert d’Atacama (Chili)", 2, "souvent < 1 mm"]], hl: 1, cap: "Précipitations moyennes par an" } },
        { h: "Chauds ou froids", x: "Les plus grands déserts sont polaires : l’**Antarctique**, environ 14 millions de km², et l’Arctique. Le **Sahara**, avec environ 9 millions de km², est le plus grand désert chaud, presque aussi vaste que les États-Unis.", v: { k: "bar", items: [["Antarctique", 14.2], ["Arctique", 13.9], ["Sahara", 9.2], ["Désert d’Arabie", 2.3], ["Gobi", 1.3]], unit: " M km²", hl: 2 } },
        { h: "Le sable n’est qu’une partie", x: "Les grandes mers de dunes, les **ergs**, ne couvrent qu’environ **20 %** du Sahara. Le reste est surtout fait de plaines de cailloux, les **regs**, de plateaux rocheux, les **hamadas**, et de massifs montagneux comme le Hoggar.", v: { k: "table", head: ["Paysage", "Description"], rows: [["Erg", "mer de dunes de sable"], ["Reg", "plaine de cailloux et de graviers"], ["Hamada", "plateau rocheux"], ["Massif", "montagnes : Hoggar, Tibesti"]] } },
        { h: "Quand le Sahara était vert", x: "Il y a environ 10 000 à 5 000 ans, le Sahara était bien plus humide : savanes, lacs, girafes et hippopotames. Les peintures rupestres du **Tassili n’Ajjer**, en Algérie, en gardent la trace. De lentes variations de l’orbite terrestre expliquent ces changements.", v: { k: "wimg", t: "Tassili n'Ajjer" } }
      ],
      deep: [
        "Le désert d’Atacama, au Chili, est le désert chaud le plus sec du monde : certaines stations n’y ont presque jamais enregistré de pluie. Ses paysages ressemblent tant à ceux de Mars que la NASA y teste des robots.",
        "La vie s’adapte remarquablement au désert : le dromadaire supporte de perdre une grande partie de son eau, le fennec dissipe la chaleur par ses grandes oreilles, et beaucoup de plantes stockent l’eau dans leurs tiges ou ne germent qu’après une pluie.",
        "La désertification désigne la dégradation des terres en zones sèches, sous l’effet du climat et des activités humaines : surpâturage, déforestation, irrigation mal conduite. Elle menace les moyens de subsistance de centaines de millions de personnes."
      ],
      wiki: "Désert"
    },
    {
      id: "oceans", th: "geo", t: "Les cinq océans",
      hook: "Les océans couvrent 71 % de la surface de la Terre. Et pourtant, leurs fonds restent en grande partie inexplorés.",
      cover: { k: "bar", items: [["Pacifique", 165], ["Atlantique", 106], ["Indien", 70], ["Austral", 21], ["Arctique", 14]], unit: " M km²", hl: 0, cap: "Superficie des océans (ordres de grandeur)" },
      s: [
        { h: "Un seul océan mondial", x: "Les cinq océans communiquent entre eux : on peut les voir comme un seul océan mondial. Le **Pacifique** est à lui seul plus vaste que toutes les terres émergées réunies. L’océan **Austral**, autour de l’Antarctique, n’est reconnu par la plupart des géographes que depuis 2000.", v: { k: "compare", a: { t: "Toutes les terres émergées", i: ["≈ 149 millions de km²", "29 % de la surface du globe"] }, b: { t: "Océan Pacifique", i: ["≈ 165 millions de km²", "Plus vaste que toutes les terres"] } } },
        { h: "Le point le plus profond", x: "Dans la **fosse des Mariannes**, dans le Pacifique, le fond atteint près de **11 000 m**. Si l’on y plongeait l’Everest, son sommet resterait à plus de 2 km sous la surface. La première descente humaine date de 1960.", v: { k: "bar", items: [["Fosse des Mariannes", 10935, "≈ 10 935 m"], ["Hauteur de l’Everest", 8849, "8 849 m"], ["Épave du Titanic", 3800, "≈ 3 800 m"], ["Profondeur moyenne des océans", 3700, "≈ 3 700 m"]], hl: 0 } },
        { h: "Le grand régulateur", x: "L’océan absorbe environ **un quart** du CO₂ émis par les humains et plus de **90 %** de la chaleur supplémentaire due au réchauffement. Il nous protège… mais il se réchauffe et s’acidifie, ce qui menace coraux et coquillages.", v: { k: "compare", a: { t: "Ce que l’océan absorbe", i: ["≈ 25 % de nos émissions de CO₂", "Plus de 90 % de l’excès de chaleur"] }, b: { t: "Ce que ça lui coûte", i: ["Des eaux plus chaudes", "Une acidification", "Moins d’oxygène dissous"] } } },
        { h: "Des fonds mal connus", x: "Environ **un quart** seulement du fond des océans est cartographié avec précision. Le projet international Seabed 2030 vise à tout cartographier d’ici 2030. Et chaque expédition dans les abysses révèle de nouvelles espèces.", v: { k: "stat", v: "≈ 25 %", l: "du fond des océans cartographié en détail (projet Seabed 2030)" } }
      ],
      deep: [
        "La France possède le deuxième plus grand espace maritime du monde, après les États-Unis, grâce à ses territoires d’outre-mer : plus de 10 millions de km² de zone économique exclusive.",
        "Les océans abritent la plus longue chaîne de montagnes de la planète : la dorsale océanique, qui serpente sur environ 65 000 km au fond de tous les océans.",
        "La grande circulation océanique, parfois appelée « tapis roulant », brasse les eaux du globe : une goutte d’eau mettrait environ mille ans à en faire le tour. Elle redistribue la chaleur entre l’équateur et les pôles."
      ],
      wiki: "Océan"
    },
    {
      id: "villes", th: "geo", t: "Un monde de villes",
      hook: "Depuis 2007 environ, plus de la moitié de l’humanité vit en ville. Une première dans l’histoire.",
      cover: { k: "line", x: [1950, 1975, 2000, 2018, 2030, 2050], y: [30, 37, 47, 55, 60, 68], unit: " %", min: 0, max: 80, cap: "Part de la population mondiale vivant en ville (ONU, estimations et projections de 2018)" },
      s: [
        { h: "L’exode rural", x: "En **1950**, moins d’un humain sur trois vivait en ville. Industrie, emplois, services, écoles : les villes attirent. Selon les projections de l’ONU, près de **7 personnes sur 10** pourraient être citadines en 2050.", v: { k: "flow", steps: ["Mécanisation de l’agriculture : moins de bras nécessaires", "Emplois dans l’industrie et les services en ville", "Écoles, hôpitaux, services concentrés", "Croissance rapide des villes"] } },
        { h: "Les mégapoles", x: "On parle de **mégapole** au-delà d’environ 10 millions d’habitants. Tokyo, Delhi, Shanghai, Jakarta, Dacca ou São Paulo en font partie. Leur classement varie beaucoup selon la façon dont on délimite une agglomération.", v: { k: "wimg", t: "Tokyo" } },
        { h: "Où grandissent les villes ?", x: "La croissance urbaine se joue désormais surtout en **Asie** et en **Afrique**. Lagos, Kinshasa ou Dacca gagnent chaque année des centaines de milliers d’habitants, souvent dans des quartiers informels, sans eau courante ni assainissement.", v: { k: "compare", a: { t: "Villes des pays riches", i: ["Croissance lente", "Population vieillissante", "Étalement en périphérie"] }, b: { t: "Villes d’Afrique et d’Asie", i: ["Croissance très rapide", "Population jeune", "Nombreux quartiers informels"] } } },
        { h: "Vers des villes durables", x: "Les villes concentrent les activités et une grande part des émissions de CO₂. Mais une ville dense peut être plus efficace : trajets courts, transports en commun, logements collectifs mieux isolés. Planter des arbres aide aussi à lutter contre les **îlots de chaleur**.", v: { k: "table", head: ["Enjeu", "Pistes"], rows: [["Transports", "bus, tram, vélo, marche"], ["Chaleur", "arbres, parcs, surfaces claires"], ["Logement", "rénovation, isolation"], ["Eau", "sols perméables, récupération de pluie"]] } }
      ],
      deep: [
        "Rome fut sans doute la première ville à approcher le million d’habitants, au début de notre ère. Londres fut la première à dépasser 5 millions d’habitants, à la fin du XIXᵉ siècle, en pleine révolution industrielle.",
        "En France, plus de 9 habitants sur 10 vivent dans l’aire d’attraction d’une ville. Celle de Paris, avec plus de 13 millions d’habitants, est de loin la plus peuplée, devant celles de Lyon et de Marseille.",
        "Un îlot de chaleur urbain désigne l’écart de température entre une ville et la campagne voisine, qui peut atteindre plusieurs degrés les nuits d’été. Béton et asphalte stockent la chaleur le jour et la restituent la nuit."
      ],
      wiki: "Urbanisation"
    },
    {
      id: "saisons", th: "geo", t: "Pourquoi il y a des saisons",
      hook: "Non, il ne fait pas plus chaud l’été parce que la Terre est plus proche du Soleil. C’est même en janvier qu’elle en est le plus près.",
      cover: { k: "svg", s: SAISONS },
      s: [
        { h: "Une Terre penchée", x: "L’axe de rotation de la Terre est **incliné d’environ 23,4°** par rapport à son orbite, et il garde la même direction toute l’année. En juin, l’hémisphère Nord penche vers le Soleil ; en décembre, c’est au tour de l’hémisphère Sud.", v: { k: "stat", v: "23,4°", l: "inclinaison de l’axe de la Terre : la vraie cause des saisons" } },
        { h: "Un soleil plus haut, des jours plus longs", x: "Quand ton hémisphère penche vers le Soleil, deux effets s’additionnent : le Soleil monte **plus haut** dans le ciel, donc ses rayons chauffent davantage chaque mètre carré, et les **jours sont plus longs**. À Paris, le jour dure environ 16 h en juin et 8 h 15 en décembre.", v: { k: "compare", a: { t: "Solstice de juin (Paris)", i: ["Jour : ≈ 16 h", "Soleil haut à midi : ≈ 65°"] }, b: { t: "Solstice de décembre (Paris)", i: ["Jour : ≈ 8 h 15", "Soleil bas à midi : ≈ 18°"] } } },
        { h: "La distance ne compte presque pas", x: "L’orbite de la Terre est presque circulaire. Nous sommes même **au plus près du Soleil début janvier**, à environ 147 millions de km, et au plus loin début juillet, à environ 152 millions de km. Si la distance comptait, les deux hémisphères auraient l’été en même temps.", v: { k: "table", head: ["Moment", "Distance au Soleil"], rows: [["Début janvier (périhélie)", "≈ 147 millions de km"], ["Début juillet (aphélie)", "≈ 152 millions de km"]] } },
        { h: "Solstices et équinoxes", x: "Aux **équinoxes**, vers le 20 mars et le 22 septembre, le jour et la nuit durent à peu près 12 heures partout sur Terre. Aux **solstices**, vers le 21 juin et le 21 décembre, on atteint le jour le plus long ou le plus court de l’année.", v: { k: "timeline", ev: [["≈ 20 mars", "Équinoxe de printemps"], ["≈ 21 juin", "Solstice d’été : jour le plus long au Nord"], ["≈ 22 septembre", "Équinoxe d’automne"], ["≈ 21 décembre", "Solstice d’hiver : jour le plus court au Nord"]] } }
      ],
      deep: [
        "Près de l’équateur, les saisons de température sont peu marquées, car le Soleil y reste toujours haut : on distingue plutôt des saisons sèches et des saisons des pluies. Aux pôles, au contraire, le Soleil ne se couche pas pendant des mois en été et ne se lève pas en hiver.",
        "L’inclinaison de la Terre varie lentement, entre environ 22,1° et 24,5°, sur un cycle d’environ 41 000 ans. Avec d’autres variations de l’orbite, ces cycles décrits par Milutin Milanković rythment l’alternance des périodes glaciaires.",
        "La Lune stabilise l’axe de la Terre. Sans elle, l’inclinaison pourrait varier beaucoup plus fortement, rendant les climats bien plus instables. Mars, qui n’a pas de grosse lune, connaît ainsi de fortes variations de son inclinaison."
      ],
      wiki: "Saison"
    }
  ]);
})();
