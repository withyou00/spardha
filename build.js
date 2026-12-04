#!/usr/bin/env node
/* =====================================================================
   ಸ್ಪರ್ಧಾ ಮಿತ್ರ – ಸ್ಥಿರ ಪುಟ ತಯಾರಕ
   exams.js, questions.js, posts.js ಫೈಲ್‌ಗಳಿಂದ ಪ್ರತಿ ಲೇಖನ, ಉದ್ಯೋಗ ಮಾಹಿತಿ, ಅಧ್ಯಯನ ಟಿಪ್ಪಣಿ ಮತ್ತು
   ಹಳೆಯ ಪತ್ರಿಕೆಗೆ ಪ್ರತ್ಯೇಕ ಪುಟ + sitemap.xml ತಯಾರಿಸುತ್ತದೆ (_site ಫೋಲ್ಡರ್).
   GitHub ಪ್ರತಿ ಅಪ್‌ಲೋಡ್ ನಂತರ ಇದನ್ನು ತಾನಾಗಿಯೇ ಓಡಿಸುತ್ತದೆ. ಕೈಯಿಂದ: node build.js
   ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ಪ್ಯಾಕೇಜ್ ಬೇಕಿಲ್ಲ.
   ===================================================================== */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SRC = __dirname, OUT = path.join(SRC, '_site');

function load(file) {
  const ctx = { window: {} }, p = path.join(SRC, file);
  if (!fs.existsSync(p)) return ctx.window;
  try { vm.runInNewContext(fs.readFileSync(p, 'utf8'), ctx, { filename: file }); }
  catch (e) { console.error(`✗ ${file} ಫೈಲ್‌ನಲ್ಲಿ ದೋಷ: ${e.message}`); process.exit(1); }
  return ctx.window;
}
const W = load('exams.js'), SITE = W.SITE || {}, EXAMS = W.EXAMS || [];
const QUESTIONS = (load('questions.js').QUESTIONS || []);
const ALLPOSTS = (load('posts.js').POSTS || []);
const NOTES = (load('notes.js').NOTES || []), BODIES = (load('notebodies.js').NOTE_BODIES || {});
const BASE = String(SITE.url || '').replace(/\/+$/, '');
const NAME = SITE.name || 'ಸ್ಪರ್ಧಾ ಮಿತ್ರ';
const MONTHS = ['ಜನವರಿ','ಫೆಬ್ರವರಿ','ಮಾರ್ಚ್','ಏಪ್ರಿಲ್','ಮೇ','ಜೂನ್','ಜುಲೈ','ಆಗಸ್ಟ್','ಸೆಪ್ಟೆಂಬರ್','ಅಕ್ಟೋಬರ್','ನವೆಂಬರ್','ಡಿಸೆಂಬರ್'];
const TYPES = { ca: 'ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ', job: 'ಉದ್ಯೋಗ ಮಾಹಿತಿ', study: 'ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ' };
const warnings = [];

/* ---------- helpers ---------- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isDate = s => /^\d{4}-\d{2}-\d{2}$/.test(String(s || ''));
function kdate(s) { if (!isDate(s)) return String(s || ''); const [y, m, d] = s.split('-').map(Number); return `${d} ${MONTHS[m - 1]} ${y}`; }
const monthLabel = ym => `${MONTHS[+ym.slice(5, 7) - 1]} ${ym.slice(0, 4)}`;
const safeUrl = u => { u = String(u || '').trim(); return /^https?:\/\//i.test(u) || /^[\w.-]+\.pdf$/i.test(u) || /^pdf\/[\w.-]+\.pdf$/i.test(u) ? u : ''; };
function write(file, html) {
  const p = path.join(OUT, file); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, html);
  pages.push(file);
}
function copy(from, to) {
  const s = path.join(SRC, from); if (!fs.existsSync(s)) return;
  const d = path.join(OUT, to || from);
  if (fs.statSync(s).isDirectory()) { fs.mkdirSync(d, { recursive: true }); for (const f of fs.readdirSync(s)) copy(path.join(from, f), path.join(to || from, f)); }
  else { fs.mkdirSync(path.dirname(d), { recursive: true }); fs.copyFileSync(s, d); }
}

/* very small text format: "## ಶೀರ್ಷಿಕೆ", "- ಪಟ್ಟಿ", **ದಪ್ಪ**, [ಹೆಸರು](https://...) and blank line = new paragraph */
function inline(t) {
  return t.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
}
function md(src) {
  const out = []; let para = [], list = null;
  const fp = () => { if (para.length) { out.push('<p>' + inline(esc(para.join(' '))) + '</p>'); para = []; } };
  const fl = () => { if (list) { out.push('<ul>' + list.map(x => '<li>' + inline(esc(x)) + '</li>').join('') + '</ul>'); list = null; } };
  for (const raw of String(src || '').replace(/\r/g, '').split('\n')) {
    const l = raw.trim(); let m;
    if (!l) { fp(); fl(); continue; }
    if ((m = l.match(/^(#{2,3})\s+(.*)$/))) { fp(); fl(); const h = m[1].length; out.push(`<h${h}>${inline(esc(m[2]))}</h${h}>`); continue; }
    if ((m = l.match(/^[-*•]\s+(.*)$/))) { fp(); (list || (list = [])).push(m[1]); continue; }
    fl(); para.push(l);
  }
  fp(); fl(); return out.join('\n');
}

/* ---------- posts: validate ---------- */
const seen = new Set();
const POSTS = ALLPOSTS.filter(p => {
  if (!p || p.status !== 'published') return false;
  if (p.demo && !SITE.showDemo) return false;
  const why = [];
  if (!TYPES[p.type]) why.push('type');
  if (!/^[a-z0-9][a-z0-9-]*$/.test(p.slug || '')) why.push('slug (ಇಂಗ್ಲಿಷ್ ಸಣ್ಣ ಅಕ್ಷರ, ಅಂಕಿ, - ಮಾತ್ರ)');
  if (!String(p.title || '').trim()) why.push('title');
  if (!isDate(p.date)) why.push('date (YYYY-MM-DD)');
  const key = p.type + '/' + p.slug;
  if (seen.has(key)) why.push('ಇದೇ slug ಮತ್ತೊಮ್ಮೆ ಇದೆ');
  if (why.length) { warnings.push(`ಲೇಖನ ಬಿಡಲಾಗಿದೆ "${p.title || p.id}": ${why.join(', ')}`); return false; }
  seen.add(key); return true;
}).sort((a, b) => b.date.localeCompare(a.date) || String(a.title).localeCompare(String(b.title)));
const CA = POSTS.filter(p => p.type === 'ca'), JOBS = POSTS.filter(p => p.type === 'job'), STUDY = POSTS.filter(p => p.type === 'study');
const DIR = { ca: 'c', job: 'j', study: 's' };
const postFile = p => `${DIR[p.type]}/${p.slug}.html`;

/* ---------- questions: published PYQ papers ---------- */
const validQ = q => q && q.id && q.status === 'verified' && q.type === 'pyq' && String(q.q || '').trim() && Array.isArray(q.o) && q.o.length === 4 && [1, 2, 3, 4].includes(+q.a);
const PAPERS = new Map();
QUESTIONS.filter(validQ).forEach(q => {
  const ex = EXAMS.find(e => e.code === q.exam); if (!ex) return;
  const k = `${q.exam}-${q.year}-p${String(q.paper || '1').toLowerCase().replace(/[^a-z0-9]/g, '')}`;
  if (!PAPERS.has(k)) PAPERS.set(k, { file: `papers/${k.toLowerCase()}.html`, ex, year: q.year, paper: q.paper || '1', qs: [] });
  PAPERS.get(k).qs.push(q);
});
for (const p of PAPERS.values()) p.qs.sort((a, b) => (+a.qno || 0) - (+b.qno || 0));
const paperList = [...PAPERS.values()].sort((a, b) => a.ex.code.localeCompare(b.ex.code) || String(b.year).localeCompare(String(a.year)) || String(a.paper).localeCompare(String(b.paper)));

/* ---------- layout ---------- */
const NAV = [['ca', 'current-affairs.html', 'ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ'], ['jobs', 'jobs.html', 'ಉದ್ಯೋಗ ಮಾಹಿತಿ'], ['study', 'notes.html', 'ಟಿಪ್ಪಣಿಗಳು'],
  ['mag', 'magazine.html', 'ಮಾಸಪತ್ರಿಕೆ'], ['papers', 'papers.html', 'ಹಳೆಯ ಪತ್ರಿಕೆಗಳು'], ['tests', 'index.html#tests', 'ಟೆಸ್ಟ್'], ['mine', 'index.html#my-practice', 'ನನ್ನ ಅಭ್ಯಾಸ']];
const navLinks = (r, active) => NAV.map(([k, h, l]) => `<a data-k="${k}" href="${r}${h}"${k === active ? ' class="on"' : ''}>${l}</a>`).join('');
const FONTS = '<link rel="preload" href="__R__fonts/AnekKannada-Variable.woff2" as="font" type="font/woff2" crossorigin>';
const ADS = SITE.adsenseClient ? `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${esc(SITE.adsenseClient)}" crossorigin="anonymous"></script>` : '';
const LASTDATE_JS = `<script>{const t=new Date();t.setHours(0,0,0,0);document.querySelectorAll('[data-last]').forEach(e=>{const[y,m,d]=e.dataset.last.split('-').map(Number);if(!d)return;const n=Math.round((new Date(y,m-1,d)-t)/864e5);e.classList.add(n<0?'closed':'open');if(n<0)e.textContent='ಮುಕ್ತಾಯವಾಗಿದೆ ('+e.textContent+')';else e.textContent+=n===0?' (ಇಂದೇ ಕೊನೆ)':' ('+n+' ದಿನ ಬಾಕಿ)'})}</script>`;

function page({ file, title, desc, body, active, ld, noindex, type }) {
  const r = '../'.repeat(file.split('/').length - 1), canon = BASE ? `${BASE}/${file}` : '';
  return `<!DOCTYPE html>
<html lang="kn">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} | ${esc(NAME)}</title>
<meta name="description" content="${esc(desc)}">
${canon ? `<link rel="canonical" href="${esc(canon)}"><meta property="og:url" content="${esc(canon)}">` : ''}
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:type" content="${type || 'website'}"><meta property="og:site_name" content="${esc(NAME)}"><meta property="og:locale" content="kn_IN">
${noindex ? '<meta name="robots" content="noindex">' : ''}
${FONTS.replace('__R__', r)}
<link rel="stylesheet" href="${r}site.css">
${ADS}
${ld ? `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
${mast(r, active)}
<main>
${body}
</main>
${footer(r)}
<script src="${r}exams.js"></script><script src="${r}masthead.js"></script>
${LASTDATE_JS}
</body>
</html>
`;
}
function mast(r, active) {
  return `<div class="dateline"><div class="wrap"><span data-today></span><label>ನನ್ನ ಪರೀಕ್ಷೆ <select data-examsel data-root="${r}" aria-label="ನನ್ನ ಪರೀಕ್ಷೆ"></select></label></div></div>
<header class="mast"><div class="wrap"><a class="logo" href="${r}index.html">${esc(NAME)}</a><p class="tag">ಕರ್ನಾಟಕದ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳ ಉಚಿತ ಕನ್ನಡ ವೇದಿಕೆ</p></div></header>
<div class="navrow"><div class="wrap"><nav class="nav">${navLinks(r, active)}</nav></div></div>`;
}
function footer(r) {
  return `<footer><div class="wrap"><p><b>${esc(NAME)}</b> — ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷಾರ್ಥಿಗಳಿಗೆ ಉಚಿತ ಅಭ್ಯಾಸ ವೇದಿಕೆ. ಹಳೆಯ ಪ್ರಶ್ನೆಗಳ ಉತ್ತರಗಳು ಆಯಾ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರಗಳ ಅಧಿಕೃತ ಅಂತಿಮ ಕೀ ಉತ್ತರಗಳನ್ನು ಆಧರಿಸಿವೆ.</p>
<p><a href="${r}about.html">ನಮ್ಮ ಬಗ್ಗೆ</a> · <a href="${r}contact.html">ಸಂಪರ್ಕ</a> · <a href="${r}privacy.html">ಗೌಪ್ಯತಾ ನೀತಿ</a>${SITE.youtube ? ` · <a href="${esc(SITE.youtube)}" target="_blank" rel="noopener">YouTube</a>` : ''}${SITE.telegram ? ` · <a href="${esc(SITE.telegram)}" target="_blank" rel="noopener">Telegram</a>` : ''}</p></div></footer>`;
}
const head = (crumbs, h1, extra) => `<div class="pagehead"><div class="wrap"><div class="crumb">${crumbs.map(([h, l]) => h ? `<a href="${h}">${esc(l)}</a>` : esc(l)).join(' › ')}</div><h1>${esc(h1)}</h1>${extra || ''}</div></div>`;
const chips = arr => (arr || []).filter(Boolean).map(t => `<span class="chip">${esc(t)}</span>`).join('');
const linkBtns = (links, r) => {
  const ok = (links || []).map(l => ({ label: String(l.label || '').trim() || 'ಲಿಂಕ್', url: safeUrl(l.url) })).filter(l => l.url);
  return ok.length ? `<div class="links">${ok.map((l, i) => `<a class="btn${i ? ' ghost' : ''}" href="${esc(/^https?:/i.test(l.url) ? l.url : r + l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join('')}</div>` : '';
};
const item = (p, r, when) => `<a class="item" href="${r}${postFile(p)}"><span class="when">${when || `<time datetime="${p.date}">${esc(kdate(p.date))}</time>`}</span><div><h3>${esc(p.title)}</h3>${p.summary ? `<p>${esc(p.summary)}</p>` : ''}${(p.tags || []).length ? `<div class="chips">${chips(p.tags.slice(0, 3))}</div>` : ''}</div></a>`;
const jobWhen = p => p.lastDate && isDate(p.lastDate) ? `<span data-last="${p.lastDate}">${esc(kdate(p.lastDate))}</span>` : `<time>${esc(kdate(p.date))}</time>`;
const demoNote = p => p.demo ? '<p class="notice">ಇದು ಡೆಮೊ ಪುಟ — ನಿಜವಾದ ಮಾಹಿತಿ ಅಲ್ಲ.</p>' : '';
const ldArticle = (p, file) => ({ '@context': 'https://schema.org', '@type': p.type === 'ca' ? 'NewsArticle' : 'Article', headline: p.title, description: p.summary || '',
  datePublished: p.date, dateModified: p.updated || p.date, inLanguage: 'kn', author: { '@type': 'Organization', name: NAME }, publisher: { '@type': 'Organization', name: NAME },
  ...(BASE ? { mainEntityOfPage: `${BASE}/${file}` } : {}) });

/* ---------- build ---------- */
const pages = [];
fs.rmSync(OUT, { recursive: true, force: true }); fs.mkdirSync(OUT, { recursive: true });

// 1. ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ
const caMonths = [...new Set(CA.map(p => p.date.slice(0, 7)))].sort().reverse();
const monthNav = (r, on) => caMonths.length ? `<div class="months">${caMonths.map(m => `<a href="${r}current-affairs-${m}.html"${m === on ? ' class="on"' : ''}>${monthLabel(m)} (${CA.filter(p => p.date.startsWith(m)).length})</a>`).join('')}</div>` : '';
const byDay = (list, r) => { const days = [...new Set(list.map(p => p.date))]; return days.map(d => `<div class="daygroup"><h3>${esc(kdate(d))}</h3><div class="list">${list.filter(p => p.date === d).map(p => item(p, r, ' ')).join('')}</div></div>`).join(''); };
const quizBtn = r => `<div class="opts"><a class="btn" href="${r}index.html#ca-quiz">ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ ಕ್ವಿಜ್ ಬರೆಯಿರಿ</a></div>`;
write('current-affairs.html', page({ file: 'current-affairs.html', active: 'ca', title: 'ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ – ದೈನಂದಿನ ಕನ್ನಡ ಲೇಖನಗಳು',
  desc: 'KAS, PSI, FDA, SDA, GPSTR ಪರೀಕ್ಷೆಗಳಿಗೆ ದಿನಾಂಕವಾರು ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ ಲೇಖನಗಳು ಮತ್ತು ಕ್ವಿಜ್, ಕನ್ನಡದಲ್ಲಿ.',
  body: head([['index.html', 'ಮುಖಪುಟ'], ['', 'ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ']], 'ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ', '<p>ದಿನಾಂಕವಾರು ಲೇಖನಗಳು, ಪರೀಕ್ಷೆಗೆ ಮುಖ್ಯ ಅಂಶಗಳು ಮತ್ತು ಅಧಿಕೃತ ಮೂಲಗಳೊಂದಿಗೆ.</p>') +
    `<div class="wrap band">${monthNav('', '')}${quizBtn('')}${CA.length ? byDay(CA.slice(0, 40), '') : '<div class="empty">ಲೇಖನಗಳು ಶೀಘ್ರದಲ್ಲಿ.</div>'}</div>` }));
for (const m of caMonths) {
  const list = CA.filter(p => p.date.startsWith(m)), f = `current-affairs-${m}.html`;
  write(f, page({ file: f, active: 'ca', title: `ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ ${monthLabel(m)}`, desc: `${monthLabel(m)} ತಿಂಗಳ ಎಲ್ಲಾ ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ ಲೇಖನಗಳು (${list.length}) ಒಂದೇ ಪುಟದಲ್ಲಿ.`,
    body: head([['index.html', 'ಮುಖಪುಟ'], ['current-affairs.html', 'ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ'], ['', monthLabel(m)]], `ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ – ${monthLabel(m)}`) +
      `<div class="wrap band">${monthNav('', m)}${quizBtn('')}${byDay(list, '')}</div>` }));
}

// 2. ಲೇಖನ ಪುಟಗಳು
const listPage = { ca: ['current-affairs.html', 'ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ'], job: ['jobs.html', 'ಉದ್ಯೋಗ ಮಾಹಿತಿ'], study: ['study.html', 'ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ'] };
const activeOf = { ca: 'ca', job: 'jobs', study: 'study' };
for (const p of POSTS) {
  const f = postFile(p), r = '../', same = POSTS.filter(x => x.type === p.type), i = same.indexOf(p);
  const crumbs = [[r + 'index.html', 'ಮುಖಪುಟ'], [r + listPage[p.type][0], listPage[p.type][1]]];
  if (p.type === 'ca') crumbs.push([`${r}current-affairs-${p.date.slice(0, 7)}.html`, monthLabel(p.date.slice(0, 7))]);
  if (p.type === 'study' && p.subject) crumbs.push([`${r}study.html#${encodeURIComponent(p.subject)}`, p.subject]);
  const meta = `<div class="meta"><time datetime="${p.date}">${esc(kdate(p.date))}</time>${chips(p.tags)}${chips(p.exams)}</div>`;
  let main = demoNote(p) + (p.summary ? `<p class="lead">${esc(p.summary)}</p>` : '');
  if (p.type === 'job') {
    const facts = (p.facts || []).filter(x => Array.isArray(x) && x[0]);
    if (p.lastDate && isDate(p.lastDate)) main += `<p>ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಕೊನೆಯ ದಿನಾಂಕ: <b data-last="${p.lastDate}">${esc(kdate(p.lastDate))}</b></p>`;
    if (facts.length) main += `<table class="facts"><tbody>${facts.map(([k, v]) => `<tr><th>${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody></table>`;
    main += linkBtns(p.links, r);
  }
  main += md(p.body);
  if (p.type !== 'job' && (p.links || []).length) main += `<h2>${p.type === 'study' ? 'ಡೌನ್‌ಲೋಡ್ ಮತ್ತು ಮೂಲಗಳು' : 'ಮೂಲ'}</h2>` + linkBtns(p.links, r);
  if (p.type === 'job') main += '<p class="src">ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಯನ್ನು ಪೂರ್ಣವಾಗಿ ಓದಿ. ದಿನಾಂಕಗಳು ಬದಲಾಗಬಹುದು.</p>';
  if (p.type === 'ca') main += quizBtn(r);
  const prev = same[i + 1], next = same[i - 1];
  main += `<div class="tnav" style="margin-top:24px"><div>${prev ? `<a href="${r}${postFile(prev)}">← ${esc(prev.title)}</a>` : ''}</div><div>${next ? `<a href="${r}${postFile(next)}">${esc(next.title)} →</a>` : ''}</div></div>`;
  const rel = (p.type === 'study' ? same.filter(x => x !== p && x.subject === p.subject) : same.filter(x => x !== p)).slice(0, 6);
  const aside = `<aside class="side"><h3>${p.type === 'study' ? 'ಇದೇ ವಿಷಯದ ಇತರ ಟಿಪ್ಪಣಿಗಳು' : p.type === 'job' ? 'ಇತರ ಉದ್ಯೋಗ ಮಾಹಿತಿ' : 'ಇತ್ತೀಚಿನ ಲೇಖನಗಳು'}</h3>${rel.length ? rel.map(x => `<a class="s" href="${r}${postFile(x)}">${esc(x.title)}</a>`).join('') : '<p class="src">ಶೀಘ್ರದಲ್ಲಿ</p>'}
    <h3 style="margin-top:18px">ಅಭ್ಯಾಸ ಮಾಡಿ</h3><a class="s" href="${r}index.html#tests">ಆನ್‌ಲೈನ್ ಟೆಸ್ಟ್</a><a class="s" href="${r}papers.html">ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು</a></aside>`;
  write(f, page({ file: f, active: activeOf[p.type], title: p.title, desc: p.summary || p.title, type: 'article', ld: ldArticle(p, f), noindex: p.demo,
    body: head(crumbs, p.title, meta) + `<div class="wrap band two"><article class="prose">${main}</article>${aside}</div>` }));
}

// 3. ಉದ್ಯೋಗ ಮಾಹಿತಿ ಪಟ್ಟಿ
write('jobs.html', page({ file: 'jobs.html', active: 'jobs', title: 'ಉದ್ಯೋಗ ಮಾಹಿತಿ – ಕರ್ನಾಟಕ ಸರ್ಕಾರಿ ನೇಮಕಾತಿ ಅಧಿಸೂಚನೆಗಳು',
  desc: 'KPSC, KEA, ಪೊಲೀಸ್, ಶಿಕ್ಷಕರು, RRB, SSC ಹೊಸ ನೇಮಕಾತಿ ಅಧಿಸೂಚನೆಗಳು, ಅರ್ಹತೆ ಮತ್ತು ಕೊನೆಯ ದಿನಾಂಕ — ಕನ್ನಡದಲ್ಲಿ.',
  body: head([['index.html', 'ಮುಖಪುಟ'], ['', 'ಉದ್ಯೋಗ ಮಾಹಿತಿ']], 'ಉದ್ಯೋಗ ಮಾಹಿತಿ', '<p>ಹೊಸ ನೇಮಕಾತಿ ಅಧಿಸೂಚನೆಗಳು. ಎಡಭಾಗದಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಲು ಕೊನೆಯ ದಿನಾಂಕ.</p>') +
    `<div class="wrap band">${JOBS.length ? `<div class="list">${JOBS.map(p => item(p, '', jobWhen(p))).join('')}</div>` : '<div class="empty">ಉದ್ಯೋಗ ಮಾಹಿತಿ ಶೀಘ್ರದಲ್ಲಿ.</div>'}</div>` }));

// 4. ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ ಪಟ್ಟಿ
const subjects = [...new Set(STUDY.map(p => p.subject || 'ಇತರೆ'))];
write('study.html', page({ file: 'study.html', active: 'study', title: 'ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ – ವಿಷಯವಾರು ಟಿಪ್ಪಣಿಗಳು ಮತ್ತು PDF',
  desc: 'ಇತಿಹಾಸ, ಭೂಗೋಳ, ಸಂವಿಧಾನ, ಅರ್ಥಶಾಸ್ತ್ರ, ವಿಜ್ಞಾನ, ಶೈಕ್ಷಣಿಕ ಮನೋವಿಜ್ಞಾನ — ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳಿಗೆ ಕನ್ನಡ ಟಿಪ್ಪಣಿಗಳು.',
  body: head([['index.html', 'ಮುಖಪುಟ'], ['', 'ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ']], 'ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ', '<p>ವಿಷಯವಾರು ಸರಳ ಟಿಪ್ಪಣಿಗಳು ಮತ್ತು ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದಾದ PDF‌ಗಳು.</p>') +
    `<div class="wrap band">${subjects.length ? `<div class="months">${subjects.map(s => `<a href="#${encodeURIComponent(s)}">${esc(s)}</a>`).join('')}</div>` +
      subjects.map(s => `<section id="${esc(encodeURIComponent(s))}" class="daygroup"><h3>${esc(s)}</h3><div class="list">${STUDY.filter(p => (p.subject || 'ಇತರೆ') === s).map(p => item(p, '')).join('')}</div></section>`).join('')
      : '<div class="empty">ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ ಶೀಘ್ರದಲ್ಲಿ.</div>'}</div>` }));

// 4b. ಟಿಪ್ಪಣಿಗಳು: ವಿಷಯ → ವಿಭಾಗ → ಅಧ್ಯಾಯ (ವಿಷಯ ಇರುವ ಅಧ್ಯಾಯಗಳಿಗೆ ಮಾತ್ರ ಪುಟ)
const chKey = (s, sec, c) => `${s.id}/${sec.id}/${c.id}`;
const qByCh = new Map();
QUESTIONS.filter(q => q && q.id && q.status === 'verified' && String(q.q || '').trim() && Array.isArray(q.o) && q.o.length === 4 && [1, 2, 3, 4].includes(+q.a)).forEach(q => {
  const k = q.chapter || q.ref; if (!k) return; if (!qByCh.has(k)) qByCh.set(k, []); qByCh.get(k).push(q);
});
const known = new Set();
NOTES.forEach(s => s.sections.forEach(sec => { const ids = new Set(); sec.chs = sec.ch.map(x => {
  const i = x.indexOf(':'), c = { id: x.slice(0, i), name: x.slice(i + 1) };
  if (!/^[a-z0-9-]+$/.test(c.id) || ids.has(c.id) || c.id === 'all') warnings.push(`notes.js: ಅಧ್ಯಾಯ ಐಡಿ ತಪ್ಪು/ಪುನರಾವರ್ತನೆ: ${s.id}/${sec.id}/${x}`);
  ids.add(c.id); known.add(chKey(s, sec, c));
  const b = BODIES[chKey(s, sec, c)] || {}, qs = qByCh.get(chKey(s, sec, c)) || [];
  if ((b.b || (b.pts || []).length) && !b.src) warnings.push(`notebodies.js: ಮೂಲ (src) ಇಲ್ಲ: ${chKey(s, sec, c)}`);
  c.b = b; c.pyq = qs.filter(q => q.type === 'pyq'); c.prac = qs.filter(q => q.type !== 'pyq'); c.ready = !!(b.b || (b.pts || []).length || qs.length);
  c.file = `n/${s.id}/${sec.id}/${c.id}.html`; return c; }); }));
Object.keys(BODIES).filter(k => !known.has(k)).forEach(k => warnings.push(`notebodies.js: ಈ ಕೀ notes.js ನಲ್ಲಿ ಇಲ್ಲ: ${k}`));
const KC = i => 'k' + (i % 6 + 1);
const qHtml = (q, n) => `<div class="qa"><p><b>${n}.</b> ${esc(q.q)}</p><ol type="A">${q.o.map(o => `<li>${esc(o)}</li>`).join('')}</ol>
  <details><summary>ಉತ್ತರ ನೋಡಿ</summary><p class="open">ಸರಿ ಉತ್ತರ: (${'ABCD'[q.a - 1]}) ${esc(q.o[q.a - 1])}</p>${q.exp ? `<p>${esc(q.exp)}</p>` : ''}${q.source ? `<p class="src">ಮೂಲ: ${esc(q.source)}</p>` : ''}</details></div>`;
const pyqHtml = q => qHtml(q, '•').replace('<b>•.</b>', `<span class="chip">${esc(q.exam)} ${esc(q.year)}</span>`);
const chBody = c => `${c.b.b ? `<div class="prose">${md(c.b.b)}</div>` : ''}
  ${(c.b.pts || []).length ? `<div class="pts prose"><h2>ಒಂದು ಸಾಲಿನ ಪ್ರಮುಖ ಅಂಶಗಳು</h2><ul>${c.b.pts.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
  ${c.b.src ? `<p class="src">ಮೂಲ: ${esc(c.b.src)}</p>` : ''}`;
const secReady = sec => sec.chs.filter(c => c.ready);
write('notes.html', page({ file: 'notes.html', active: 'study', title: 'ಟಿಪ್ಪಣಿಗಳು – ವಿಷಯವಾರು, ವಿಭಾಗವಾರು, ಅಧ್ಯಾಯವಾರು',
  desc: 'ಇತಿಹಾಸ, ಭೂಗೋಳ, ಕರ್ನಾಟಕ ವಿಶೇಷ, ವಿಜ್ಞಾನ, ಸಂವಿಧಾನ, ಅರ್ಥಶಾಸ್ತ್ರ, ಸಾಮಾನ್ಯ ಜ್ಞಾನ — ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳ ಕನ್ನಡ ಟಿಪ್ಪಣಿಗಳು, ಹಿಂದಿನ ಪ್ರಶ್ನೆಗಳೊಂದಿಗೆ.',
  body: head([['index.html', 'ಮುಖಪುಟ'], ['', 'ಟಿಪ್ಪಣಿಗಳು']], 'ಟಿಪ್ಪಣಿಗಳು', '<p>ವಿಷಯ ಆರಿಸಿ → ವಿಭಾಗ → ಅಧ್ಯಾಯ. ಪ್ರತಿ ಅಧ್ಯಾಯದಲ್ಲಿ ಟಿಪ್ಪಣಿ, ಒಂದು ಸಾಲಿನ ಅಂಶಗಳು ಮತ್ತು ಹಿಂದಿನ ಪ್ರಶ್ನೆಗಳು.</p>') +
    `<div class="wrap band"><div class="subjgrid">${NOTES.map((s, i) => { const all = s.sections.flatMap(x => x.chs), rd = all.filter(c => c.ready).length;
      return `<a class="subjcard ${KC(i)}" href="n/${s.id}.html"><span class="ic">${s.icon}</span><h3>${esc(s.name)}</h3><p>${s.sections.length} ವಿಭಾಗ · ${all.length} ಅಧ್ಯಾಯ · ${rd} ಸಿದ್ಧ</p><div class="secs">${s.sections.map(x => `<span>${esc(x.name)}</span>`).join('')}</div></a>`; }).join('')}</div>
      <p style="margin-top:26px"><a class="btn ghost" href="study.html">ಇತರ ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ ಮತ್ತು PDF →</a></p></div>` }));
NOTES.forEach((s, si) => {
  write(`n/${s.id}.html`, page({ file: `n/${s.id}.html`, active: 'study', title: `${s.name} – ಟಿಪ್ಪಣಿಗಳು`, desc: `${s.name}: ${s.sections.map(x => x.name).join(', ')} — ಅಧ್ಯಾಯವಾರು ಕನ್ನಡ ಟಿಪ್ಪಣಿಗಳು.`,
    body: head([['../index.html', 'ಮುಖಪುಟ'], ['../notes.html', 'ಟಿಪ್ಪಣಿಗಳು'], ['', s.name]], `${s.icon} ${s.name}`) +
      `<div class="wrap band ${KC(si)}">${s.sections.map(sec => `<section class="secblock"><h2>${esc(sec.name)}</h2>
        <ul class="chlist">${sec.chs.map(c => c.ready ? `<li><a href="../${c.file}">${esc(c.name)}</a><small>${c.pyq.length ? c.pyq.length + ' PYQ' : ''}</small></li>` : `<li><span class="soon">${esc(c.name)}</span><small>ಶೀಘ್ರದಲ್ಲಿ</small></li>`).join('')}</ul>
        ${secReady(sec).length ? `<div class="secacts"><a class="btn" href="../n/${s.id}/${sec.id}/all.html">📄 ಪೂರ್ಣ ವಿಭಾಗದ ಟಿಪ್ಪಣಿ (PDF)</a></div>` : ''}</section>`).join('')}</div><script>addEventListener('beforeprint',()=>document.querySelectorAll('details').forEach(d=>d.open=true))</script>` }));
  s.sections.forEach(sec => {
    const rd = secReady(sec); if (!rd.length) return;
    sec.chs.forEach((c, ci) => { if (!c.ready) return;
      const prev = rd[rd.indexOf(c) - 1], next = rd[rd.indexOf(c) + 1], R = '../../../';
      write(c.file, page({ file: c.file, active: 'study', title: `${c.name} – ${sec.name} ಟಿಪ್ಪಣಿ`, desc: `${s.name} › ${sec.name} › ${c.name}: ಟಿಪ್ಪಣಿ, ಒಂದು ಸಾಲಿನ ಅಂಶಗಳು ಮತ್ತು ಹಿಂದಿನ ಪ್ರಶ್ನೆಗಳು.`, type: 'article',
        body: head([[R + 'index.html', 'ಮುಖಪುಟ'], [R + 'notes.html', 'ಟಿಪ್ಪಣಿಗಳು'], [R + `n/${s.id}.html`, s.name], ['', sec.name]], c.name, `<p class="meta"><span class="chip">${esc(s.name)}</span><span class="chip">${esc(sec.name)}</span></p>`) +
          `<div class="wrap band pcols">${chBody(c) || '<div class="empty">ಈ ಅಧ್ಯಾಯದ ಟಿಪ್ಪಣಿ ಶೀಘ್ರದಲ್ಲಿ. ಕೆಳಗಿನ ಪ್ರಶ್ನೆಗಳನ್ನು ಅಭ್ಯಾಸ ಮಾಡಿ.</div>'}
          ${c.pyq.length ? `<div class="prose"><h2>ಹಿಂದಿನ ವರ್ಷದ ಪ್ರಶ್ನೆಗಳು</h2>${c.pyq.map(pyqHtml).join('')}</div>` : ''}
          ${c.prac.length ? `<div class="prose"><h2>ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಗಳು</h2>${c.prac.map((q, i) => qHtml(q, i + 1)).join('')}</div>` : ''}
          <div class="chnav prose noprint"><div>${prev ? `<a href="${R + prev.file}">← ${esc(prev.name)}</a>` : ''}</div><div>${next ? `<a href="${R + next.file}">${esc(next.name)} →</a>` : ''}</div></div>
          <p class="noprint"><a class="btn ghost" href="all.html">📄 ಈ ವಿಭಾಗದ ಪೂರ್ಣ ಟಿಪ್ಪಣಿ (PDF)</a></p></div>` }));
    });
    const R = '../../../', af = `n/${s.id}/${sec.id}/all.html`;
    write(af, page({ file: af, active: 'study', title: `${s.name} – ${sec.name}: ಪೂರ್ಣ ವಿಭಾಗದ ಟಿಪ್ಪಣಿ`, desc: `${s.name} › ${sec.name}: ಎಲ್ಲಾ ಅಧ್ಯಾಯಗಳ ಟಿಪ್ಪಣಿ ಒಂದೇ ಪುಟದಲ್ಲಿ; PDF ಆಗಿ ಉಳಿಸಬಹುದು.`,
      body: head([[R + 'index.html', 'ಮುಖಪುಟ'], [R + 'notes.html', 'ಟಿಪ್ಪಣಿಗಳು'], [R + `n/${s.id}.html`, s.name], ['', sec.name]], `${s.name} – ${sec.name}`, '<p class="noprint"><button onclick="window.print()">🖨️ PDF ಆಗಿ ಉಳಿಸಿ / ಪ್ರಿಂಟ್</button> — ತೆರೆಯುವ ವಿಂಡೋದಲ್ಲಿ "Save as PDF" ಆರಿಸಿ.</p>') +
        `<div class="wrap band pcols">${rd.map(c => `<section class="chapter"><h2>${esc(c.name)}</h2>${chBody(c)}${c.pyq.length ? `<h3>ಹಿಂದಿನ ವರ್ಷದ ಪ್ರಶ್ನೆಗಳು</h3>${c.pyq.map(pyqHtml).join('')}` : ''}</section>`).join('')}</div><script>addEventListener('beforeprint',()=>document.querySelectorAll('details').forEach(d=>d.open=true))</script>` }));
  });
});

// 5. ಹಳೆಯ ಪತ್ರಿಕೆಗಳು
write('papers.html', page({ file: 'papers.html', active: 'papers', title: 'ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು ಮತ್ತು ಅಧಿಕೃತ ಕೀ ಉತ್ತರಗಳು',
  desc: `${EXAMS.map(e => e.code).join(', ')} ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು ಅಧಿಕೃತ ಕೀ ಉತ್ತರ ಮತ್ತು ವಿವರಣೆಯೊಂದಿಗೆ; ಆನ್‌ಲೈನ್ ಪರೀಕ್ಷೆಯಾಗಿಯೂ ಬರೆಯಬಹುದು.`,
  body: head([['index.html', 'ಮುಖಪುಟ'], ['', 'ಹಳೆಯ ಪತ್ರಿಕೆಗಳು']], 'ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು', '<p>ಪ್ರತಿ ಉತ್ತರ ಅಧಿಕೃತ ಅಂತಿಮ ಕೀ ಉತ್ತರದಿಂದ. ಓದಬಹುದು ಅಥವಾ ಸಮಯ ಮಿತಿಯೊಂದಿಗೆ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಬರೆಯಬಹುದು.</p>') +
    `<div class="wrap band">${EXAMS.map(e => { const ps = paperList.filter(p => p.ex === e);
      return `<section class="daygroup"><div class="sec"><h3>${esc(e.code)} – ${esc(e.full)}</h3><a href="index.html#${esc(e.hash)}">ಆನ್‌ಲೈನ್ ಟೆಸ್ಟ್ →</a></div>
      ${ps.length ? `<div class="list">${ps.map(p => `<a class="item" href="${p.file}"><span class="when">${esc(p.year)}</span><div><h3>${esc(e.code)} ${esc(p.year)} ಪತ್ರಿಕೆ ${esc(p.paper)}</h3><p>${p.qs.length} ಪ್ರಶ್ನೆಗಳು, ಉತ್ತರ ಮತ್ತು ವಿವರಣೆ ಸಹಿತ</p></div></a>`).join('')}</div>` : '<p class="src">ಪತ್ರಿಕೆಗಳನ್ನು ಸೇರಿಸಲಾಗುತ್ತಿದೆ.</p>'}</section>`; }).join('')}</div>` }));
for (const p of paperList) {
  const t = `${p.ex.code} ${p.year} ಪತ್ರಿಕೆ ${p.paper} ಪ್ರಶ್ನೆಪತ್ರಿಕೆ ಮತ್ತು ಕೀ ಉತ್ತರ`;
  const qs = p.qs.map(q => `<div class="pq"><p><b>${esc(q.qno || '')}.</b> ${esc(q.q)}</p><ol>${q.o.map((o, k) => `<li>${esc(o)}</li>`).join('')}</ol>
    <details><summary>ಉತ್ತರ ನೋಡಿ</summary><p class="open">ಸರಿ ಉತ್ತರ: (${q.a}) ${esc(q.o[q.a - 1])}</p>${q.exp ? `<p>${esc(q.exp)}</p>` : ''}${q.source ? `<p class="src">ಮೂಲ: ${esc(q.source)}</p>` : ''}</details></div>`).join('');
  write(p.file, page({ file: p.file, active: 'papers', title: t, desc: `${p.ex.full} ${p.year} ಪತ್ರಿಕೆ ${p.paper}: ${p.qs.length} ಪ್ರಶ್ನೆಗಳು, ಅಧಿಕೃತ ಕೀ ಉತ್ತರ ಮತ್ತು ವಿವರಣೆ.`,
    body: head([['../index.html', 'ಮುಖಪುಟ'], ['../papers.html', 'ಹಳೆಯ ಪತ್ರಿಕೆಗಳು'], ['', `${p.ex.code} ${p.year}`]], t) +
      `<div class="wrap band"><div class="opts"><a class="btn" href="../index.html#${esc(p.ex.hash)}">ಈ ಪತ್ರಿಕೆಯನ್ನು ಆನ್‌ಲೈನ್ ಪರೀಕ್ಷೆಯಾಗಿ ಬರೆಯಿರಿ</a></div><div class="prose">${qs}</div></div>` }));
}

// 6. ನಮ್ಮ ಬಗ್ಗೆ, ಸಂಪರ್ಕ, ಗೌಪ್ಯತಾ ನೀತಿ, 404
const contact = [SITE.email ? `ಇಮೇಲ್: <a href="mailto:${esc(SITE.email)}">${esc(SITE.email)}</a>` : '', SITE.whatsapp ? `WhatsApp: <a href="https://wa.me/${esc(SITE.whatsapp)}" target="_blank" rel="noopener">+${esc(SITE.whatsapp)}</a>` : '',
  SITE.telegram ? `Telegram: <a href="${esc(SITE.telegram)}" target="_blank" rel="noopener">${esc(SITE.telegram)}</a>` : ''].filter(Boolean);
const simple = (file, title, html) => write(file, page({ file, title, desc: title, body: head([['index.html', 'ಮುಖಪುಟ'], ['', title]], title) + `<div class="wrap band"><div class="prose">${html}</div></div>` }));
simple('about.html', 'ನಮ್ಮ ಬಗ್ಗೆ', `<p>${esc(NAME)} ಕರ್ನಾಟಕದ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷಾರ್ಥಿಗಳಿಗಾಗಿ ರೂಪಿಸಿದ ಉಚಿತ ಕನ್ನಡ ವೇದಿಕೆ. ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು, ಆನ್‌ಲೈನ್ ಟೆಸ್ಟ್, ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ, ಉದ್ಯೋಗ ಮಾಹಿತಿ ಮತ್ತು ಅಧ್ಯಯನ ಸಾಮಗ್ರಿ ಒಂದೇ ಕಡೆ ಸಿಗುವಂತೆ ಮಾಡುವುದು ನಮ್ಮ ಉದ್ದೇಶ.</p>
<h2>ನಿಖರತೆ</h2><ul><li>ಹಳೆಯ ಪ್ರಶ್ನೆಗಳ ಉತ್ತರಗಳನ್ನು ಆಯಾ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರದ ಅಧಿಕೃತ ಅಂತಿಮ ಕೀ ಉತ್ತರದಿಂದ ತೆಗೆದುಕೊಳ್ಳಲಾಗುತ್ತದೆ.</li><li>ಪ್ರತಿ ಪ್ರಶ್ನೆಯನ್ನು ಮೂಲ ಪತ್ರಿಕೆಯೊಂದಿಗೆ ಹೋಲಿಸಿ ಪರಿಶೀಲಿಸಿದ ನಂತರವೇ ಪ್ರಕಟಿಸಲಾಗುತ್ತದೆ.</li><li>ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ ಲೇಖನಗಳಿಗೆ ಅಧಿಕೃತ ಮೂಲದ ಲಿಂಕ್ ನೀಡಲಾಗುತ್ತದೆ.</li></ul>
<p>ತಪ್ಪು ಕಂಡರೆ ಪ್ರಶ್ನೆಯ ಕೆಳಗಿನ "ತಪ್ಪು ವರದಿ ಮಾಡಿ" ಬಟನ್ ಅಥವಾ <a href="contact.html">ಸಂಪರ್ಕ</a> ಪುಟ ಬಳಸಿ.</p>
<p>ಈ ತಾಣ ಯಾವುದೇ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆ ಅಥವಾ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರದ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಅಲ್ಲ. ಅಧಿಕೃತ ಮಾಹಿತಿಗಾಗಿ ಆಯಾ ಪ್ರಾಧಿಕಾರದ ವೆಬ್‌ಸೈಟ್ ನೋಡಿ.</p>`);
simple('contact.html', 'ಸಂಪರ್ಕ', `<p>ಸಲಹೆ, ತಪ್ಪು ವರದಿ ಅಥವಾ ಪ್ರಶ್ನೆಗಳಿಗೆ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.</p>${contact.length ? `<ul>${contact.map(c => `<li>${c}</li>`).join('')}</ul>` : '<p class="notice">ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ಶೀಘ್ರದಲ್ಲಿ ಸೇರಿಸಲಾಗುವುದು.</p>'}`);
simple('privacy.html', 'ಗೌಪ್ಯತಾ ನೀತಿ', `<p>${esc(NAME)} ಬಳಸಲು ಖಾತೆ ತೆರೆಯಬೇಕಿಲ್ಲ. ನಾವು ನಿಮ್ಮ ಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಇಮೇಲ್ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.</p>
<h2>ನಿಮ್ಮ ಸಾಧನದಲ್ಲಿ ಉಳಿಯುವ ಮಾಹಿತಿ</h2><p>ಟೆಸ್ಟ್ ಅಂಕಗಳು, ತಪ್ಪಿದ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಉಳಿಸಿದ ಪ್ರಶ್ನೆಗಳು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ localStorage‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ; ಅವು ನಮಗೆ ಕಳುಹಿಸಲ್ಪಡುವುದಿಲ್ಲ. ಬ್ರೌಸರ್ ಡೇಟಾ ಅಳಿಸಿದರೆ ಅವು ಅಳಿಯುತ್ತವೆ.</p>
<h2>ಜಾಹೀರಾತು ಮತ್ತು ಕುಕೀಗಳು</h2><p>ಈ ತಾಣದಲ್ಲಿ Google AdSense ಜಾಹೀರಾತುಗಳು ಇರಬಹುದು. Google ಸೇರಿದಂತೆ ಮೂರನೇ ವ್ಯಕ್ತಿ ಸಂಸ್ಥೆಗಳು ನಿಮ್ಮ ಹಿಂದಿನ ಭೇಟಿಗಳ ಆಧಾರದಲ್ಲಿ ಜಾಹೀರಾತು ತೋರಿಸಲು ಕುಕೀಗಳನ್ನು ಬಳಸುತ್ತವೆ. ವೈಯಕ್ತೀಕರಿಸಿದ ಜಾಹೀರಾತುಗಳನ್ನು <a href="https://adssettings.google.com" target="_blank" rel="noopener">Google ಜಾಹೀರಾತು ಸೆಟ್ಟಿಂಗ್</a>‌ನಲ್ಲಿ ಆಫ್ ಮಾಡಬಹುದು. ವಿವರಗಳಿಗೆ <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener">Google ಜಾಹೀರಾತು ನೀತಿ</a> ನೋಡಿ.</p>
<h2>ಹೊರಗಿನ ಲಿಂಕ್‌ಗಳು</h2><p>ಅಧಿಸೂಚನೆ ಮತ್ತು ಮೂಲಗಳಿಗಾಗಿ ನೀಡಿದ ಸರ್ಕಾರಿ ಮತ್ತು ಇತರ ವೆಬ್‌ಸೈಟ್‌ಗಳ ಗೌಪ್ಯತಾ ನೀತಿಗೆ ಆಯಾ ತಾಣಗಳೇ ಜವಾಬ್ದಾರರು.</p>
${contact.length ? `<h2>ಸಂಪರ್ಕ</h2><ul>${contact.map(c => `<li>${c}</li>`).join('')}</ul>` : ''}`);
write('404.html', page({ file: '404.html', title: 'ಪುಟ ಸಿಗಲಿಲ್ಲ', desc: 'ಪುಟ ಸಿಗಲಿಲ್ಲ', noindex: true,
  body: `<div class="wrap band"><h1>ಈ ಪುಟ ಸಿಗಲಿಲ್ಲ</h1><p><a class="btn" href="index.html">ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ</a></p></div>` }));

// 6b. ಮಾಸಪತ್ರಿಕೆ (ಮಾದರಿ ಸಂಚಿಕೆ): ಇತ್ತೀಚಿನ ತಿಂಗಳ ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ ಲೇಖನಗಳು + ಪರಿಶೀಲಿತ ಪ್ರಶ್ನೆಗಳಿಂದ ತಾನಾಗಿ ರಚನೆ
{
  const ym = CA.length ? CA[0].date.slice(0, 7) : '';
  const stories = CA.filter(p => p.date.startsWith(ym)).sort((a, b) => a.date.localeCompare(b.date));
  const qs = QUESTIONS.filter(q => q.status === 'verified' && q.type === 'practice' && String(q.ca || '').startsWith(ym) && Array.isArray(q.o) && q.o.length === 4);
  const [yy, mm] = ym.split('-').map(Number), mname = MONTHS[(mm || 1) - 1] || '';
  const kar = stories.filter(p => /ಕರ್ನಾಟಕ|ಕನ್ನಡ/.test(p.title + ' ' + (p.tags || []).join(' ')));
  const num = new Map(stories.map((p, i) => [p, i + 1]));
  const L = ['೧', '೨', '೩', '೪'];
  const PAL = ['#c1121f', '#1565c0', '#2e7d32', '#6a1b9a', '#e65100', '#00838f', '#ad1457', '#4e5d00'];
  const col = i => PAL[(i - 1) % PAL.length];
  const ICONS = [[/ಕ್ರೀಡೆ|ಚೆಸ್/, '♟️'], [/ರಕ್ಷಣೆ|ನೌಕಾ/, '⚓'], [/ಪ್ರಶಸ್ತಿ/, '🏆'], [/ರಾಜಕೀಯ|ಸಂಸತ್ತು|ಮಸೂದೆ/, '🏛️'], [/ಆರ್ಥಿಕ/, '💰'], [/ವಿಜ್ಞಾನ|ತಂತ್ರಜ್ಞಾನ|AI/, '🔬'], [/ಕರ್ನಾಟಕ/, '🗺️'], [/ಅಂತರರಾಷ್ಟ್ರೀಯ/, '🌍'], [/ವರದಿ|ಸೂಚ್ಯಂಕ/, '📊'], [/ದಿನ/, '📅'], [/ರಾಷ್ಟ್ರೀಯ/, '🇮🇳']];
  const icon = p => { const t = (p.tags || []).join(' ') + ' ' + p.title; const m = ICONS.find(([r]) => r.test(t)); return m ? m[1] : '📰'; };
  const tint = c => `color-mix(in srgb,${c} 11%,#fff)`;
  const cnt = new Map(); stories.forEach(p => (p.tags || []).forEach(t => cnt.set(t, (cnt.get(t) || 0) + 1)));
  const cats = [...cnt].sort((a, b) => b[1] - a[1]).slice(0, 8), mx = Math.max(1, ...cats.map(c => c[1]));
  const bars = `<svg viewBox="0 0 300 ${cats.length * 26 + 6}" class="mg-chart" role="img" aria-label="ವಿಷಯವಾರು ಸುದ್ದಿಗಳ ಸಂಖ್ಯೆ">${cats.map(([t, n], i) => `<text x="0" y="${i * 26 + 17}" font-size="12" fill="#222">${esc(t)}</text><rect x="104" y="${i * 26 + 5}" width="${Math.max(8, n / mx * 160)}" height="16" rx="3" fill="${col(i + 1)}"/><text x="${104 + Math.max(8, n / mx * 160) + 6}" y="${i * 26 + 18}" font-size="12" font-weight="700" fill="#222">${n}</text>`).join('')}</svg>`;
  const tile = (p, big) => `<a class="mg-tile${big ? ' big' : ''}" href="#s${num.get(p)}" style="--c:${col(num.get(p))}"><span class="ti">${icon(p)}</span><b>${esc(p.title)}</b><i>${esc((p.tags || [])[0] || '')}</i></a>`;
  const story = p => { const c = col(num.get(p)); return `<article class="mg-story" id="s${num.get(p)}" style="--c:${c};--t:${tint(c)}"><header class="mg-sh"><span class="mg-no">${num.get(p)}</span><div><div class="mg-kick">${esc(kdate(p.date))}${(p.tags || []).length ? ' · ' + esc(p.tags.slice(0, 3).join(' · ')) : ''}</div><h2>${esc(p.title)}</h2></div><span class="mg-ic">${icon(p)}</span></header>${p.summary ? `<p class="mg-lead">${esc(p.summary)}</p>` : ''}<div class="mg-body">${md(p.body)}</div>${(p.links || []).length ? `<p class="mg-src">ಮೂಲ: ${p.links.map(l => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a>`).join(' · ')}</p>` : ''}</article>`; };
  const qhtml = qs.map((q, i) => `<div class="mg-q"><p><b>${i + 1}.</b> ${esc(q.q)}</p><ol type="A">${q.o.map(o => `<li>${esc(o)}</li>`).join('')}</ol></div>`).join('');
  const key = qs.map((q, i) => `<li><b>${i + 1}.</b> ${'ABCD'[q.a - 1]}${q.exp ? ` — ${esc(q.exp)}` : ''}</li>`).join('');
  const strip = [['KAS', '#c1121f'], ['PDO', '#e65100'], ['PSI', '#6a1b9a'], ['FDA', '#1565c0'], ['SDA', '#ad1457'], ['Group-C', '#2e7d32'], ['PC', '#f9a825']].map(([n, c]) => `<span style="background:${c}">${n}</span>`).join('');
  const top = stories.slice().reverse();
  const body = stories.length ? `<div class="mag">
<section class="mg-cover"><div class="mg-mast"><div class="mg-brand">${esc(NAME)}</div><small>ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ ಮಾಸಪತ್ರಿಕೆ</small></div>
<div class="mg-bar"><b>ಎಲ್ಲಾ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳಿಗಾಗಿ</b><span>${esc(mname)} ${yy}</span><em>ಉಚಿತ</em></div><div class="mg-strip">${strip}</div>
<div class="mg-cgrid"><div class="mg-cmain">${tile(top[0], true)}<div class="mg-row2">${top.slice(1, 3).map(p => tile(p)).join('')}</div></div>
<aside class="mg-cside"><h3>📊 ಈ ತಿಂಗಳ ವಿಷಯಗಳು</h3>${bars}<p class="mg-n"><b>${stories.length}</b> ಸುದ್ದಿಗಳು${qs.length ? ` · <b>${qs.length}</b> ಪ್ರಶ್ನೆಗಳು` : ''}</p></aside></div>
<div class="mg-row3">${top.slice(3, 9).map(p => tile(p)).join('')}</div>
<div class="mg-foot">${BASE ? esc(BASE.replace(/^https?:\/\//, '')) : esc(NAME)} · ಮಾದರಿ ಸಂಚಿಕೆ · ಉಚಿತ PDF</div></section>
<section class="mg-page"><h2 class="mg-h">ಈ ಸಂಚಿಕೆಯಲ್ಲಿ</h2><ol class="mg-toc">${stories.map(p => `<li><a href="#s${num.get(p)}" style="--c:${col(num.get(p))}"><b>${num.get(p)}</b><span>${icon(p)} ${esc(p.title)}</span></a></li>`).join('')}</ol>
${kar.length ? `<h3 class="mg-h3">🗺️ ಕರ್ನಾಟಕ ವಿಶೇಷ</h3><div class="mg-kar">${kar.map(p => `<a href="#s${num.get(p)}" style="--c:${col(num.get(p))};--t:${tint(col(num.get(p)))}"><b>${esc(p.title)}</b><span>${esc(p.summary || '')}</span></a>`).join('')}</div>` : ''}
<p class="notice noprint">ಇದು ಮಾದರಿ ಸಂಚಿಕೆ. ಈ ತಾಣದ ಲೇಖನಗಳು ಮತ್ತು ಪರಿಶೀಲಿತ ಪ್ರಶ್ನೆಗಳಿಂದ ತಾನಾಗಿ ತಯಾರಾಗಿದೆ. <button class="btn" onclick="window.print()">PDF / ಪ್ರಿಂಟ್</button></p></section>
<div class="mg-flow">${stories.map(story).join('\n')}</div>
${qs.length ? `<section class="mg-page"><h2 class="mg-h">ಅಭ್ಯಾಸ ಪ್ರಶ್ನೆಗಳು</h2><div class="mg-qs">${qhtml}</div></section><section class="mg-page"><h2 class="mg-h">ಉತ್ತರ ಕೀ</h2><ol class="mg-key">${key}</ol></section>` : ''}
</div></div>` : `<div class="wrap band"><h1>ಮಾಸಪತ್ರಿಕೆ</h1><p>ಈ ತಿಂಗಳ ಲೇಖನಗಳು ಇನ್ನೂ ಸೇರಿಲ್ಲ.</p></div>`;
  write('magazine.html', page({ file: 'magazine.html', title: `ಮಾಸಪತ್ರಿಕೆ – ${mname} ${yy}`, desc: `${NAME} ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ ಮಾಸಪತ್ರಿಕೆ (ಮಾದರಿ ಸಂಚಿಕೆ)`, body, active: 'mag' }));
  pages.push('magazine.html');
}

// 7. ಮುಖಪುಟ (ಟೆಸ್ಟ್ ಆ್ಯಪ್) ಮತ್ತು ಇತರ ಫೈಲ್‌ಗಳು
let index = fs.readFileSync(path.join(SRC, 'index.html'), 'utf8');
index = index.replace(/<!--NAV-->[\s\S]*?<!--\/NAV-->/, `<!--NAV-->${navLinks('', '')}<!--/NAV-->`);
const homeHead = [BASE ? `<link rel="canonical" href="${esc(BASE)}/"><meta property="og:url" content="${esc(BASE)}/">` : '',
  `<meta property="og:title" content="${esc(NAME)}"><meta property="og:description" content="${esc(SITE.tagline || '')}"><meta property="og:type" content="website">`, ADS].join('\n');
index = index.replace('</head>', homeHead + '\n</head>');
fs.writeFileSync(path.join(OUT, 'index.html'), index); pages.push('index.html');
for (const f of ['admin.html', 'site.css', 'masthead.js', 'exams.js', 'questions.js', 'posts.js', 'notes.js', 'notebodies.js', 'fonts', 'pdf', 'questions_template.xlsx', 'CNAME', 'ads.txt', 'favicon.ico']) copy(f);
for (const f of fs.readdirSync(SRC)) if (/\.(pdf|png|jpe?g|webp)$/i.test(f)) copy(f);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
// ಬ್ರೌಸರ್ ಹಳೆಯ site.css ಉಳಿಸಿಕೊಳ್ಳದಂತೆ: ಪ್ರತಿ ಬಿಲ್ಡ್‌ಗೂ ಹೊಸ ಆವೃತ್ತಿ ಸಂಖ್ಯೆ
const VER = Date.now().toString(36);
for (const f of fs.readdirSync(OUT)) if (f.endsWith('.html')) {
  const fp = path.join(OUT, f), h = fs.readFileSync(fp, 'utf8');
  fs.writeFileSync(fp, h.replace(/(site\.css|masthead\.js)(?=")/g, `$1?v=${VER}`));
}

// 8. sitemap.xml ಮತ್ತು robots.txt
const listed = pages.filter(f => !['404.html'].includes(f) && !POSTS.some(p => p.demo && postFile(p) === f));
const lastmod = f => { const p = POSTS.find(x => postFile(x) === f); return p ? p.updated || p.date : null; };
if (BASE) {
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    listed.map(f => `  <url><loc>${esc(BASE + '/' + (f === 'index.html' ? '' : f))}</loc>${lastmod(f) ? `<lastmod>${lastmod(f)}</lastmod>` : ''}</url>`).join('\n') + '\n</urlset>\n');
} else warnings.push('exams.js ನಲ್ಲಿ url ಖಾಲಿ ಇದೆ — sitemap.xml ತಯಾರಾಗಿಲ್ಲ.');
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /admin.html\n${BASE ? `Sitemap: ${BASE}/sitemap.xml\n` : ''}`);

console.log(`✓ ${pages.length} ಪುಟಗಳು ತಯಾರಾದವು: ಪ್ರಚಲಿತ ${CA.length}, ಉದ್ಯೋಗ ${JOBS.length}, ಅಧ್ಯಯನ ${STUDY.length}, ಟಿಪ್ಪಣಿ ವಿಷಯ ${NOTES.length}, ಪತ್ರಿಕೆ ${paperList.length}`);
warnings.forEach(w => console.log('! ' + w));
