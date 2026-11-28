/* Fiches intégrées de Curio.
   Chaque fiche : th (thème), t (titre), hook (accroche), cover (visuel de couverture),
   s (planches : h = titre, x = texte, v = visuel), deep (aller plus loin), wiki (article à lire ensuite).
   Visuels : line, bar, plot, cycle, flow, timeline, stat, compare, formula, table, ladder, phyllo, wimg (image Wikipédia), svg. */
(function () {
  "use strict";

  /* ---- quelques schémas calculés ---- */
  function golden() {
    var x = 20, y = 22, w = 320, h = 320 / 1.6180339887, g = "", d = "", first = true;
    for (var i = 0; i < 10; i++) {
      var k = i % 4, s, sx, sy, a, b;
      if (k === 0) { s = h; sx = x; sy = y; x += s; w -= s; a = [sx, sy + s]; b = [sx + s, sy]; }
      else if (k === 1) { s = w; sx = x; sy = y; y += s; h -= s; a = [sx, sy]; b = [sx + s, sy + s]; }
      else if (k === 2) { s = h; sx = x + w - s; sy = y; w -= s; a = [sx + s, sy]; b = [sx, sy + s]; }
      else { s = w; sx = x; sy = y + h - s; h -= s; a = [sx + s, sy + s]; b = [sx, sy]; }
      g += '<rect x="' + sx.toFixed(1) + '" y="' + sy.toFixed(1) + '" width="' + s.toFixed(1) + '" height="' + s.toFixed(1) + '" class="m"/>';
      if (first) { d += "M" + a[0].toFixed(1) + "," + a[1].toFixed(1); first = false; }
      d += "A" + s.toFixed(1) + "," + s.toFixed(1) + " 0 0 1 " + b[0].toFixed(1) + "," + b[1].toFixed(1);
    }
    return '<rect x="20" y="22" width="320" height="197.8" class="k"/>' + g + '<path d="' + d + '" class="a ln"/>' +
      '<text x="118" y="128" text-anchor="middle" class="se ta" style="font-size:30px">φ</text>';
  }
  function persp() {
    var V = 180, H = 88, g = "", x, i;
    for (x = -160; x <= 520; x += 40) g += '<line x1="' + V + '" y1="' + H + '" x2="' + x + '" y2="240" class="m"/>';
    [240, 186, 152, 130, 116, 106, 99, 94].forEach(function (y) { g += '<line x1="0" y1="' + y + '" x2="360" y2="' + y + '" class="m"/>'; });
    var ts = [0, 0.3, 0.5, 0.63, 0.72, 0.78];
    for (i = 0; i < ts.length; i++) {
      var t = ts[i], bx = 30 + 150 * t, by = 236 - 148 * t, hh = 190 * (1 - t), ww = 18 * (1 - t);
      [bx, 360 - bx].forEach(function (cx) { g += '<rect x="' + (cx - ww / 2).toFixed(1) + '" y="' + (by - hh).toFixed(1) + '" width="' + ww.toFixed(1) + '" height="' + hh.toFixed(1) + '" class="pl"/>'; });
    }
    g += '<line x1="30" y1="46" x2="180" y2="88" class="k"/><line x1="330" y1="46" x2="180" y2="88" class="k"/>';
    g += '<line x1="0" y1="88" x2="360" y2="88" class="a"/><circle cx="180" cy="88" r="4.6" class="fa"/>';
    g += '<text x="180" y="74" text-anchor="middle" class="ts tb ta">point de fuite</text><text x="180" y="104" text-anchor="middle" class="ts ta">horizon</text>';
    return g;
  }
  function zones() {
    var g = "", x0 = 12, w = 14, o, hl = { "-5": ["New York", "6 h", "UTC−5"], "1": ["Paris", "12 h", "UTC+1"], "9": ["Tokyo", "20 h", "UTC+9"] };
    for (o = -11; o <= 12; o++) {
      var h = (o + 11) % 24, x = x0 + (o + 11) * w, day = h >= 7 && h <= 19, c = hl[String(o)];
      g += '<rect x="' + x + '" y="80" width="' + (w - 1.5) + '" height="90" rx="2" ' + (c ? 'class="fa"' : 'style="fill:' + (day ? "rgba(233,196,106,.32)" : "rgba(120,140,200,.18)") + '"') + "/>";
      if (c) {
        var cx = x + (w - 1.5) / 2;
        g += '<text x="' + cx + '" y="50" text-anchor="middle" class="ts tb">' + c[0] + '</text><text x="' + cx + '" y="68" text-anchor="middle" class="ta tb tl">' + c[1] + '</text><text x="' + cx + '" y="188" text-anchor="middle" class="ts tm">' + c[2] + "</text>";
      }
    }
    g += '<rect x="96" y="210" width="12" height="10" rx="2" style="fill:rgba(233,196,106,.45)"/><text x="113" y="219" class="ts tm">jour</text><rect x="196" y="210" width="12" height="10" rx="2" style="fill:rgba(120,140,200,.3)"/><text x="213" y="219" class="ts tm">nuit</text>';
    return g;
  }

  var CIEL = '<circle cx="46" cy="62" r="21" fill="#e9c46a"/><g stroke="#e9c46a" stroke-width="2" stroke-linecap="round" fill="none"><path d="M46 33v-7M46 91v7M17 62h-7M25.5 41.5l-5-5M66.5 41.5l5-5M25.5 82.5l-5 5M66.5 82.5l5 5"/></g>' +
    '<path d="M70 62H208" stroke="#e9c46a" stroke-width="3"/><path d="M208 62H322" stroke="#e76f51" stroke-width="3"/><path d="M332 62l-10-5v10z" fill="#e76f51"/>' +
    '<g stroke="#6fa8dc" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M122 71V89M122 53V35M129.8 66.5L145.4 75.5M114.2 66.5L98.6 75.5M114.2 57.5L98.6 48.5M129.8 57.5L145.4 48.5M190 71V89M190 53V35M197.8 66.5L213.4 75.5M182.2 66.5L166.6 75.5M182.2 57.5L166.6 48.5M197.8 57.5L213.4 48.5"/></g>' +
    '<circle cx="122" cy="62" r="5" class="fk"/><circle cx="190" cy="62" r="5" class="fk"/>' +
    '<path d="M198 76L284 174" stroke="#6fa8dc" stroke-width="2.2" stroke-dasharray="5 4" fill="none"/><path d="M288 179L278.7 175.3L285.5 169.3Z" fill="#6fa8dc"/>' +
    '<circle cx="296" cy="188" r="6" class="k"/><path d="M296 194v14M288 200h16" class="k"/><path d="M14 214H346" class="m"/>' +
    '<text x="46" y="112" text-anchor="middle" class="ts tm">Soleil</text><text x="156" y="20" text-anchor="middle" class="ts tm">molécules d’air (azote, oxygène)</text>' +
    '<text x="334" y="48" text-anchor="end" class="ts tb" style="fill:#e76f51">rouge : tout droit</text>' +
    '<text x="20" y="134" class="tb" style="fill:#6fa8dc">le bleu est dispersé</text><text x="20" y="150" class="tb" style="fill:#6fa8dc">dans tous les sens</text><text x="310" y="192" class="ts tm">toi</text>';
  var PRISME = '<defs><linearGradient id="{U}g" x1="0" x2="1"><stop offset="0" stop-color="#6a00ff"/><stop offset=".19" stop-color="#2440ff"/><stop offset=".31" stop-color="#00b4ff"/><stop offset=".405" stop-color="#2ed12e"/><stop offset=".54" stop-color="#f2e600"/><stop offset=".62" stop-color="#ff9000"/><stop offset=".73" stop-color="#ff2a00"/><stop offset="1" stop-color="#7a0000"/></linearGradient></defs>' +
    '<path d="M16 96L106 90" class="k" style="stroke-width:3"/><path d="M100 118L140 118L120 72Z" class="pl"/>' +
    '<g stroke-width="3" opacity=".9" fill="none"><path d="M132 96L330 44" stroke="#ff2a00"/><path d="M132 96L330 58" stroke="#ff9000"/><path d="M132 96L330 72" stroke="#f2e600"/><path d="M132 96L330 86" stroke="#2ed12e"/><path d="M132 96L330 100" stroke="#00b4ff"/><path d="M132 96L330 114" stroke="#2440ff"/><path d="M132 96L330 128" stroke="#7a3cff"/></g>' +
    '<text x="16" y="84" class="ts tm">lumière blanche</text><text x="120" y="134" text-anchor="middle" class="ts tm">prisme</text>' +
    '<rect x="30" y="168" width="300" height="18" rx="3" style="fill:url(#{U}g)"/>' +
    '<g class="m"><path d="M46.2 186v6M127.3 186v6M208.4 186v6M289.5 186v6"/></g>' +
    '<text x="46" y="206" text-anchor="middle" class="ts tm">400 nm</text><text x="127" y="206" text-anchor="middle" class="ts tm">500 nm</text><text x="208" y="206" text-anchor="middle" class="ts tm">600 nm</text><text x="290" y="206" text-anchor="middle" class="ts tm">700 nm</text>' +
    '<text x="54" y="160" text-anchor="middle" class="ts">violet</text><text x="103" y="160" text-anchor="middle" class="ts">bleu</text><text x="150" y="160" text-anchor="middle" class="ts">vert</text><text x="194" y="160" text-anchor="middle" class="ts">jaune</text><text x="273" y="160" text-anchor="middle" class="ts">rouge</text>';
  var COUCHANT = '<defs><radialGradient id="{U}a" cx="180" cy="600" r="470" gradientUnits="userSpaceOnUse"><stop offset=".89" stop-color="#6fa8dc" stop-opacity=".38"/><stop offset="1" stop-color="#6fa8dc" stop-opacity="0"/></radialGradient><linearGradient id="{U}b" x1="0" x2="1"><stop offset="0" stop-color="#e9c46a"/><stop offset="1" stop-color="#e76f51"/></linearGradient></defs>' +
    '<circle cx="180" cy="600" r="470" style="fill:url(#{U}a)"/><circle cx="180" cy="600" r="420" class="pl"/>' +
    '<circle cx="180" cy="34" r="13" fill="#e9c46a"/><path d="M180 50V170" stroke="#e9c46a" stroke-width="2.5"/><path d="M180 179l-4.5-9h9z" fill="#e9c46a"/>' +
    '<circle cx="16" cy="150" r="11" fill="#e76f51"/><path d="M28 153L168 178.6" stroke="url(#{U}b)" stroke-width="2.5"/><path d="M176 180L166.3 182.8L167.9 174Z" fill="#e76f51"/>' +
    '<circle cx="180" cy="183" r="3.5" class="fk"/>' +
    '<text x="198" y="38" class="ts tb">Midi : trajet court</text><text x="198" y="53" class="ts tm">ciel bleu</text>' +
    '<text x="32" y="124" class="ts tb">Soir : long trajet</text><text x="32" y="139" class="ts tm">le bleu s’est perdu</text>' +
    '<text x="300" y="174" text-anchor="middle" class="ts it" style="fill:#9cc4e8">atmosphère</text><text x="180" y="226" text-anchor="middle" class="ts tm">Terre</text>';
  var TROU = '<path d="M12 22H344" class="m"/><path d="M352 22l-9-4.5v9z" class="fm"/>' +
    '<path d="M12 58C120 58 190 50 236 66S316 104 340 118" class="k"/><path d="M346 122L336.3 120.9L340.3 114.1Z" class="fk"/>' +
    '<path d="M12 102C90 102 128 104 141 112" class="k"/><path d="M143 113L135.2 113.5L138 106.9Z" class="fk"/>' +
    '<circle cx="180" cy="120" r="60" class="m dash"/><circle cx="180" cy="120" r="40" style="fill:#000"/><circle cx="180" cy="120" r="40" class="a"/><circle cx="180" cy="120" r="2" class="fk"/>' +
    '<text x="14" y="14" class="ts tm">loin : la lumière passe</text><text x="14" y="50" class="ts tm">plus près : elle est déviée</text><text x="14" y="94" class="ts tm">trop près : elle est capturée</text>' +
    '<text x="180" y="138" text-anchor="middle" class="ts tm">singularité ?</text>' +
    '<path d="M152 148L116 186" class="m"/><text x="14" y="200" class="ts tb">horizon des événements</text><text x="14" y="214" class="ts tm">point de non-retour</text>' +
    '<path d="M222 163L262 192" class="m"/><text x="350" y="206" text-anchor="end" class="ts tb">sphère de photons</text><text x="350" y="220" text-anchor="end" class="ts tm">la lumière y tourne en rond</text>';
  var PLAQUES = '<rect x="0" y="70" width="250" height="34" style="fill:rgba(90,169,200,.22)"/>' +
    '<path d="M0 100L86 90L86 112L0 122Z" class="pl"/><path d="M94 90L250 100L330 220L306 228L236 122L94 112Z" class="pl"/>' +
    '<path d="M244 62L360 58L360 106L288 108L250 98Z" class="pl" style="fill:#3a3127"/><path d="M284 60L300 34L316 60Z" style="fill:#3a3127;stroke:var(--ink);stroke-width:1.2"/>' +
    '<path d="M90 214V102" stroke="#e76f51" stroke-width="3" stroke-dasharray="6 4"/><path d="M90 92l-5 10h10z" fill="#e76f51"/>' +
    '<path d="M296 176C292 150 304 120 298 92S302 58 300 40" stroke="#e76f51" stroke-width="2.5" fill="none" stroke-dasharray="5 4"/>' +
    '<path d="M66 105L31 109.2" class="k"/><path d="M24 110L30.5 105.4L31.4 113Z" class="fk"/>' +
    '<path d="M120 103L175 105.6" class="k"/><path d="M182 106L174.8 109.4L175.2 101.8Z" class="fk"/>' +
    '<path d="M268 140L288 170" class="k"/><path d="M292 176L284.9 172.3L291.3 168.1Z" class="fk"/>' +
    '<text x="90" y="62" text-anchor="middle" class="ts tb">dorsale</text><text x="170" y="86" text-anchor="middle" class="ts tm it">océan</text>' +
    '<text x="322" y="88" text-anchor="middle" class="ts">continent</text><text x="300" y="26" text-anchor="middle" class="ts tb">volcan</text>' +
    '<path d="M240 188L282 190" class="m"/><text x="236" y="192" text-anchor="end" class="ts tb">subduction</text><text x="176" y="214" text-anchor="middle" class="ts tm it">manteau</text>';
  var CAVERNE = '<defs><radialGradient id="{U}f" cx="262" cy="150" r="200" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#e9a03b" stop-opacity=".4"/><stop offset="1" stop-color="#e9a03b" stop-opacity="0"/></radialGradient><linearGradient id="{U}s" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4e3b0" stop-opacity=".9"/><stop offset="1" stop-color="#e9c46a" stop-opacity="0"/></linearGradient></defs>' +
    '<rect width="360" height="240" style="fill:url(#{U}f)"/><path d="M292 58L360 20V0H322Z" style="fill:url(#{U}s)"/><circle cx="346" cy="12" r="9" fill="#e9c46a"/>' +
    '<path d="M0 0H322L292 56Q256 42 214 50Q160 36 112 48Q64 36 28 52V206H0Z" class="rk"/><path d="M360 34L336 70Q344 130 360 150Z" class="rk"/>' +
    '<path d="M28 52Q40 70 44 100Q50 150 40 206H84Q90 140 80 90Q72 62 60 46Z" style="fill:rgba(239,230,212,.10)"/>' +
    '<path d="M52 94h10v6c8 4 12 12 12 22c0 12-8 20-17 20s-17-8-17-20c0-10 4-18 12-22z" style="fill:#000;opacity:.6"/>' +
    '<g style="fill:#000;opacity:.6"><ellipse cx="60" cy="172" rx="17" ry="8"/><path d="M73 168l9-14 6 2-6 16z"/><path d="M47 176v14h4v-12zM70 176v14h4v-12z"/></g>' +
    '<path d="M0 206Q90 198 180 206T360 202V240H0Z" class="rk"/>' +
    '<g class="k"><circle cx="100" cy="176" r="6.5" style="fill:#0c0a08"/><path d="M102 183Q108 192 104 202H88"/><circle cx="122" cy="178" r="6.5" style="fill:#0c0a08"/><path d="M124 185Q130 194 126 203H110"/><circle cx="144" cy="176" r="6.5" style="fill:#0c0a08"/><path d="M146 183Q152 192 148 202H132"/></g>' +
    '<rect x="170" y="172" width="12" height="34" class="rk"/>' +
    '<path d="M197 172V162" class="m"/><path d="M193 146h8v3c4 2 6 6 6 11c0 6-4 10-8.5 10s-8.5-4-8.5-10c0-5 2-9 6-11z" class="fk" style="opacity:.85"/>' +
    '<path d="M226 172V162" class="m"/><g class="fk" style="opacity:.85"><ellipse cx="226" cy="156" rx="11" ry="5"/><path d="M234 153l5-8 4 1-4 9zM218 159v7h2v-6zM232 159v7h2v-6z"/></g>' +
    '<path d="M236 170Q262 162 292 170L296 206H232Z" class="rk"/><path d="M262 164c-12-6-10-18-2-26 0 8 6 8 6 2 6 6 9 18-4 24z" fill="#e9a03b"/><path d="M262 164c-5-3-4-9 0-13 1 5 4 5 4 1 3 4 3 10-4 12z" fill="#f4e3b0"/>' +
    '<text x="56" y="84" text-anchor="middle" class="ts tb">ombres</text><text x="122" y="226" text-anchor="middle" class="ts">prisonniers</text>' +
    '<text x="212" y="132" text-anchor="middle" class="ts tm">objets portés</text><text x="264" y="192" text-anchor="middle" class="ts">feu</text><text x="300" y="44" text-anchor="middle" class="ts tm">sortie</text>';
  var AVION = '<rect x="172" y="26" width="16" height="190" rx="8" class="pl"/><path d="M40 122L172 102V130L40 136Z" class="pl"/><path d="M320 122L188 102V130L320 136Z" class="pl"/>' +
    '<path d="M136 206L172 196V210L136 214Z" class="pl"/><path d="M224 206L188 196V210L224 214Z" class="pl"/>' +
    '<g class="pl"><ellipse cx="88" cy="112" rx="6" ry="11"/><ellipse cx="132" cy="106" rx="6" ry="11"/><ellipse cx="228" cy="106" rx="6" ry="11"/><ellipse cx="272" cy="112" rx="6" ry="11"/></g>' +
    '<path d="M174 42Q180 28 186 42Z" class="fs"/>' +
    '<g class="a dash"><circle cx="88" cy="112" r="16"/><circle cx="132" cy="106" r="16"/><circle cx="228" cy="106" r="16"/><circle cx="272" cy="112" r="16"/><circle cx="180" cy="40" r="14"/></g>' +
    '<g fill="#e5484d"><circle cx="58" cy="128" r="3"/><circle cx="70" cy="124" r="3"/><circle cx="104" cy="126" r="3"/><circle cx="150" cy="118" r="3"/><circle cx="158" cy="125" r="3"/><circle cx="206" cy="118" r="3"/><circle cx="212" cy="126" r="3"/><circle cx="250" cy="124" r="3"/><circle cx="296" cy="128" r="3"/><circle cx="306" cy="124" r="3"/><circle cx="180" cy="80" r="3"/><circle cx="177" cy="150" r="3"/><circle cx="183" cy="162" r="3"/><circle cx="180" cy="176" r="3"/><circle cx="150" cy="208" r="3"/><circle cx="160" cy="205" r="3"/><circle cx="204" cy="206" r="3"/><circle cx="214" cy="209" r="3"/></g>' +
    '<circle cx="22" cy="16" r="3" fill="#e5484d"/><text x="30" y="20" class="ts">impacts sur les avions revenus</text>' +
    '<text x="16" y="234" class="ts ta tb">cercles : aucun impact… car ces avions-là ne revenaient pas</text>';
  var RESEAU = '<g class="m"><path d="M30 120L98 56M30 120L102 186M98 56L176 120M102 186L176 120M98 56L250 54M176 120L250 54M176 120L252 186M102 186L252 186M250 54L334 120M252 186L334 120M176 120L334 120"/></g>' +
    '<g><circle cx="98" cy="56" r="9" class="nb"/><circle cx="102" cy="186" r="9" class="nb"/><circle cx="176" cy="120" r="9" class="nb"/><circle cx="250" cy="54" r="9" class="nb"/><circle cx="252" cy="186" r="9" class="nb"/></g>' +
    '<rect x="13" y="107" width="34" height="26" rx="6" class="pl"/><rect x="317" y="107" width="34" height="26" rx="6" class="pl"/>' +
    '<g><rect x="56" y="82" width="16" height="13" rx="3" class="fa"/><rect x="166" y="48" width="16" height="13" rx="3" class="fa"/><rect x="247" y="113" width="16" height="13" rx="3" class="fa"/><rect x="169" y="179" width="16" height="13" rx="3" class="fa"/></g>' +
    '<g class="tb" style="font-size:10px"><text x="64" y="92" text-anchor="middle" style="fill:#16120e;font-size:10px">1</text><text x="174" y="58" text-anchor="middle" style="fill:#16120e;font-size:10px">2</text><text x="255" y="123" text-anchor="middle" style="fill:#16120e;font-size:10px">3</text><text x="177" y="189" text-anchor="middle" style="fill:#16120e;font-size:10px">4</text></g>' +
    '<text x="30" y="150" text-anchor="middle" class="ts tb">toi</text><text x="352" y="150" text-anchor="end" class="ts tb">destinataire</text>' +
    '<text x="176" y="146" text-anchor="middle" class="ts tm">routeur</text><text x="180" y="226" text-anchor="middle" class="ts tm">chaque paquet peut prendre un chemin différent</text>';

  window.FICHES = [
    /* =============== SCIENCES =============== */
    {
      id: "ciel-bleu", th: "sciences", t: "Pourquoi le ciel est bleu",
      hook: "Le ciel n’a pas de couleur à lui. Il est bleu parce que l’air disperse la lumière du Soleil… mais pas toutes les couleurs de la même façon.",
      cover: { k: "svg", s: CIEL },
      s: [
        { h: "La lumière blanche est un mélange", x: "La lumière du Soleil contient toutes les couleurs de l’arc-en-ciel. Chacune correspond à une **longueur d’onde** : environ 400 nanomètres pour le violet, 700 pour le rouge. Un prisme suffit à les séparer.", v: { k: "svg", s: PRISME } },
        { h: "Le bleu rebondit 4 fois plus", x: "Les molécules d’azote et d’oxygène, bien plus petites que ces longueurs d’onde, dévient la lumière : c’est la **diffusion Rayleigh**. Elle varie comme 1/λ⁴, si bien que le bleu (450 nm) est environ 4,4 fois plus diffusé que le rouge (650 nm). Il nous arrive donc de partout dans le ciel.", v: { k: "bar", items: [["Violet · 400 nm", 7.0], ["Bleu · 450 nm", 4.4], ["Vert · 530 nm", 2.3], ["Jaune · 580 nm", 1.6], ["Rouge · 650 nm", 1.0]], unit: " ×", hl: 1, cap: "Diffusion relative par rapport au rouge" } },
        { h: "Et le coucher de soleil ?", x: "Le soir, la lumière traverse beaucoup plus d’atmosphère avant de nous atteindre. Le bleu a été dispersé en route : il reste surtout l’orange et le rouge.", v: { k: "svg", s: COUCHANT } },
        { h: "Pourquoi pas violet ?", x: "Le violet est encore plus diffusé que le bleu, mais le Soleil en émet moins, une partie est absorbée en haute altitude, et nos yeux y sont peu sensibles. Résultat : notre cerveau perçoit un bleu clair.", v: { k: "compare", a: { t: "Contre le violet", i: ["Le Soleil en émet moins", "Une partie est absorbée en altitude", "Nos yeux y sont peu sensibles"] }, b: { t: "Pour le bleu", i: ["Très diffusé", "Abondant dans la lumière solaire", "Bien capté par nos cônes"] } } }
      ],
      deep: [
        "Lord Rayleigh a expliqué ce phénomène en 1871. La diffusion qui porte son nom concerne les particules beaucoup plus petites que la longueur d’onde de la lumière. Quand les particules sont plus grosses, comme les gouttelettes d’eau des nuages, toutes les couleurs sont diffusées à peu près autant : c’est la diffusion de Mie, et c’est pour cela que les nuages sont blancs ou gris.",
        "Sur Mars, l’atmosphère est très fine et chargée de poussières : le ciel y est plutôt ocre le jour, et les couchers de soleil y paraissent bleutés. La couleur d’un ciel dépend donc de la taille des particules et de l’épaisseur de l’atmosphère.",
        "La même physique explique pourquoi les montagnes lointaines paraissent bleutées. Les peintres de la Renaissance, Léonard de Vinci en tête, utilisaient cette « perspective atmosphérique » pour suggérer la profondeur."
      ],
      wiki: "Diffusion Rayleigh"
    },
    {
      id: "emc2", th: "sciences", t: "E = mc², vraiment expliqué",
      hook: "Cinq caractères pour une idée vertigineuse : la masse est une forme d’énergie. Un tout petit peu de matière en contient une quantité colossale.",
      cover: { k: "formula", f: "E = mc²", leg: [["E", "énergie, en joules"], ["m", "masse, en kilogrammes"], ["c", "vitesse de la lumière : 300 000 km/s"]] },
      s: [
        { h: "Ce que dit l’équation", x: "Publiée par Einstein en **1905**, elle affirme que masse et énergie sont deux faces d’une même chose. Le facteur c² est gigantesque : 9 × 10¹⁶. Une minuscule masse équivaut donc à une énorme énergie.", v: { k: "stat", v: "9 × 10¹⁶", l: "c², en m²/s² : le « taux de change » entre masse et énergie" } },
        { h: "Un seul gramme", x: "Convertir entièrement **1 gramme** de matière libérerait 9 × 10¹³ joules, soit l’équivalent d’environ 21 000 tonnes de TNT : un peu plus que la bombe d’Hiroshima (environ 15 000 tonnes).", v: { k: "bar", items: [["1 g converti en énergie", 21.5], ["Bombe d’Hiroshima (1945)", 15]], unit: " kt de TNT", hl: 0 } },
        { h: "Le Soleil maigrit", x: "Au cœur du Soleil, l’hydrogène fusionne en hélium. Le produit pèse un peu moins lourd que les ingrédients : la différence part en lumière. Chaque seconde, le Soleil perd ainsi environ **4 millions de tonnes** de masse.", v: { k: "flow", steps: ["4 noyaux d’hydrogène", "Fusion au cœur du Soleil, à 15 millions de degrés", "1 noyau d’hélium, 0,7 % plus léger", "La masse manquante devient lumière et chaleur"] } },
        { h: "Fission et fusion", x: "Les centrales nucléaires exploitent la fission : un noyau d’uranium se casse et ses morceaux pèsent un peu moins lourd. Même une pile qui se décharge perd de la masse… mais si peu qu’aucune balance ne peut le mesurer.", v: { k: "compare", a: { t: "Fission (centrales)", i: ["Un noyau lourd se casse", "≈ 0,1 % de la masse convertie"] }, b: { t: "Fusion (étoiles)", i: ["Des noyaux légers s’assemblent", "≈ 0,7 % de la masse convertie"] } } }
      ],
      deep: [
        "L’équation complète de la relativité restreinte s’écrit E² = (mc²)² + (pc)², où p est la quantité de mouvement. Pour un objet immobile, elle se réduit à E = mc² : c’est l’énergie au repos. Pour la lumière, dont les photons n’ont pas de masse, elle devient E = pc : un photon transporte de l’énergie sans avoir de masse.",
        "Einstein l’a obtenue dans un court article de 1905, presque comme une conséquence de ses travaux sur la relativité restreinte. Une vérification expérimentale nette est venue en 1932, quand John Cockcroft et Ernest Walton ont mesuré l’énergie libérée en cassant des noyaux de lithium.",
        "Une idée reçue : E = mc² ne dit pas comment fabriquer une bombe ou une centrale. Elle dit seulement combien d’énergie correspond à une masse donnée. Toute la difficulté pratique est de provoquer et de contrôler les réactions nucléaires qui libèrent une petite fraction de cette énergie."
      ],
      wiki: "E=mc2"
    },
    {
      id: "temps-relatif", th: "sciences", t: "Le temps ne passe pas à la même vitesse pour tous",
      hook: "Ce n’est pas de la science-fiction : ton téléphone corrige chaque jour l’écoulement du temps prédit par Einstein.",
      cover: { k: "stat", v: "38 µs", l: "d’avance prise chaque jour par les horloges des satellites GPS sur celles du sol" },
      s: [
        { h: "Plus on va vite…", x: "Selon la **relativité restreinte** (1905), une horloge en mouvement rapide bat plus lentement qu’une horloge immobile. À vitesse courante, l’effet est infime. Près de la vitesse de la lumière, il devient énorme.", v: { k: "line", x: [0, 50, 80, 90, 95, 99], y: [1, 1.15, 1.67, 2.29, 3.2, 7.09], unit: " ×", cap: "Ralentissement du temps selon la vitesse (en % de celle de la lumière). À 99 %, 1 heure à bord = 7 heures sur Terre." } },
        { h: "La gravité aussi", x: "La **relativité générale** (1915) ajoute que le temps passe plus lentement près d’une grande masse. Au sommet d’une montagne, tu vieillis un tout petit peu plus vite qu’au bord de la mer.", v: { k: "compare", a: { t: "Au niveau de la mer", i: ["Gravité un peu plus forte", "Le temps passe un peu plus lentement"] }, b: { t: "En altitude", i: ["Gravité un peu plus faible", "Le temps passe un peu plus vite"] } } },
        { h: "Le GPS corrige Einstein", x: "Les satellites GPS filent à près de 14 000 km/h : leurs horloges retardent de 7 µs par jour. Mais ils sont à 20 000 km d’altitude, où elles avancent de 45 µs. Bilan : **+38 µs par jour**. Sans correction, la position dériverait d’une dizaine de kilomètres par jour.", v: { k: "bar", items: [["Effet de la vitesse", -7, "− 7 µs"], ["Effet de la gravité", 45, "+ 45 µs"], ["Bilan quotidien", 38, "+ 38 µs"]], hl: 2 } },
        { h: "Le paradoxe des jumeaux", x: "Un jumeau voyage en fusée presque à la vitesse de la lumière, puis revient : il retrouve son frère resté sur Terre… plus âgé que lui. Des horloges atomiques embarquées en avion ont confirmé l’effet dès 1971.", v: { k: "compare", a: { t: "Jumeau voyageur", i: ["Voyage à 99 % de la vitesse de la lumière", "1 an passe à bord"] }, b: { t: "Jumeau resté sur Terre", i: ["Attend son retour", "Environ 7 ans ont passé"] } } }
      ],
      deep: [
        "Ces effets ne sont ni des illusions ni des défauts d’horloges : c’est le temps lui-même qui s’écoule différemment selon le mouvement et la gravité. Chaque observateur mesure son propre « temps propre ».",
        "En 1971, les physiciens Joseph Hafele et Richard Keating ont fait le tour du monde en avion de ligne avec des horloges atomiques au césium, vers l’est puis vers l’ouest. À leur retour, les horloges avaient perdu ou gagné quelques dizaines à quelques centaines de nanosecondes par rapport à celles restées au sol, comme prévu par la théorie.",
        "Les horloges atomiques les plus récentes sont si précises qu’elles détectent la différence d’écoulement du temps entre deux points séparés de quelques centimètres de hauteur seulement."
      ],
      wiki: "Dilatation du temps"
    },
    {
      id: "trous-noirs", th: "sciences", t: "Les trous noirs",
      hook: "Une région où la gravité est si intense que même la lumière ne peut plus en sortir. Longtemps purement théoriques, on les photographie aujourd’hui.",
      cover: { k: "wimg", t: "Trou noir", cap: "Wikipédia · Trou noir" },
      s: [
        { h: "Le point de non-retour", x: "Autour d’un trou noir existe une frontière : l’**horizon des événements**. Ce qui la franchit, lumière comprise, ne ressort plus. Mais un trou noir n’« aspire » pas plus qu’une étoile de même masse : il faut s’en approcher de très près.", v: { k: "svg", s: TROU } },
        { h: "Et si on comprimait la Terre ?", x: "N’importe quelle masse deviendrait un trou noir si on la comprimait assez. Pour la Terre, il faudrait la réduire à une bille d’environ **9 mm** de rayon ; pour le Soleil, à une boule de **3 km**.", v: { k: "table", head: ["Objet", "Rayon réel", "Rayon pour devenir un trou noir"], rows: [["Terre", "6 371 km", "≈ 9 mm"], ["Soleil", "696 000 km", "≈ 3 km"]], hl: [[1, 2], [2, 2]] } },
        { h: "Comment ils naissent", x: "Une étoile d’une vingtaine de masses solaires ou plus finit en **supernova** : son cœur s’effondre sur lui-même. Au centre des galaxies vivent aussi des trous noirs **supermassifs**, de millions à milliards de fois la masse du Soleil.", v: { k: "flow", steps: ["Étoile très massive", "Son combustible s’épuise", "Le cœur s’effondre : supernova", "Un trou noir stellaire est né"] } },
        { h: "Les premières images", x: "En 2019, le réseau de radiotélescopes **Event Horizon Telescope** a publié l’image de M87*, un trou noir de 6,5 milliards de masses solaires. En 2022, il a montré celui de notre galaxie, Sagittarius A* : environ 4 millions de masses solaires.", v: { k: "timeline", ev: [["1916", "Karl Schwarzschild résout les équations d’Einstein"], ["1972", "Cygnus X-1, premier trou noir identifié"], ["2015", "Premières ondes gravitationnelles, émises par deux trous noirs qui fusionnent"], ["2019", "Première image : M87*"], ["2022", "Image de Sagittarius A*"]] } }
      ],
      deep: [
        "Le mot « trou noir » a été popularisé par le physicien John Wheeler à la fin des années 1960. Mais dès 1783, le pasteur anglais John Michell, puis Pierre-Simon de Laplace, avaient imaginé des « astres obscurs » dont la gravité retiendrait la lumière.",
        "En 1974, Stephen Hawking a montré qu’en tenant compte de la physique quantique, un trou noir devrait émettre un très faible rayonnement et s’évaporer extrêmement lentement. Ce « rayonnement de Hawking » n’a jamais été observé : il est bien trop faible pour les trous noirs connus.",
        "Ce qui se passe au centre, là où la relativité générale prédit une densité infinie (la singularité), reste inconnu. Le comprendre demanderait une théorie réunissant gravité et physique quantique, qui n’existe pas encore."
      ],
      wiki: "Trou noir"
    },
    {
      id: "echelles", th: "sciences", t: "De l’atome à l’Univers",
      hook: "Entre un atome et l’Univers observable, il y a 37 puissances de dix. Petit voyage le long de l’échelle des tailles.",
      cover: { k: "ladder", it: [[-15, "Noyau d’atome"], [-10, "Atome"], [-5, "Cellule"], [0, "Être humain"], [7, "Terre"], [11, "Distance Terre–Soleil"], [16, "Année-lumière"], [21, "Voie lactée"], [27, "Univers observable"]] },
      s: [
        { h: "Les puissances de dix", x: "Pour parler de choses très grandes ou très petites, on compte les zéros : 10³ = 1 000 ; 10⁻³ = 0,001. Chaque cran multiplie la taille par dix. Le court-métrage *Powers of Ten* (1977), de Charles et Ray Eames, a rendu ce voyage célèbre.", v: { k: "table", head: ["Puissance", "Valeur", "Exemple"], rows: [["10⁻⁹ m", "1 nanomètre", "une petite molécule"], ["10⁻⁶ m", "1 micromètre", "une bactérie"], ["10³ m", "1 kilomètre", "un village"], ["10⁹ m", "1 million de km", "≈ 2,6 fois la distance Terre–Lune"]] } },
        { h: "L’atome est presque vide", x: "Si un atome avait la taille d’un stade de football, son noyau serait une tête d’épingle au centre. Presque toute la masse est concentrée dans ce noyau, environ 100 000 fois plus petit que l’atome.", v: { k: "stat", v: "1 / 100 000", l: "rapport entre la taille du noyau et celle de l’atome" } },
        { h: "Voir loin, c’est voir le passé", x: "La lumière met un peu plus de 8 minutes à venir du Soleil, 4,2 ans depuis l’étoile la plus proche et 2,5 millions d’années depuis la galaxie d’Andromède. Regarder loin, c’est regarder en arrière dans le temps.", v: { k: "table", head: ["Objet", "Temps de trajet de la lumière"], rows: [["Lune", "1,3 seconde"], ["Soleil", "8 minutes 20"], ["Proxima du Centaure", "4,2 ans"], ["Centre de la Voie lactée", "≈ 26 000 ans"], ["Galaxie d’Andromède", "2,5 millions d’années"]] } },
        { h: "L’Univers observable", x: "On ne voit que la lumière qui a eu le temps de nous parvenir depuis le Big Bang, il y a 13,8 milliards d’années. Comme l’Univers s’est dilaté entre-temps, cette « bulle » observable mesure environ 93 milliards d’années-lumière de diamètre.", v: { k: "stat", v: "93 milliards", l: "d’années-lumière : diamètre de l’Univers observable" } }
      ],
      deep: [
        "Une échelle logarithmique, où chaque graduation vaut dix fois la précédente, est indispensable pour représenter de tels écarts : sur une échelle ordinaire, l’atome et la cellule seraient invisibles à côté de la Terre.",
        "Les deux extrémités sont des frontières de la connaissance. En dessous d’environ 10⁻³⁵ m (la longueur de Planck), nos théories physiques cessent de fonctionner. Au-delà de l’Univers observable, l’Univers continue probablement, mais aucune lumière ne nous en est encore parvenue.",
        "Pour se représenter ces distances, réduis le Soleil à une orange de 8 cm : la Terre devient un grain de sable à environ 9 mètres, et l’étoile la plus proche une autre orange à quelque 2 300 kilomètres."
      ],
      wiki: "Ordres de grandeur de longueur"
    },

    /* =============== VIVANT & TERRE =============== */
    {
      id: "photosynthese", th: "vivant", t: "La photosynthèse",
      hook: "Chaque feuille est une petite usine solaire : elle transforme lumière, eau et CO₂ en sucre… et rejette l’oxygène que nous respirons.",
      cover: { k: "formula", f: "6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂", leg: [["CO₂", "dioxyde de carbone, pris dans l’air"], ["H₂O", "eau, puisée par les racines"], ["C₆H₁₂O₆", "glucose, le sucre fabriqué"], ["O₂", "oxygène, rejeté dans l’air"]] },
      s: [
        { h: "Deux étapes", x: "Dans les **chloroplastes**, la chlorophylle capte la lumière et casse des molécules d’eau : c’est la phase lumineuse, qui libère l’oxygène. Puis le **cycle de Calvin** utilise l’énergie récoltée pour fixer le CO₂ et fabriquer des sucres.", v: { k: "flow", steps: ["Lumière captée par la chlorophylle", "L’eau est cassée : l’oxygène est libéré", "Énergie stockée (ATP, NADPH)", "Cycle de Calvin : le CO₂ devient sucre"] } },
        { h: "Pourquoi les feuilles sont vertes", x: "La chlorophylle absorbe surtout le bleu et le rouge, et renvoie le vert. En automne, elle se dégrade : les pigments jaunes et orangés (caroténoïdes), présents toute l’année, deviennent visibles.", v: { k: "compare", a: { t: "Absorbé", i: ["Le bleu (vers 430–450 nm)", "Le rouge (vers 640–680 nm)"] }, b: { t: "Renvoyé", i: ["Le vert (vers 500–560 nm)", "D’où la couleur des feuilles"] } } },
        { h: "Qui produit notre oxygène ?", x: "On présente souvent l’Amazonie comme le « poumon de la planète ». En réalité, environ **la moitié** de la photosynthèse mondiale a lieu dans les océans, grâce au phytoplancton : des algues et bactéries microscopiques.", v: { k: "stat", v: "≈ 50 %", l: "de l’oxygène produit sur Terre vient du phytoplancton océanique" } },
        { h: "La base de presque toute énergie", x: "Les sucres produits nourrissent la plante, puis les animaux qui la mangent. Le pétrole, le gaz et le charbon sont eux aussi d’anciens produits de la photosynthèse, enfouis pendant des millions d’années.", v: { k: "flow", steps: ["Soleil", "Plantes et algues (photosynthèse)", "Herbivores", "Carnivores"] } }
      ],
      deep: [
        "La photosynthèse qui produit de l’oxygène est apparue chez les cyanobactéries il y a plus de 2,5 milliards d’années. L’oxygène qu’elles ont rejeté s’est accumulé dans l’atmosphère lors de la « Grande Oxydation », vers 2,4 milliards d’années, bouleversant la vie sur Terre.",
        "Les chloroplastes des plantes sont d’anciennes cyanobactéries, englobées par une cellule il y a plus d’un milliard d’années : c’est la théorie de l’endosymbiose, défendue par Lynn Margulis à la fin des années 1960.",
        "L’enzyme qui fixe le CO₂, la RuBisCO, est sans doute la protéine la plus abondante sur Terre. Elle est pourtant lente et se trompe souvent en fixant de l’oxygène à la place du CO₂ : améliorer son efficacité est une piste de recherche importante pour les rendements agricoles."
      ],
      wiki: "Photosynthèse"
    },
    {
      id: "selection-naturelle", th: "vivant", t: "La sélection naturelle",
      hook: "Pas besoin de plan ni d’intention : avec de la variation, de l’hérédité et un tri par l’environnement, les espèces se transforment.",
      cover: { k: "cycle", steps: ["Les individus varient", "Ces variations se transmettent", "L’environnement fait le tri", "Les mieux adaptés ont plus de descendants"], c: "Sélection naturelle" },
      s: [
        { h: "L’idée de Darwin", x: "En **1859**, Charles Darwin publie *De l’origine des espèces*. Il y montre que les espèces descendent les unes des autres et que la **sélection naturelle** est le principal moteur de leur transformation. Alfred Russel Wallace était arrivé à la même idée de son côté.", v: { k: "timeline", ev: [["1831–1836", "Voyage du Beagle, dont les Galápagos"], ["1858", "Darwin et Wallace présentent leur théorie"], ["1859", "*De l’origine des espèces*"], ["1900", "Redécouverte des lois de Mendel"], ["1953", "Structure de l’ADN"]] } },
        { h: "La phalène du bouleau", x: "En Angleterre, ce papillon nocturne était surtout clair, discret sur les troncs couverts de lichens. Pendant la révolution industrielle, la suie a noirci les arbres : les formes sombres, mieux camouflées face aux oiseaux, sont devenues majoritaires autour des villes.", v: { k: "wimg", t: "Phalène du bouleau" } },
        { h: "Pas « la loi du plus fort »", x: "« Le mieux adapté » ne veut pas dire le plus fort, mais celui qui laisse le plus de descendants dans un environnement donné. Coopérer, se camoufler ou plaire aux partenaires peut être plus payant que se battre.", v: { k: "compare", a: { t: "Idée reçue", i: ["Le plus fort gagne", "L’évolution a un but", "Les individus évoluent"] }, b: { t: "En réalité", i: ["Celui qui se reproduit le plus", "Aucun but : un tri après coup", "Ce sont les populations qui évoluent"] } } },
        { h: "On la voit à l’œuvre", x: "Les bactéries résistantes aux antibiotiques en sont un exemple actuel : chaque traitement élimine les bactéries sensibles et laisse se multiplier les rares résistantes. C’est pourquoi il faut éviter les antibiotiques inutiles.", v: { k: "flow", steps: ["Population de bactéries variées", "Antibiotique : les sensibles meurent", "Les résistantes survivent et se multiplient", "La population est devenue résistante"] } }
      ],
      deep: [
        "Darwin ignorait comment les caractères se transmettaient. La génétique, à partir des travaux de Gregor Mendel (1865) redécouverts en 1900, puis la découverte de l’ADN, ont fourni ce mécanisme. La « synthèse moderne » des années 1930–1940 a réuni génétique et sélection naturelle.",
        "La sélection naturelle n’est pas le seul mécanisme de l’évolution : la dérive génétique (le hasard, très fort dans les petites populations), les migrations et les mutations modifient aussi la fréquence des gènes. La sélection sexuelle, que Darwin décrivait déjà, explique des traits coûteux comme la queue du paon.",
        "L’histoire de la phalène, étudiée notamment par Bernard Kettlewell dans les années 1950, a été critiquée pour ses méthodes, puis confirmée par des études ultérieures, dont celle de Michael Majerus publiée en 2012. Depuis la baisse de la pollution, la forme claire est redevenue majoritaire."
      ],
      wiki: "Sélection naturelle"
    },
    {
      id: "extinction", th: "vivant", t: "La sixième extinction ?",
      hook: "Cinq fois dans l’histoire de la Terre, la majorité des espèces a disparu. Beaucoup de scientifiques estiment qu’une nouvelle crise est en cours, et que nous en sommes la cause.",
      cover: { k: "timeline", ev: [["≈ 445 Ma", "Fin de l’Ordovicien"], ["≈ 372 Ma", "Dévonien supérieur"], ["≈ 252 Ma", "Permien-Trias, la plus grave"], ["≈ 201 Ma", "Fin du Trias"], ["≈ 66 Ma", "Fin du Crétacé : disparition des dinosaures non aviens"]], cap: "Ma : millions d’années" },
      s: [
        { h: "Les « Big Five »", x: "Une extinction de masse, c’est la disparition d’une grande partie des espèces en un temps court à l’échelle géologique. La pire, il y a **252 millions d’années**, a probablement été déclenchée par d’immenses éruptions volcaniques en Sibérie.", v: { k: "bar", items: [["Ordovicien", 86], ["Dévonien", 75], ["Permien-Trias", 96], ["Trias-Jurassique", 80], ["Crétacé", 76]], unit: " %", hl: 2, cap: "Part estimée des espèces disparues (Barnosky et al., 2011)" } },
        { h: "Des populations qui s’effondrent", x: "Selon le rapport *Planète vivante* du WWF (2024), les populations d’animaux sauvages suivies ont décliné en moyenne de **73 %** depuis 1970. Cela ne veut pas dire que 73 % des animaux ont disparu, mais que la taille des populations suivies a fortement baissé.", v: { k: "stat", v: "− 73 %", l: "déclin moyen des populations d’animaux sauvages suivies depuis 1970 (WWF, 2024)" } },
        { h: "Un million d’espèces menacées", x: "En 2019, l’IPBES, souvent surnommée le « GIEC de la biodiversité », estimait qu’environ **un million d’espèces** animales et végétales sont menacées d’extinction, beaucoup dans les prochaines décennies. Elle en a classé les causes.", v: { k: "table", head: ["Rang", "Cause principale (IPBES, 2019)"], rows: [["1", "Changement d’usage des terres et des mers"], ["2", "Exploitation directe : pêche, chasse, cueillette"], ["3", "Changement climatique"], ["4", "Pollutions"], ["5", "Espèces exotiques envahissantes"]] } },
        { h: "Ce qui change cette fois", x: "Les cinq premières crises avaient des causes naturelles : volcanisme, astéroïde, bouleversements climatiques. Celle-ci est liée aux activités humaines, ce qui veut dire qu’on peut aussi agir : aires protégées, restauration des milieux, pêche durable.", v: { k: "compare", a: { t: "Crises passées", i: ["Causes naturelles", "Sur des milliers d’années ou plus", "Récupération : des millions d’années"] }, b: { t: "Crise actuelle", i: ["Causes humaines", "En quelques siècles", "Des leviers d’action connus"] } } }
      ],
      deep: [
        "Le rythme actuel des extinctions est estimé à des dizaines voire des centaines de fois supérieur à la moyenne des dix derniers millions d’années (IPBES, 2019). Il reste cependant loin des 75 % d’espèces disparues qui définissent une extinction de masse : certains chercheurs préfèrent donc parler d’une crise de la biodiversité en cours plutôt que d’une extinction de masse accomplie.",
        "L’extinction de la fin du Crétacé, il y a 66 millions d’années, est attribuée à l’impact d’un astéroïde d’une dizaine de kilomètres au Mexique (cratère de Chicxulub), combiné aux énormes éruptions des trapps du Deccan, en Inde.",
        "L’Indice Planète vivante mesure l’évolution moyenne de la taille de populations suivies : près de 35 000 populations de 5 495 espèces dans l’édition 2024. Le déclin est le plus fort en Amérique latine et dans les Caraïbes (− 95 %) et dans les écosystèmes d’eau douce (− 85 %)."
      ],
      wiki: "Extinction de l'Holocène"
    },
    {
      id: "pollinisation", th: "vivant", t: "Sans pollinisateurs, une assiette bien vide",
      hook: "Environ un tiers de ce que nous mangeons dépend, au moins en partie, d’un insecte qui passe de fleur en fleur.",
      cover: { k: "wimg", t: "Pollinisation", cap: "Wikipédia · Pollinisation" },
      s: [
        { h: "Le transport du pollen", x: "Pour produire graines et fruits, beaucoup de plantes doivent recevoir le pollen d’une autre fleur. Le vent s’en charge pour les céréales, mais près de **9 plantes à fleurs sur 10** comptent sur des animaux.", v: { k: "stat", v: "≈ 88 %", l: "des plantes à fleurs dépendent des animaux pour leur pollinisation" } },
        { h: "Nos cultures en dépendent", x: "Environ **75 %** des principales cultures alimentaires profitent des pollinisateurs : pommes, fraises, courgettes, colza, café, cacao… Le blé, le riz et le maïs, pollinisés par le vent, s’en passent.", v: { k: "compare", a: { t: "Profitent des pollinisateurs", i: ["Pommes, cerises, fraises", "Courgettes, tomates", "Café, cacao, amandes"] }, b: { t: "Pollinisés par le vent", i: ["Blé, orge", "Riz", "Maïs"] } } },
        { h: "Pas seulement les abeilles", x: "L’abeille domestique est la plus connue, mais il existe environ **20 000 espèces d’abeilles** dans le monde, près d’un millier en France. S’y ajoutent bourdons, syrphes, papillons, coléoptères, et même des chauves-souris et des oiseaux.", v: { k: "wimg", t: "Bourdon terrestre" } },
        { h: "Des pollinisateurs en déclin", x: "Pesticides, disparition des haies et des prairies fleuries, parasites et changement climatique les fragilisent. En Europe, environ une espèce d’abeilles et de papillons sur dix est menacée.", v: { k: "table", head: ["Menace", "Effet"], rows: [["Pesticides", "intoxication, désorientation"], ["Perte d’habitats", "moins de fleurs et de lieux de nidification"], ["Parasites (varroa…)", "colonies affaiblies"], ["Climat", "décalage entre floraison et activité des insectes"]] } }
      ],
      deep: [
        "La valeur de la pollinisation animale pour l’agriculture mondiale a été estimée par l’IPBES (2016) entre 235 et 577 milliards de dollars par an. Mais l’enjeu principal est ailleurs : la diversité de notre alimentation, en fruits, légumes et oléagineux, repose largement sur ces animaux.",
        "Les abeilles sauvages sont souvent plus efficaces que l’abeille domestique pour certaines cultures. Beaucoup sont solitaires : chaque femelle construit son propre nid, dans le sol ou dans des tiges creuses.",
        "Les leviers d’action sont connus : bandes fleuries et haies, réduction des pesticides, fauches tardives, maintien de zones de sol nu pour les espèces qui nichent dans la terre."
      ],
      wiki: "Pollinisation"
    },
    {
      id: "effet-serre", th: "vivant", t: "L’effet de serre",
      hook: "Sans effet de serre, la Terre serait gelée, autour de −18 °C en moyenne. Avec trop d’effet de serre, elle se réchauffe : c’est ce qui se passe aujourd’hui.",
      cover: { k: "line", x: [1960, 1970, 1980, 1990, 2000, 2010, 2020, 2024], y: [317, 326, 339, 354, 370, 390, 414, 425], unit: " ppm", min: 280, max: 440, cap: "CO₂ dans l’air mesuré à Mauna Loa (Hawaï), moyennes annuelles. Avant l’ère industrielle : environ 280 ppm." },
      s: [
        { h: "Une couverture invisible", x: "Le sol, chauffé par le Soleil, émet de la chaleur sous forme d’infrarouges. Certains gaz (vapeur d’eau, CO₂, méthane…) en absorbent une partie et la renvoient vers le sol. Grâce à eux, la Terre est habitable, à **+15 °C** en moyenne.", v: { k: "flow", steps: ["Le Soleil chauffe le sol", "Le sol émet des infrarouges", "Les gaz à effet de serre en absorbent une partie", "Ils en renvoient vers le sol, qui se réchauffe"] } },
        { h: "50 % de CO₂ en plus", x: "Avant l’ère industrielle, l’air contenait environ **280 ppm** de CO₂ (parties par million). En 2024, on dépassait **420 ppm**, un niveau inédit depuis des millions d’années. La cause : la combustion du charbon, du pétrole et du gaz, et la déforestation.", v: { k: "bar", items: [["Avant 1850", 280], ["1960", 317], ["2024", 425]], unit: " ppm", hl: 2 } },
        { h: "Déjà plus chaud", x: "Les dix années 2015–2024 sont les plus chaudes jamais mesurées, et 2024 a été la première année au-dessus de **+1,5 °C** par rapport à l’ère préindustrielle. Canicules, sécheresses et pluies extrêmes deviennent plus fréquentes et plus intenses.", v: { k: "stat", v: "+ 1,55 °C", l: "écart de la température mondiale en 2024 par rapport à 1850–1900 (Organisation météorologique mondiale)" } },
        { h: "D’où viennent les émissions ?", x: "Pour stabiliser le climat, il faut atteindre la **neutralité carbone** : ne pas émettre plus que ce que forêts, sols et technologies peuvent absorber. Énergie, industrie, agriculture, transports et bâtiments sont les grands chantiers.", v: { k: "bar", items: [["Production d’énergie", 34], ["Industrie", 24], ["Agriculture, forêts, sols", 22], ["Transports", 15], ["Bâtiments", 6]], unit: " %", cap: "Émissions mondiales de gaz à effet de serre par secteur en 2019 (GIEC, 2022)" } }
      ],
      deep: [
        "L’effet de serre a été décrit dès le XIXᵉ siècle : par Joseph Fourier en 1824, puis par John Tyndall, qui mesura en 1859 l’absorption des infrarouges par le CO₂ et la vapeur d’eau. Eunice Foote avait observé dès 1856 qu’un air riche en CO₂ se réchauffe davantage au soleil. En 1896, Svante Arrhenius calcula qu’un doublement du CO₂ réchaufferait la Terre de plusieurs degrés.",
        "La courbe de Keeling, du nom de Charles David Keeling qui lança les mesures à Mauna Loa en 1958, montre aussi une oscillation chaque année : au printemps et en été, la végétation de l’hémisphère Nord absorbe du CO₂, qui remonte en automne et en hiver.",
        "Le méthane, émis notamment par l’élevage, les rizières, les décharges et les fuites de gaz, réchauffe environ 80 fois plus que le CO₂ sur 20 ans, mais reste moins longtemps dans l’atmosphère : une douzaine d’années."
      ],
      wiki: "Effet de serre"
    },
    {
      id: "tectonique", th: "vivant", t: "Les continents bougent",
      hook: "Les continents se déplacent à peu près à la vitesse de pousse de tes ongles. En quelques centaines de millions d’années, cela suffit à redessiner la carte du monde.",
      cover: { k: "wimg", t: "Tectonique des plaques", cap: "Wikipédia · Tectonique des plaques" },
      s: [
        { h: "L’intuition de Wegener", x: "En **1912**, Alfred Wegener remarque que les côtes de l’Afrique et de l’Amérique du Sud s’emboîtent, et qu’on retrouve les mêmes fossiles de part et d’autre de l’Atlantique. Il imagine une dérive des continents, longtemps rejetée faute de mécanisme.", v: { k: "timeline", ev: [["1912", "Wegener propose la dérive des continents"], ["1930", "Mort de Wegener au Groenland"], ["années 1950", "Cartographie des fonds océaniques"], ["1960–1968", "Expansion des fonds océaniques, puis théorie des plaques"]] } },
        { h: "Une mosaïque de plaques", x: "La surface de la Terre est découpée en une douzaine de grandes **plaques** rigides, épaisses d’une centaine de kilomètres, qui glissent sur un manteau chaud et lentement déformable. L’Atlantique s’élargit d’environ **2,5 cm par an**.", v: { k: "stat", v: "2,5 cm/an", l: "vitesse d’ouverture de l’Atlantique, proche de celle de la pousse des ongles" } },
        { h: "Ce qui se passe aux frontières", x: "Là où deux plaques s’écartent, du magma remonte et forme un nouveau plancher océanique. Là où elles se rapprochent, l’une plonge sous l’autre (**subduction**) ou elles se froissent en montagnes, comme l’Himalaya.", v: { k: "svg", s: PLAQUES } },
        { h: "Séismes et volcans", x: "Le frottement entre plaques accumule des tensions qui se libèrent brutalement : ce sont les **séismes**. La « ceinture de feu » du Pacifique, bordée de zones de subduction, concentre une grande partie des volcans actifs et des grands séismes de la planète.", v: { k: "wimg", t: "Ceinture de feu du Pacifique" } }
      ],
      deep: [
        "La preuve décisive est venue de l’océan : les roches du plancher océanique enregistrent l’orientation du champ magnétique terrestre au moment de leur formation. De part et d’autre des dorsales, on observe des bandes magnétiques symétriques, preuve que le plancher se forme au centre puis s’écarte (Vine et Matthews, 1963).",
        "Il y a environ 300 millions d’années, presque toutes les terres émergées étaient réunies en un supercontinent, la Pangée, qui a commencé à se fragmenter il y a environ 200 millions d’années. D’autres supercontinents l’avaient précédée, et un nouveau pourrait se former dans quelques centaines de millions d’années.",
        "Le moteur des plaques est lié à la chaleur interne de la Terre : la convection du manteau, et surtout le poids des plaques océaniques froides qui plongent en subduction et « tirent » le reste de la plaque."
      ],
      wiki: "Tectonique des plaques"
    },
    {
      id: "microbiote", th: "vivant", t: "Tu n’es jamais seul",
      hook: "Ton corps abrite à peu près autant de bactéries que de cellules humaines. Et elles ne sont pas de simples passagères.",
      cover: { k: "bar", items: [["Cellules humaines", 30, "≈ 30 000 milliards"], ["Bactéries", 38, "≈ 38 000 milliards"]], hl: 1, cap: "Estimation pour un homme de 70 kg (Sender, Fuchs et Milo, 2016)" },
      s: [
        { h: "Le mythe du « 10 pour 1 »", x: "On a longtemps répété que nos bactéries étaient dix fois plus nombreuses que nos cellules. Un recalcul publié en 2016 donne plutôt un rapport proche de **1 pour 1**. L’ensemble ne pèse qu’environ 200 grammes.", v: { k: "compare", a: { t: "Ancienne estimation", i: ["10 bactéries pour 1 cellule", "Un calcul approximatif des années 1970"] }, b: { t: "Estimation de 2016", i: ["≈ 1,3 bactérie pour 1 cellule", "≈ 200 g de bactéries au total"] } } },
        { h: "Où vivent-elles ?", x: "L’immense majorité se trouve dans le **côlon**. On parle de microbiote intestinal : des centaines d’espèces de bactéries, mais aussi des virus, des levures et d’autres micro-organismes.", v: { k: "wimg", t: "Microbiote intestinal humain" } },
        { h: "À quoi servent-elles ?", x: "Elles digèrent des fibres que nous ne savons pas dégrader, produisent certaines vitamines (comme la vitamine K), entraînent notre système immunitaire et occupent la place que pourraient prendre des microbes dangereux.", v: { k: "table", head: ["Rôle", "Exemple"], rows: [["Digestion", "fermentation des fibres"], ["Vitamines", "vitamine K, certaines vitamines B"], ["Immunité", "« éducation » du système immunitaire"], ["Protection", "barrière contre les pathogènes"]] } },
        { h: "Prudence avec les promesses", x: "Le microbiote varie selon l’alimentation, les antibiotiques ou le mode de naissance. La recherche explore ses liens avec de nombreuses maladies, mais beaucoup de résultats restent des corrélations : méfiance envers les produits « miracles ».", v: { k: "compare", a: { t: "Établi", i: ["Rôle dans la digestion des fibres", "Effet barrière contre certains pathogènes"] }, b: { t: "Encore à l’étude", i: ["Liens avec l’humeur, le poids…", "Efficacité de nombreux probiotiques"] } } }
      ],
      deep: [
        "L’estimation de 2016, due à Ron Sender, Shai Fuchs et Ron Milo, repose sur un nouveau calcul du volume du côlon et de la densité de bactéries qu’il contient. Elle rappelle qu’un chiffre répété partout n’est pas forcément vérifié.",
        "Les fibres alimentaires (légumes, légumineuses, céréales complètes) nourrissent une partie des bactéries intestinales, qui les fermentent en acides gras à chaîne courte, utilisés notamment par les cellules de la paroi du côlon.",
        "La transplantation de microbiote fécal est déjà utilisée en médecine pour traiter certaines infections intestinales récidivantes à *Clostridioides difficile*. Pour la plupart des autres maladies, ses applications restent à l’étude."
      ],
      wiki: "Microbiote intestinal humain"
    },

    /* =============== HISTOIRE =============== */
    {
      id: "neolithique", th: "histoire", t: "La révolution néolithique",
      hook: "Il y a environ 12 000 ans, des humains ont commencé à semer, récolter et élever. Ce changement a transformé la planète plus que n’importe quel empire.",
      cover: { k: "wimg", t: "Néolithique", cap: "Wikipédia · Néolithique" },
      s: [
        { h: "Le Croissant fertile", x: "Les premiers foyers d’agriculture apparaissent vers **9 500 av. J.-C.** au Proche-Orient, dans un arc allant de la Mésopotamie au Levant. On y domestique le blé, l’orge et les lentilles, puis la chèvre, le mouton et le bœuf.", v: { k: "wimg", t: "Croissant fertile" } },
        { h: "Inventée plusieurs fois", x: "L’agriculture n’est pas née à un seul endroit pour se diffuser ensuite. Elle a été inventée **plusieurs fois**, indépendamment, avec des plantes différentes, en Chine, en Amérique, en Nouvelle-Guinée ou en Afrique.", v: { k: "table", head: ["Foyer", "Vers", "Domestications"], rows: [["Croissant fertile", "9 500 av. J.-C.", "blé, orge, chèvre"], ["Chine", "7 000 av. J.-C.", "riz, millet, porc"], ["Mésoamérique", "7 000 av. J.-C.", "courge, puis maïs"], ["Nouvelle-Guinée", "7 000 av. J.-C.", "taro, banane"], ["Andes", "6 000 av. J.-C.", "pomme de terre, puis lama"]], cap: "Dates approximatives, débattues" } },
        { h: "Des villages aux villes", x: "Stocker des récoltes permet de rester au même endroit : apparaissent les villages, la poterie, les greniers, puis les premières villes, les inégalités, l’écriture (vers 3 300 av. J.-C. en Mésopotamie) et les États.", v: { k: "timeline", ev: [["≈ 9 500 av. J.-C.", "Premières cultures au Proche-Orient"], ["≈ 7 000 av. J.-C.", "Çatal Höyük, grand village d’Anatolie"], ["≈ 5 000 av. J.-C.", "L’agriculture atteint le Bassin parisien"], ["≈ 3 300 av. J.-C.", "Écriture en Mésopotamie"]] } },
        { h: "Un progrès ambigu", x: "Les premiers agriculteurs travaillaient souvent davantage que les chasseurs-cueilleurs, mangeaient moins varié et souffraient plus de maladies transmises par les animaux. Mais l’agriculture nourrit bien plus de monde sur la même surface : la population explose.", v: { k: "compare", a: { t: "Chasseurs-cueilleurs", i: ["Alimentation variée", "Petits groupes mobiles", "Faible densité de population"] }, b: { t: "Premiers agriculteurs", i: ["Alimentation moins variée", "Villages sédentaires", "Population en forte hausse"] } } }
      ],
      deep: [
        "L’expression « révolution néolithique » a été forgée par l’archéologue Vere Gordon Childe dans les années 1930. Mais la transition a pris des millénaires : les populations ont longtemps combiné cueillette, chasse et cultures.",
        "La domestication a transformé les plantes elles-mêmes. Le blé sauvage disperse ses grains dès qu’ils sont mûrs ; les humains ont sélectionné, sans le vouloir au début, des épis qui gardent leurs grains, plus faciles à récolter. Le maïs descend d’une graminée sauvage aux épis minuscules, la téosinte.",
        "En Europe, l’agriculture a été apportée principalement par des populations venues d’Anatolie, qui se sont mêlées aux chasseurs-cueilleurs locaux, comme l’a montré l’analyse de l’ADN ancien."
      ],
      wiki: "Néolithique"
    },
    {
      id: "gutenberg", th: "histoire", t: "L’imprimerie de Gutenberg",
      hook: "Vers 1450, à Mayence, un orfèvre met au point une machine qui va faire circuler les idées comme jamais. Sans elle, pas de Réforme, pas de Lumières, pas de presse.",
      cover: { k: "wimg", t: "Bible de Gutenberg", cap: "Wikipédia · Bible de Gutenberg" },
      s: [
        { h: "Trois innovations réunies", x: "Gutenberg n’invente pas l’impression : la Chine et la Corée imprimaient depuis des siècles. Son coup de génie est de réunir des **caractères mobiles** en métal fondus en série, une **presse** inspirée des pressoirs à vin et une **encre grasse** adaptée au métal.", v: { k: "flow", steps: ["Caractères mobiles en alliage de plomb, fondus en série", "Composition des pages, lettre par lettre", "Encre grasse à base d’huile", "Presse à vis : des centaines de pages par jour"] } },
        { h: "La Bible à 42 lignes", x: "Vers **1455**, Gutenberg achève une Bible imprimée sur deux colonnes de 42 lignes, tirée à environ 180 exemplaires. Une cinquantaine sont parvenus jusqu’à nous, plus ou moins complets.", v: { k: "stat", v: "≈ 180", l: "exemplaires de la Bible de Gutenberg imprimés vers 1455" } },
        { h: "Une explosion de livres", x: "Copier un livre à la main prenait des mois. En à peine **50 ans**, des centaines d’ateliers s’ouvrent en Europe et impriment des millions d’ouvrages. On appelle ces premiers livres imprimés les **incunables**.", v: { k: "timeline", ev: [["≈ 1450", "Gutenberg à Mayence"], ["1470", "Première imprimerie en France, à la Sorbonne"], ["1476", "William Caxton imprime en Angleterre"], ["1500", "Plus de 250 villes ont un atelier"], ["1517", "Les thèses de Luther se diffusent par l’imprimé"]] } },
        { h: "Ce que ça a changé", x: "L’imprimé standardise les textes, fait baisser le prix des livres, diffuse les découvertes scientifiques et les idées religieuses. La Réforme protestante, lancée par Luther en 1517, se répand en grande partie grâce aux brochures imprimées.", v: { k: "compare", a: { t: "Avant", i: ["Copie à la main, lente et chère", "Des textes qui varient d’une copie à l’autre", "Un savoir rare et concentré"] }, b: { t: "Après", i: ["Production rapide en série", "Des textes identiques et diffusés", "Naissance d’un vaste public de lecteurs"] } } }
      ],
      deep: [
        "Les caractères mobiles existaient déjà : en céramique en Chine vers 1040 avec Bi Sheng, puis en métal en Corée, où le *Jikji*, imprimé en 1377, est le plus ancien livre conservé imprimé avec des caractères métalliques mobiles. En Europe, l’alphabet change tout : avec quelques dizaines de lettres, les caractères mobiles sont bien plus rentables qu’avec des milliers de caractères chinois.",
        "Gutenberg ne s’est pas enrichi : endetté auprès de son associé Johann Fust, il perdit un procès en 1455 et une partie de son matériel. Il mourut en 1468.",
        "Le mot incunable vient du latin *incunabula*, « berceau » : il désigne les livres imprimés avant 1501, quand l’imprimerie était encore « au berceau »."
      ],
      wiki: "Johannes Gutenberg"
    },
    {
      id: "chute-rome", th: "histoire", t: "476 : la fin de Rome ?",
      hook: "On date souvent la fin de l’Empire romain d’Occident à 476. Pourtant, cette année-là, personne n’a eu l’impression de vivre la fin d’un monde.",
      cover: { k: "timeline", ev: [["395", "Partage définitif entre Orient et Occident"], ["410", "Rome pillée par les Wisigoths d’Alaric"], ["455", "Nouveau sac de Rome, par les Vandales"], ["476", "Odoacre dépose Romulus Augustule"], ["1453", "Chute de Constantinople, fin de l’Empire d’Orient"]] },
      s: [
        { h: "Deux empires", x: "En **395**, à la mort de Théodose, l’Empire est partagé entre ses deux fils : l’Occident, autour de Rome puis de Ravenne, et l’Orient, autour de Constantinople. L’Orient, plus riche et plus peuplé, survivra près de mille ans de plus.", v: { k: "compare", a: { t: "Empire d’Occident", i: ["Capitale : Ravenne (dès 402)", "Langue : latin", "Fin en 476"] }, b: { t: "Empire d’Orient", i: ["Capitale : Constantinople", "Langue : de plus en plus le grec", "Fin en 1453"] } } },
        { h: "476, une date symbolique", x: "Cette année-là, le chef germanique **Odoacre** dépose le jeune empereur Romulus Augustule et renvoie les insignes impériaux à Constantinople. Il ne se proclame pas empereur : il gouverne l’Italie comme roi, en conservant les institutions romaines.", v: { k: "wimg", t: "Romulus Augustule" } },
        { h: "Pourquoi l’Occident s’effondre ?", x: "Les historiens ont proposé des dizaines de causes : guerres civiles, pression des peuples germaniques et des Huns, difficultés fiscales, épidémies, coût de l’armée… Aucune ne suffit à elle seule.", v: { k: "cycle", steps: ["Guerres civiles", "Armée coûteuse", "Impôts plus lourds", "Économie affaiblie"], c: "Une spirale de crise", cap: "Un enchaînement souvent proposé, parmi d’autres explications" } },
        { h: "Chute ou transformation ?", x: "Depuis les années 1970, beaucoup d’historiens parlent d’**Antiquité tardive** : une lente transformation où royaumes germaniques et Église reprennent l’héritage romain. D’autres rappellent la réalité d’un effondrement matériel : villes rétrécies, commerce en recul.", v: { k: "compare", a: { t: "Lecture « transformation »", i: ["Continuités : droit, latin, Église", "Royaumes héritiers de Rome", "Peter Brown (1971)"] }, b: { t: "Lecture « effondrement »", i: ["Villes et commerce en recul", "Niveau de vie en baisse", "Bryan Ward-Perkins (2005)"] } } }
      ],
      deep: [
        "L’expression « chute de l’Empire romain » doit beaucoup à l’historien anglais Edward Gibbon, auteur entre 1776 et 1789 de l’*Histoire de la décadence et de la chute de l’Empire romain*, qui accusait notamment le christianisme d’avoir affaibli l’esprit civique.",
        "En 410, le sac de Rome par Alaric eut un retentissement énorme : saint Augustin écrivit *La Cité de Dieu* en partie pour répondre aux païens qui accusaient les chrétiens d’avoir attiré la colère des dieux.",
        "L’Empire romain d’Orient, que l’on appelle « byzantin » depuis l’époque moderne, se considérait lui-même comme romain jusqu’à la prise de Constantinople par les Ottomans en 1453."
      ],
      wiki: "Chute de l'Empire romain d'Occident"
    },
    {
      id: "revolution", th: "histoire", t: "La Révolution française en 10 ans",
      hook: "En dix ans, la France passe de la monarchie absolue à la République, puis à Bonaparte. Les grandes dates pour s’y retrouver.",
      cover: { k: "wimg", t: "Prise de la Bastille", cap: "Wikipédia · Prise de la Bastille" },
      s: [
        { h: "1789 : tout bascule", x: "Le roi convoque les **États généraux** pour régler une grave crise financière. Les députés du tiers état se proclament **Assemblée nationale** et jurent de donner une Constitution à la France : c’est le serment du Jeu de paume, le 20 juin.", v: { k: "timeline", ev: [["5 mai 1789", "Ouverture des États généraux"], ["20 juin 1789", "Serment du Jeu de paume"], ["14 juillet 1789", "Prise de la Bastille"], ["4 août 1789", "Abolition des privilèges"], ["26 août 1789", "Déclaration des droits de l’homme et du citoyen"]] } },
        { h: "De la monarchie à la République", x: "Après la fuite manquée du roi à Varennes (1791) et l’entrée en guerre contre l’Autriche, la monarchie tombe le **10 août 1792**. La République est proclamée en septembre, et Louis XVI est guillotiné le **21 janvier 1793**.", v: { k: "timeline", ev: [["Juin 1791", "Fuite du roi, arrêté à Varennes"], ["Avril 1792", "Guerre contre l’Autriche"], ["10 août 1792", "Chute de la monarchie"], ["21–22 sept. 1792", "Abolition de la royauté, an I de la République"], ["21 janvier 1793", "Exécution de Louis XVI"]] } },
        { h: "La Terreur", x: "Face à la guerre et aux révoltes intérieures, le gouvernement révolutionnaire suspend les libertés : c’est la **Terreur** (1793–1794). Elle prend fin avec la chute de Robespierre, le 9 thermidor an II (27 juillet 1794).", v: { k: "stat", v: "≈ 17 000", l: "condamnations à mort prononcées par les tribunaux pendant la Terreur, sans compter les exécutions sans procès" } },
        { h: "Bonaparte et l’héritage", x: "Le 18 brumaire an VIII (9 novembre 1799), le général **Bonaparte** prend le pouvoir par un coup d’État. Mais l’héritage demeure : souveraineté de la nation, égalité devant la loi, fin des privilèges, système métrique, départements.", v: { k: "compare", a: { t: "Ancien Régime", i: ["Monarchie absolue", "Société d’ordres et privilèges", "Provinces aux coutumes diverses"] }, b: { t: "Après 1789", i: ["Souveraineté de la nation", "Égalité devant la loi", "Départements et lois communes"] } } }
      ],
      deep: [
        "Les causes sont multiples : crise financière d’un État très endetté (notamment par la guerre d’indépendance américaine), mauvaises récoltes et prix du pain record au printemps 1789, contestation des privilèges et diffusion des idées des Lumières.",
        "Le calendrier républicain, adopté en 1793, faisait commencer l’an I le 22 septembre 1792 et renommait les mois d’après la nature et les saisons : vendémiaire, brumaire, thermidor… Il fut abandonné au 1ᵉʳ janvier 1806.",
        "Les historiens débattent encore de l’interprétation de la Révolution : lecture sociale centrée sur l’affrontement des classes (Albert Soboul), ou lecture politique centrée sur les idées et la dynamique révolutionnaire (François Furet)."
      ],
      wiki: "Révolution française"
    },
    {
      id: "guerre-froide", th: "histoire", t: "La guerre froide",
      hook: "Pendant plus de 40 ans, deux superpuissances se sont affrontées sans jamais se faire directement la guerre. Mais le monde a frôlé la catastrophe nucléaire.",
      cover: { k: "timeline", ev: [["1947", "Doctrine Truman : début de la guerre froide"], ["1949", "Création de l’OTAN, première bombe A soviétique"], ["1961", "Construction du mur de Berlin"], ["1962", "Crise des missiles de Cuba"], ["1989", "Chute du mur de Berlin"], ["1991", "Dissolution de l’URSS"]] },
      s: [
        { h: "Deux blocs", x: "Après 1945, les États-Unis et l’URSS, alliés contre l’Allemagne nazie, deviennent rivaux. D’un côté l’économie de marché et la démocratie libérale, de l’autre le communisme et le parti unique. L’Europe est coupée par un « **rideau de fer** ».", v: { k: "compare", a: { t: "Bloc de l’Ouest", i: ["États-Unis", "OTAN (1949)", "Économie de marché"] }, b: { t: "Bloc de l’Est", i: ["URSS", "Pacte de Varsovie (1955)", "Économie planifiée"] } } },
        { h: "L’équilibre de la terreur", x: "Les deux camps accumulent des dizaines de milliers d’armes nucléaires. Une guerre directe signifierait une destruction mutuelle assurée : c’est la **dissuasion**. Au sommet, en 1986, le monde comptait environ 70 000 ogives.", v: { k: "stat", v: "≈ 70 000", l: "ogives nucléaires dans le monde au pic de 1986, contre environ 12 000 aujourd’hui" } },
        { h: "Treize jours d’octobre 1962", x: "L’URSS installe des missiles nucléaires à Cuba, à moins de 150 km des côtes américaines. Kennedy impose un blocus naval. Après treize jours de tension extrême, Khrouchtchev retire ses missiles, contre la promesse que les États-Unis n’envahiront pas Cuba et le retrait discret de missiles américains de Turquie.", v: { k: "wimg", t: "Crise des missiles de Cuba" } },
        { h: "Froide ici, chaude ailleurs", x: "Les deux Grands s’affrontent indirectement : guerres de Corée et du Vietnam, Afghanistan, conflits en Afrique et en Amérique latine. Ils rivalisent aussi dans l’espace, de Spoutnik (1957) au premier pas sur la Lune (1969).", v: { k: "timeline", ev: [["1950–1953", "Guerre de Corée"], ["1955–1975", "Guerre du Vietnam"], ["1957", "Spoutnik, premier satellite artificiel"], ["1969", "Apollo 11 sur la Lune"], ["1979–1989", "Guerre soviétique en Afghanistan"]] } }
      ],
      deep: [
        "L’expression « guerre froide » a été popularisée en 1947 par le journaliste américain Walter Lippmann. Le « rideau de fer » vient d’un discours de Winston Churchill prononcé en 1946 à Fulton, aux États-Unis.",
        "La fin de la guerre froide doit beaucoup à Mikhaïl Gorbatchev, arrivé au pouvoir en 1985, qui lance des réformes (perestroïka, glasnost) et renonce à intervenir militairement en Europe de l’Est. Le mur de Berlin tombe le 9 novembre 1989 ; l’URSS disparaît en décembre 1991.",
        "Après 1991, les arsenaux nucléaires ont été fortement réduits par des traités successifs, mais les tensions entre la Russie et les pays occidentaux sont revenues au premier plan, notamment depuis l’invasion de l’Ukraine en 2022."
      ],
      wiki: "Guerre froide"
    },

    /* =============== GÉOGRAPHIE =============== */
    {
      id: "mercator", th: "geo", t: "Les cartes nous mentent (un peu)",
      hook: "Sur la plupart des cartes, le Groenland paraît aussi grand que l’Afrique. En réalité, l’Afrique est 14 fois plus vaste.",
      cover: { k: "bar", items: [["Afrique", 30.4], ["Russie", 17.1], ["Canada", 10.0], ["États-Unis", 9.8], ["Chine", 9.6], ["Brésil", 8.5], ["Groenland", 2.2]], unit: " M km²", hl: 0, cap: "Superficies réelles, en millions de km²" },
      s: [
        { h: "Impossible d’aplatir une sphère", x: "Comme une peau d’orange qu’on voudrait étaler à plat, la surface de la Terre ne peut pas être dessinée sur une carte sans déformation. Chaque **projection** choisit ce qu’elle sacrifie : les surfaces, les angles ou les distances.", v: { k: "compare", a: { t: "Projection conforme (Mercator)", i: ["Garde les angles et les formes locales", "Gonfle les surfaces vers les pôles"] }, b: { t: "Projection équivalente (Gall-Peters…)", i: ["Garde les surfaces", "Étire les formes"] } } },
        { h: "Une carte de marin", x: "En **1569**, Gerardus Mercator publie une carte où une route à cap constant devient une ligne droite : idéal pour naviguer à la boussole. Le prix à payer : les régions sont agrandies à mesure qu’on s’éloigne de l’équateur.", v: { k: "wimg", t: "Projection de Mercator" } },
        { h: "Combien ça gonfle ?", x: "Sur une carte de Mercator, les surfaces sont multipliées selon la latitude : par 1 à l’équateur, par **4 à 60°** (Scandinavie, Alaska), par **33 à 80°**. Les pôles, eux, sont rejetés à l’infini.", v: { k: "line", x: [0, 15, 30, 45, 60, 70, 80], y: [1, 1.07, 1.33, 2, 4, 8.55, 33.2], unit: " ×", cap: "Agrandissement des surfaces selon la latitude (en degrés)" } },
        { h: "Quelle carte choisir ?", x: "Mercator reste utile pour la navigation et sert de base aux cartes en ligne, car elle conserve les formes quand on zoome. Pour comparer des pays, mieux vaut une projection qui respecte les surfaces… ou un globe.", v: { k: "wimg", t: "Projection de Gall-Peters" } }
      ],
      deep: [
        "Dans les années 1970, l’historien allemand Arno Peters a popularisé une projection respectant les surfaces (déjà décrite par James Gall en 1855), en accusant Mercator de donner une image « européocentrée » du monde. Les cartographes ont salué le débat mais critiqué les fortes déformations de la projection de Gall-Peters.",
        "Pour les cartes du monde, beaucoup d’atlas utilisent des projections de compromis, comme celle de Robinson ou de Winkel-Tripel (adoptée par la National Geographic Society en 1998), qui déforment un peu tout, mais rien de façon extrême.",
        "Un test simple : sur un globe, compare le Mexique et l’Alaska. Le Mexique (près de 2 millions de km²) est plus grand que l’Alaska (environ 1,7 million de km²), qui paraît pourtant bien plus vaste sur une carte de Mercator."
      ],
      wiki: "Projection de Mercator"
    },
    {
      id: "population", th: "geo", t: "8 milliards d’humains",
      hook: "Il a fallu toute l’histoire humaine pour atteindre 1 milliard d’habitants, vers 1800. Puis à peine plus de deux siècles pour passer à 8 milliards.",
      cover: { k: "line", x: [1800, 1927, 1960, 1974, 1987, 1999, 2011, 2022], y: [1, 2, 3, 4, 5, 6, 7, 8], unit: " Md", cap: "Population mondiale, en milliards d’habitants (ONU)" },
      s: [
        { h: "Un milliard de plus tous les 12 ans", x: "Les milliards se sont enchaînés de plus en plus vite : 127 ans pour passer de 1 à 2 milliards, puis seulement 11 ans entre 7 et 8 milliards, seuil atteint le **15 novembre 2022** selon l’ONU.", v: { k: "bar", items: [["1 → 2 milliards", 127], ["2 → 3", 33], ["3 → 4", 14], ["4 → 5", 13], ["5 → 6", 12], ["6 → 7", 12], ["7 → 8", 11]], unit: " ans", hl: 0 } },
        { h: "La transition démographique", x: "Quand un pays se développe, la mortalité baisse d’abord (hygiène, médecine, alimentation), puis la natalité baisse à son tour. Entre les deux, la population augmente très vite. C’est la **transition démographique**.", v: { k: "plot", yl: "taux pour 1 000 habitants", xl: "temps", xt: [[1.2, "phase 1"], [3.7, "phase 2"], [6.2, "phase 3"], [8.8, "phase 4"]], lines: [{ p: [[0.3, 8.6], [2.5, 8.5], [5, 7.4], [7, 4.2], [9.7, 2.7]], sm: true, c: "a", n: "natalité", lp: [7.6, 5.0] }, { p: [[0.3, 8.1], [1.8, 7.8], [3.8, 4.2], [6, 2.6], [9.7, 2.3]], sm: true, c: "k", n: "mortalité", lp: [3.9, 2.9], la: "end" }] } },
        { h: "Vers un pic au XXIᵉ siècle", x: "Selon les projections de l’ONU (2024), la population mondiale devrait culminer vers **10,3 milliards** au milieu des années 2080, puis diminuer légèrement. Dans de nombreux pays, il naît déjà moins de 2,1 enfants par femme, le seuil de renouvellement des générations.", v: { k: "stat", v: "10,3 milliards", l: "pic projeté de la population mondiale, vers le milieu des années 2080 (ONU, 2024)" } },
        { h: "Des trajectoires très différentes", x: "L’Inde a dépassé la Chine en 2023 comme pays le plus peuplé. La population de la Chine, du Japon ou de l’Italie diminue déjà, tandis que celle de l’Afrique subsaharienne devrait encore beaucoup augmenter.", v: { k: "bar", items: [["Inde", 1.45], ["Chine", 1.42], ["États-Unis", 0.35], ["Indonésie", 0.28], ["Pakistan", 0.25], ["Nigeria", 0.23]], unit: " Md", hl: 0, cap: "Pays les plus peuplés en 2024, en milliards (estimations ONU)" } }
      ],
      deep: [
        "Pendant la plus grande partie de la préhistoire, la population humaine se comptait en millions de personnes. Elle aurait atteint quelques centaines de millions au début de notre ère, avant de dépasser le milliard au début du XIXᵉ siècle, avec la révolution industrielle et les progrès agricoles et sanitaires.",
        "La France a connu une transition démographique précoce et originale : sa natalité a commencé à baisser dès la fin du XVIIIᵉ siècle, bien avant celle de ses voisins.",
        "Les projections démographiques reposent sur des hypothèses de fécondité, de mortalité et de migrations : plus on regarde loin, plus l’incertitude est grande. Les chiffres pour la fin du siècle sont donc donnés avec une large fourchette."
      ],
      wiki: "Population mondiale"
    },
    {
      id: "fuseaux", th: "geo", t: "Quelle heure est-il ailleurs ?",
      hook: "Quand il est midi à Paris en hiver, il est 6 h du matin à New York et 20 h à Tokyo. Le découpage du monde en fuseaux horaires est une invention récente.",
      cover: { k: "svg", s: zones() },
      s: [
        { h: "Avant : chaque ville son heure", x: "Jusqu’au XIXᵉ siècle, chaque ville vivait à l’heure solaire locale : midi, c’était quand le Soleil était au plus haut. Entre Brest et Strasbourg, il y avait ainsi près de 50 minutes d’écart. Le chemin de fer a rendu ce système ingérable.", v: { k: "stat", v: "≈ 50 min", l: "d’écart d’heure solaire entre Brest et Strasbourg" } },
        { h: "24 fuseaux de 15°", x: "La Terre tourne de 360° en 24 heures, soit **15° par heure**. En **1884**, la conférence de Washington adopte le méridien de Greenwich comme référence. Le monde est découpé en 24 fuseaux d’une heure… en théorie.", v: { k: "formula", f: "360° ÷ 24 h = 15°", leg: [["360°", "un tour complet de la Terre"], ["24 h", "durée d’une rotation (environ)"], ["15°", "largeur théorique d’un fuseau horaire"]] } },
        { h: "Des frontières très politiques", x: "En pratique, les fuseaux suivent les frontières. La **Chine**, large d’environ cinq fuseaux théoriques, vit tout entière à l’heure de Pékin. L’Inde a choisi un décalage d’une demi-heure, le Népal d’un quart d’heure.", v: { k: "table", head: ["Pays", "Heure officielle"], rows: [["Chine", "UTC+8 pour tout le pays"], ["Inde", "UTC+5:30"], ["Népal", "UTC+5:45"], ["France métropolitaine", "UTC+1 (UTC+2 en été)"]] } },
        { h: "Le record de la France", x: "Grâce à ses territoires d’outre-mer, la France est le pays qui compte le plus de fuseaux horaires : **12**, de la Polynésie française (UTC−10) à Wallis-et-Futuna (UTC+12), et même 13 en comptant la Terre Adélie, en Antarctique.", v: { k: "stat", v: "12", l: "fuseaux horaires pour la France, record du monde" } }
      ],
      deep: [
        "L’heure légale en France a d’abord été l’heure de Paris (1891), puis l’heure de Greenwich à partir de 1911. En 1940, l’occupant allemand imposa l’heure de Berlin ; ce décalage fut conservé après la guerre. C’est pourquoi la France métropolitaine, située presque entièrement dans le fuseau de Greenwich, vit à l’heure de l’Europe centrale.",
        "La ligne de changement de date, à peu près à l’opposé de Greenwich dans le Pacifique, sépare deux jours du calendrier. Fin 2011, les Samoa ont sauté le 30 décembre pour passer de l’autre côté de cette ligne et se caler sur leurs partenaires commerciaux, l’Australie et la Nouvelle-Zélande.",
        "Le changement d’heure été-hiver est appliqué en France depuis 1976. En 2019, le Parlement européen a voté pour sa suppression, mais la mesure n’a pas abouti faute d’accord entre les États."
      ],
      wiki: "Fuseau horaire"
    },

    /* =============== ÉCONOMIE =============== */
    {
      id: "offre-demande", th: "eco", t: "L’offre et la demande",
      hook: "Pourquoi le prix du café s’envole après une gelée au Brésil ? Deux courbes suffisent à l’expliquer.",
      cover: { k: "plot", yl: "prix", xl: "quantité", lines: [{ p: [[1, 9], [9, 1]], c: "a", n: "demande", lp: [8.4, 2.2] }, { p: [[1, 1], [9, 9]], c: "k", n: "offre", lp: [8.6, 9.3], la: "end" }], dots: [{ x: 5, y: 5, n: "équilibre", l: [5.5, 4.2] }] },
      s: [
        { h: "La demande descend", x: "Plus un produit est cher, moins on en achète en général : la courbe de **demande** descend. À l’inverse, quand le prix baisse, de nouveaux acheteurs apparaissent et chacun en achète davantage.", v: { k: "plot", yl: "prix", xl: "quantité", lines: [{ p: [[1, 9], [9, 1]], c: "a", n: "demande", lp: [7.6, 1.6] }], dots: [{ x: 3, y: 7, n: "cher : peu acheté" }, { x: 7, y: 3, n: "bon marché : beaucoup acheté", l: [6.6, 1.7], la: "end" }] } },
        { h: "L’offre monte", x: "Pour les producteurs, c’est l’inverse : plus le prix est élevé, plus il est rentable de produire et de vendre. La courbe d’**offre** monte. Le prix d’équilibre est celui où quantités offertes et demandées se rejoignent.", v: { k: "plot", yl: "prix", xl: "quantité", lines: [{ p: [[1, 1], [9, 9]], c: "k", n: "offre", lp: [8.6, 9.3], la: "end" }], dots: [{ x: 3, y: 3, n: "prix bas : peu produit", l: [3.4, 2.2] }, { x: 7, y: 7, n: "prix élevé : beaucoup produit", l: [6.6, 7.8], la: "end" }] } },
        { h: "Un choc sur l’offre", x: "Une gelée détruit une partie des caféiers : à chaque prix, il y a moins de café à vendre. La courbe d’offre se déplace vers la gauche, et le nouvel équilibre se fait à un **prix plus élevé**, pour une quantité plus faible.", v: { k: "plot", yl: "prix", xl: "quantité", lines: [{ p: [[1, 9], [9, 1]], c: "a", n: "demande", lp: [8.4, 2.2] }, { p: [[1, 1], [9, 9]], c: "m", n: "offre avant", lp: [9.6, 7.6], la: "end" }, { p: [[0.2, 2.2], [7, 9]], c: "d", n: "offre après la gelée", lp: [4.4, 9.5], la: "end" }], dots: [{ x: 5, y: 5, n: "avant", l: [5.4, 4.6] }, { x: 4, y: 6, n: "après", l: [2.2, 6.4] }] } },
        { h: "Les limites du modèle", x: "Ce modèle suppose de nombreux acheteurs et vendeurs, des produits identiques et une information parfaite. Monopoles, publicité, prix réglementés ou spéculation compliquent le tableau… mais l’intuition de base reste un outil précieux.", v: { k: "compare", a: { t: "Le modèle suppose", i: ["Beaucoup d’acheteurs et de vendeurs", "Des produits identiques", "Une information parfaite"] }, b: { t: "Le monde réel", i: ["Monopoles et ententes", "Marques et publicité", "Prix réglementés, spéculation"] } } }
      ],
      deep: [
        "Le célèbre graphique en croix a été popularisé par l’économiste britannique Alfred Marshall dans ses *Principes d’économie* (1890). On parle parfois des « ciseaux de Marshall » : comme les deux lames d’une paire de ciseaux, l’offre et la demande déterminent ensemble le prix.",
        "La sensibilité de la demande au prix s’appelle l’élasticité. Pour le pain, l’essence ou les médicaments, la demande varie peu même si le prix augmente fortement : elle est peu élastique. C’est pourquoi une petite baisse de l’offre peut y provoquer une forte hausse des prix.",
        "Quand un prix maximum est imposé en dessous de l’équilibre, le modèle prévoit une pénurie : la demande dépasse l’offre. Les effets réels de ce type de politique, comme l’encadrement des loyers, font l’objet de nombreux débats entre économistes."
      ],
      wiki: "Offre et demande"
    },
    {
      id: "inflation", th: "eco", t: "L’inflation",
      hook: "Avec 100 € en 2020, tu achetais plus de choses qu’avec 100 € aujourd’hui. Ce grignotage silencieux de la valeur de l’argent, c’est l’inflation.",
      cover: { k: "bar", items: [["2019", 1.1], ["2020", 0.5], ["2021", 1.6], ["2022", 5.2], ["2023", 4.9], ["2024", 2.0]], unit: " %", hl: 3, cap: "Inflation annuelle moyenne en France (INSEE, indice des prix à la consommation)" },
      s: [
        { h: "Une hausse générale des prix", x: "L’inflation, ce n’est pas un produit qui augmente : c’est la **hausse générale et durable** des prix. En France, l’INSEE la mesure en suivant chaque mois le prix d’un panier de biens et services représentatif de ce qu’achètent les ménages.", v: { k: "flow", steps: ["Un panier de consommation représentatif", "Les prix sont relevés chaque mois", "Indice des prix à la consommation", "Sa variation sur un an = l’inflation"] } },
        { h: "D’où vient-elle ?", x: "Trois grandes causes : une **demande** qui progresse plus vite que la production, des **coûts** qui augmentent (énergie, matières premières, salaires), et une **création monétaire** trop abondante. En 2022, la flambée de l’énergie a joué un rôle majeur.", v: { k: "table", head: ["Type", "Mécanisme"], rows: [["Par la demande", "on veut acheter plus que ce qui est produit"], ["Par les coûts", "les entreprises répercutent leurs hausses de coûts"], ["Monétaire", "trop de monnaie pour la même quantité de biens"]] } },
        { h: "Pourquoi viser 2 % ?", x: "La Banque centrale européenne vise une inflation de **2 %** à moyen terme. Trop d’inflation ronge l’épargne et brouille les décisions ; une baisse générale des prix (déflation) pousse à reporter ses achats et peut enfoncer l’économie dans la crise.", v: { k: "compare", a: { t: "Trop d’inflation", i: ["L’épargne fond", "Les salaires courent derrière les prix"] }, b: { t: "Déflation", i: ["Les achats sont reportés", "Les dettes pèsent plus lourd"] } } },
        { h: "La règle de 72", x: "Pour savoir en combien d’années les prix doublent, divise 72 par le taux d’inflation. À 2 % par an, les prix doublent en environ **36 ans** ; à 6 %, en seulement 12 ans.", v: { k: "formula", f: "72 ÷ 2 = 36 ans", leg: [["72", "le nombre magique de la règle"], ["2", "l’inflation annuelle, en %"], ["36 ans", "le temps pour que les prix doublent"]] } }
      ],
      deep: [
        "Les épisodes d’hyperinflation sont spectaculaires : en Allemagne en 1923, les prix doublaient en quelques jours, et une miche de pain finit par coûter des centaines de milliards de marks. Au Zimbabwe, en 2008, l’inflation mensuelle a dépassé les dizaines de milliards de pourcents.",
        "Pour combattre l’inflation, une banque centrale relève ses taux d’intérêt : le crédit devient plus cher, la demande ralentit, et la hausse des prix aussi. C’est ce qu’a fait la BCE à partir de juillet 2022.",
        "L’inflation ressentie peut différer de l’inflation mesurée : selon ce qu’on achète (carburant, loyer, alimentation), la hausse de son propre panier peut être bien supérieure ou inférieure à la moyenne."
      ],
      wiki: "Inflation"
    },
    {
      id: "interets-composes", th: "eco", t: "Les intérêts composés",
      hook: "On prête à Einstein l’idée que ce serait « la force la plus puissante de l’univers » (il ne l’a sans doute jamais dit). Mais les intérêts composés méritent leur réputation.",
      cover: { k: "line", x: [0, 10, 20, 30, 40], ys: [{ n: "intérêts composés", v: [1000, 1629, 2653, 4322, 7040] }, { n: "intérêts simples", v: [1000, 1500, 2000, 2500, 3000], c: "m" }], unit: " €", cap: "1 000 € placés à 5 % par an, au fil des années" },
      s: [
        { h: "Des intérêts sur les intérêts", x: "Avec des intérêts simples, tu gagnes chaque année 5 % de ta mise de départ. Avec des intérêts **composés**, les intérêts gagnés s’ajoutent au capital et rapportent à leur tour. La croissance devient **exponentielle**.", v: { k: "table", head: ["Année", "Capital au début", "Intérêts à 5 %", "Capital à la fin"], rows: [["1", "1 000 €", "50 €", "1 050 €"], ["2", "1 050 €", "52,50 €", "1 102,50 €"], ["3", "1 102,50 €", "55,13 €", "1 157,63 €"]] } },
        { h: "Le temps fait le travail", x: "1 000 € placés à 5 % deviennent environ **1 630 €** après 10 ans, mais **7 040 €** après 40 ans. Les dernières années rapportent bien plus que les premières : c’est pourquoi commencer tôt compte autant.", v: { k: "bar", items: [["Après 10 ans", 1629], ["Après 20 ans", 2653], ["Après 30 ans", 4322], ["Après 40 ans", 7040]], unit: " €", hl: 3 } },
        { h: "Le revers : les dettes", x: "La mécanique fonctionne aussi contre toi. Une dette non remboursée à 20 % par an, comme avec certains crédits renouvelables, double en moins de 4 ans. Les intérêts composés sont un allié pour l’épargne, un ennemi pour les dettes.", v: { k: "stat", v: "< 4 ans", l: "pour qu’une dette à 20 % par an double si on ne la rembourse pas" } },
        { h: "Penser exponentiel", x: "Notre cerveau raisonne mal avec les exponentielles. La légende de l’échiquier l’illustre : 1 grain de riz sur la première case, 2 sur la deuxième, 4 sur la troisième… La 64ᵉ case en contiendrait plus de 9 milliards de milliards.", v: { k: "line", x: [1, 8, 16, 24, 32, 40, 48, 56, 64], y: [1, 128, 32768, 8388608, 2147483648, 549755813888, 140737488355328, 36028797018963968, 9223372036854775808], log: true, unit: " grains", cap: "Grains de riz sur la case n de l’échiquier (échelle logarithmique)" } }
      ],
      deep: [
        "La formule est simple : capital final = capital initial × (1 + taux)ⁿ, où n est le nombre d’années. Avec la règle de 72, on estime vite le temps de doublement : à 5 %, environ 72 ÷ 5 ≈ 14 ans.",
        "Attention à l’inflation : un placement à 5 % avec 3 % d’inflation ne fait gagner qu’environ 2 % de pouvoir d’achat par an. C’est le rendement « réel », par opposition au rendement « nominal ».",
        "Un placement plus rémunérateur est en général plus risqué, et les rendements passés ne garantissent pas les rendements futurs. Il ne s’agit pas d’un conseil financier, mais d’un mécanisme mathématique à connaître."
      ],
      wiki: "Intérêts composés"
    },
    {
      id: "avantage-comparatif", th: "eco", t: "Pourquoi échanger quand on sait tout faire ?",
      hook: "Même si un pays est meilleur qu’un autre en tout, les deux ont intérêt à commercer. C’est l’une des idées les plus contre-intuitives de l’économie.",
      cover: { k: "table", head: ["Heures de travail pour…", "1 unité de vin", "1 unité de drap"], rows: [["Portugal", "80 h", "90 h"], ["Angleterre", "120 h", "100 h"]], cap: "L’exemple de David Ricardo (1817)" },
      s: [
        { h: "L’exemple de Ricardo", x: "En **1817**, David Ricardo imagine deux pays. Le Portugal produit le vin et le drap avec moins de travail que l’Angleterre : il a un **avantage absolu** dans les deux. Doit-il pour autant tout produire lui-même ?", v: { k: "wimg", t: "David Ricardo" } },
        { h: "Le coût d’opportunité", x: "Au Portugal, produire une unité de drap « coûte » 90/80 ≈ 1,13 unité de vin non produite ; en Angleterre, seulement 100/120 ≈ 0,83. L’Angleterre est **relativement** meilleure en drap, le Portugal en vin : chacun a un avantage comparatif.", v: { k: "compare", a: { t: "Portugal", i: ["1 drap = 1,13 vin sacrifié", "Avantage comparatif : le vin"] }, b: { t: "Angleterre", i: ["1 drap = 0,83 vin sacrifié", "Avantage comparatif : le drap"] } } },
        { h: "Tout le monde y gagne", x: "Si le Portugal se spécialise dans le vin et l’Angleterre dans le drap, puis qu’ils échangent, la production totale augmente avec le même travail : les 170 heures portugaises donnent 2,125 unités de vin, les 220 heures anglaises 2,2 unités de drap.", v: { k: "table", head: ["Production des deux pays", "Vin", "Drap"], rows: [["Sans spécialisation", "2", "2"], ["Avec spécialisation", "2,125", "2,2"]], hl: [[2, 1], [2, 2]], cap: "À quantité de travail égale" } },
        { h: "Des gagnants et des perdants", x: "L’argument montre un gain global, pas un gain pour chacun. Dans la réalité, l’ouverture au commerce peut faire disparaître des emplois dans les secteurs concurrencés, même si d’autres en profitent. D’où les débats sur le libre-échange.", v: { k: "compare", a: { t: "Arguments pour", i: ["Prix plus bas", "Spécialisation efficace", "Plus de choix de produits"] }, b: { t: "Arguments des critiques", i: ["Emplois détruits localement", "Dépendance stratégique", "Normes sociales et environnementales"] } } }
      ],
      deep: [
        "L’idée apparaît dans les *Principes de l’économie politique et de l’impôt* de David Ricardo (1817). Robert Torrens l’avait formulée peu avant, mais c’est l’exemple de Ricardo qui est passé à la postérité.",
        "Le principe vaut aussi entre personnes : même si une cheffe d’entreprise tape plus vite que son assistant, elle a intérêt à lui confier la saisie pour se consacrer à ce où son avantage est le plus grand.",
        "Le modèle simplifie beaucoup : il ignore les coûts de transport, suppose que les travailleurs passent sans difficulté d’un secteur à l’autre et ne dit rien de la répartition des gains. Les théories plus récentes du commerce international tiennent compte des économies d’échelle et de la géographie."
      ],
      wiki: "Avantage comparatif"
    },
    {
      id: "communs", th: "eco", t: "La tragédie des communs",
      hook: "Un pâturage ouvert à tous finit souvent surexploité, même si chacun sait que c’est une mauvaise idée. Fatalité ? Pas forcément.",
      cover: { k: "cycle", steps: ["Une ressource libre d’accès", "Chacun a intérêt à prélever plus", "La ressource s’épuise", "Tout le monde y perd"], c: "Tragédie des communs" },
      s: [
        { h: "L’article de Hardin", x: "En **1968**, l’écologue Garrett Hardin publie « The Tragedy of the Commons ». Son exemple : sur un pré commun, chaque éleveur gagne à ajouter une vache, car le coût du surpâturage est partagé entre tous. Résultat : le pré est ruiné.", v: { k: "table", head: ["Pour un éleveur", "Effet"], rows: [["Une vache de plus", "tout le bénéfice est pour lui"], ["L’herbe consommée", "le coût est partagé entre tous"]] } },
        { h: "Partout autour de nous", x: "La surpêche, la pollution de l’air, l’épuisement des nappes phréatiques ou le changement climatique suivent cette logique : chacun profite de l’usage, mais les dégâts sont collectifs.", v: { k: "wimg", t: "Surpêche" } },
        { h: "Elinor Ostrom, prix Nobel 2009", x: "Elinor Ostrom a étudié des centaines de communautés (alpages en Suisse, irrigation au Népal, pêcheries…) qui gèrent durablement des ressources communes depuis des générations, sans privatisation ni contrôle de l’État, grâce à des règles collectives.", v: { k: "wimg", t: "Elinor Ostrom" } },
        { h: "Ce qui fait réussir un commun", x: "Ostrom identifie des principes : des limites claires, des règles adaptées au lieu et décidées par les usagers, une surveillance mutuelle, des sanctions graduées et des moyens simples de régler les conflits.", v: { k: "table", head: ["Principe", "Exemple"], rows: [["Limites claires", "qui a le droit de pêcher ici ?"], ["Règles des usagers", "quotas fixés en assemblée"], ["Surveillance", "les pêcheurs se contrôlent entre eux"], ["Sanctions graduées", "avertissement, amende, exclusion"]] } }
      ],
      deep: [
        "Hardin en concluait qu’il fallait soit privatiser les ressources, soit les confier à l’État. Ostrom a montré qu’une troisième voie existe : la gestion collective par les usagers eux-mêmes, à condition que certaines règles soient réunies.",
        "Ses huit principes, publiés dans *Governing the Commons* (1990), servent aujourd’hui bien au-delà de l’économie : gestion de l’eau et des forêts, mais aussi logiciels libres ou encyclopédies collaboratives comme Wikipédia.",
        "Le climat est le commun le plus difficile à gérer : il concerne toute l’humanité, ses effets sont décalés dans le temps et inégalement répartis. Les accords internationaux, comme l’accord de Paris (2015), tentent d’y appliquer une logique de coopération."
      ],
      wiki: "Tragédie des biens communs"
    },

    /* =============== POLITIQUE & SOCIÉTÉ =============== */
    {
      id: "separation-pouvoirs", th: "societe", t: "La séparation des pouvoirs",
      hook: "« Pour qu’on ne puisse abuser du pouvoir, il faut que, par la disposition des choses, le pouvoir arrête le pouvoir. » Montesquieu, 1748.",
      cover: { k: "cycle", steps: ["Législatif : vote les lois", "Exécutif : applique les lois", "Judiciaire : juge selon les lois"], c: "Le pouvoir arrête le pouvoir" },
      s: [
        { h: "Trois pouvoirs, trois mains", x: "Montesquieu distingue le pouvoir de faire les lois (**législatif**), celui de les exécuter (**exécutif**) et celui de juger (**judiciaire**). Réunis dans les mêmes mains, ils mènent au despotisme.", v: { k: "table", head: ["Pouvoir", "Rôle", "En France"], rows: [["Législatif", "voter les lois, contrôler le gouvernement", "Parlement : Assemblée nationale et Sénat"], ["Exécutif", "appliquer les lois, conduire la politique", "Président, Premier ministre, gouvernement"], ["Judiciaire", "juger les litiges et les infractions", "Tribunaux et cours"]] } },
        { h: "Une idée qui a voyagé", x: "Montesquieu s’inspire de la monarchie anglaise qu’il a observée. Son idée influence la Constitution des États-Unis (1787) et la Déclaration de 1789, dont l’article 16 affirme : « Toute société dans laquelle la garantie des droits n’est pas assurée, ni la séparation des pouvoirs déterminée, n’a point de Constitution. »", v: { k: "wimg", t: "Montesquieu" } },
        { h: "Stricte ou souple", x: "Aux États-Unis, la séparation est **stricte** : le président ne peut pas dissoudre le Congrès, qui ne peut pas renverser le président (hors destitution). En France, elle est plus **souple** : l’Assemblée peut renverser le gouvernement, et le président dissoudre l’Assemblée.", v: { k: "compare", a: { t: "États-Unis (régime présidentiel)", i: ["Pas de dissolution", "Pas de motion de censure", "Veto du président"] }, b: { t: "France (Vᵉ République)", i: ["Dissolution possible", "Motion de censure", "Gouvernement responsable devant l’Assemblée"] } } },
        { h: "D’autres garde-fous", x: "Aujourd’hui, on ajoute souvent d’autres contre-pouvoirs : une cour qui vérifie que les lois respectent la Constitution (en France, le Conseil constitutionnel), une presse libre, des élections régulières et des autorités indépendantes.", v: { k: "cycle", hub: true, steps: ["Cour constitutionnelle", "Presse libre", "Élections régulières", "Autorités indépendantes"], c: "Contre-pouvoirs" } }
      ],
      deep: [
        "Montesquieu (1689-1755) expose cette théorie dans *De l’esprit des lois* (1748), au livre XI, dans le chapitre consacré à la constitution d’Angleterre. L’ouvrage est mis à l’Index par l’Église catholique en 1751.",
        "John Locke avait déjà distingué, en 1690, un pouvoir législatif et un pouvoir exécutif dans son *Second Traité du gouvernement civil*. L’originalité de Montesquieu tient à l’idée d’équilibre : les pouvoirs doivent pouvoir s’arrêter mutuellement.",
        "En pratique, la frontière entre les pouvoirs est souvent discutée : en France, une grande partie des lois votées par le Parlement provient de projets du gouvernement, et l’indépendance de la justice fait régulièrement débat."
      ],
      wiki: "Séparation des pouvoirs"
    },
    {
      id: "dilemme-prisonnier", th: "societe", t: "Le dilemme du prisonnier",
      hook: "Deux complices, deux cellules, un choix : se taire ou dénoncer l’autre. Ce petit jeu explique pourquoi la coopération est si difficile… et comment elle émerge quand même.",
      cover: { k: "table", head: ["", "B se tait", "B dénonce"], rows: [["A se tait", "1 an / 1 an", "10 ans / libre"], ["A dénonce", "libre / 10 ans", "5 ans / 5 ans"]], hl: [[2, 2]], cap: "Peine de A / peine de B" },
      s: [
        { h: "Le raisonnement de chacun", x: "Mets-toi à la place de A. Si B se tait, dénoncer te libère. Si B dénonce, dénoncer t’évite 10 ans. Dans les deux cas, **dénoncer est plus avantageux**… et B fait exactement le même calcul.", v: { k: "flow", steps: ["Si B se tait : dénoncer → libre, au lieu d’1 an", "Si B dénonce : dénoncer → 5 ans, au lieu de 10", "Donc A dénonce, et B aussi", "Résultat : 5 ans chacun"] } },
        { h: "Le paradoxe", x: "Les deux dénoncent et prennent 5 ans, alors qu’en se taisant ils n’auraient eu qu’un an chacun. Des choix individuellement rationnels mènent à un résultat collectivement mauvais : un **équilibre de Nash** qui n’est pas optimal.", v: { k: "compare", a: { t: "Intérêt individuel", i: ["Dénoncer, quoi que fasse l’autre"] }, b: { t: "Intérêt collectif", i: ["Se taire tous les deux : 1 an chacun"] } } },
        { h: "Quand le jeu se répète", x: "En 1980, le politologue Robert Axelrod organise un tournoi entre programmes informatiques qui jouent des centaines de parties. Le vainqueur est le plus simple : **donnant-donnant**. Coopérer d’abord, puis imiter le dernier coup de l’adversaire.", v: { k: "flow", steps: ["Premier coup : coopérer", "Ensuite : copier le dernier coup de l’autre", "Trahi ? Riposter une fois", "L’autre coopère à nouveau ? Pardonner"] } },
        { h: "Partout dans la vie réelle", x: "Course aux armements, accords sur le climat, pêche, guerre des prix entre entreprises : beaucoup de situations ont la structure du dilemme du prisonnier. La confiance, la réputation et les règles communes aident à en sortir.", v: { k: "table", head: ["Situation", "« Dénoncer », c’est…"], rows: [["Course aux armements", "s’armer davantage"], ["Climat", "continuer à polluer"], ["Pêche", "dépasser son quota"], ["Guerre des prix", "baisser ses prix"]] } }
      ],
      deep: [
        "Le jeu a été formalisé en 1950 par Merrill Flood et Melvin Dresher, chercheurs à la RAND Corporation, puis baptisé « dilemme du prisonnier » par le mathématicien Albert Tucker, qui l’a présenté avec cette histoire de prisonniers.",
        "L’équilibre de Nash, du nom du mathématicien John Nash (prix Nobel d’économie 1994), est une situation où aucun joueur n’a intérêt à changer seul de stratégie. Le dilemme du prisonnier montre qu’un équilibre de Nash n’est pas forcément la meilleure situation pour tous.",
        "Dans *The Evolution of Cooperation* (1984), Axelrod résume les qualités de donnant-donnant : être bienveillant (ne jamais trahir le premier), réactif (riposter), indulgent (pardonner) et clair (facile à comprendre pour l’autre)."
      ],
      wiki: "Dilemme du prisonnier"
    },
    {
      id: "condorcet", th: "societe", t: "Le paradoxe de Condorcet",
      hook: "Trois électeurs, trois candidats… et aucun gagnant possible. Au XVIIIᵉ siècle, Condorcet a découvert que la volonté de la majorité peut tourner en rond.",
      cover: { k: "cycle", steps: ["A bat B", "B bat C", "C bat A"], c: "Majorité qui tourne en rond" },
      s: [
        { h: "Trois électeurs", x: "Imagine trois électeurs qui classent trois candidats. Le premier préfère A, puis B, puis C. Le deuxième : B, C, A. Le troisième : C, A, B. Chaque candidat est premier une fois, deuxième une fois, troisième une fois.", v: { k: "table", head: ["Électeur", "1ᵉʳ choix", "2ᵉ choix", "3ᵉ choix"], rows: [["n° 1", "A", "B", "C"], ["n° 2", "B", "C", "A"], ["n° 3", "C", "A", "B"]] } },
        { h: "Des duels sans fin", x: "Comparons les candidats deux à deux. A bat B (électeurs 1 et 3). B bat C (électeurs 1 et 2). Mais C bat A (électeurs 2 et 3) ! La préférence collective n’est pas **transitive** : c’est le **paradoxe de Condorcet** (1785).", v: { k: "table", head: ["Duel", "Gagnant", "Grâce aux électeurs"], rows: [["A contre B", "A", "1 et 3"], ["B contre C", "B", "1 et 2"], ["C contre A", "C", "2 et 3"]], hl: [[1, 1], [2, 1], [3, 1]] } },
        { h: "Le théorème d’Arrow", x: "En **1951**, l’économiste Kenneth Arrow démontre qu’aucune règle de vote qui classe les candidats ne peut respecter à la fois une poignée de critères raisonnables d’équité, dès qu’il y a au moins trois candidats. Le système électoral parfait n’existe pas.", v: { k: "stat", v: "1951", l: "Kenneth Arrow démontre qu’aucun vote par classement n’est parfait (prix Nobel d’économie 1972)" } },
        { h: "La règle de vote compte", x: "Avec les mêmes électeurs, différentes règles peuvent désigner différents gagnants : scrutin à un ou deux tours, vote alternatif, jugement majoritaire, méthode de Condorcet… Choisir une règle de vote, c’est déjà faire un choix politique.", v: { k: "table", head: ["Règle", "Principe"], rows: [["Majoritaire à deux tours", "les deux premiers s’affrontent au second tour"], ["Vote alternatif", "on classe ; le dernier est éliminé tour après tour"], ["Méthode de Condorcet", "gagne celui qui remporte tous ses duels"], ["Jugement majoritaire", "on évalue chaque candidat ; la mention médiane décide"]] } }
      ],
      deep: [
        "Nicolas de Condorcet (1743-1794), mathématicien et philosophe des Lumières, expose ce paradoxe dans son *Essai sur l’application de l’analyse à la probabilité des décisions rendues à la pluralité des voix* (1785). Il s’opposait alors à la méthode de Borda, qui attribue des points selon le rang.",
        "Quand un candidat bat tous les autres en duel, on l’appelle « vainqueur de Condorcet ». Le scrutin majoritaire à deux tours peut l’éliminer dès le premier tour s’il est rarement placé en tête, même s’il est largement accepté.",
        "Le théorème d’Arrow ne concerne que les méthodes qui classent les candidats. Les méthodes par évaluation, comme le jugement majoritaire (proposé par Michel Balinski et Rida Laraki) ou le vote par approbation, échappent en partie à ses hypothèses, tout en ayant leurs propres limites."
      ],
      wiki: "Paradoxe de Condorcet"
    },

    /* =============== ARTS & LETTRES =============== */
    {
      id: "perspective", th: "arts", t: "L’invention de la perspective",
      hook: "Comment représenter un monde en trois dimensions sur une surface plate ? Au XVᵉ siècle, des artistes florentins ont trouvé une règle géométrique.",
      cover: { k: "svg", s: persp() },
      s: [
        { h: "L’expérience de Brunelleschi", x: "Vers **1415**, l’architecte Filippo Brunelleschi peint le baptistère de Florence sur un panneau percé d’un trou. Vu à travers ce trou, dans un miroir, le tableau se confond avec le vrai bâtiment : la **perspective linéaire** est née.", v: { k: "wimg", t: "Baptistère Saint-Jean de Florence" } },
        { h: "Le point de fuite", x: "Toutes les lignes parallèles qui s’éloignent semblent converger vers un **point de fuite**, sur la ligne d’horizon, à hauteur des yeux. Vers 1427, Masaccio l’applique avec rigueur dans *La Trinité*, à Florence : la chapelle peinte semble creuser le mur.", v: { k: "wimg", t: "La Trinité (Masaccio)" } },
        { h: "Alberti écrit la règle", x: "En **1435**, Leon Battista Alberti publie *De pictura*, premier traité théorique de la perspective. Il compare le tableau à une **fenêtre ouverte** sur le monde. La méthode se répand dans toute l’Europe.", v: { k: "timeline", ev: [["≈ 1415", "Expérience de Brunelleschi"], ["≈ 1427", "*La Trinité* de Masaccio"], ["1435", "*De pictura* d’Alberti"], ["1525", "Traité de Dürer sur la mesure"]] } },
        { h: "D’autres façons de voir", x: "La perspective linéaire n’est pas la seule solution. La **perspective atmosphérique** estompe et bleuit les lointains. Les arts chinois et japonais utilisaient d’autres conventions, et les cubistes l’ont volontairement brisée au XXᵉ siècle.", v: { k: "compare", a: { t: "Perspective linéaire", i: ["Géométrie, point de fuite", "Les tailles diminuent avec la distance"] }, b: { t: "Perspective atmosphérique", i: ["Les contrastes s’atténuent", "Les lointains bleuissent"] } } }
      ],
      deep: [
        "Les peintres de l’Antiquité et du Moyen Âge savaient suggérer la profondeur, mais sans système unifié : la taille des personnages dépendait souvent de leur importance plutôt que de leur distance. La perspective linéaire impose un point de vue unique, celui d’un spectateur immobile.",
        "La perspective repose sur une géométrie que les mathématiciens ont ensuite généralisée : la géométrie projective, développée notamment par Girard Desargues au XVIIᵉ siècle puis par Jean-Victor Poncelet au XIXᵉ.",
        "Les artistes utilisaient des dispositifs pour dessiner en perspective, comme le « portillon » d’Albrecht Dürer : un cadre quadrillé à travers lequel on observe le modèle pour reporter ses contours point par point."
      ],
      wiki: "Perspective (représentation)"
    },
    {
      id: "impressionnisme", th: "arts", t: "L’impressionnisme",
      hook: "En 1874, des peintres boudés par le Salon officiel exposent à leurs frais. Un critique se moque d’un tableau de Monet… et donne son nom au mouvement.",
      cover: { k: "wimg", t: "Impression, soleil levant", cap: "Claude Monet, Impression, soleil levant (1872)" },
      s: [
        { h: "Une exposition indépendante", x: "Le **15 avril 1874**, Monet, Renoir, Degas, Pissarro, Sisley, Berthe Morisot et d’autres exposent dans l’ancien atelier du photographe Nadar, à Paris. Le critique Louis Leroy intitule son article « L’exposition des impressionnistes », par moquerie.", v: { k: "timeline", ev: [["1863", "Salon des refusés"], ["1872", "Monet peint *Impression, soleil levant*"], ["1874", "Première exposition, chez Nadar"], ["1886", "Huitième et dernière exposition du groupe"]] } },
        { h: "Peindre la lumière", x: "Les impressionnistes peignent souvent en **plein air**, grâce aux tubes de peinture apparus dans les années 1840. Ils posent des touches rapides de couleurs vives pour saisir un instant : un reflet, une brume, une lumière qui change.", v: { k: "wimg", t: "Claude Monet" } },
        { h: "Les séries de Monet", x: "Monet pousse l’idée jusqu’au bout : il peint le même motif à différentes heures et saisons, comme les meules, la cathédrale de Rouen ou les nymphéas de son jardin de Giverny. Le vrai sujet devient la lumière elle-même.", v: { k: "wimg", t: "Les Nymphéas" } },
        { h: "Du scandale au musée", x: "Moqués à leurs débuts, les impressionnistes ouvrent la voie à la peinture moderne : postimpressionnistes (Cézanne, Van Gogh, Gauguin), puis fauves et abstraits. À Paris, le musée d’Orsay conserve la plus grande collection d’œuvres impressionnistes au monde.", v: { k: "flow", steps: ["Réalisme (Courbet)", "Impressionnisme (1874)", "Postimpressionnisme (Cézanne, Van Gogh)", "Fauvisme, cubisme, abstraction"] } }
      ],
      deep: [
        "Les impressionnistes profitent des nouvelles théories des couleurs, comme celles du chimiste Michel-Eugène Chevreul sur le contraste simultané (1839) : deux couleurs complémentaires placées côte à côte se renforcent l’une l’autre.",
        "Le chemin de fer leur permet de rejoindre facilement les bords de Seine, Argenteuil ou la côte normande, qui deviennent des motifs favoris. La gare Saint-Lazare, peinte par Monet en 1877, est elle-même un sujet moderne.",
        "Berthe Morisot et Mary Cassatt comptent parmi les figures majeures du groupe. Longtemps moins mises en avant que leurs collègues masculins, elles font aujourd’hui l’objet de grandes rétrospectives."
      ],
      wiki: "Impressionnisme"
    },
    {
      id: "nombre-or", th: "arts", t: "Le nombre d’or, entre maths et mythe",
      hook: "1,618… Ce nombre apparaît dans les tournesols, les pentagones et la suite de Fibonacci. Mais on lui prête aussi beaucoup de pouvoirs qu’il n’a pas.",
      cover: { k: "svg", s: golden(), cap: "Rectangle d’or : en retirant un carré, il reste un rectangle d’or plus petit" },
      s: [
        { h: "Une proportion particulière", x: "Coupe un segment en deux parties telles que le rapport du tout à la grande partie soit égal au rapport de la grande partie à la petite. Ce rapport vaut **φ = (1 + √5) / 2 ≈ 1,618**.", v: { k: "formula", f: "φ = (1 + √5) / 2 ≈ 1,618", leg: [["φ", "« phi », le nombre d’or"], ["φ²", "= φ + 1, une propriété unique"]] } },
        { h: "La suite de Fibonacci", x: "1, 1, 2, 3, 5, 8, 13, 21, 34… Chaque nombre est la somme des deux précédents. Le rapport entre deux termes successifs se rapproche de plus en plus de φ : 21/13 ≈ 1,615 ; 34/21 ≈ 1,619.", v: { k: "line", x: ["1/1", "2/1", "3/2", "5/3", "8/5", "13/8", "21/13", "34/21"], y: [1, 2, 1.5, 1.667, 1.6, 1.625, 1.615, 1.619], min: 0.8, max: 2.2, noend: true, ref: { y: 1.618, l: "φ ≈ 1,618" }, cap: "Rapport entre deux termes successifs de la suite" } },
        { h: "Dans les tournesols", x: "Les graines de tournesol et les écailles de pomme de pin forment des spirales en nombres de Fibonacci (souvent 34 et 55, ou 55 et 89). Cette disposition, liée à un angle de 137,5° (l’« angle d’or »), permet de serrer au mieux les graines.", v: { k: "phyllo", n: 280, cap: "Chaque graine tourne de 137,5° par rapport à la précédente" } },
        { h: "Les mythes du nombre d’or", x: "On affirme souvent que le Parthénon, la Joconde ou les pyramides suivent le nombre d’or. Les mesures ne le confirment pas vraiment : avec assez de traits, on trouve 1,6 partout. Certains artistes, comme Le Corbusier, l’ont en revanche utilisé volontairement.", v: { k: "compare", a: { t: "Souvent affirmé, peu prouvé", i: ["Le Parthénon", "La Joconde", "Les pyramides d’Égypte"] }, b: { t: "Utilisé volontairement", i: ["Le Corbusier (le Modulor)", "Salvador Dalí (*La Cène*, 1955)", "Certains typographes"] } } }
      ],
      deep: [
        "Euclide le définit vers 300 av. J.-C. comme le partage d’un segment « en extrême et moyenne raison ». L’expression « nombre d’or » ne s’impose qu’au XIXᵉ siècle, et la lettre φ est choisie au début du XXᵉ siècle, en hommage supposé au sculpteur grec Phidias.",
        "φ est le nombre « le plus irrationnel » : c’est celui qui est le plus mal approché par des fractions. C’est précisément pour cela que l’angle d’or évite que les graines s’alignent en rayons et laisse le moins d’espace perdu.",
        "Le livre de Luca Pacioli, *De divina proportione* (1509), illustré par Léonard de Vinci, a contribué à la réputation presque mystique du nombre d’or. Sa présence supposée dans le corps humain ou dans les œuvres d’art relève souvent de mesures approximatives."
      ],
      wiki: "Nombre d'or"
    },

    /* =============== PHILOSOPHIE & IDÉES =============== */
    {
      id: "caverne", th: "idees", t: "L’allégorie de la caverne",
      hook: "Des prisonniers enchaînés au fond d’une caverne ne voient que des ombres sur un mur, et les prennent pour la réalité. Que se passe-t-il si l’un d’eux sort ?",
      cover: { k: "svg", s: CAVERNE },
      s: [
        { h: "Le récit", x: "Dans *La République* (livre VII), **Platon** imagine des hommes enchaînés depuis l’enfance au fond d’une caverne, face à une paroi. Derrière eux, un feu projette les ombres d’objets que d’autres transportent. Pour eux, ces ombres sont le monde réel.", v: { k: "flow", steps: ["Un feu brûle derrière les prisonniers", "Des objets portés passent devant le feu", "Leurs ombres se projettent sur la paroi", "Les prisonniers prennent ces ombres pour la réalité"] } },
        { h: "La sortie", x: "Un prisonnier est libéré et forcé de sortir. D’abord ébloui, il souffre et voudrait retourner aux ombres. Puis ses yeux s’habituent : il voit les objets, leurs reflets, les choses elles-mêmes, et enfin le **Soleil**, source de toute lumière.", v: { k: "timeline", ev: [["Étape 1", "Enchaîné, il ne voit que des ombres"], ["Étape 2", "Détaché, il voit le feu et les objets"], ["Étape 3", "Dehors : les reflets, puis les choses réelles"], ["Étape 4", "Il contemple le Soleil"]] } },
        { h: "Ce que ça signifie", x: "La caverne représente le monde sensible, celui des apparences. La sortie, c’est l’éducation philosophique, qui mène vers les **Idées** : les vraies réalités, immuables, que seule la raison saisit. Le Soleil représente l’Idée du Bien.", v: { k: "compare", a: { t: "Dans la caverne", i: ["Les ombres", "L’opinion", "Le monde sensible"] }, b: { t: "Hors de la caverne", i: ["Les choses réelles", "La connaissance", "Le monde des Idées"] } } },
        { h: "Le retour", x: "Redescendu pour libérer les autres, l’ancien prisonnier, aveuglé par l’obscurité, se rend ridicule. Les prisonniers se moquent de lui et, dit Platon, ils tueraient celui qui voudrait les délivrer : une allusion à la mort de **Socrate**, en 399 av. J.-C.", v: { k: "wimg", t: "La Mort de Socrate" } }
      ],
      deep: [
        "Platon (vers 428-348 av. J.-C.) écrit ses œuvres sous forme de dialogues où Socrate, son maître, est presque toujours le personnage principal. Dans *La République*, l’allégorie suit deux autres images célèbres : la comparaison du Soleil et la ligne divisée.",
        "L’allégorie a inspiré d’innombrables œuvres, jusqu’au cinéma : des films comme *The Truman Show* (1998) ou *Matrix* (1999) reprennent l’idée d’un monde d’illusions dont le héros doit s’échapper.",
        "On peut la lire comme une réflexion sur l’éducation, sur la politique (le philosophe doit-il gouverner ?) ou sur la difficulté de remettre en question ses croyances. Certains l’appliquent aujourd’hui aux écrans et aux « bulles de filtres » des réseaux sociaux."
      ],
      wiki: "Allégorie de la caverne"
    },
    {
      id: "ockham", th: "idees", t: "Le rasoir d’Ockham",
      hook: "Entre deux explications qui marchent aussi bien, commence par la plus simple. Ce principe vieux de 700 ans guide encore les scientifiques.",
      cover: { k: "formula", f: "« Ne pas multiplier les entités sans nécessité »", leg: [] },
      s: [
        { h: "Guillaume d’Ockham", x: "Ce moine franciscain anglais du **XIVᵉ siècle** défendait l’idée qu’il ne faut pas supposer plus de choses que nécessaire pour expliquer un phénomène. La célèbre formule latine *entia non sunt multiplicanda praeter necessitatem* ne figure pourtant pas telle quelle dans ses écrits.", v: { k: "wimg", t: "Guillaume d'Ockham" } },
        { h: "Un outil, pas une loi", x: "Le rasoir ne dit pas que l’explication la plus simple est **vraie**. Il dit qu’à pouvoir explicatif égal, mieux vaut commencer par elle : elle est plus facile à tester et à réfuter. Si les faits l’exigent, on complique.", v: { k: "flow", steps: ["Plusieurs hypothèses expliquent les faits", "À efficacité égale : choisir la plus simple", "La tester", "Si elle échoue : passer à une plus complexe"] } },
        { h: "Un exemple célèbre", x: "Pour décrire le mouvement des planètes vu de la Terre, le système de Ptolémée empilait des cercles sur des cercles (les épicycles). Avec des orbites **elliptiques** autour du Soleil, Kepler a obtenu en 1609 un modèle à la fois plus simple et plus précis.", v: { k: "compare", a: { t: "Ptolémée (IIᵉ siècle)", i: ["La Terre au centre", "Des cercles sur des cercles"] }, b: { t: "Kepler (1609)", i: ["Le Soleil au foyer", "Une ellipse par planète"] } } },
        { h: "Ses limites", x: "La nature n’est pas obligée d’être simple : la relativité ou la mécanique quantique sont plus compliquées que la physique de Newton, mais elles décrivent mieux le réel. On prête à Einstein cette formule : « Tout devrait être rendu aussi simple que possible, mais pas plus simple. »", v: { k: "compare", a: { t: "Le rasoir aide à", i: ["Écarter les hypothèses gratuites", "Repérer les explications trop arrangeantes"] }, b: { t: "Il ne garantit pas", i: ["Que le monde soit simple", "Que la théorie simple soit vraie"] } } }
      ],
      deep: [
        "Guillaume d’Ockham (vers 1287-1347) était un philosophe et théologien. Convoqué à Avignon par le pape pour des soupçons d’hérésie, il s’enfuit en 1328 et finit sa vie à Munich, sous la protection de l’empereur Louis IV de Bavière.",
        "L’expression « rasoir d’Ockham » apparaît bien après lui, au XIXᵉ siècle : l’image est celle d’une lame qui « rase » les hypothèses superflues.",
        "En statistiques et en intelligence artificielle, une idée voisine sert à éviter le « surapprentissage » : un modèle trop complexe colle parfaitement aux données déjà vues mais prédit mal les nouvelles."
      ],
      wiki: "Rasoir d'Ockham"
    },
    {
      id: "biais", th: "idees", t: "Les biais cognitifs",
      hook: "Ton cerveau prend des raccourcis pour décider vite. La plupart du temps, ça marche. Parfois, ça te trompe… de façon prévisible.",
      cover: { k: "cycle", hub: true, steps: ["Biais de confirmation", "Effet d’ancrage", "Biais du survivant", "Biais de disponibilité"], c: "Raccourcis mentaux" },
      s: [
        { h: "Le biais de confirmation", x: "Nous cherchons, retenons et interprétons surtout les informations qui confirment ce que nous pensons déjà. Sur les réseaux sociaux, les algorithmes peuvent amplifier cet effet en nous montrant ce qui nous plaît.", v: { k: "cycle", steps: ["Je crois quelque chose", "Je remarque ce qui le confirme", "J’ignore ce qui le contredit", "Ma croyance se renforce"] } },
        { h: "L’effet d’ancrage", x: "En 1974, Tversky et Kahneman font tourner une roue truquée qui s’arrête sur 10 ou sur 65, puis demandent la part des pays africains à l’ONU. Réponse médiane : **25 %** après 10, **45 %** après 65. Un chiffre sans aucun rapport a influencé l’estimation.", v: { k: "bar", items: [["La roue s’arrête sur 10", 25], ["La roue s’arrête sur 65", 45]], unit: " %", cap: "Estimation médiane de la part des pays africains à l’ONU" } },
        { h: "Le biais du survivant", x: "Pendant la Seconde Guerre mondiale, on envisageait de blinder les avions là où ceux qui revenaient avaient le plus d’impacts. Le statisticien Abraham Wald fit remarquer l’inverse : il fallait protéger les zones intactes, car les avions touchés là ne revenaient pas.", v: { k: "svg", s: AVION } },
        { h: "Comment s’en protéger ?", x: "On ne supprime pas ses biais, mais on peut les limiter : chercher activement les arguments contraires, se demander ce qui manque dans les données, prendre son temps pour les décisions importantes et confronter son avis à celui des autres.", v: { k: "flow", steps: ["Chercher l’argument contraire", "Se demander : qu’est-ce que je ne vois pas ?", "Ralentir pour les décisions importantes", "Demander l’avis d’autres personnes"] } }
      ],
      deep: [
        "Le psychologue Daniel Kahneman a reçu en 2002 le prix Nobel d’économie pour ses travaux menés avec Amos Tversky (mort en 1996). Dans *Système 1 / Système 2*, il distingue une pensée rapide et intuitive d’une pensée lente et réfléchie, plus coûteuse mais plus fiable.",
        "L’effet Dunning-Kruger, selon lequel les moins compétents surestiment le plus leurs capacités (1999), est très populaire. Il est aujourd’hui discuté : une partie de l’effet pourrait venir d’un artefact statistique, même si la difficulté à évaluer sa propre compétence reste bien réelle.",
        "Les biais ne sont pas des défauts absurdes : ces raccourcis (heuristiques) permettent de décider vite avec peu d’informations, ce qui a souvent été utile. Ils deviennent problématiques dans des situations nouvelles, complexes ou statistiques."
      ],
      wiki: "Biais cognitif"
    },

    /* =============== TECHNIQUES =============== */
    {
      id: "internet", th: "tech", t: "Comment marche Internet",
      hook: "Quand tu envoies une photo, elle ne voyage pas d’un bloc : elle est découpée en milliers de petits paquets qui peuvent prendre chacun leur chemin.",
      cover: { k: "svg", s: RESEAU },
      s: [
        { h: "Des paquets", x: "Les données sont découpées en **paquets** de quelques centaines à quelques milliers d’octets. Chacun porte l’adresse de départ, celle d’arrivée et un numéro d’ordre. À l’arrivée, l’ordinateur les remet dans l’ordre et redemande ceux qui manquent.", v: { k: "flow", steps: ["Ta photo (plusieurs mégaoctets)", "Découpée en milliers de paquets", "Chaque paquet trouve sa route de routeur en routeur", "Réassemblage à l’arrivée"] } },
        { h: "TCP/IP, la langue commune", x: "En **1974**, Vinton Cerf et Robert Kahn décrivent le protocole TCP/IP, qui permet à des réseaux différents de communiquer : c’est l’« inter-réseau ». Le 1ᵉʳ janvier 1983, le réseau ARPANET adopte TCP/IP, une date souvent retenue comme la naissance d’Internet.", v: { k: "timeline", ev: [["1969", "ARPANET relie quatre centres de recherche américains"], ["1974", "Cerf et Kahn décrivent TCP/IP"], ["1983", "ARPANET passe à TCP/IP"], ["1989", "Tim Berners-Lee invente le Web au CERN"], ["1993", "Le Web est offert au domaine public"]] } },
        { h: "Internet n’est pas le Web", x: "Internet, c’est le réseau : les câbles, les routeurs et les protocoles. Le **Web**, inventé par Tim Berners-Lee en 1989, n’est qu’un service qui l’utilise, avec ses pages et ses liens. Les e-mails ou les jeux en ligne passent aussi par Internet, sans être le Web.", v: { k: "compare", a: { t: "Internet", i: ["Le réseau mondial", "Câbles, routeurs, protocoles", "Depuis les années 1970-1980"] }, b: { t: "Le Web", i: ["Un service qui utilise Internet", "Pages, liens, navigateurs", "Depuis 1989-1991"] } } },
        { h: "Sous les océans", x: "L’essentiel du trafic entre continents ne passe pas par satellite mais par **plusieurs centaines de câbles sous-marins** en fibre optique, posés au fond des océans. Les plus récents transportent des centaines de térabits par seconde.", v: { k: "wimg", t: "Câble sous-marin" } }
      ],
      deep: [
        "ARPANET, financé par l’agence de recherche du ministère américain de la Défense, relie le 29 octobre 1969 l’université de Californie à Los Angeles et l’institut de recherche de Stanford. Le premier message, « LOGIN », fait planter le système après les deux premières lettres.",
        "Le principe de la commutation de paquets a été imaginé indépendamment par Paul Baran aux États-Unis et Donald Davies au Royaume-Uni dans les années 1960. En France, le réseau CYCLADES de Louis Pouzin (1972-1973) a inspiré la conception de TCP/IP, notamment l’idée de datagrammes.",
        "Chaque appareil connecté a une adresse IP. L’ancienne version, IPv4, ne permet qu’environ 4,3 milliards d’adresses, bien trop peu aujourd’hui : la nouvelle version, IPv6, en offre un nombre astronomique (2¹²⁸)."
      ],
      wiki: "Internet"
    },
    {
      id: "moore", th: "tech", t: "La loi de Moore",
      hook: "Depuis 50 ans, le nombre de transistors sur une puce double environ tous les deux ans. Le téléphone dans ta poche calcule des millions de fois plus vite que l’ordinateur d’Apollo 11.",
      cover: { k: "line", x: [1971, 1978, 1993, 2000, 2010, 2020, 2023], y: [2300, 29000, 3100000, 42000000, 1170000000, 16000000000, 92000000000], log: true, notes: [[0, "Intel 4004", "r"], [2, "Pentium", "al"], [5, "Apple M1", "al"]], cap: "Nombre de transistors par puce (échelle logarithmique)" },
      s: [
        { h: "La prédiction de Gordon Moore", x: "En **1965**, Gordon Moore, futur cofondateur d’Intel, remarque que le nombre de composants sur une puce double chaque année. En 1975, il corrige : **tous les deux ans**. Cette « loi » tirée de l’observation s’est vérifiée pendant des décennies.", v: { k: "stat", v: "× 2", l: "tous les deux ans environ : le nombre de transistors par puce" } },
        { h: "Un transistor, c’est quoi ?", x: "C’est un minuscule interrupteur électronique, qui laisse passer ou bloque le courant : un 1 ou un 0. En combinant des milliards de transistors, on réalise tous les calculs d’un ordinateur. Leurs plus petits éléments ne mesurent que quelques nanomètres.", v: { k: "flow", steps: ["Transistor : un interrupteur (0 ou 1)", "Portes logiques (ET, OU, NON)", "Circuits de calcul", "Processeur : des milliards de transistors"] } },
        { h: "Pourquoi ça ralentit", x: "On approche des limites physiques : à l’échelle de quelques dizaines d’atomes, les électrons « fuient » par effet tunnel et la chaleur devient difficile à évacuer. Le rythme ralentit, et l’industrie mise sur l’empilement en 3D et les puces spécialisées.", v: { k: "compare", a: { t: "Ce qui freine", i: ["Fuites par effet tunnel", "Chaleur", "Usines à plus de 20 milliards de dollars"] }, b: { t: "Les pistes", i: ["Puces empilées en 3D", "Processeurs spécialisés (IA, graphisme)", "Nouveaux matériaux"] } } },
        { h: "Apollo dans ta poche", x: "L’ordinateur de guidage d’Apollo 11 (1969) disposait d’environ 4 Ko de mémoire vive et d’une horloge d’environ 1 MHz. Un smartphone récent a des gigaoctets de mémoire et une puce de plusieurs milliards de transistors.", v: { k: "table", head: ["", "Apollo 11 (1969)", "Smartphone récent"], rows: [["Mémoire vive", "≈ 4 Ko", "8 Go et plus"], ["Fréquence", "≈ 1 MHz", "plus de 3 GHz"], ["Électronique", "≈ 2 800 circuits intégrés simples", "une puce de plus de 15 milliards de transistors"]] } }
      ],
      deep: [
        "La loi de Moore n’est pas une loi physique mais une observation, devenue un objectif industriel : pendant des décennies, les fabricants ont organisé leurs feuilles de route pour la respecter.",
        "Les noms des procédés de fabrication (« 7 nm », « 3 nm ») ne correspondent plus, depuis les années 2010, à une taille réellement mesurable sur la puce : ce sont surtout des noms commerciaux désignant une génération de technologie.",
        "Le premier transistor a été inventé en 1947 aux laboratoires Bell par John Bardeen, Walter Brattain et William Shockley, prix Nobel de physique 1956. Il mesurait quelques centimètres."
      ],
      wiki: "Loi de Moore"
    }
  ];
})();
