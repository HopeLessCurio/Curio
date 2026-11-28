/* Curio — un fil infini de culture générale.
   Contenu : fiches intégrées (fiches.js) + articles de Wikipédia en français, découpés en planches.
   Tout est stocké sur l'appareil (localStorage). Aucune IA, aucun serveur à soi. */
{
'use strict';

/* ================= utilitaires ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ESC[c]);
const md = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>').replace(/\*([^*]+?)\*/g, '<em>$1</em>');
const pick = a => a[Math.floor(Math.random() * a.length)];
const r1 = n => Math.round(n * 10) / 10;
const fr = (n, d = 2) => Number(n).toLocaleString('fr-FR', { maximumFractionDigits: d });
const SUPS = { '-': '⁻', '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };
const sup = n => String(n).replace(/[-0-9]/g, c => SUPS[c]);
const ROMAN = [[1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']];
const roman = n => { let s = ''; for (const [v, r] of ROMAN) while (n >= v) { s += r; n -= v; } return s; };
function fmtN(n) {
  const a = Math.abs(n);
  if (a >= 1e12) { const e = Math.floor(Math.log10(a)); const m = n / 10 ** e; return (Math.abs(m - 1) < 1e-6 ? '' : fr(m, 1) + ' × ') + '10' + sup(e); }
  if (a >= 1e9) return fr(n / 1e9, 1) + ' Md';
  if (a >= 1e6) return fr(n / 1e6, 1) + ' M';
  return fr(n);
}
function niceTicks(lo, hi, n = 4) {
  const span = (hi - lo) || 1, raw = span / n, mag = 10 ** Math.floor(Math.log10(raw)), e = raw / mag;
  const step = (e >= 7.5 ? 10 : e >= 3.5 ? 5 : e >= 1.5 ? 2 : 1) * mag;
  const out = [];
  for (let x = Math.ceil(lo / step - 1e-9) * step; x <= hi + 1e-9; x += step) out.push(+x.toFixed(10));
  return out;
}
const isLight = u => /\.(png|svg|gif)(\/|$|\?)|\.svg\.png/i.test(u || '');
const fileKey = u => { if (!u) return ''; const p = u.split('/'); const i = p.indexOf('thumb'); return decodeURIComponent(i >= 0 ? (p[i + 3] || '') : p[p.length - 1]); };

const ICON = {
  heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7.1 4.5c2 0 3.4 1.1 4.9 2.9 1.5-1.8 2.9-2.9 4.9-2.9 3.5 0 5.7 3.4 4.4 6.8-1.8 4.6-9.3 9.2-9.3 9.2z"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6.5 3.5h11a1 1 0 0 1 1 1v16l-6.5-4.2-6.5 4.2v-16a1 1 0 0 1 1-1z"/></svg>',
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 6.6c-1.8-1.4-4.6-2.1-8-2.1v13c3.4 0 6.2.7 8 2.1 1.8-1.4 4.6-2.1 8-2.1v-13c-3.4 0-6.2.7-8 2.1zM12 6.6v13"/></svg>',
  share: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v11.5M7.5 8 12 3.5 16.5 8M5 12.5v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6"/></svg>',
  left: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  right: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  down: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
};

/* ================= thèmes ================= */
const THEMES = [
  { id: 'sciences', name: 'Sciences', color: '#82b4d8', portals: ['Physique', 'Chimie', 'Mathématiques', 'Astronomie', 'Astrophysique'], kw: /physique|chimie|math|astronom|optique|quantique|relativit|cosmolog|astrophys/i },
  { id: 'vivant', name: 'Vivant & Terre', color: '#97bb74', portals: ['Biologie', 'Écologie', 'Géologie', 'Médecine', 'Zoologie', 'Botanique', 'Paléontologie', 'Mammifères', 'Oiseaux', 'Insectes', 'Volcanologie', 'Biologie marine'], kw: /biolog|écolog|géolog|médec|zoolog|botan|paléont|mammif|oiseau|insecte|volcan|climat|évolution|génétique|anatomie|arbre|plante|poisson|reptile/i },
  { id: 'histoire', name: 'Histoire', color: '#d6a654', portals: ['Histoire', 'Antiquité', 'Moyen Âge', 'Époque moderne', 'Époque contemporaine', 'Préhistoire', 'Révolution française', 'Première Guerre mondiale', 'Seconde Guerre mondiale', 'Égypte antique', 'Rome antique', 'Grèce antique', 'Histoire militaire', 'Renaissance'], kw: /histoire|antiq|moyen âge|époque|préhist|guerre|révolution|empire|militaire|renaissance|archéolog|dynastie/i },
  { id: 'geo', name: 'Géographie', color: '#5fb8a7', portals: ['Géographie', 'Montagne', 'Monde maritime', 'Îles', 'Lacs et cours d\'eau', 'Afrique', 'Asie', 'Amérique du Sud', 'Océanie', 'Japon', 'Inde', 'Arctique', 'Antarctique'], kw: /géograph|montagne|maritime|île|océan|fleuve|lac|désert|cours d'eau|arctique|antarctique|afrique|asie|amérique|océanie|europe/i },
  { id: 'eco', name: 'Économie', color: '#df8158', portals: ['Économie', 'Finance', 'Entreprises', 'Commerce', 'Agriculture et agronomie', 'Numismatique', 'Industrie'], kw: /économ|financ|entreprise|commerce|agricult|agronom|monnaie|numismat|industri|banque/i },
  { id: 'societe', name: 'Politique & société', color: '#d16878', portals: ['Politique', 'Droit', 'Sociologie', 'Relations internationales', 'Union européenne', 'Démographie'], kw: /politi|droit|sociolog|relations internationales|union européenne|élection|démocrat|justice|démograph/i },
  { id: 'arts', name: 'Arts & lettres', color: '#bb96d8', portals: ['Peinture', 'Littérature', 'Musique classique', 'Architecture et urbanisme', 'Cinéma', 'Sculpture', 'Poésie', 'Opéra', 'Photographie', 'Arts', 'Théâtre'], kw: /peinture|littérat|musique|architect|cinéma|sculpt|poésie|opéra|photograph|arts|théâtre|roman|danse/i },
  { id: 'idees', name: 'Philosophie & idées', color: '#a5aed4', portals: ['Philosophie', 'Linguistique', 'Psychologie', 'Mythologie grecque', 'Religions et croyances', 'Logique', 'Langues'], kw: /philosoph|linguist|psycholog|mytholog|religion|logique|langue|éthique|croyance/i },
  { id: 'tech', name: 'Techniques', color: '#cb9c6c', portals: ['Informatique', 'Astronautique', 'Aéronautique', 'Technologies', 'Chemin de fer', 'Électricité et électronique', 'Énergie', 'Navigation maritime', 'Automobile'], kw: /informati|astronaut|aéronaut|technolog|chemin de fer|ferroviaire|électri|énergie|ingénier|automobile|navigation|robot|internet|télécom/i },
];
const TH = Object.fromEntries(THEMES.map(t => [t.id, t]));
const P2T = {}; THEMES.forEach(t => t.portals.forEach(p => { P2T[p] = t.id; }));
const KW_ORDER = ['sciences', 'vivant', 'tech', 'eco', 'societe', 'arts', 'idees', 'geo', 'histoire'].map(id => TH[id]);

/* ================= mémoire locale ================= */
const KEY = 'curio-v1';
const DEF = () => ({ w: Object.fromEntries(THEMES.map(t => [t.id, 1])), likes: {}, saved: {}, liked: [], seen: [], explore: 0.25, views: 0, onb: false });
let S;
try { S = Object.assign(DEF(), JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { S = DEF(); }
for (const t of THEMES) if (typeof S.w[t.id] !== 'number') S.w[t.id] = 1;
const seen = new Set(Array.isArray(S.seen) ? S.seen : []);
let saveT = 0;
function persist() {
  clearTimeout(saveT);
  saveT = setTimeout(() => {
    try { S.seen = [...seen].slice(-4000); localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { /* stockage plein ou indisponible : on continue sans */ }
  }, 300);
}

/* ================= algorithme ================= */
const W_MIN = 0.15, W_MAX = 15;
function bump(theme, d) {
  if (!TH[theme]) return;
  S.w[theme] = Math.min(W_MAX, Math.max(W_MIN, (S.w[theme] ?? 1) + d));
}
function bumpItem(item, d) {
  if (!item) return;
  bump(item.theme, d);
  (item.themes || []).forEach(t => { if (t !== item.theme) bump(t, d / 2); });
  persist();
}
const share = id => (S.w[id] ?? 1) ** 1.2;
let lastThemes = [];
function chooseTheme() {
  let id;
  if (Math.random() < S.explore) id = pick(THEMES).id;
  else {
    const tot = THEMES.reduce((a, t) => a + share(t.id), 0);
    let r = Math.random() * tot;
    id = THEMES[THEMES.length - 1].id;
    for (const t of THEMES) { r -= share(t.id); if (r <= 0) { id = t.id; break; } }
  }
  if (lastThemes.length >= 2 && lastThemes.every(x => x === id) && Math.random() < 0.7) id = pick(THEMES.filter(t => t.id !== id)).id;
  lastThemes = [...lastThemes, id].slice(-2);
  return id;
}

/* ================= Wikipédia ================= */
const WIKI = 'https://fr.wikipedia.org';
let OFFLINE = false;
async function api(params, ms = 9000) {
  const u = new URL(WIKI + '/w/api.php');
  Object.entries({ action: 'query', format: 'json', formatversion: 2, origin: '*', ...params }).forEach(([k, v]) => u.searchParams.set(k, v));
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), ms);
  try {
    const r = await fetch(u, { signal: ctl.signal });
    if (!r.ok) throw new Error('HTTP ' + r.status);
    const j = await r.json();
    if (j.error) throw new Error(j.error.info || 'API');
    return j;
  } finally { clearTimeout(tm); }
}
const pools = {}, inflight = new Set();
async function candidate(key, srsearch, minWords, sort = 'random') {
  let p = pools[key];
  if (!p || !p.length) {
    const j = await api({ list: 'search', srsearch, srsort: sort, srlimit: 30, srnamespace: 0, srprop: 'wordcount' });
    p = pools[key] = (j.query?.search || [])
      .filter(r => (r.wordcount || 0) >= minWords && !/^(Liste|Chronologie|Glossaire) /i.test(r.title) && !/homonymie/i.test(r.title))
      .map(r => ({ title: r.title, id: 'w:' + r.pageid }));
    if (sort !== 'random') p.sort(() => Math.random() - 0.5);
  }
  while (p.length) {
    const c = p.shift();
    if (!seen.has(c.id) && !inflight.has(c.id) && !F.ids.has(c.id)) return c;
  }
  return null;
}
async function wikiItem(forced) {
  let theme = forced || chooseTheme(), because = null, c = null;
  const liked = S.liked.filter(l => !forced || l.theme === forced);
  if (liked.length && Math.random() < 0.22) {
    const l = pick(liked.slice(-30));
    try { c = await candidate('m:' + l.title, 'morelike:' + l.title, 1200, 'relevance'); } catch (e) { c = null; }
    if (c) { because = l.title; theme = l.theme; }
  }
  for (let attempt = 0; !c && attempt < 3; attempt++) {
    const portal = pick(TH[theme].portals);
    const lab = attempt === 2 || Math.random() < 0.6;
    const q = `incategory:"Portail:${portal}/Articles liés"` + (lab ? ' incategory:Article_de_qualité|Bon_article' : '');
    c = await candidate(`p:${portal}:${lab}`, q, lab ? 500 : 2500);
  }
  if (!c) c = await candidate('q:all', 'incategory:Article_de_qualité|Bon_article', 500);
  if (!c) throw new Error('aucun article');
  inflight.add(c.id);
  try {
    const it = await fetchArticle(c.title, theme);
    it.because = because;
    if (forced && it.theme !== forced) { it.theme = forced; it.themes = [forced, ...it.themes.filter(t => t !== forced)].slice(0, 3); }
    return it;
  }
  finally { inflight.delete(c.id); }
}
function detectTheme(cats, q) {
  const sc = {};
  for (const c of cats) {
    const m = c.match(/^Catégorie:Portail:(.+?)\/(?:Articles liés|Pages liées)$/);
    if (!m) continue;
    const t = P2T[m[1]] || KW_ORDER.find(th => th.kw.test(m[1]))?.id;
    if (t) sc[t] = (sc[t] || 0) + 1;
  }
  const ids = Object.keys(sc).sort((a, b) => sc[b] - sc[a]);
  const theme = (q && sc[q]) ? q : (ids[0] || q || 'histoire');
  return { theme, themes: [theme, ...ids.filter(i => i !== theme)].slice(0, 3) };
}
async function mediaList(title) {
  const ctl = new AbortController(); const tm = setTimeout(() => ctl.abort(), 7000);
  try {
    const r = await fetch(`${WIKI}/api/rest_v1/page/media-list/${encodeURIComponent(title.replace(/ /g, '_'))}`, { signal: ctl.signal });
    if (!r.ok) return [];
    const j = await r.json();
    return (j.items || [])
      .filter(m => m.type === 'image' && m.showInGallery !== false && Array.isArray(m.srcset) && m.srcset.length)
      .map(m => {
        const s = m.srcset.find(x => x.scale === '1.5x') || m.srcset[m.srcset.length - 1];
        const src = s.src.startsWith('//') ? 'https:' + s.src : s.src;
        return { sec: m.section_id ?? 0, lead: !!m.leadImage, src, cap: clean(m.caption?.text || '').slice(0, 240) };
      });
  } catch (e) { return []; }
  finally { clearTimeout(tm); }
}
function stripTex(s) {
  let out = '', i = 0;
  while (i < s.length) {
    const k = s.indexOf('{\\displaystyle', i);
    if (k < 0) { out += s.slice(i); break; }
    out += s.slice(i, k);
    let d = 0, j = k;
    for (; j < s.length; j++) { if (s[j] === '{') d++; else if (s[j] === '}') { d--; if (d === 0) { j++; break; } } }
    i = j;
  }
  return out;
}
function clean(s) {
  return stripTex(String(s))
    .replace(/ | /g, ' ')
    .replace(/\[(?:réf\. (?:nécessaire|souhaitée)|Quand \?|Qui \?|Lesquels \?|Où \?|Par qui \?)\]/g, '')
    .replace(/\(\s*(?:Écouter|écouter)\s*\)/g, '')
    .replace(/\(\s*[,;]?\s*\)/g, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/ +([,.])/g, '$1')
    .trim();
}
function parseExtract(raw) {
  const doc = { lead: [], secs: [], min: 2 };
  let cur = null, idx = 0;
  for (const ln of stripTex(raw).split('\n')) {
    const m = ln.match(/^(={2,6})\s*(.+?)\s*\1\s*$/);
    if (m) { idx++; cur = { lvl: m[1].length, title: clean(m[2]), paras: [], idx }; doc.secs.push(cur); continue; }
    const t = clean(ln);
    if (t.length < 2) continue;
    (cur ? cur.paras : doc.lead).push(t);
  }
  if (doc.secs.length) doc.min = Math.min(...doc.secs.map(s => s.lvl));
  return doc;
}
const SKIP = /^(notes?|références|notes et références|sources|voir aussi|bibliographie|liens externes|annexes|articles connexes|galerie|filmographie|discographie|liens internes|webographie|lectures? complémentaires?|documentation|ouvrages|publications|œuvres principales)\b/i;
function protect(s) {
  return s.replace(/\bJ\.-C\./g, 'J§-C§')
    .replace(/\b(av|apr|env|cf|vol|chap|p|Mgr|St|Ste|Dr|M|MM|Mme|no)\.(?=\s)/g, '$1§')
    .replace(/\b([A-Z])\.(?=\s?[A-Z])/g, '$1§');
}
function sentences(text) {
  const p = protect(text);
  const out = p.match(/[^.!?…]+(?:[.!?…]+[»"”)]*|$)\s*/g) || [p];
  return out.map(s => s.replace(/§/g, '.').trim()).filter(Boolean);
}
function take(sents, from, max) {
  let out = '', i = from;
  while (i < sents.length) {
    const s = sents[i];
    if (out && out.length + 1 + s.length > max) break;
    if (!out && s.length > max) { const cut = s.lastIndexOf(' ', max - 1); out = s.slice(0, cut > 40 ? cut : max) + '…'; i++; break; }
    out = out ? out + ' ' + s : s; i++;
  }
  return { text: out, next: i };
}
function groupTop(doc) {
  const out = [];
  for (const s of doc.secs) {
    if (s.lvl === doc.min) out.push({ title: s.title, paras: [...s.paras], from: s.idx, to: s.idx });
    else if (out.length) { const g = out[out.length - 1]; g.paras.push(...s.paras); g.to = s.idx; }
  }
  return out;
}
async function fetchArticle(title, qTheme) {
  const [j, media] = await Promise.all([
    api({ prop: 'extracts|pageimages|categories|info', explaintext: 1, exsectionformat: 'wiki', piprop: 'thumbnail', pithumbsize: 1200, cllimit: 'max', inprop: 'url', redirects: 1, titles: title }),
    mediaList(title),
  ]);
  const p = j.query?.pages?.[0];
  if (!p || p.missing || !p.extract) throw new Error('article introuvable');
  const cats = (p.categories || []).map(c => c.title);
  const { theme, themes } = detectTheme(cats, qTheme);
  const label = cats.includes('Catégorie:Article de qualité') ? 'Article de qualité' : cats.includes('Catégorie:Bon article') ? 'Bon article' : '';
  const doc = parseExtract(p.extract);
  return buildWikiItem(p, doc, media, theme, themes, label);
}
function buildWikiItem(p, doc, media, theme, themes, label) {
  const used = new Set();
  const lead = p.thumbnail?.source || media.find(m => m.lead)?.src || '';
  if (lead) used.add(fileKey(lead));
  const leadCap = media.find(m => m.lead)?.cap || '';
  const imgFor = (from, to) => {
    let m = media.find(x => !x.lead && x.sec >= from && x.sec <= to && !used.has(fileKey(x.src)));
    if (!m) m = media.find(x => !used.has(fileKey(x.src)));
    if (!m) return null;
    used.add(fileKey(m.src));
    return { src: m.src, cap: m.cap };
  };
  const ls = sentences(doc.lead.join(' '));
  const hook = take(ls, 0, 250);
  const slides = [{ type: 'cover', title: p.title, text: hook.text, img: lead ? { src: lead, cap: leadCap } : null }];
  const rest = take(ls, hook.next, 430);
  if (rest.text.length > 120) slides.push({ type: 'text', h: 'En bref', text: rest.text, img: imgFor(0, 0) });
  for (const g of groupTop(doc)) {
    if (slides.length >= 6) break;
    if (SKIP.test(g.title)) continue;
    const txt = g.paras.join(' ');
    if (txt.length < 160) continue;
    slides.push({ type: 'text', h: g.title, text: take(sentences(txt), 0, 420).text, img: imgFor(g.from, g.to) });
  }
  slides.push({ type: 'more' });
  return { id: 'w:' + p.pageid, src: 'wiki', title: p.title, theme, themes, label, url: p.fullurl || `${WIKI}/wiki/${encodeURIComponent(p.title.replace(/ /g, '_'))}`, slides, doc, media };
}
const thumbs = {};
function wikiThumb(title) {
  if (!thumbs[title]) thumbs[title] = api({ prop: 'pageimages', piprop: 'thumbnail', pithumbsize: 1000, redirects: 1, titles: title }, 8000)
    .then(j => j.query?.pages?.[0]?.thumbnail?.source || null).catch(() => null);
  return thumbs[title];
}

/* ================= fiches intégrées ================= */
const FI = (window.FICHES || []).map((f, i) => ({
  id: 'f:' + f.id, src: 'fiche', no: i + 1, title: f.t, theme: f.th, themes: [f.th], deep: f.deep || [], wiki: f.wiki || '',
  slides: [{ type: 'cover', title: f.t, text: f.hook, vis: f.cover }, ...f.s.map(s => ({ type: 'text', h: s.h, text: s.x, vis: s.v })), { type: 'more' }],
}));
const FBYID = Object.fromEntries(FI.map(f => [f.id, f]));
function pickFiche(pool) {
  if (Math.random() < S.explore) return pick(pool);
  const ws = pool.map(f => share(f.theme));
  let r = Math.random() * ws.reduce((a, b) => a + b, 0);
  for (let i = 0; i < pool.length; i++) { r -= ws[i]; if (r <= 0) return pool[i]; }
  return pool[0];
}

/* ================= visuels ================= */
let UID = 0;
const SVG = (w, h, inner) => `<svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet" aria-hidden="true">${inner}</svg>`;
function arw(x1, y1, x2, y2, c = 'k') {
  const a = Math.atan2(y2 - y1, x2 - x1), s = 7, w = s * 0.55, bx = x2 - s * Math.cos(a), by = y2 - s * Math.sin(a);
  return `<line x1="${r1(x1)}" y1="${r1(y1)}" x2="${r1(bx)}" y2="${r1(by)}" class="${c}"/><path d="M${r1(x2)},${r1(y2)}L${r1(bx + w * Math.sin(a))},${r1(by - w * Math.cos(a))}L${r1(bx - w * Math.sin(a))},${r1(by + w * Math.cos(a))}Z" class="f${c}"/>`;
}
function wrapT(s, max) {
  const lines = []; let cur = '';
  for (const w of String(s).split(/\s+/)) { if (cur && (cur + ' ' + w).length > max) { lines.push(cur); cur = w; } else cur = cur ? cur + ' ' + w : w; }
  if (cur) lines.push(cur);
  return lines;
}
const tsp = (lines, x, cy, lh = 14) => lines.map((l, i) => `<tspan x="${r1(x)}" y="${r1(cy - (lines.length - 1) * lh / 2 + i * lh + 4)}">${esc(l)}</tspan>`).join('');
function smooth(p) {
  let d = `M${r1(p[0][0])},${r1(p[0][1])}`;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i], p1 = p[i], p2 = p[i + 1], p3 = p[i + 2] || p2;
    d += `C${r1(p1[0] + (p2[0] - p0[0]) / 6)},${r1(p1[1] + (p2[1] - p0[1]) / 6)} ${r1(p2[0] - (p3[0] - p1[0]) / 6)},${r1(p2[1] - (p3[1] - p1[1]) / 6)} ${r1(p2[0])},${r1(p2[1])}`;
  }
  return d;
}
const VIS = {
  line(v) {
    const W = 360, H = 232, L = 50, R = 18, T = 20, B = 28;
    const num = v.x.every(x => typeof x === 'number');
    const xv = v.x.map((x, i) => num ? x : i);
    const x0 = Math.min(...xv), x1 = Math.max(...xv);
    const sx = x => L + (W - L - R) * ((x - x0) / ((x1 - x0) || 1));
    const ser = v.ys || [{ v: v.y }];
    const all = ser.flatMap(s => s.v);
    const lg = !!v.log, f = n => lg ? Math.log10(n) : n;
    const lo = v.min ?? (lg ? 10 ** Math.floor(Math.log10(Math.min(...all))) : Math.min(0, ...all));
    const hi = v.max ?? (lg ? 10 ** Math.ceil(Math.log10(Math.max(...all))) : Math.max(...all) * 1.1);
    const sy = n => T + (H - T - B) * (1 - (f(n) - f(lo)) / ((f(hi) - f(lo)) || 1));
    let g = '';
    let yt;
    if (lg) { const ks = []; for (let k = Math.ceil(Math.log10(lo)); k <= Math.floor(Math.log10(hi)); k++) ks.push(k); const st = Math.ceil(ks.length / 5); yt = ks.filter((k, i) => i % st === 0).map(k => 10 ** k); }
    else yt = niceTicks(lo, hi, 4).filter(t => t >= lo && t <= hi);
    for (const t of yt) { const y = r1(sy(t)); g += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" class="gl"/><text x="${L - 7}" y="${y + 4}" text-anchor="end" class="ts tm">${esc(fmtN(t))}</text>`; }
    const yr = num && v.x.every(x => Number.isInteger(x) && x > 1000 && x < 2200);
    const xl = num ? niceTicks(x0, x1, 4).filter(t => t >= x0 - 1e-9 && t <= x1 + 1e-9) : xv;
    for (const t of xl) g += `<text x="${r1(sx(t))}" y="${H - B + 17}" text-anchor="middle" class="ts tm">${esc(num ? (yr ? String(t) : fmtN(t)) : v.x[t])}</text>`;
    if (v.ref) { const y = r1(sy(v.ref.y)); g += `<line x1="${L}" x2="${W - R}" y1="${y}" y2="${y}" class="a dash"/><text x="${W - R}" y="${y - 8}" text-anchor="end" class="ta tb">${esc(v.ref.l)}</text>`; }
    ser.forEach((s, si) => {
      const c = s.c === 'm' ? 'm' : 'a';
      const pts = s.v.map((n, i) => [r1(sx(xv[i])), r1(sy(n))]);
      g += `<path d="M${pts.map(q => q.join(',')).join('L')}" class="${c} ln"/>` + pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${si ? 2.6 : 3.3}" class="f${c}"/>`).join('');
    });
    if (!v.noend) ser.forEach((s, si) => {
      const i = s.v.length - 1;
      g += `<text x="${r1(sx(xv[i]) - 8)}" y="${r1(sy(s.v[i]) + (si ? 16 : -10))}" text-anchor="end" class="${si ? 'tm' : 'ta'} tb">${esc(fmtN(s.v[i]) + (v.unit || ''))}</text>`;
    });
    if (ser.length > 1) ser.forEach((s, si) => { const y = T + 2 + si * 17; g += `<line x1="${L + 10}" x2="${L + 26}" y1="${y}" y2="${y}" class="${s.c === 'm' ? 'm' : 'a'} ln"/><text x="${L + 32}" y="${y + 4}" class="ts">${esc(s.n)}</text>`; });
    (v.notes || []).forEach(([i, t, pos]) => {
      const x = sx(xv[i]), y = sy(ser[0].v[i]);
      const P = { r: [8, 4, 'start'], al: [-8, -8, 'end'], b: [0, 17, 'middle'], a: [0, -11, 'middle'] }[pos] || [0, -11, 'middle'];
      g += `<text x="${r1(x + P[0])}" y="${r1(y + P[1])}" text-anchor="${P[2]}" class="ts">${esc(t)}</text>`;
    });
    return SVG(W, H, g);
  },
  plot(v) {
    const W = 360, H = 236, L = 30, R = 16, T = 14, B = 26;
    const sx = x => L + (W - L - R) * x / 10, sy = y => T + (H - T - B) * (1 - y / 10);
    let g = arw(L, H - B, W - R + 6, H - B, 'k') + arw(L, H - B, L, T - 6, 'k');
    g += `<text x="${L + 8}" y="${T + 4}" class="ts tm it">${esc(v.yl || '')}</text><text x="${W - R}" y="${H - B - 8}" text-anchor="end" class="ts tm it">${esc(v.xl || '')}</text>`;
    (v.xt || []).forEach(([x, t]) => { g += `<text x="${r1(sx(x))}" y="${H - B + 17}" text-anchor="middle" class="ts tm">${esc(t)}</text>`; });
    (v.lines || []).forEach(s => {
      const pts = s.p.map(([x, y]) => [sx(x), sy(y)]);
      const d = s.sm ? smooth(pts) : 'M' + pts.map(q => q.map(r1).join(',')).join('L');
      const c = { a: 'a', k: 'k', m: 'm', d: 'a dash' }[s.c || 'a'];
      g += `<path d="${d}" class="${c} ln"/>`;
      if (s.n) { const [lx, ly] = s.lp || s.p[s.p.length - 1]; g += `<text x="${r1(sx(lx))}" y="${r1(sy(ly))}" text-anchor="${s.la || 'start'}" class="ts tb ${s.c === 'k' ? '' : s.c === 'm' ? 'tm' : 'ta'}">${esc(s.n)}</text>`; }
    });
    (v.dots || []).forEach(o => {
      const x = r1(sx(o.x)), y = r1(sy(o.y));
      g += `<line x1="${x}" y1="${y}" x2="${x}" y2="${H - B}" class="m dash"/><line x1="${x}" y1="${y}" x2="${L}" y2="${y}" class="m dash"/><circle cx="${x}" cy="${y}" r="4.6" class="fa"/>`;
      const [lx, ly] = o.l ? [sx(o.l[0]), sy(o.l[1])] : [x + 9, y - 9];
      g += `<text x="${r1(lx)}" y="${r1(ly)}" text-anchor="${o.la || 'start'}" class="ts tb">${esc(o.n)}</text>`;
    });
    return SVG(W, H, g);
  },
  cycle(v) {
    const W = 360, H = 250, cx = 180, cy = 125, n = v.steps.length;
    const rx = n === 3 ? 112 : 118, ry = n === 3 ? 80 : 86, bw = 116;
    const ang = i => -Math.PI / 2 + i * 2 * Math.PI / n;
    const pt = a => [cx + rx * Math.cos(a), cy + ry * Math.sin(a)];
    let g = '';
    if (v.hub) {
      v.steps.forEach((s, i) => { const [x, y] = pt(ang(i)); g += `<line x1="${cx}" y1="${cy}" x2="${r1(x)}" y2="${r1(y)}" class="m"/>`; });
      g += `<circle cx="${cx}" cy="${cy}" r="50" class="fb"/><circle cx="${cx}" cy="${cy}" r="50" class="fs"/><circle cx="${cx}" cy="${cy}" r="50" class="a"/>`;
    } else {
      const d = n === 3 ? 0.62 : 0.5;
      for (let i = 0; i < n; i++) {
        const a1 = ang(i) + d, a2 = ang(i + 1) - d, pts = [];
        for (let k = 0; k <= 14; k++) pts.push(pt(a1 + (a2 - a1) * k / 14));
        g += `<path d="M${pts.map(q => q.map(r1).join(',')).join('L')}" class="a"/>`;
        const [xa, ya] = pts[pts.length - 2], [xb, yb] = pts[pts.length - 1];
        g += arw(xa, ya, xb, yb, 'a').replace(/<line[^>]*\/>/, '');
      }
    }
    if (v.c) { const ls = wrapT(v.c, v.hub ? 11 : 13); g += `<text text-anchor="middle" class="se ta tl">${tsp(ls, cx, cy, 16)}</text>`; }
    v.steps.forEach((s, i) => {
      const [x, y] = pt(ang(i)); const ls = wrapT(s, 17); const h = ls.length * 14 + 14;
      g += `<rect x="${r1(x - bw / 2)}" y="${r1(y - h / 2)}" width="${bw}" height="${h}" rx="9" class="nb"/><text text-anchor="middle">${tsp(ls, x, y)}</text>`;
    });
    return SVG(W, H, g);
  },
  ladder(v) {
    const W = 360, H = 300, T = 14, B = 14, AX = 120;
    const it = [...v.it].sort((a, b) => b[0] - a[0]);
    const e0 = Math.min(...it.map(i => i[0])), e1 = Math.max(...it.map(i => i[0]));
    const sy = e => T + (H - T - B) * (1 - (e - e0) / ((e1 - e0) || 1));
    let g = `<line x1="${AX}" x2="${AX}" y1="${T}" y2="${H - B}" class="a ln"/>`;
    it.forEach(([e, l]) => { const y = r1(sy(e)); g += `<circle cx="${AX}" cy="${y}" r="4.2" class="fa"/><text x="${AX - 13}" y="${y + 4}" text-anchor="end" class="tm tb">10${sup(e)} m</text><text x="${AX + 14}" y="${y + 4}">${esc(l)}</text>`; });
    return SVG(W, H, g);
  },
  phyllo(v) {
    const W = 360, H = 240, cx = 180, cy = 120, N = v.n || 260, c = 108 / Math.sqrt(N);
    let g = '';
    for (let i = 1; i <= N; i++) {
      const r = c * Math.sqrt(i), a = i * 137.508 * Math.PI / 180;
      g += `<circle cx="${r1(cx + r * Math.cos(a))}" cy="${r1(cy + r * Math.sin(a))}" r="${r1(1.4 + 2.7 * i / N)}" class="fa" opacity="${r1(1 - 0.55 * i / N)}"/>`;
    }
    return SVG(W, H, g);
  },
  svg(v) { const u = 'u' + (++UID); return SVG(v.w || 360, v.h || 240, v.s.replace(/\{U\}/g, u)); },
  stat: v => `<div class="st"><div class="v">${esc(v.v)}</div><p class="l">${md(v.l)}</p></div>`,
  compare: v => `<div class="cmp">${[v.a, v.b].map(c => `<div><h4>${esc(c.t)}</h4><ul>${c.i.map(x => `<li>${md(x)}</li>`).join('')}</ul></div>`).join('')}</div>`,
  formula: v => `<div class="fm"><div class="f${v.f.length > 14 ? ' long' : ''}">${esc(v.f)}</div>${v.leg && v.leg.length ? `<dl>${v.leg.map(([a, b]) => `<dt>${esc(a)}</dt><dd>${md(b)}</dd>`).join('')}</dl>` : ''}</div>`,
  table(v) {
    const hl = new Set((v.hl || []).map(([r, c]) => r + ':' + c));
    return `<table class="vt"><thead><tr>${v.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${v.rows.map((r, ri) => `<tr>${r.map((c, ci) => `<td${hl.has((ri + 1) + ':' + ci) ? ' class="hl"' : ''}>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
  },
  bar(v) {
    const vals = v.items.map(i => i[1]); const mn = Math.min(0, ...vals), mx = Math.max(0, ...vals), span = (mx - mn) || 1, z = -mn / span * 100;
    return `<div class="bars${v.hl === undefined ? ' all' : ''}">${v.items.map(([l, n, lab], i) => {
      const w = Math.abs(n) / span * 100, left = n >= 0 ? z : z - w;
      return `<div class="br${i === v.hl ? ' hl' : ''}"><span class="bl">${esc(l)}</span><span class="tr"><i style="left:${r1(left)}%;width:${r1(Math.max(w, 0.8))}%"></i></span><b>${esc(lab ?? (fr(n) + (v.unit || '')))}</b></div>`;
    }).join('')}</div>`;
  },
  flow: v => `<div class="flow">${v.steps.map((s, i) => `${i ? '<span class="ar" aria-hidden="true"></span>' : ''}<div class="s${i === v.steps.length - 1 ? ' last' : ''}">${md(s)}</div>`).join('')}</div>`,
  timeline: v => `<ol class="tl">${v.ev.map(([d, l]) => `<li><b>${esc(d)}</b>${md(l)}</li>`).join('')}</ol>`,
};
const HTMLVIS = new Set(['stat', 'compare', 'formula', 'table', 'bar', 'flow', 'timeline']);
function visHTML(v, big) {
  if (!v) return '';
  if (v.k === 'wimg') return `<figure class="wimg" data-t="${esc(v.t)}"><div class="im"><img alt="" decoding="async"></div><figcaption>${esc(v.cap || v.t)}</figcaption></figure>`;
  const fn = VIS[v.k];
  if (!fn) return '';
  let inner = '';
  try { inner = fn(v); } catch (e) { console.warn('visuel', v.k, e); return ''; }
  return `<div class="vis ${HTMLVIS.has(v.k) ? 'html' : ''}${big ? ' big' : ''}">${inner}${v.cap ? `<p class="cap">${md(v.cap)}</p>` : ''}</div>`;
}
function hydrateImages(root) {
  $$('.wimg', root).forEach(fig => {
    const t = fig.dataset.t, im = $('.im', fig), img = $('img', fig);
    img.hidden = true;
    const cov = fig.closest('.wcov');
    wikiThumb(t).then(u => {
      if (!u) { im.insertAdjacentHTML('beforeend', `<span class="ph-t">${esc(t)}</span>`); return; }
      if (cov && !isLight(u)) {
        cov.classList.add('photo');
        fig.remove();
        cov.insertAdjacentHTML('afterbegin', `<img class="bgimg" src="${esc(u)}" alt="" decoding="async"><div class="shade"></div>`);
        const bi = $('.bgimg', cov);
        bi.onerror = () => { cov.classList.remove('photo'); bi.remove(); $('.shade', cov)?.remove(); };
        return;
      }
      if (isLight(u)) im.classList.add('light');
      img.onerror = () => { img.hidden = true; if (!$('.ph-t', im)) im.insertAdjacentHTML('beforeend', `<span class="ph-t">${esc(t)}</span>`); };
      img.src = u; img.hidden = false;
    });
  });
  $$('img[data-fb]', root).forEach(img => {
    img.onerror = () => { const im = img.closest('.im'); img.remove(); if (im && !$('.ph-t', im)) im.insertAdjacentHTML('beforeend', `<span class="ph-t">${esc(img.dataset.fb)}</span>`); };
  });
}

/* ================= cartes ================= */
const ITEMS = new Map();
const CS = new WeakMap();
function metaHTML(item) {
  const th = TH[item.theme] || THEMES[0];
  const right = item.src === 'fiche' ? `Planche ${roman(item.no)}` : `Wikipédia${item.label ? ' · ' + esc(item.label) : ''}`;
  return `<div class="meta"><span class="th">${esc(th.name)}</span><span>${right}</span></div>`;
}
function slideHTML(item, s, i, n) {
  const hint = n > 2 ? `<span class="hint">${n - 1} planches ${ICON.right}</span>` : '';
  if (s.type === 'cover') {
    const because = item.because ? `<p class="because">Parce que tu as aimé « ${esc(item.because)} »</p>` : '';
    const tx = `<div class="cvtx">${metaHTML(item)}${because}<h2 class="title">${esc(s.title)}</h2><p class="hook">${item.src === 'fiche' ? md(s.text) : esc(s.text)}</p>${hint}</div>`;
    if (s.img && !isLight(s.img.src)) return `<section class="slide cover photo"><img class="bgimg" src="${esc(s.img.src)}" alt="" decoding="async" data-fb=""><div class="shade"></div>${tx}</section>`;
    if (s.img) return `<section class="slide cover"><figure class="ph"><div class="im light"><img src="${esc(s.img.src)}" alt="" decoding="async" data-fb="${esc(s.title)}"></div></figure>${tx}</section>`;
    if (s.vis && s.vis.k === 'wimg') return `<section class="slide cover wcov">${visHTML(s.vis, true)}${tx}</section>`;
    if (s.vis) return `<section class="slide cover">${visHTML(s.vis, true)}${tx}</section>`;
    return `<section class="slide cover"><div class="orn"><span>${esc(s.title.charAt(0))}</span></div>${tx}</section>`;
  }
  if (s.type === 'text') {
    let top;
    if (s.vis) top = visHTML(s.vis);
    else if (s.img) top = `<figure class="ph"><div class="im${isLight(s.img.src) ? ' light' : ''}"><img src="${esc(s.img.src)}" alt="" loading="lazy" decoding="async" data-fb="${esc(s.h)}"></div>${s.img.cap ? `<figcaption>${esc(s.img.cap)}</figcaption>` : ''}</figure>`;
    else top = `<div class="orn"><span>${esc((s.h || '?').charAt(0))}</span></div>`;
    return `<section class="slide">${top}<div class="tx"><h3>${esc(s.h)}</h3><p>${item.src === 'fiche' ? md(s.text) : esc(s.text)}</p></div></section>`;
  }
  const sub = item.src === 'fiche' ? 'Un approfondissement, puis l\'article Wikipédia complet, sans quitter l\'appli.' : 'L\'article complet, illustré, sans quitter l\'appli.';
  return `<section class="slide more"><div class="tx" style="justify-content:center"><p class="k">Tu veux creuser ?</p><h3>${esc(item.title)}</h3><div class="row"><button class="btn" data-act="deep">${ICON.book}Aller plus loin</button><button class="btn ghost" data-act="nextcard">Notion suivante ${ICON.down}</button></div><p>${sub}</p></div></section>`;
}
function cardEl(item) {
  const th = TH[item.theme] || THEMES[0];
  const el = document.createElement('article');
  el.className = 'card';
  el.dataset.id = item.id;
  el.style.setProperty('--acc', th.color);
  const n = item.slides.length;
  el.innerHTML = `<div class="dots">${item.slides.map((_, i) => `<i${i ? '' : ' class="on"'}></i>`).join('')}</div>
    <div class="slides">${item.slides.map((s, i) => slideHTML(item, s, i, n)).join('')}</div>
    <div class="rail">
      <button class="rb like${S.likes[item.id] ? ' on' : ''}" data-act="like" aria-label="J'aime" aria-pressed="${!!S.likes[item.id]}">${ICON.heart}J'aime</button>
      <button class="rb save${S.saved[item.id] ? ' on' : ''}" data-act="save" aria-label="Enregistrer" aria-pressed="${!!S.saved[item.id]}">${ICON.save}Garder</button>
      <button class="rb" data-act="deep" aria-label="Aller plus loin">${ICON.book}Plus</button>
      <button class="rb" data-act="share" aria-label="Partager">${ICON.share}Partager</button>
    </div>
    <button class="navb prev" data-act="prev" aria-label="Planche précédente">${ICON.left}</button>
    <button class="navb next" data-act="next" aria-label="Planche suivante">${ICON.right}</button>`;
  const cs = { start: 0, cur: 0, max: 0 };
  CS.set(el, cs);
  const sl = $('.slides', el), dots = $$('.dots i', el);
  sl.addEventListener('scroll', () => {
    const i = Math.round(sl.scrollLeft / (sl.clientWidth || 1));
    if (i !== cs.cur) { cs.cur = i; cs.max = Math.max(cs.max, i); dots.forEach((d, k) => d.classList.toggle('on', k === i)); }
  }, { passive: true });
  let lastT = 0, lx = 0, ly = 0, dx = 0, dy = 0;
  sl.addEventListener('pointerdown', e => { dx = e.clientX; dy = e.clientY; });
  sl.addEventListener('pointerup', e => {
    if (e.target.closest('button,a')) return;
    if (Math.hypot(e.clientX - dx, e.clientY - dy) > 12) { lastT = 0; return; }
    const t = performance.now();
    if (t - lastT < 320 && Math.hypot(e.clientX - lx, e.clientY - ly) < 50) {
      lastT = 0; setLike(ITEMS.get(item.id) || item, true); burst(el, e.clientX, e.clientY);
    } else { lastT = t; lx = e.clientX; ly = e.clientY; }
  });
  hydrateImages(el);
  return el;
}
function burst(card, x, y) {
  const r = card.getBoundingClientRect();
  const b = document.createElement('div');
  b.className = 'burst';
  b.style.left = (x - r.left) + 'px'; b.style.top = (y - r.top) + 'px';
  b.innerHTML = ICON.heart;
  card.appendChild(b);
  setTimeout(() => b.remove(), 900);
}
function refreshButtons(id) {
  $$('.card').forEach(c => {
    if (c.dataset.id !== id) return;
    const l = $('.rb.like', c), s = $('.rb.save', c);
    if (l) { l.classList.toggle('on', !!S.likes[id]); l.setAttribute('aria-pressed', !!S.likes[id]); }
    if (s) { s.classList.toggle('on', !!S.saved[id]); s.setAttribute('aria-pressed', !!S.saved[id]); }
  });
  updSavedCount();
}
function pop(btn) { btn.classList.remove('pop'); void btn.offsetWidth; btn.classList.add('pop'); }
function setLike(item, on) {
  if (!item || !!S.likes[item.id] === on) return;
  const likeTitle = item.src === 'wiki' ? item.title : item.wiki;
  if (on) {
    S.likes[item.id] = { t: Date.now(), title: item.title, theme: item.theme };
    if (likeTitle) { S.liked = S.liked.filter(l => l.title !== likeTitle); S.liked.push({ title: likeTitle, theme: item.theme }); S.liked = S.liked.slice(-60); }
    bumpItem(item, 1);
  } else {
    delete S.likes[item.id];
    S.liked = S.liked.filter(l => l.title !== likeTitle);
    bumpItem(item, -1);
  }
  refreshButtons(item.id);
  persist();
}
function snapshot(item) {
  const { id, src, no, title, theme, themes, label, url, slides, deep, wiki } = item;
  return src === 'fiche' ? { id, src } : { id, src, title, theme, themes, label, url, slides };
}
function toggleSave(item) {
  if (!item) return;
  if (S.saved[item.id]) { delete S.saved[item.id]; bumpItem(item, -0.75); toast('Retiré des enregistrements'); }
  else { S.saved[item.id] = { t: Date.now(), item: snapshot(item) }; bumpItem(item, 1.5); toast('Enregistré'); }
  refreshButtons(item.id);
  persist();
}
async function shareItem(item) {
  const url = item.src === 'wiki' ? item.url : location.href.split('#')[0];
  const text = item.src === 'wiki' ? `${item.title} (Wikipédia)` : `${item.title} — une planche de Curio`;
  try { if (navigator.share) { await navigator.share({ title: item.title, text, url }); return; } }
  catch (e) { if (e && e.name === 'AbortError') return; }
  try { await navigator.clipboard.writeText(`${text} ${url}`); toast('Lien copié'); }
  catch (e) { toast(url); }
}

/* ================= le fil ================= */
const F = { el: $('#feed'), filter: null, gen: 0, pending: 0, ids: new Set(), active: null, exhausted: false, loader: null };
function makeLoader() {
  const el = document.createElement('div');
  el.className = 'card status loader';
  F.el.appendChild(el);
  F.loader = el;
  updLoader();
}
function updLoader() {
  if (!F.loader) return;
  F.loader.innerHTML = F.exhausted
    ? `<div class="box"><h3>Tu as tout vu ici</h3><p>${OFFLINE ? 'Sans connexion, seules les fiches intégrées sont disponibles. Reconnecte-toi pour le fil Wikipédia infini.' : 'Plus rien pour ce filtre. Essaie un autre thème.'}</p><button class="btn ghost small" data-act="retry">Réessayer</button></div>`
    : `<div class="box"><div class="spin"></div><h3>Une planche arrive…</h3><p>On cherche une nouvelle notion pour toi.</p></div>`;
}
function cards() { return $$('.card[data-id]', F.el); }
function ahead() { const c = cards(); return c.length - 1 - (F.active ? c.indexOf(F.active) : -1); }
async function produce() {
  const forced = F.filter;
  const pool = FI.filter(f => !seen.has(f.id) && !F.ids.has(f.id) && (!forced || f.theme === forced));
  if (pool.length && (OFFLINE || Math.random() < (forced ? 0.45 : S.views < 12 ? 0.5 : 0.33))) return pickFiche(pool);
  try {
    const it = await wikiItem(forced);
    if (OFFLINE) { OFFLINE = false; setBanner(); }
    return it;
  } catch (e) {
    if (!navigator.onLine || e.name === 'AbortError' || e instanceof TypeError) { OFFLINE = true; setBanner(); }
    if (pool.length) return pickFiche(pool);
    const any = FI.filter(f => !F.ids.has(f.id) && (!forced || f.theme === forced));
    return any.length ? pick(any) : null;
  }
}
function fill() {
  const gen = F.gen;
  while (F.pending < 2 && ahead() + F.pending < 5 && !F.exhausted) {
    F.pending++;
    produce()
      .then(it => { if (gen !== F.gen) return; if (it) append(it); else if (F.pending <= 1) { F.exhausted = true; } })
      .catch(e => console.warn(e))
      .finally(() => { if (gen !== F.gen) return; F.pending--; updLoader(); if (!F.exhausted) setTimeout(fill, 0); });
  }
  updLoader();
}
function append(item) {
  if (F.ids.has(item.id)) return;
  F.ids.add(item.id);
  ITEMS.set(item.id, item);
  const el = cardEl(item);
  const atLoader = Math.abs(F.el.scrollTop - F.loader.offsetTop) < 4;
  F.el.insertBefore(el, F.loader);
  if (atLoader) F.el.scrollTop = el.offsetTop;
  io.observe(el);
  prune();
}
function prune() {
  const c = cards();
  const ai = F.active ? c.indexOf(F.active) : 0;
  if (ai < 40) return;
  const k = ai - 25, h = F.el.clientHeight;
  for (let i = 0; i < k; i++) { io.unobserve(c[i]); c[i].remove(); }
  F.el.scrollTop -= k * h;
}
const io = new IntersectionObserver(entries => {
  for (const e of entries) {
    if (e.isIntersecting && e.intersectionRatio >= 0.6) activate(e.target);
    else if (e.target === F.active && e.intersectionRatio < 0.6) deactivate(e.target);
  }
}, { root: F.el, threshold: [0, 0.6] });
function activate(el) {
  if (F.active === el) return;
  if (F.active) deactivate(F.active);
  F.active = el;
  const cs = CS.get(el); if (cs) cs.start = performance.now();
  const id = el.dataset.id;
  if (!seen.has(id)) { seen.add(id); S.views++; THEMES.forEach(t => { S.w[t.id] = 1 + (S.w[t.id] - 1) * 0.995; }); persist(); }
  if (ahead() < 4) fill();
  if (!S.onb) { S.onb = true; persist(); setTimeout(() => { $('#onb').hidden = false; }, 600); }
}
function deactivate(el) {
  if (F.active !== el) return;
  F.active = null;
  const cs = CS.get(el), item = ITEMS.get(el.dataset.id);
  if (!cs || !item || !cs.start) return;
  const dwell = (performance.now() - cs.start) / 1000;
  let d = 0;
  if (dwell < 1.8 && cs.max === 0) d -= 0.15;
  else if (dwell > 8) d += 0.3;
  if (cs.max >= 2) d += Math.min(0.6, 0.15 * (cs.max - 1));
  if (d) bumpItem(item, d);
  cs.start = 0;
}
function resetFeed() {
  F.gen++; F.pending = 0; F.exhausted = false; F.active = null;
  cards().forEach(c => { io.unobserve(c); c.remove(); });
  F.ids.clear();
  F.el.scrollTop = 0;
  fill();
}
function setFilter(id) {
  F.filter = id || null;
  renderChips();
  resetFeed();
}
function renderChips() {
  $('#chips').innerHTML = [`<button class="chip${F.filter ? '' : ' on'}" data-act="filter" data-th="" role="tab" aria-selected="${!F.filter}">Pour toi</button>`,
    ...THEMES.map(t => `<button class="chip${F.filter === t.id ? ' on' : ''}" data-act="filter" data-th="${t.id}" role="tab" aria-selected="${F.filter === t.id}" style="--c:${t.color}"><i></i>${esc(t.name)}</button>`)].join('');
}
function setBanner() {
  const b = $('#banner');
  b.hidden = !OFFLINE;
  let framed = true;
  try { framed = window.self !== window.top; } catch (e) { framed = true; }
  b.textContent = framed
    ? 'Aperçu : ici, seules les fiches intégrées s’affichent. Le fil Wikipédia infini fonctionne une fois l’appli mise en ligne.'
    : 'Wikipédia est injoignable (pas de connexion ?) : tu vois les fiches intégrées. Le fil infini reprendra dès que possible.';
}
const nextCard = (d = 1) => F.el.scrollBy({ top: d * F.el.clientHeight, behavior: 'smooth' });
function go(card, d) { const s = $('.slides', card); if (s) s.scrollBy({ left: d * s.clientWidth, behavior: 'smooth' }); }

/* ================= lecteur « aller plus loin » ================= */
const SH = { el: $('#sheet'), body: $('#sh-body'), k: $('#sh-k') };
const modals = [];
let ignorePop = false;
function pushModal(name) { modals.push(name); try { history.pushState({ m: name }, ''); } catch (e) { /* bac à sable */ } }
function doClose(name) {
  if (name === 'sheet') SH.el.classList.remove('open');
  if (name === 'viewer') { $('#viewer').classList.remove('open'); $('#viewer .vc').innerHTML = ''; }
}
function closeModal() {
  if (!modals.length) return;
  doClose(modals.pop());
  ignorePop = true;
  setTimeout(() => { ignorePop = false; }, 500);
  try { history.back(); } catch (e) { ignorePop = false; }
}
addEventListener('popstate', () => { if (ignorePop) { ignorePop = false; return; } if (modals.length) doClose(modals.pop()); });
const loadingHTML = '<div style="padding:40px 0;text-align:center"><div class="spin"></div><p style="color:var(--mut);margin-top:14px">Chargement de l\'article…</p></div>';
async function openReader(item) {
  if (!item) return;
  bumpItem(item, 0.6);
  const th = TH[item.theme] || THEMES[0];
  SH.el.style.setProperty('--acc', th.color);
  SH.k.textContent = `${th.name} · Aller plus loin`;
  SH.body.scrollTop = 0;
  SH.el.classList.add('open');
  pushModal('sheet');
  if (item.src === 'fiche') {
    SH.body.innerHTML = `<p class="kick">Planche ${roman(item.no)}</p><h2>${esc(item.title)}</h2>${item.deep.map((p, i) => `<p${i ? '' : ' class="lead"'}>${md(p)}</p>`).join('')}`
      + (item.wiki ? `<div class="wk"><button class="btn" data-act="wiki" data-t="${esc(item.wiki)}" data-th="${esc(item.theme)}">${ICON.book}Lire l'article « ${esc(item.wiki)} »</button><p>L'article Wikipédia complet s'affiche ici, sans quitter l'appli.</p></div><div id="wkdoc"></div>` : '');
    return;
  }
  SH.body.innerHTML = loadingHTML;
  try {
    const it = item.doc ? item : await fetchArticle(item.title, item.theme);
    if (!SH.el.classList.contains('open')) return;
    renderWikiDoc(SH.body, it, true);
  } catch (e) {
    SH.body.innerHTML = `<h2>${esc(item.title)}</h2>` + item.slides.filter(s => s.text).map(s => `${s.h ? `<h3>${esc(s.h)}</h3>` : ''}<p>${esc(s.text)}</p>`).join('')
      + `<div class="srcs">L'article complet n'a pas pu être chargé (pas de connexion ?). <a href="${esc(item.url)}" target="_blank" rel="noopener">Ouvrir sur Wikipédia</a></div>`;
  }
}
function renderWikiDoc(target, it, full) {
  const d = it.doc, by = {};
  (it.media || []).forEach(m => { (by[m.sec] = by[m.sec] || []).push(m); });
  const fig = m => `<figure><div class="im${isLight(m.src) ? ' light' : ''}"><img src="${esc(m.src)}" alt="" loading="lazy" decoding="async" data-fb=""></div>${m.cap ? `<figcaption>${esc(m.cap)}</figcaption>` : ''}</figure>`;
  let h = full ? `<p class="kick">Wikipédia${it.label ? ' · ' + esc(it.label) : ''}</p><h2>${esc(it.title)}</h2>` : `<h2 class="sm">${esc(it.title)}</h2>`;
  const cover = it.slides?.[0]?.img;
  if (cover) h += fig({ src: cover.src, cap: cover.cap });
  h += d.lead.map((p, i) => `<p${i ? '' : ' class="lead"'}>${esc(p)}</p>`).join('');
  (by[0] || []).filter(m => !m.lead).slice(0, 1).forEach(m => { h += fig(m); });
  let skipping = false;
  for (const s of d.secs) {
    if (s.lvl <= d.min) skipping = SKIP.test(s.title);
    if (skipping || (!s.paras.length && !(by[s.idx] || []).length && s.lvl > d.min)) continue;
    h += s.lvl <= d.min ? `<h3>${esc(s.title)}</h3>` : `<h4>${esc(s.title)}</h4>`;
    h += s.paras.map(p => `<p>${esc(p)}</p>`).join('');
    (by[s.idx] || []).slice(0, 2).forEach(m => { h += fig(m); });
  }
  h += `<div class="srcs">Source : <a href="${esc(it.url)}" target="_blank" rel="noopener">« ${esc(it.title)} », Wikipédia</a>. Texte sous licence CC BY-SA 4.0 ; images de Wikimedia Commons, sous licences libres variées.</div>`;
  target.innerHTML = h;
  hydrateImages(target);
}
async function loadWikiInto(btn) {
  const box = $('#wkdoc'); if (!box) return;
  btn.disabled = true;
  box.innerHTML = loadingHTML;
  try { const it = await fetchArticle(btn.dataset.t, btn.dataset.th); renderWikiDoc(box, it, false); btn.closest('.wk').hidden = true; }
  catch (e) { box.innerHTML = `<p style="color:var(--mut)">Impossible de charger l'article pour l'instant (pas de connexion ?).</p>`; btn.disabled = false; }
}
function openViewer(item) {
  ITEMS.set(item.id, item);
  const v = $('#viewer');
  $('.vc', v).replaceChildren(cardEl(item));
  v.classList.add('open');
  pushModal('viewer');
}

/* ================= pages Enregistrés et Mon fil ================= */
function savedItem(rec) { return rec.item.src === 'fiche' ? FBYID[rec.item.id] : rec.item; }
function updSavedCount() {
  const n = Object.keys(S.saved).length, b = $('#nsaved');
  b.hidden = !n; b.textContent = n > 99 ? '99+' : n;
}
function renderSaved() {
  const recs = Object.values(S.saved).sort((a, b) => b.t - a.t).filter(r => savedItem(r));
  const box = $('#saved');
  let h = `<h2 class="pt">Enregistrés</h2><p class="sub">Les notions que tu as gardées. Elles restent disponibles même hors connexion pour les fiches intégrées.</p>`;
  if (!recs.length) h += `<div class="empty">${ICON.save}<p>Rien pour l'instant. Touche <b>Garder</b> sur une notion pour la retrouver ici.</p></div>`;
  else h += `<div class="slist">${recs.map(r => {
    const it = savedItem(r), th = TH[it.theme] || THEMES[0], cv = it.slides[0];
    const tn = cv.img ? `<img src="${esc(cv.img.src)}" alt="" loading="lazy">` : (it.src === 'fiche' ? roman(it.no) : esc(it.title.charAt(0)));
    return `<button class="sitem" data-act="open" data-id="${esc(it.id)}" style="--c:${th.color}"><span class="tn">${tn}</span><span><span class="tt">${esc(it.title)}</span><span class="mt"><b>${esc(th.name)}</b> · ${it.src === 'fiche' ? 'Planche ' + roman(it.no) : 'Wikipédia'} · ${new Date(r.t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' })}</span></span></button>`;
  }).join('')}</div>`;
  box.innerHTML = h;
}
let deferredInstall = null, confirmReset = 0;
function renderAlgo() {
  const tot = THEMES.reduce((a, t) => a + share(t.id), 0);
  const pct = id => (1 - S.explore) * share(id) / tot + S.explore / THEMES.length;
  const rows = [...THEMES].sort((a, b) => pct(b.id) - pct(a.id));
  const mx = Math.max(...rows.map(t => pct(t.id)));
  const nl = Object.keys(S.likes).length, ns = Object.keys(S.saved).length;
  $('#algo').innerHTML = `<h2 class="pt">Mon fil</h2>
    <p class="sub">Ce que tu aimes, gardes ou lis jusqu'au bout fait monter un thème ; ce que tu passes très vite le fait un peu baisser. Tu peux aussi régler à la main.</p>
    <div class="stats"><div><b>${S.views}</b><span>notions vues</span></div><div><b>${nl}</b><span>j'aime</span></div><div><b>${ns}</b><span>gardées</span></div></div>
    <h3 class="sec">Part de chaque thème dans ton fil</h3>
    ${rows.map(t => `<div class="wrow" style="--c:${t.color}"><span class="nm"><i></i>${esc(t.name)}</span><span class="ctl"><button class="sq" data-act="w-" data-th="${t.id}" aria-label="Moins de ${esc(t.name)}">−</button><b>${Math.round(pct(t.id) * 100)} %</b><button class="sq" data-act="w+" data-th="${t.id}" aria-label="Plus de ${esc(t.name)}">+</button></span><span class="wbar"><i style="width:${r1(pct(t.id) / mx * 100)}%"></i></span></div>`).join('')}
    <h3 class="sec">Découverte : ${Math.round(S.explore * 100)} %</h3>
    <p class="note">Part du fil tirée au hasard, hors de tes thèmes préférés, pour ne pas t'enfermer dans une bulle.</p>
    <input class="range" type="range" min="5" max="60" step="5" value="${Math.round(S.explore * 100)}" id="explore" aria-label="Part de découverte">
    <h3 class="sec">Installer l'appli</h3>
    ${deferredInstall ? '<button class="btn" data-act="install">Installer Curio sur cet appareil</button>' : '<p class="note">Android (Chrome) : menu ⋮ puis « Installer l\'application » ou « Ajouter à l\'écran d\'accueil ». iPhone (Safari) : bouton Partager puis « Sur l\'écran d\'accueil ».</p>'}
    <h3 class="sec">Mes données</h3>
    <p class="note">Tout reste sur ton téléphone. Exporte une sauvegarde pour changer d'appareil ou si tu effaces les données du navigateur.</p>
    <div class="acts"><button class="btn small ghost" data-act="export">Exporter</button><button class="btn small ghost" data-act="import">Importer</button><button class="btn small ghost" data-act="reset-w">Remettre l'algorithme à zéro</button><button class="btn small ghost" data-act="reset-all">${confirmReset ? 'Toucher encore pour tout effacer' : 'Tout effacer'}</button></div>
    <h3 class="sec">À propos</h3>
    <p class="note">Curio mélange des fiches rédigées pour l'appli (${FI.length} planches) et des articles de <a href="https://fr.wikipedia.org" target="_blank" rel="noopener">Wikipédia</a>, découpés en planches. Textes Wikipédia sous licence CC BY-SA 4.0, images de Wikimedia Commons. Polices Cormorant Garamond et Source Sans 3 (licence OFL).</p>`;
  $('#explore').addEventListener('input', e => { S.explore = +e.target.value / 100; persist(); renderAlgo(); });
}
function exportData() {
  const blob = new Blob([JSON.stringify({ app: 'curio', v: 1, date: new Date().toISOString(), data: { ...S, seen: [...seen] } }, null, 1)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `curio-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  toast('Sauvegarde exportée');
}
$('#importf').addEventListener('change', async e => {
  const f = e.target.files?.[0]; e.target.value = '';
  if (!f) return;
  try {
    const j = JSON.parse(await f.text()), d = j && j.app === 'curio' && j.data;
    if (!d || typeof d.w !== 'object') throw new Error('format');
    S = Object.assign(DEF(), d);
    for (const t of THEMES) if (typeof S.w[t.id] !== 'number') S.w[t.id] = 1;
    seen.clear(); (d.seen || []).forEach(x => seen.add(String(x)));
    persist(); renderAlgo(); updSavedCount(); toast('Sauvegarde importée');
  } catch (err) { toast('Fichier non reconnu'); }
});

/* ================= événements ================= */
let toastT = 0;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 1800); }
function showTab(t) {
  $$('.view').forEach(v => v.classList.toggle('on', v.id === 'v-' + t));
  $$('.tab').forEach(b => b.classList.toggle('on', b.dataset.tab === t));
  if (t === 'saved') renderSaved();
  if (t === 'algo') { confirmReset = 0; renderAlgo(); }
  if (t !== 'feed' && F.active) deactivate(F.active);
  if (t === 'feed') { const c = cards().find(c => Math.abs(c.offsetTop - F.el.scrollTop) < 4); if (c) activate(c); }
}
document.addEventListener('click', e => {
  const tab = e.target.closest('.tab');
  if (tab) { showTab(tab.dataset.tab); return; }
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const card = b.closest('.card'), item = card && ITEMS.get(card.dataset.id);
  switch (b.dataset.act) {
    case 'like': if (item) { setLike(item, !S.likes[item.id]); if (S.likes[item.id]) pop(b); } break;
    case 'save': toggleSave(item); if (item && S.saved[item.id]) pop(b); break;
    case 'deep': openReader(item); break;
    case 'share': if (item) shareItem(item); break;
    case 'prev': if (card) go(card, -1); break;
    case 'next': if (card) go(card, 1); break;
    case 'nextcard': if (card && card.closest('#viewer')) closeModal(); else nextCard(1); break;
    case 'close': closeModal(); break;
    case 'wiki': loadWikiInto(b); break;
    case 'filter': setFilter(b.dataset.th); break;
    case 'retry': OFFLINE = false; setBanner(); F.exhausted = false; fill(); break;
    case 'onb': $('#onb').hidden = true; break;
    case 'open': { const rec = S.saved[b.dataset.id]; const it = rec && savedItem(rec); if (it) openViewer(it); break; }
    case 'w+': bump(b.dataset.th, Math.max(0.6, S.w[b.dataset.th] * 0.4)); persist(); renderAlgo(); break;
    case 'w-': bump(b.dataset.th, -Math.max(0.3, S.w[b.dataset.th] * 0.3)); persist(); renderAlgo(); break;
    case 'export': exportData(); break;
    case 'import': $('#importf').click(); break;
    case 'reset-w': THEMES.forEach(t => { S.w[t.id] = 1; }); S.liked = []; persist(); renderAlgo(); toast('Algorithme remis à zéro'); break;
    case 'reset-all':
      if (!confirmReset) { confirmReset = 1; renderAlgo(); setTimeout(() => { if (confirmReset) { confirmReset = 0; if ($('#v-algo').classList.contains('on')) renderAlgo(); } }, 4000); break; }
      confirmReset = 0; S = DEF(); S.onb = true; seen.clear(); persist(); renderAlgo(); updSavedCount(); resetFeed(); toast('Tout a été effacé'); break;
    case 'install':
      if (deferredInstall) { deferredInstall.prompt(); deferredInstall.userChoice.catch(() => {}).finally(() => { deferredInstall = null; $('#inst').hidden = true; renderAlgo(); }); }
      break;
  }
});
$('#inst').addEventListener('click', () => { if (!deferredInstall) return; deferredInstall.prompt(); deferredInstall.userChoice.catch(() => {}).finally(() => { deferredInstall = null; $('#inst').hidden = true; }); });
addEventListener('beforeinstallprompt', e => { e.preventDefault(); deferredInstall = e; $('#inst').hidden = false; });
addEventListener('appinstalled', () => { deferredInstall = null; $('#inst').hidden = true; toast('Curio est installée'); });
addEventListener('keydown', e => {
  if (e.target.closest && e.target.closest('input')) return;
  if (modals.length) { if (e.key === 'Escape') closeModal(); return; }
  if (!$('#v-feed').classList.contains('on')) return;
  const c = F.active;
  if (e.key === 'ArrowDown' || e.key === 'j') { e.preventDefault(); nextCard(1); }
  else if (e.key === 'ArrowUp' || e.key === 'k') { e.preventDefault(); nextCard(-1); }
  else if (e.key === 'ArrowRight' && c) { e.preventDefault(); go(c, 1); }
  else if (e.key === 'ArrowLeft' && c) { e.preventDefault(); go(c, -1); }
  else if (e.key === 'l' && c) { const it = ITEMS.get(c.dataset.id); setLike(it, !S.likes[it.id]); }
});
addEventListener('online', () => { OFFLINE = false; setBanner(); F.exhausted = false; fill(); });
addEventListener('offline', () => { OFFLINE = true; setBanner(); });
addEventListener('pagehide', () => { if (F.active) deactivate(F.active); try { S.seen = [...seen].slice(-4000); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* rien */ } });

/* ================= démarrage ================= */
renderChips();
updSavedCount();
makeLoader();
fill();
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  try { navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) { /* non disponible */ }
}
window.__curio = { get S() { return S; }, F, FI, THEMES, ITEMS, cardEl, openViewer, openReader, parseExtract, sentences, take };
}
