/* ಇ-ಮ್ಯಾಗಜಿನ್ HTML ತಯಾರಕ (build.js ಇದನ್ನು ಕರೆಯುತ್ತದೆ). ವಿಷಯ: magazine.js */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KN = n => String(n);

function mindmap(m) {
  const W = 700, H = 440, cx = W / 2, cy = H / 2, bw = 205, bh = 92;
  const pos = [[8, 14], [8, 174], [8, 334], [W - bw - 8, 14], [W - bw - 8, 174], [W - bw - 8, 334]];
  let s = `<svg class="mind" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(m.center)} ಮೈಂಡ್ ಮ್ಯಾಪ್">`;
  m.branches.forEach((b, n) => {
    const [x, y] = pos[n], left = n < 3, ex = left ? x + bw : x, ey = y + bh / 2, sx = left ? cx - 95 : cx + 95;
    s += `<path d="M${sx} ${cy} C ${(sx + ex) / 2} ${cy}, ${(sx + ex) / 2} ${ey}, ${ex} ${ey}" fill="none" stroke="${b.c}" stroke-width="4" stroke-linecap="round"/>`;
    s += `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="14" fill="${b.c}1a" stroke="${b.c}" stroke-width="2.5"/>`;
    s += `<rect x="${x}" y="${y}" width="${bw}" height="30" rx="14" fill="${b.c}"/><rect x="${x}" y="${y + 14}" width="${bw}" height="16" fill="${b.c}"/>`;
    s += `<text x="${x + bw / 2}" y="${y + 21}" text-anchor="middle" font-size="15" font-weight="700" fill="#fff">${esc(b.t)}</text>`;
    b.i.forEach((t, j) => { s += `<text x="${x + 10}" y="${y + 51 + j * 18}" font-size="12.5" fill="#1a1a1a">• ${esc(t)}</text>`; });
  });
  s += `<ellipse cx="${cx}" cy="${cy}" rx="105" ry="58" fill="#b3261e" stroke="#7f1710" stroke-width="3"/>`;
  s += `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="19" font-weight="800" fill="#fff">${esc(m.center.split(' ').slice(0, 2).join(' '))}</text>`;
  s += `<text x="${cx}" y="${cy + 21}" text-anchor="middle" font-size="19" font-weight="800" fill="#fff">${esc(m.center.split(' ').slice(2).join(' '))}</text></svg>`;
  return `<section class="blk"><h3 class="bh">ಒಂದೇ ನೋಟದಲ್ಲಿ — ಮೈಂಡ್ ಮ್ಯಾಪ್</h3>${s}</section>`;
}

function block(b, c) {
  switch (b.k) {
    case 'why': return `<div class="why" style="--c:${c}"><b>${esc(b.t)}</b><p>${esc(b.x)}</p></div>`;
    case 'mind': return mindmap(b);
    case 'facts': return `<section class="blk facts"><h3 class="bh">${esc(b.title)}</h3><dl>${b.items.map(([l, v]) => `<div><dt>${esc(l)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></section>`;
    case 'list': return `<section class="blk ${b.cls || ''}"><h3 class="bh">${esc(b.title)}</h3><ul>${b.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></section>`;
    case 'table': case 'cmp': return `<section class="blk"><h3 class="bh">${esc(b.title)}</h3><table class="${b.k}"><thead><tr>${b.head.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map((x, i) => i === 0 ? `<th scope="row">${esc(x)}</th>` : `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></section>`;
    case 'flow': return `<section class="blk"><h3 class="bh">${esc(b.title)}</h3><div class="flow">${b.steps.map(([h, t, col], i) => `<div class="st" style="--c:${col}"><b>${esc(h)}</b><span>${esc(t)}</span></div>${i < b.steps.length - 1 ? '<i>➜</i>' : ''}`).join('')}</div>${b.note ? `<p class="note">${esc(b.note)}</p>` : ''}</section>`;
    case 'ka': return `<section class="blk kab"><h3 class="bh">${esc(b.title)}</h3><ul>${b.items.map(i => `<li>${esc(i)}</li>`).join('')}</ul></section>`;
    case 'src': return `<p class="src"><b>ಮೂಲ:</b> ${esc(b.x)}</p>`;
    case 'mcq': return `<ol class="mcq">${b.items.map(q => `<li><p>${esc(q.q)}</p><div>${q.o.map((o, i) => `<span>(${'ಅಆಇಈ'[i]}) ${esc(o)}</span>`).join('')}</div></li>`).join('')}</ol>
<div class="key"><b>ಉತ್ತರ ಕೀ:</b> ${b.items.map((q, i) => `${i + 1}-${'ಅಆಇಈ'[q.a - 1]}`).join(' · ')}</div>
<p class="note">ಪ್ರತಿ ಪ್ರಶ್ನೆಯ ಉತ್ತರವನ್ನು ಮೊದಲು ಕೀ ನೋಡದೆ ಬರೆದು ಹೋಲಿಸಿ ಪರಿಶೀಲಿಸಲಾಗಿದೆ.</p>`;
  }
  return '';
}

module.exports = function build(I, ctx) {
  const { NAME, BASE, MONTHS, SITE } = ctx, host = BASE ? BASE.replace(/^https?:\/\//, '') : NAME;
  const ym = I.month, mlabel = `${MONTHS[+ym.slice(5, 7) - 1]} ${ym.slice(0, 4)}`;
  const sec = id => I.sections.find(s => s.id === id);
  const first = 3; // ಮುಖಪುಟ=1, ಪರಿವಿಡಿ=2
  const pnum = i => first + i, total = first + I.pages.length;
  const run = (n, c, label) => `<header class="run" style="--c:${c}"><span>${esc(NAME)}</span><span>${esc(label || I.title)} · ${esc(mlabel)}</span></header>
<footer class="foot" style="--c:${c}"><span>${esc(NAME)} · ${esc(host)}</span><b>${n ? KN(n) : ''}</b></footer>`;
  const sample = I.status === 'sample' ? '<div class="stamp">ಮಾದರಿ — ಪರಿಶೀಲನೆ ಬಾಕಿ</div>' : '';

  const chips = I.sections.map(s => `<span class="chip" style="--c:${s.c}">${esc(s.name)}</span>`).join('');
  const cover = `<section class="page cover" style="--m:${I.hue}">
<div class="c-top"><div class="c-brand">${esc(NAME)}</div><div class="c-tag">ಕರ್ನಾಟಕದ ಸ್ಪರ್ಧಾತ್ಮಕ ಪರೀಕ್ಷೆಗಳ ಮಾಸಿಕ ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ</div></div>
<div class="c-bar"><b>${esc(mlabel)}</b><span>KAS · PDO · PSI · FDA · SDA · GPSTR · PC</span><em>ಉಚಿತ</em></div>
<div class="c-hero"><small>ಈ ಸಂಚಿಕೆಯ 360° ವಿಶೇಷ</small><h1>${esc(I.pages[0].title)}</h1><p>ಸಂವಿಧಾನ · ಕಾಯಿದೆ · ಮೈಂಡ್ ಮ್ಯಾಪ್ · ಕರ್ನಾಟಕದ ಕೊಂಡಿ · MCQ</p></div>
<div class="c-grid">${I.sections.map(s => `<div class="c-tile" style="--c:${s.c}">${esc(s.name)}</div>`).join('')}</div>
<div class="c-foot"><b>${esc(host)}</b><span>ಎಲ್ಲವೂ ಒಂದೇ ಕಡೆ: ಟಿಪ್ಪಣಿ · ಹಳೆಯ ಪ್ರಶ್ನೆಗಳು · ಉಚಿತ ಟೆಸ್ಟ್</span></div>${sample}</section>`;

  const tocRows = I.sections.map(s => {
    const idx = I.pages.map((p, i) => [p, i]).filter(([p]) => p.sec === s.id);
    const body = idx.length ? idx.map(([p, i]) => `<li><span>${esc(p.toc)}</span><b>${KN(pnum(i))}</b></li>`).join('') : '<li class="soon"><span>ಮುಂದಿನ ಸಂಚಿಕೆಗಳಲ್ಲಿ</span><b>—</b></li>';
    return `<div class="toc-s" style="--c:${s.c}"><h3>${esc(s.name)}</h3><ul>${body}</ul></div>`;
  }).join('');
  const toc = `<section class="page">${run(2, I.hue, 'ಪರಿವಿಡಿ')}<div class="pad"><h2 class="ph">ಪರಿವಿಡಿ</h2><div class="toc">${tocRows}</div>
<div class="plan"><b>ಪೂರ್ಣ ಸಂಚಿಕೆಯಲ್ಲಿ ಇರುವುದು:</b> ${I.planned.map(esc).join(' · ')}</div></div>${sample}</section>`;

  const stories = I.pages.map((p, i) => { const s = sec(p.sec);
    return `<section class="page story" style="--c:${s.c}">${run(pnum(i), s.c, s.name)}<div class="pad">
<div class="kick"><span class="chip solid" style="--c:${s.c}">${esc(s.name)}</span><span>${esc(p.tag)}</span></div>
<h2 class="hl">${esc(p.title)}</h2>${p.blocks.map(b => block(b, s.c)).join('\n')}</div>${sample}</section>`; }).join('\n');

  const back = `<section class="page back" style="--m:${I.hue}">${run(total, I.hue, 'ನಮ್ಮ ಬಗ್ಗೆ')}<div class="pad"><h2 class="ph">${esc(NAME)} — ನಿಮ್ಮ ಪರೀಕ್ಷೆಯ ಸಂಗಾತಿ</h2>
<ul class="about"><li><b>ಉಚಿತ ಟೆಸ್ಟ್</b> — ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು ಮತ್ತು ಅಧಿಕೃತ ಕೀ ಉತ್ತರಗಳು</li><li><b>ಟಿಪ್ಪಣಿಗಳು</b> — ವಿಷಯ → ವಿಭಾಗ → ಅಧ್ಯಾಯ ಕ್ರಮದಲ್ಲಿ</li><li><b>ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ</b> — ದಿನನಿತ್ಯ ಮತ್ತು ಮಾಸಿಕ</li><li><b>ಉದ್ಯೋಗ ಮಾಹಿತಿ</b> — ಅಧಿಸೂಚನೆಗಳು</li></ul>
<div class="web">${esc(host)}</div>
<p class="note">ಈ ಮ್ಯಾಗಜಿನ್‌ನ ಪ್ರತಿ ಅಂಶವನ್ನು ಸರ್ಕಾರಿ ಅಥವಾ ಅಧಿಕೃತ ಮೂಲದಿಂದ ದೃಢಪಡಿಸಿ ಬರೆಯಲಾಗುತ್ತದೆ. ತಪ್ಪು ಕಂಡರೆ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ತಿಳಿಸಿ. ಈ ತಾಣ ಯಾವುದೇ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಯ ಅಧಿಕೃತ ತಾಣವಲ್ಲ.</p></div>${sample}</section>`;

  const dl = I.pdf ? `<a class="btn" href="${esc(I.pdf)}" download>⬇ PDF ಡೌನ್‌ಲೋಡ್</a>` : '';
  return `<!DOCTYPE html>
<html lang="kn"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(NAME)} ಮಾಸಿಕ ಇ-ಮ್ಯಾಗಜಿನ್ — ${esc(I.title)}</title>
<meta name="description" content="${esc(NAME)} ಮಾಸಿಕ ಇ-ಮ್ಯಾಗಜಿನ್: ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ 360° ವಿಶ್ಲೇಷಣೆ, ಮೈಂಡ್ ಮ್ಯಾಪ್, MCQ.">
${I.status === 'sample' ? '<meta name="robots" content="noindex">' : ''}
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Serif+Kannada:wght@600;800&family=Noto+Sans+Kannada:wght@400;600;700&display=swap">
<link rel="stylesheet" href="magazine.css"></head><body>
<div class="bar"><a href="index.html">← ${esc(NAME)}</a><span>${esc(I.title)} · ${esc(mlabel)}</span><div>${dl}<button type="button" onclick="window.print()">🖨 ಮುದ್ರಿಸಿ / PDF ಉಳಿಸಿ</button></div></div>
<main id="sheets">
${cover}
${toc}
${stories}
${back}
</main>
<script>function f(){var s=Math.min(1,(innerWidth-16)/794);document.getElementById('sheets').style.zoom=s}f();addEventListener('resize',f)</script>
</body></html>
`;
};
