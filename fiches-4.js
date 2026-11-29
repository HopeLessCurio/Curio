/* Curio — fiches, lot 4 : Économie et Politique & société. */
(function () {
  "use strict";

  var DIAG = { p: [[0, 0], [10, 10]], c: "m", n: "égalité parfaite", lp: [4.6, 6.4], la: "end" };
  var LZ = [[0, 0.0], [1, 0.1], [2, 0.4], [3, 0.9], [4, 1.6], [5, 2.5], [6, 3.6], [7, 4.9], [8, 6.4], [9, 8.1], [10, 10.0]];
  var LORENZ = { p: LZ, sm: true, c: "a", n: "courbe de Lorenz", lp: [6.6, 2.7] };
  var XT = [[0, "0 %"], [5, "50 %"], [10, "100 %"]];
  var XL = "population classée par revenu";

  window.FICHES = (window.FICHES || []).concat([
    /* =============== ÉCONOMIE =============== */
    {
      id: "monnaie", th: "eco", t: "La monnaie, une affaire de confiance",
      hook: "Un billet de 20 € ne vaut presque rien en papier. S’il permet d’acheter, c’est parce que tout le monde accepte qu’il ait de la valeur.",
      cover: { k: "timeline", ev: [["≈ 3000 av. J.-C.", "Mésopotamie : orge et argent pesé servent de monnaie"], ["VIIᵉ s. av. J.-C.", "Lydie : premières pièces frappées"], ["XIᵉ siècle", "Chine : premiers billets officiels"], ["1971", "Fin de la convertibilité du dollar en or"], ["2002", "Billets et pièces en euros"]] },
      s: [
        { h: "Trois fonctions", x: "Les économistes attribuent trois rôles à la monnaie : elle sert d’**intermédiaire** dans les échanges, d’**unité de compte** pour comparer les prix, et de **réserve de valeur** pour épargner. Le troc pur, souvent présenté comme son ancêtre, n’a en fait jamais été observé comme système principal d’échange.", v: { k: "table", head: ["Fonction", "À quoi ça sert"], rows: [["Intermédiaire des échanges", "vendre à l’un, acheter à un autre"], ["Unité de compte", "mesurer et comparer la valeur des choses"], ["Réserve de valeur", "mettre de côté pour plus tard"]] } },
        { h: "Les crédits font les dépôts", x: "Billets et pièces ne forment qu’une petite partie de la monnaie : l’essentiel est fait d’**écritures sur des comptes bancaires**. Et ce sont surtout les banques qui créent cette monnaie, chaque fois qu’elles accordent un crédit.", v: { k: "flow", steps: ["Tu empruntes 10 000 € à ta banque", "Elle inscrit 10 000 € sur ton compte : de la monnaie vient d’être créée", "Tu dépenses : l’argent passe de compte en compte", "Quand tu rembourses, cette monnaie est détruite"] } },
        { h: "Adieu l’or", x: "Pendant longtemps, la valeur des monnaies était garantie par l’or. Le **15 août 1971**, le président américain Richard Nixon suspend la conversion du dollar en or. Depuis, les monnaies sont **fiduciaires**, du latin *fiducia*, la confiance : leur valeur repose sur la confiance qu’on leur accorde.", v: { k: "compare", a: { t: "Monnaie-marchandise", i: ["Pièces d’or ou d’argent", "Valeur propre du métal"] }, b: { t: "Monnaie fiduciaire", i: ["Billets et comptes bancaires", "Valeur fondée sur la confiance et l’État"] } } },
        { h: "Les banques centrales", x: "Pour préserver cette confiance, les **banques centrales** émettent les billets et veillent à la stabilité des prix. La Banque centrale européenne, installée à Francfort, gère l’euro, la monnaie de **21 pays** depuis l’arrivée de la Bulgarie en 2026. Elle vise une inflation de 2 % par an à moyen terme.", v: { k: "table", head: ["Banque centrale", "Monnaie", "Création"], rows: [["Banque d’Angleterre", "livre sterling", "1694"], ["Banque de France", "franc, puis euro", "1800"], ["Réserve fédérale (Fed)", "dollar américain", "1913"], ["Banque centrale européenne", "euro", "1998"]], hl: [[4, 0]] } }
      ],
      deep: [
        "Le mot « monnaie » vient du temple de Junon Moneta, à Rome, près duquel on frappait les pièces. Le mot « argent » désignait d’abord le métal lui-même.",
        "En France, la première grande expérience de papier-monnaie, le système de l’Écossais John Law (1716-1720), s’est terminée par une banqueroute retentissante. Elle a laissé aux Français une méfiance durable envers les billets.",
        "Le bitcoin, créé en 2009 par un mystérieux Satoshi Nakamoto, fonctionne sans banque centrale. Son cours très instable en fait surtout un actif spéculatif : il reste très peu utilisé pour payer au quotidien."
      ],
      wiki: "Monnaie"
    },
    {
      id: "pib", th: "eco", t: "Le PIB, thermomètre de l’économie",
      hook: "On le cite partout pour dire si un pays « va bien ». Mais que mesure vraiment le produit intérieur brut ? Et surtout, qu’oublie-t-il ?",
      cover: { k: "bar", items: [["États-Unis", 29.2, "≈ 29 200 Md$"], ["Chine", 18.7, "≈ 18 700 Md$"], ["Allemagne", 4.7, "≈ 4 700 Md$"], ["Japon", 4.0, "≈ 4 000 Md$"], ["Inde", 3.9, "≈ 3 900 Md$"], ["Royaume-Uni", 3.6, "≈ 3 600 Md$"], ["France", 3.2, "≈ 3 200 Md$"]], hl: 6, cap: "PIB 2024 en dollars courants (estimations du FMI)" },
      s: [
        { h: "Ce qu’il mesure", x: "Le PIB additionne la **valeur** de tout ce qui est produit dans un pays en un an : biens, services marchands, et aussi services publics, comptés à leur coût. On peut le calculer de trois façons, qui donnent en principe le même résultat.", v: { k: "table", head: ["Approche", "Ce qu’on additionne"], rows: [["Production", "les valeurs ajoutées de toutes les entreprises et administrations"], ["Dépenses", "consommation + investissement + exportations − importations"], ["Revenus", "salaires + profits + impôts liés à la production"]] } },
        { h: "La valeur ajoutée", x: "Pour ne pas compter plusieurs fois la même chose, on n’additionne pas les ventes mais les **valeurs ajoutées** : ce que chaque étape ajoute à ce qu’elle a acheté. Au bout de la chaîne, leur somme est égale au prix du produit final. Exemple simplifié avec une baguette :", v: { k: "flow", steps: ["Agriculteur : blé vendu 0,10 € → il ajoute 0,10 €", "Meunier : farine vendue 0,25 € → il ajoute 0,15 €", "Boulanger : baguette vendue 1 € → il ajoute 0,75 €", "Total des valeurs ajoutées : 1 €, le prix final"] } },
        { h: "Ce que le PIB oublie", x: "Simon Kuznets, l’un des pères de la comptabilité nationale, prévenait déjà en 1934 qu’on ne peut guère juger du bien-être d’un pays à partir de son revenu national. Le PIB ignore le travail gratuit, la répartition des richesses et l’état de la nature.", v: { k: "compare", a: { t: "Pas compté", i: ["Tâches domestiques, bénévolat", "Pollution, épuisement des ressources", "Inégalités entre habitants"] }, b: { t: "Paradoxes", i: ["Un accident de voiture fait monter le PIB (réparations, soins)", "Raser une forêt aussi, en vendant le bois"] } } },
        { h: "D’autres indicateurs", x: "Pour comparer des pays, on divise le PIB par le nombre d’habitants et on corrige les écarts de prix : c’est le PIB en **parité de pouvoir d’achat**. Depuis 1990, l’ONU publie aussi l’**indice de développement humain**, qui combine revenu, santé et éducation.", v: { k: "table", head: ["Indicateur", "Ce qu’il apporte"], rows: [["PIB par habitant", "rapporte la richesse à la population"], ["PIB en parité de pouvoir d’achat", "tient compte du coût de la vie local"], ["Indice de développement humain", "revenu, espérance de vie, éducation"], ["Empreinte écologique", "pression exercée sur la planète"]] } }
      ],
      deep: [
        "La croissance économique correspond à la variation du PIB « en volume », c’est-à-dire corrigée de la hausse des prix. Par convention, on parle souvent de récession après deux trimestres consécutifs de baisse.",
        "L’indice de développement humain a été conçu par l’économiste pakistanais Mahbub ul Haq avec l’Indien Amartya Sen, prix Nobel d’économie en 1998. Il est publié chaque année par le Programme des Nations unies pour le développement.",
        "En 2009, une commission menée en France par les économistes Joseph Stiglitz, Amartya Sen et Jean-Paul Fitoussi a recommandé de compléter le PIB par des mesures du bien-être, des inégalités et de la soutenabilité."
      ],
      wiki: "Produit intérieur brut"
    },
    {
      id: "crise-1929", th: "eco", t: "La crise de 1929",
      hook: "Le 24 octobre 1929, la Bourse de New York s’effondre. Ce « jeudi noir » ouvre la pire crise économique du XXᵉ siècle : la Grande Dépression.",
      cover: { k: "wimg", t: "Krach de 1929", cap: "Wikipédia · Krach de 1929" },
      s: [
        { h: "Une bulle", x: "Les années 1920 sont prospères aux États-Unis. Beaucoup achètent des actions **à crédit**, en espérant les revendre plus cher. L’indice Dow Jones est multiplié par six entre 1921 et 1929, bien plus vite que les profits des entreprises. Fin octobre 1929, la panique éclate.", v: { k: "flow", steps: ["Croissance et optimisme des années 1920", "Achats massifs d’actions à crédit", "Les cours montent sans rapport avec les profits", "Octobre 1929 : tout le monde veut vendre"] } },
        { h: "Trois ans de chute", x: "Après le jeudi noir puis le « mardi noir » du 29 octobre, la baisse continue. En juillet **1932**, le Dow Jones a perdu **près de 90 %** de sa valeur de septembre 1929. Il ne retrouvera ce sommet qu’en **1954**.", v: { k: "line", x: ["sept. 29", "déc. 29", "déc. 30", "déc. 31", "juil. 32", "déc. 33"], y: [381, 248, 165, 78, 41, 100], unit: " pts", min: 0, max: 400, cap: "Indice Dow Jones, en points (valeurs arrondies)" } },
        { h: "De la Bourse au chômage", x: "Les banques qui ont prêté pour spéculer font faillite : environ **9 000** ferment aux États-Unis entre 1930 et 1933. Le crédit se tarit, les entreprises licencient, la consommation s’effondre. En 1933, un Américain actif sur quatre est au chômage.", v: { k: "bar", items: [["1929", 3.2], ["1930", 8.7], ["1931", 15.9], ["1932", 23.6], ["1933", 24.9]], unit: " %", hl: 4, cap: "Taux de chômage aux États-Unis (estimations historiques)" } },
        { h: "Une crise mondiale", x: "La crise gagne le monde : les pays se ferment au commerce, et les échanges internationaux s’effondrent. En Allemagne, le chômage de masse favorise la montée du nazisme. Aux États-Unis, Franklin Roosevelt lance en 1933 le **New Deal** ; en 1936, l’économiste Keynes théorise le rôle de l’État pour relancer l’activité.", v: { k: "compare", a: { t: "Ce qui a aggravé la crise", i: ["Faillites bancaires en chaîne", "Politiques monétaires et budgétaires restrictives", "Protectionnisme et repli"] }, b: { t: "Les réponses", i: ["New Deal : grands travaux, aides", "Garantie des dépôts bancaires (1933)", "Sécurité sociale américaine (1935)"] } } }
      ],
      deep: [
        "La France est touchée plus tard, à partir de 1931, mais plus longtemps : sa production industrielle reste inférieure au niveau de 1929 jusqu’à la Seconde Guerre mondiale.",
        "Ben Bernanke, futur président de la Réserve fédérale, a montré dans ses travaux que les faillites bancaires avaient fortement aggravé la Grande Dépression. Ces recherches lui ont valu le prix Nobel d’économie en 2022, avec Douglas Diamond et Philip Dybvig.",
        "Les leçons de 1929 ont guidé la réponse à la crise financière de 2008 : les banques centrales ont massivement prêté aux banques et les États ont soutenu l’activité, pour éviter une nouvelle spirale de faillites."
      ],
      wiki: "Grande Dépression"
    },
    {
      id: "division-travail", th: "eco", t: "La manufacture d’épingles",
      hook: "En 1776, Adam Smith observe une petite fabrique d’épingles. Il en tire une idée qui explique une bonne part de la richesse moderne : la division du travail.",
      cover: { k: "bar", items: [["Ouvrier dans une équipe spécialisée", 4800, "≈ 4 800 épingles par jour"], ["Ouvrier seul, faisant tout", 20, "moins de 20"]], hl: 0, cap: "D’après Adam Smith, *Recherches sur la nature et les causes de la richesse des nations* (1776)" },
      s: [
        { h: "Dix-huit opérations", x: "Adam Smith décrit une fabrique où la fabrication d’une épingle est découpée en environ **18 opérations**. Chaque ouvrier n’en fait qu’une ou deux. À dix, ils produisent quelque **48 000 épingles** par jour ; seul, un ouvrier n’en ferait peut-être pas vingt.", v: { k: "flow", steps: ["Un ouvrier tire le fil", "Un autre le redresse, un troisième le coupe", "Un quatrième l’aiguise, un cinquième prépare la tête", "Au total, environ 18 opérations distinctes"] } },
        { h: "Pourquoi c’est plus efficace", x: "Smith avance trois raisons. En répétant le même geste, on devient plus **habile**. On ne perd plus de temps à passer d’une tâche à l’autre. Et des tâches simples sont plus faciles à confier à des **machines**.", v: { k: "table", head: ["Raison", "Explication"], rows: [["Habileté", "on devient expert à force de répéter"], ["Temps gagné", "plus besoin de changer d’outil et de poste"], ["Machines", "une tâche simple se mécanise plus facilement"]] } },
        { h: "Le travail à la chaîne", x: "Au début du XXᵉ siècle, l’ingénieur Frederick **Taylor** chronomètre chaque geste, et Henry **Ford** installe en 1913 une chaîne de montage mobile pour sa Ford T. Le temps d’assemblage d’un châssis passe d’environ 12 heures à 1 h 30, et le prix de la voiture baisse fortement.", v: { k: "compare", a: { t: "Avant la chaîne (1912)", i: ["≈ 12 h pour assembler un châssis", "Des équipes qui se déplacent autour de la voiture"] }, b: { t: "Avec la chaîne (1914)", i: ["≈ 1 h 30 par châssis", "La voiture avance, l’ouvrier reste à son poste"] } } },
        { h: "Le revers de la médaille", x: "Smith lui-même craignait que des tâches répétitives abrutissent les ouvriers, et il défendait l’instruction publique. Karl Marx parlera d’**aliénation**, et Chaplin s’en moque dans *Les Temps modernes* (1936). Aujourd’hui, la division du travail est mondiale : un smartphone est conçu, fabriqué et assemblé dans des dizaines de pays.", v: { k: "compare", a: { t: "Gains", i: ["Productivité bien plus élevée", "Produits moins chers", "Spécialisation des pays"] }, b: { t: "Critiques", i: ["Travail répétitif, perte de sens", "Dépendance à des chaînes mondiales fragiles"] } } }
      ],
      deep: [
        "L’expression « main invisible », souvent associée à Smith, n’apparaît qu’une seule fois dans *La Richesse des nations*. Avant d’être économiste, Smith était professeur de philosophie morale à Glasgow et auteur d’une *Théorie des sentiments moraux* (1759).",
        "Le sociologue Émile Durkheim, dans *De la division du travail social* (1893), y voit aussi un ciment : plus les tâches sont spécialisées, plus chacun dépend des autres, ce qu’il appelle la solidarité organique.",
        "Dans un texte célèbre de 1958, « Moi, le crayon », l’essayiste américain Leonard Read remarquait que personne au monde ne sait fabriquer seul un simple crayon : bois, graphite, métal et gomme viennent de métiers et de pays différents."
      ],
      wiki: "Division du travail"
    },
    {
      id: "inegalites", th: "eco", t: "Mesurer les inégalités",
      hook: "Comment dire qu’un pays est plus inégalitaire qu’un autre ? Les économistes ont inventé une courbe et un nombre pour ça.",
      cover: { k: "plot", yl: "part des revenus", xl: XL, xt: XT, lines: [DIAG, LORENZ] },
      s: [
        { h: "La courbe de Lorenz", x: "On range la population des plus modestes aux plus aisés, et on trace la part des revenus reçue par chaque fraction. Si tout le monde gagnait pareil, on obtiendrait la **diagonale**. Plus la courbe s’en éloigne, plus les revenus sont inégaux. Ici, la moitié la plus modeste ne reçoit qu’un quart des revenus. L’Américain Max Lorenz a proposé cette courbe en 1905.", v: { k: "plot", yl: "part des revenus", xl: XL, xt: XT, lines: [DIAG, { p: LZ, sm: true, c: "a" }], dots: [{ x: 5, y: 2.5, n: "50 % des gens → 25 % des revenus", l: [5.3, 1.6] }] } },
        { h: "Le coefficient de Gini", x: "En 1912, l’Italien Corrado **Gini** résume la courbe par un nombre : la surface entre la diagonale et la courbe, rapportée à toute la surface sous la diagonale. Il vaut **0** si tous ont le même revenu, et **1** si une seule personne possède tout.", v: { k: "bar", items: [["Afrique du Sud", 0.63, "≈ 0,63"], ["Brésil", 0.52, "≈ 0,52"], ["États-Unis", 0.41, "≈ 0,41"], ["France", 0.31, "≈ 0,31"], ["Suède", 0.30, "≈ 0,30"], ["Slovaquie", 0.24, "≈ 0,24"]], hl: 3, cap: "Coefficient de Gini (Banque mondiale, années récentes, arrondi)" } },
        { h: "La redistribution", x: "Impôts et prestations sociales réduisent les écarts. En France, avant redistribution, les 20 % les plus aisés ont un niveau de vie moyen **environ 8 fois** supérieur à celui des 20 % les plus modestes. Après impôts et prestations, l’écart tombe à **environ 4**.", v: { k: "bar", items: [["Avant impôts et prestations", 8, "≈ 8 fois"], ["Après impôts et prestations", 4, "≈ 4 fois"]], hl: 1, cap: "Écart de niveau de vie entre les 20 % les plus aisés et les 20 % les plus modestes (France, INSEE, ordres de grandeur)" } },
        { h: "Revenus et patrimoine", x: "Le **patrimoine**, ce que l’on possède (logement, épargne, entreprise), est bien plus concentré que les revenus, car il s’accumule et se transmet. En France, début 2021, les 10 % des ménages les mieux dotés détenaient près de la moitié du patrimoine brut.", v: { k: "stat", v: "≈ 47 %", l: "du patrimoine brut des ménages détenu par les 10 % les mieux dotés (France, INSEE, 2021)" } }
      ],
      deep: [
        "Le coefficient de Gini a ses limites : deux courbes de Lorenz très différentes peuvent donner le même nombre. On le complète souvent par des rapports, comme celui entre les revenus des 10 % les plus aisés et des 10 % les plus modestes.",
        "Dans *Le Capital au XXIᵉ siècle* (2013), l’économiste Thomas Piketty soutient que lorsque le rendement du capital dépasse durablement la croissance, les patrimoines hérités tendent à peser de plus en plus. Sa thèse a nourri de vifs débats.",
        "À l’échelle du monde, les inégalités entre pays ont diminué depuis les années 1990, grâce à la croissance rapide de la Chine et de l’Inde, et l’extrême pauvreté a fortement reculé. Dans de nombreux pays, en revanche, les inégalités internes ont augmenté."
      ],
      wiki: "Coefficient de Gini"
    },
    {
      id: "conteneur", th: "eco", t: "La boîte qui a changé le monde",
      hook: "Une simple boîte en acier de 6 mètres a fait davantage pour la mondialisation que bien des traités : le conteneur.",
      cover: { k: "wimg", t: "Porte-conteneurs", cap: "Wikipédia · Porte-conteneurs" },
      s: [
        { h: "L’idée de Malcom McLean", x: "Le **26 avril 1956**, le transporteur routier américain Malcom McLean fait partir de Newark un vieux pétrolier, l’*Ideal X*, chargé de **58 conteneurs**, vers Houston. Fini le chargement carton par carton : on déplace la boîte entière, du camion au navire.", v: { k: "compare", a: { t: "Avant", i: ["Des dockers chargent sac par sac", "Un navire immobilisé des jours à quai", "Vols et casse fréquents"] }, b: { t: "Avec le conteneur", i: ["Une grue déplace la boîte entière", "Escales bien plus courtes", "Marchandises scellées de bout en bout"] } } },
        { h: "Un coût divisé par plus de 30", x: "McLean estime alors que charger une tonne de marchandises coûte **5,83 dollars** à la manière classique, contre **environ 16 cents** en conteneur. Le transport maritime devient si bon marché qu’il pèse peu dans le prix final des produits.", v: { k: "bar", items: [["Chargement classique (1956)", 5.83, "5,83 $"], ["Chargement en conteneur (Ideal X)", 0.16, "≈ 0,16 $"]], hl: 1, cap: "Coût de chargement d’une tonne de marchandises, selon les estimations de McLean" } },
        { h: "Une boîte normalisée", x: "À la fin des années 1960, des normes internationales fixent les dimensions. L’unité de mesure est l’**EVP**, l’équivalent vingt pieds. Les plus grands porte-conteneurs actuels mesurent environ **400 m** de long et transportent plus de **24 000 EVP**.", v: { k: "table", head: ["Conteneur", "Longueur", "Volume"], rows: [["20 pieds (1 EVP)", "≈ 6,1 m", "≈ 33 m³"], ["40 pieds (2 EVP)", "≈ 12,2 m", "≈ 67 m³"]] } },
        { h: "Les géants des ports", x: "Environ **80 %** du commerce mondial en volume voyage par la mer. Les plus grands ports à conteneurs sont aujourd’hui en Asie : Shanghai en manipule près de 50 millions d’EVP par an.", v: { k: "bar", items: [["Shanghai", 49], ["Singapour", 39], ["Ningbo-Zhoushan", 35], ["Rotterdam", 13], ["Le Havre (HAROPA)", 2.6]], unit: " M EVP", hl: 0, cap: "Trafic de conteneurs en 2023, en millions d’EVP (ordres de grandeur)" } }
      ],
      deep: [
        "En mars 2021, le porte-conteneurs *Ever Given* s’est échoué en travers du canal de Suez et l’a bloqué pendant six jours. Des centaines de navires ont attendu de chaque côté : une illustration spectaculaire de la fragilité des chaînes d’approvisionnement mondiales.",
        "Le conteneur a bouleversé les villes portuaires. Les anciens docks, trop petits et trop proches des centres-villes, ont été abandonnés au profit de terminaux immenses en périphérie, avec beaucoup moins de dockers.",
        "L’historien Marc Levinson a raconté cette révolution dans *The Box* (2006). Selon lui, le conteneur a été l’une des conditions essentielles de la mondialisation des usines, en rendant rentable la fabrication de pièces aux quatre coins du monde."
      ],
      wiki: "Conteneur"
    },

    /* =============== POLITIQUE & SOCIÉTÉ =============== */
    {
      id: "cinquieme-republique", th: "societe", t: "La Vᵉ République",
      hook: "Depuis 1958, la France vit sous la même Constitution. Elle a été pensée pour donner un exécutif fort, après l’instabilité de la IVᵉ République.",
      cover: { k: "table", head: ["Institution", "Désignation", "Mandat"], rows: [["Président de la République", "suffrage universel direct", "5 ans"], ["Assemblée nationale : 577 députés", "suffrage universel direct", "5 ans"], ["Sénat : 348 sénateurs", "suffrage indirect", "6 ans"], ["Gouvernement", "nommé par le Président, responsable devant l’Assemblée", "—"]] },
      s: [
        { h: "Née d’une crise", x: "En mai 1958, en pleine guerre d’Algérie, la IVᵉ République s’effondre ; elle a connu une vingtaine de gouvernements en douze ans. Le général **de Gaulle** est rappelé au pouvoir. Une nouvelle Constitution, rédigée notamment par Michel Debré, est approuvée par référendum par **près de 80 %** des votants.", v: { k: "timeline", ev: [["13 mai 1958", "Crise à Alger"], ["1ᵉʳ juin 1958", "De Gaulle investi président du Conseil"], ["28 septembre 1958", "La Constitution approuvée par référendum"], ["4 octobre 1958", "Promulgation de la Constitution"], ["21 décembre 1958", "De Gaulle élu président par un collège électoral"]] } },
        { h: "Un président élu par le peuple", x: "Au départ, le président est élu par un collège de quelque 80 000 élus. Le référendum de **1962** instaure son élection au **suffrage universel direct** ; la première a lieu en 1965. En 2000, le mandat passe de 7 à **5 ans**, et depuis 2008, nul ne peut faire plus de deux mandats consécutifs.", v: { k: "table", head: ["Date", "Changement"], rows: [["1962", "Président élu au suffrage universel direct"], ["2000", "Quinquennat : le mandat passe de 7 à 5 ans"], ["2008", "Pas plus de deux mandats consécutifs"]] } },
        { h: "Un régime hybride", x: "La Vᵉ République mêle deux logiques. Comme dans un régime parlementaire, le gouvernement est **responsable devant l’Assemblée nationale**, qui peut le renverser. Mais le président, élu par le peuple, dispose de pouvoirs propres. On parle souvent de régime **semi-présidentiel**.", v: { k: "compare", a: { t: "Pouvoirs du Président", i: ["Nomme le Premier ministre", "Peut dissoudre l’Assemblée", "Peut soumettre un texte au référendum", "Chef des armées"] }, b: { t: "Contrepoids", i: ["L’Assemblée peut renverser le gouvernement", "Le Conseil constitutionnel contrôle les lois", "La plupart des actes du Président sont contresignés"] } } },
        { h: "La cohabitation", x: "Quand la majorité de l’Assemblée est opposée au président, celui-ci doit nommer un Premier ministre issu de cette majorité : c’est la **cohabitation**. Le gouvernement conduit alors la politique du pays. Depuis le quinquennat, présidentielle et législatives ont lieu la même année, ce qui la rend moins probable.", v: { k: "timeline", ev: [["1986–1988", "François Mitterrand et Jacques Chirac"], ["1993–1995", "François Mitterrand et Édouard Balladur"], ["1997–2002", "Jacques Chirac et Lionel Jospin"]] } }
      ],
      deep: [
        "La Constitution de 1958 a été révisée plus de vingt fois. La révision de 2024 y a inscrit la liberté garantie aux femmes de recourir à une interruption volontaire de grossesse.",
        "L’article 49, alinéa 3, permet au gouvernement de faire adopter un texte sans vote, sauf si une motion de censure est votée par l’Assemblée. Depuis 2008, son usage est limité, en dehors des textes budgétaires, à un texte par session.",
        "Le préambule de la Constitution renvoie à la Déclaration des droits de l’homme et du citoyen de 1789, au préambule de la Constitution de 1946 et à la Charte de l’environnement de 2004. Depuis une décision de 1971, le Conseil constitutionnel vérifie que les lois respectent aussi ces textes."
      ],
      wiki: "Cinquième République (France)"
    },
    {
      id: "dudh", th: "societe", t: "La Déclaration universelle des droits de l’homme",
      hook: "Le 10 décembre 1948, à Paris, les Nations unies adoptent un texte de 30 articles. Pour la première fois, des droits sont proclamés pour tous les êtres humains.",
      cover: { k: "wimg", t: "Déclaration universelle des droits de l'homme", cap: "Wikipédia · Déclaration universelle des droits de l’homme" },
      s: [
        { h: "Née après la guerre", x: "Après les horreurs de la Seconde Guerre mondiale, une commission de l’ONU présidée par l’Américaine **Eleanor Roosevelt** rédige la Déclaration. Le juriste français **René Cassin** y joue un rôle majeur. Le texte est adopté au palais de Chaillot, à Paris : 48 voix pour, aucune contre, 8 abstentions, dont l’URSS et ses alliés.", v: { k: "bar", items: [["Pour", 48], ["Contre", 0], ["Abstentions", 8]], hl: 0, cap: "Vote de l’Assemblée générale des Nations unies, 10 décembre 1948" } },
        { h: "Que dit-elle ?", x: "Son article premier proclame que tous les êtres humains naissent **libres et égaux en dignité et en droits**. Suivent des droits civils et politiques, comme la liberté d’expression, mais aussi des droits **économiques et sociaux** : travail, sécurité sociale, éducation.", v: { k: "table", head: ["Article", "Contenu"], rows: [["1", "égalité en dignité et en droits"], ["3", "droit à la vie, à la liberté et à la sûreté"], ["4 et 5", "interdiction de l’esclavage et de la torture"], ["18 et 19", "liberté de pensée, de religion, d’expression"], ["21", "élections libres, accès aux fonctions publiques"], ["23 et 26", "droit au travail, droit à l’éducation"]] } },
        { h: "Une déclaration, pas une loi", x: "La Déclaration n’est pas un traité : elle n’oblige pas juridiquement les États. Mais elle a inspiré de nombreuses constitutions et des textes contraignants, comme la **Convention européenne des droits de l’homme** (1950) et les deux **Pactes internationaux** de 1966.", v: { k: "timeline", ev: [["1948", "Déclaration universelle des droits de l’homme"], ["1950", "Convention européenne des droits de l’homme"], ["1959", "Création de la Cour européenne des droits de l’homme, à Strasbourg"], ["1966", "Deux Pactes internationaux adoptés à l’ONU"], ["1976", "Entrée en vigueur des Pactes"]] } },
        { h: "De 1789 à 1948", x: "La Déclaration de 1789 proclamait les droits « de l’homme et du citoyen » français. Celle de 1948 se veut **universelle** : René Cassin a insisté pour ce mot plutôt qu’« internationale ». C’est l’un des textes les plus traduits au monde, en plus de 500 langues.", v: { k: "compare", a: { t: "1789", i: ["Droits de l’homme et du citoyen", "Libertés, propriété, égalité devant la loi", "Rédigée pour la nation française"] }, b: { t: "1948", i: ["Droits de tous les êtres humains", "Ajoute travail, éducation, sécurité sociale", "Adoptée par les Nations unies"] } } }
      ],
      deep: [
        "Le 10 décembre est devenu la Journée internationale des droits de l’homme. René Cassin a reçu le prix Nobel de la paix en 1968 pour son action en faveur des droits humains.",
        "Parmi les principaux rédacteurs figuraient aussi le Canadien John Humphrey, qui écrivit le premier projet, le Libanais Charles Malik et le Chinois Peng Chun Chang, qui veilla à ce que le texte ne reflète pas seulement la pensée occidentale.",
        "L’universalité de la Déclaration fait l’objet de débats : certains États lui reprochent de refléter des valeurs occidentales, tandis que ses défenseurs soulignent qu’elle a été rédigée et adoptée par des représentants de cultures très diverses."
      ],
      wiki: "Déclaration universelle des droits de l'homme"
    },
    {
      id: "union-europeenne", th: "societe", t: "L’Union européenne",
      hook: "Partie de six pays qui mettaient en commun leur charbon et leur acier, l’Europe unie compte aujourd’hui 27 États et environ 450 millions d’habitants.",
      cover: { k: "line", x: [1957, 1973, 1981, 1986, 1995, 2004, 2007, 2013, 2020], y: [6, 9, 10, 12, 15, 25, 27, 28, 27], min: 0, max: 30, cap: "Nombre d’États membres des Communautés européennes, puis de l’Union européenne" },
      s: [
        { h: "Plus jamais la guerre", x: "Le **9 mai 1950**, le ministre français Robert **Schuman**, inspiré par Jean Monnet, propose de mettre en commun le charbon et l’acier de la France et de l’Allemagne, les industries de la guerre. L’idée : rendre un nouveau conflit « matériellement impossible ». Le 9 mai est devenu la Journée de l’Europe.", v: { k: "timeline", ev: [["9 mai 1950", "Déclaration Schuman"], ["1951", "CECA : charbon et acier en commun, 6 pays"], ["1957", "Traités de Rome : Communauté économique européenne"], ["1992", "Traité de Maastricht : naissance de l’Union européenne"], ["2002", "Billets et pièces en euros"], ["2020", "Sortie du Royaume-Uni"]] } },
        { h: "Qui fait quoi ?", x: "La plupart des lois européennes sont proposées par la **Commission**, puis adoptées ensemble par le **Parlement européen**, élu par les citoyens, et le **Conseil de l’UE**, qui réunit les ministres des 27 États.", v: { k: "table", head: ["Institution", "Rôle"], rows: [["Commission européenne", "propose les lois, veille au respect des traités"], ["Parlement européen", "720 députés élus : vote les lois et le budget"], ["Conseil de l’UE", "ministres des 27 : vote les lois"], ["Conseil européen", "chefs d’État et de gouvernement : grandes orientations"], ["Cour de justice de l’UE", "interprète le droit européen"]] } },
        { h: "Marché unique et euro", x: "Depuis 1993, le **marché unique** permet la libre circulation des marchandises, des services, des capitaux et des personnes. L’**euro**, adopté par 21 des 27 pays, est géré par la Banque centrale européenne. L’espace **Schengen**, sans contrôles systématiques aux frontières intérieures, inclut aussi des pays hors UE.", v: { k: "compare", a: { t: "Zone euro (21 pays)", i: ["Une monnaie commune, gérée par la BCE", "Hors zone euro : Suède, Pologne, Danemark…"] }, b: { t: "Espace Schengen", i: ["Pas de contrôles systématiques aux frontières intérieures", "Inclut la Suisse et la Norvège, hors UE"] } } },
        { h: "Le Brexit", x: "Le **23 juin 2016**, les Britanniques votent par référendum, à **51,9 %**, pour quitter l’Union. Le Royaume-Uni en sort le **31 janvier 2020**, une première dans l’histoire de la construction européenne. D’autres pays, comme l’Ukraine et la Moldavie depuis 2022, sont au contraire candidats à l’adhésion.", v: { k: "stat", v: "51,9 %", l: "des votants britanniques favorables à la sortie de l’Union européenne, le 23 juin 2016" } }
      ],
      deep: [
        "L’Union européenne a reçu le prix Nobel de la paix en 2012, pour avoir contribué pendant six décennies à la paix, à la réconciliation et à la démocratie en Europe.",
        "Les douze étoiles du drapeau européen ne correspondent pas au nombre de pays membres : elles symbolisent la perfection et l’unité. L’hymne européen reprend l’« Ode à la joie » de la Neuvième Symphonie de Beethoven, et la devise est « Unie dans la diversité ».",
        "Le budget de l’Union représente environ 1 % de la richesse produite par ses États membres chaque année. Les plus gros postes sont l’agriculture, à travers la politique agricole commune, et l’aide aux régions les moins développées."
      ],
      wiki: "Union européenne"
    },
    {
      id: "onu", th: "societe", t: "L’Organisation des Nations unies",
      hook: "Créée en 1945 sur les ruines de la Seconde Guerre mondiale, l’ONU réunit presque tous les pays du monde : 193 États membres.",
      cover: { k: "line", x: [1945, 1960, 1970, 1980, 1990, 2000, 2011], y: [51, 99, 127, 154, 159, 189, 193], min: 0, max: 200, cap: "Nombre d’États membres de l’ONU (décolonisation, puis éclatement de l’URSS et de la Yougoslavie)" },
      s: [
        { h: "Après l’échec de la SDN", x: "La **Société des Nations**, créée en 1920, n’a pas su empêcher la Seconde Guerre mondiale. En 1945, à San Francisco, 50 pays signent la **Charte des Nations unies**, qui entre en vigueur le **24 octobre 1945**. Le siège de l’ONU est installé à New York.", v: { k: "compare", a: { t: "SDN (1920–1946)", i: ["Sans les États-Unis", "Aucune force militaire", "Impuissante face aux agressions des années 1930"] }, b: { t: "ONU (depuis 1945)", i: ["Presque tous les pays du monde", "Un Conseil de sécurité aux décisions obligatoires", "Des casques bleus depuis 1948"] } } },
        { h: "Le Conseil de sécurité", x: "Chargé du maintien de la paix, le **Conseil de sécurité** peut imposer des sanctions ou autoriser l’usage de la force. Il compte **15 membres**, dont **5 permanents** disposant d’un droit de **veto** : un seul « non » de leur part suffit à bloquer une décision.", v: { k: "compare", a: { t: "5 membres permanents, avec veto", i: ["Chine", "États-Unis", "France", "Royaume-Uni", "Russie"] }, b: { t: "10 membres non permanents", i: ["Élus pour 2 ans par l’Assemblée générale", "Répartis entre les régions du monde"] } } },
        { h: "Une famille d’agences", x: "Autour de l’ONU gravitent de nombreuses agences et programmes spécialisés, de la santé à l’alimentation en passant par l’éducation et l’aide aux réfugiés. Plusieurs ont leur siège en Europe, dont l’**UNESCO**, à Paris.", v: { k: "table", head: ["Agence", "Domaine", "Siège"], rows: [["OMS", "santé", "Genève"], ["UNICEF", "enfance", "New York"], ["FAO", "alimentation et agriculture", "Rome"], ["UNESCO", "éducation, science, culture", "Paris"], ["HCR", "réfugiés", "Genève"]], hl: [[4, 2]] } },
        { h: "Des objectifs pour 2030", x: "En 2015, les 193 États membres adoptent **17 objectifs de développement durable** à atteindre d’ici 2030 : éliminer l’extrême pauvreté et la faim, assurer une éducation de qualité, l’égalité entre les sexes, l’accès à l’eau, lutter contre le changement climatique…", v: { k: "stat", v: "17", l: "objectifs de développement durable adoptés par l’ONU en 2015, pour 2030" } }
      ],
      deep: [
        "À l’Assemblée générale, chaque État dispose d’une voix, quelle que soit sa taille. L’ONU a six langues officielles : l’anglais, l’arabe, le chinois, l’espagnol, le français et le russe.",
        "Les casques bleus, militaires et policiers prêtés par les États membres, ont reçu le prix Nobel de la paix en 1988. La première mission d’observation de l’ONU a été déployée au Proche-Orient en 1948.",
        "La composition du Conseil de sécurité reflète le monde de 1945. Des pays comme l’Inde, le Brésil, l’Allemagne ou le Japon réclament depuis longtemps un siège permanent, et l’Afrique n’en a aucun. Mais toute réforme suppose l’accord des membres permanents."
      ],
      wiki: "Organisation des Nations unies"
    },
    {
      id: "suffrage-universel", th: "societe", t: "Le droit de vote en France",
      hook: "En 1846, environ 240 000 Français avaient le droit de voter. Deux ans plus tard, ils étaient près de 9 millions. Et il faudra attendre un siècle pour que les femmes votent.",
      cover: { k: "bar", items: [["1846 : suffrage censitaire", 0.24, "≈ 240 000"], ["1848 : suffrage universel masculin", 9, "≈ 9 millions"], ["2022 : élection présidentielle", 48.8, "≈ 49 millions"]], hl: 1, cap: "Électeurs inscrits en France" },
      s: [
        { h: "Voter selon sa fortune", x: "Sous la Restauration puis la monarchie de Juillet (1815–1848), seuls les hommes payant assez d’impôts, le **cens**, peuvent voter : c’est le **suffrage censitaire**. En 1846, cela représente environ un homme adulte sur quarante.", v: { k: "compare", a: { t: "Suffrage censitaire", i: ["Réservé aux hommes assez riches", "Environ 240 000 électeurs en 1846"] }, b: { t: "Suffrage universel masculin", i: ["Tous les hommes de 21 ans et plus", "Environ 9 millions d’électeurs en 1848"] } } },
        { h: "Les grandes étapes", x: "La révolution de février 1848 instaure définitivement le **suffrage universel masculin**. Mais le mot « universel » cache une exclusion massive : celle des femmes, qui ne votent qu’à partir de 1945. La majorité électorale passe ensuite de 21 à 18 ans en 1974.", v: { k: "timeline", ev: [["1792", "Élection de la Convention, au suffrage masculin presque universel"], ["1848", "Suffrage universel masculin définitif"], ["1944", "Droit de vote et d’éligibilité des femmes"], ["1974", "Majorité électorale abaissée de 21 à 18 ans"], ["1992", "Les citoyens européens pourront voter aux municipales et aux européennes"]] } },
        { h: "Les femmes, si tard", x: "Entre 1919 et 1936, les députés votent à plusieurs reprises le droit de vote des femmes, mais le Sénat le bloque. Il est finalement accordé par une ordonnance du **21 avril 1944**, signée à Alger. Les Françaises votent pour la première fois aux municipales du **29 avril 1945**.", v: { k: "table", head: ["Pays", "Vote des femmes"], rows: [["Nouvelle-Zélande", "1893"], ["Finlande", "1906"], ["Royaume-Uni", "1918, sous conditions ; 1928 pour toutes"], ["États-Unis", "1920"], ["France", "1944"], ["Suisse (niveau fédéral)", "1971"]], hl: [[5, 1]] } },
        { h: "Voter aujourd’hui", x: "Pour voter en France, il faut avoir 18 ans, être de nationalité française, jouir de ses droits civiques et être inscrit sur les listes électorales. Depuis 1997, l’inscription est automatique pour les jeunes qui atteignent 18 ans. Le vote n’est pas obligatoire.", v: { k: "flow", steps: ["Avoir 18 ans", "Être français, ou citoyen de l’UE pour les municipales et les européennes", "Être inscrit sur les listes : automatique à 18 ans depuis 1997", "Voter au bureau de vote, ou par procuration"] } }
      ],
      deep: [
        "Dès 1791, Olympe de Gouges publie une *Déclaration des droits de la femme et de la citoyenne*. À la fin du XIXᵉ siècle, Hubertine Auclert est l’une des premières à mener campagne pour le droit de vote des Françaises.",
        "Depuis 2014, les votes blancs sont comptés à part des votes nuls, mais ils ne sont toujours pas pris en compte dans les suffrages exprimés, qui servent à calculer les résultats.",
        "Dans certains pays, voter est obligatoire : c’est le cas en Belgique depuis 1893, en Australie ou au Brésil. En France, seuls les grands électeurs qui élisent les sénateurs sont tenus de voter."
      ],
      wiki: "Suffrage universel"
    },
    {
      id: "laicite", th: "societe", t: "La laïcité et la loi de 1905",
      hook: "« La République ne reconnaît, ne salarie ni ne subventionne aucun culte. » Cette phrase de 1905 est au cœur d’un principe très français : la laïcité.",
      cover: { k: "timeline", ev: [["1789", "La liberté d’opinion, « même religieuse », est proclamée"], ["1801", "Concordat entre Bonaparte et le pape"], ["1881–1882", "Lois Ferry : école publique gratuite, obligatoire et laïque"], ["1905", "Séparation des Églises et de l’État"], ["1946 et 1958", "La laïcité inscrite dans la Constitution"]] },
      s: [
        { h: "Avant 1905 : le Concordat", x: "Depuis le **Concordat** signé en 1801 par Bonaparte et le pape Pie VII, l’État rémunère les prêtres et nomme les évêques. Les cultes protestants, puis juif, sont aussi organisés et financés par l’État. Au XIXᵉ siècle, la place de l’Église, notamment à l’école, divise profondément la France.", v: { k: "compare", a: { t: "Concordat (1801–1905)", i: ["L’État paie prêtres, pasteurs et rabbins", "Il nomme les évêques", "Quatre cultes reconnus"] }, b: { t: "Séparation (depuis 1905)", i: ["L’État ne finance aucun culte", "Les religions s’organisent librement", "Liberté de conscience garantie"] } } },
        { h: "Les deux piliers de la loi", x: "Portée notamment par le député **Aristide Briand**, la loi du **9 décembre 1905** repose sur deux idées : l’État garantit la **liberté de conscience** de chacun, croyant ou non, et il reste **neutre** : il ne finance et ne privilégie aucune religion.", v: { k: "table", head: ["Article", "Ce qu’il dit"], rows: [["Article 1", "La République assure la liberté de conscience et garantit le libre exercice des cultes, dans les limites de l’ordre public"], ["Article 2", "La République ne reconnaît, ne salarie ni ne subventionne aucun culte"]] } },
        { h: "Neutre, l’État ; libres, les citoyens", x: "La neutralité s’impose à l’État, aux services publics et à leurs agents. Les citoyens, eux, sont libres d’exprimer leurs convictions, dans le respect de l’ordre public. Depuis une loi de **2004**, les élèves des écoles, collèges et lycées publics ne peuvent pas porter de signes religieux ostensibles.", v: { k: "compare", a: { t: "Doivent être neutres", i: ["L’État et les collectivités", "Les agents des services publics", "Les nouveaux bâtiments et emblèmes publics"] }, b: { t: "Sont libres de croire ou non", i: ["Les citoyens et les usagers", "Dans le respect de l’ordre public", "Exception : les élèves de l’école publique (loi de 2004)"] } } },
        { h: "Des exceptions", x: "En **Alsace-Moselle**, allemande en 1905, le Concordat s’applique toujours : les ministres des cultes reconnus sont rémunérés par l’État, et l’enseignement religieux est proposé à l’école publique. Par ailleurs, les églises construites avant 1905 appartiennent aux communes, qui peuvent les entretenir.", v: { k: "table", head: ["Cas", "Particularité"], rows: [["Alsace-Moselle", "régime concordataire toujours en vigueur"], ["Guyane", "le clergé catholique est rémunéré par la collectivité (ordonnance de 1828)"], ["Édifices d’avant 1905", "propriété des communes ou de l’État, mis à disposition des cultes"]] } }
      ],
      deep: [
        "Le mot « laïc » vient du grec *laos*, le peuple : au Moyen Âge, il désignait les fidèles qui n’appartenaient pas au clergé.",
        "La loi de 1905 a d’abord été vécue comme un affrontement : le pape Pie X la condamne en 1906, et les inventaires des biens d’Église provoquent des heurts dans plusieurs régions. Les relations s’apaisent progressivement après la Première Guerre mondiale.",
        "D’autres pays démocratiques ont fait des choix différents : au Royaume-Uni, l’Église d’Angleterre est l’Église officielle ; en Allemagne, l’État collecte un impôt pour les Églises ; aux États-Unis, la séparation est inscrite dans la Constitution depuis 1791, mais la religion reste très présente dans la vie publique."
      ],
      wiki: "Loi de séparation des Églises et de l'État"
    },
    {
      id: "securite-sociale", th: "societe", t: "La Sécurité sociale",
      hook: "Être soigné, toucher une retraite, recevoir des allocations familiales : depuis 1945, la Sécurité sociale protège chacun face aux grands risques de la vie.",
      cover: { k: "timeline", ev: [["1883–1889", "Allemagne : assurances sociales de Bismarck"], ["1942", "Royaume-Uni : rapport Beveridge"], ["1945", "France : création de la Sécurité sociale"], ["1999", "Couverture maladie universelle"], ["2021", "Une 5ᵉ branche : l’autonomie"]] },
      s: [
        { h: "Deux modèles", x: "À la fin du XIXᵉ siècle, le chancelier allemand **Bismarck** crée des assurances obligatoires pour les ouvriers, financées par des cotisations sur les salaires. En 1942, le Britannique **Beveridge** propose une protection pour tous, financée par l’impôt. Le système français mêle les deux logiques.", v: { k: "compare", a: { t: "Modèle bismarckien", i: ["Assurance liée au travail", "Financée par des cotisations", "Prestations selon les cotisations versées"] }, b: { t: "Modèle beveridgien", i: ["Protection de tous les habitants", "Financée par l’impôt", "Prestations uniformes"] } } },
        { h: "1945 : la naissance", x: "Les ordonnances d’**octobre 1945**, inspirées du programme du Conseil national de la Résistance, créent la Sécurité sociale. Le haut fonctionnaire **Pierre Laroque** en est l’architecte, et le ministre du Travail **Ambroise Croizat** la met en place à partir de 1946.", v: { k: "stat", v: "Octobre 1945", l: "ordonnances créant la Sécurité sociale en France" } },
        { h: "Cinq branches", x: "La Sécurité sociale est organisée en **branches**, chacune couvrant un risque. La plus récente, l’**autonomie**, a été créée en 2020 pour accompagner les personnes âgées dépendantes et les personnes handicapées.", v: { k: "table", head: ["Branche", "Ce qu’elle couvre"], rows: [["Maladie", "soins, médicaments, arrêts maladie"], ["Vieillesse", "retraites"], ["Famille", "allocations familiales, aide à la garde d’enfants"], ["Accidents du travail", "accidents et maladies professionnelles"], ["Autonomie", "perte d’autonomie, handicap"]] } },
        { h: "Où va l’argent ?", x: "La France consacre **près d’un tiers de sa richesse** à la protection sociale, l’un des niveaux les plus élevés au monde. Retraites et santé en représentent l’essentiel. Le financement repose surtout sur les **cotisations**, et de plus en plus sur l’impôt, comme la **CSG**, créée en 1991.", v: { k: "bar", items: [["Vieillesse et survie", 45, "≈ 45 %"], ["Santé", 36, "≈ 36 %"], ["Famille", 7, "≈ 7 %"], ["Emploi", 5, "≈ 5 %"], ["Logement, pauvreté", 6, "≈ 6 %"]], hl: 0, cap: "Répartition des dépenses de protection sociale en France (DREES, années 2020, ordres de grandeur)" } }
      ],
      deep: [
        "Les retraites françaises fonctionnent principalement par répartition : les cotisations des actifs d’aujourd’hui paient les pensions des retraités d’aujourd’hui. L’équilibre dépend donc du rapport entre le nombre de cotisants et le nombre de retraités, qui diminue avec le vieillissement de la population.",
        "La carte Vitale, qui permet d’être remboursé sans feuille de soins papier, a été généralisée à partir de 1998.",
        "En 1945, la Sécurité sociale ne couvrait que les salariés. Elle s’est étendue peu à peu aux agriculteurs, aux indépendants, puis à toute la population résidant en France, avec la couverture maladie universelle en 1999, remplacée en 2016 par la protection universelle maladie."
      ],
      wiki: "Sécurité sociale en France"
    },
    {
      id: "fabrique-loi", th: "societe", t: "Comment naît une loi",
      hook: "Entre l’idée d’une loi et sa publication au Journal officiel, un texte passe par de nombreuses étapes, et parfois des mois d’allers-retours entre deux assemblées.",
      cover: { k: "flow", steps: ["Projet (gouvernement) ou proposition (parlementaires)", "Examen en commission, puis en séance publique", "Navette entre l’Assemblée nationale et le Sénat", "Contrôle éventuel du Conseil constitutionnel", "Promulgation et publication au Journal officiel"] },
      s: [
        { h: "Projet ou proposition ?", x: "Une loi peut naître d’un **projet de loi**, déposé par le gouvernement après avis du Conseil d’État, ou d’une **proposition de loi**, déposée par des députés ou des sénateurs. Les projets de loi fournissent traditionnellement la majorité des lois adoptées.", v: { k: "compare", a: { t: "Projet de loi", i: ["Déposé par le gouvernement", "Avis obligatoire du Conseil d’État", "Délibéré en Conseil des ministres"] }, b: { t: "Proposition de loi", i: ["Déposée par des députés ou des sénateurs", "Avis du Conseil d’État possible depuis 2008"] } } },
        { h: "La navette", x: "Chaque texte est examiné en **commission**, puis en **séance publique**, où il peut être amendé. Il doit être adopté dans les mêmes termes par les deux assemblées : il fait donc des allers-retours, la **navette**. En cas de désaccord persistant, l’Assemblée nationale peut avoir le dernier mot.", v: { k: "flow", steps: ["Première lecture dans une assemblée", "Première lecture dans l’autre assemblée", "Désaccord : commission mixte paritaire de 7 députés et 7 sénateurs", "Toujours en désaccord : l’Assemblée nationale peut trancher"] } },
        { h: "Le gardien de la Constitution", x: "Avant sa promulgation, une loi peut être soumise au **Conseil constitutionnel**, composé de neuf membres nommés pour neuf ans. Il vérifie qu’elle respecte la Constitution. Depuis 2010, tout justiciable peut aussi contester une loi déjà en vigueur, à l’occasion d’un procès.", v: { k: "table", head: ["Qui peut saisir le Conseil", "Depuis"], rows: [["Président, Premier ministre, présidents des assemblées", "1958"], ["60 députés ou 60 sénateurs", "1974"], ["Tout justiciable, lors d’un procès (QPC)", "2010"]] } },
        { h: "Promulgation et publication", x: "Une fois adoptée, la loi est **promulguée** par le président de la République, qui dispose de **15 jours** pour le faire. Elle est publiée au **Journal officiel** et entre en vigueur, sauf disposition contraire, le lendemain. Des décrets d’application précisent souvent ses modalités.", v: { k: "stat", v: "15 jours", l: "délai dont dispose le président de la République pour promulguer une loi adoptée" } }
      ],
      deep: [
        "Certaines lois peuvent être adoptées directement par le peuple, par référendum. C’est ainsi qu’a été décidée en 1962 l’élection du président de la République au suffrage universel direct.",
        "Les amendements peuvent se compter par milliers. En 2006, l’opposition en avait déposé environ 137 000 sur le projet de loi sur le secteur de l’énergie, qui ouvrait la voie à la privatisation de Gaz de France : un record.",
        "Le gouvernement peut engager une procédure accélérée, qui réduit le nombre de lectures avant la commission mixte paritaire. Pour une révision de la Constitution, en revanche, l’accord des deux assemblées est indispensable."
      ],
      wiki: "Parlement français"
    }
  ]);
})();
