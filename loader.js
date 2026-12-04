/* ಪ್ರಶ್ನೆ ಫೈಲ್‌ಗಳನ್ನು ತಾನಾಗಿ ಓದುತ್ತದೆ: q-<ವಿಷಯ>.json, q-<ವಿಷಯ>-2.json, -3 ... ಮತ್ತು pyq-1.json, pyq-2.json ... */
(function () {
  var SUBS = window.SUBJECT_FILES, BAD = [];
  function hash(s) { var h = 5381; for (var i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); }
  var ANS = { A: 1, B: 2, C: 3, D: 4, '1': 1, '2': 2, '3': 3, '4': 4 };
  window.checkQuestion = function (r, subject) {
    var e = [], sub = subject || (r && r.subject), o = r && r.options;
    if (!r || !String(r.q || '').trim()) e.push('q (ಪ್ರಶ್ನೆ) ಖಾಲಿ');
    if (!Array.isArray(o) || o.length !== 4 || o.some(function (x) { return !String(x == null ? '' : x).trim(); })) e.push('options ನಲ್ಲಿ 4 ಆಯ್ಕೆ ಬೇಕು');
    else if (new Set(o.map(function (x) { return String(x).trim(); })).size < 4) e.push('ಎರಡು ಆಯ್ಕೆಗಳು ಒಂದೇ');
    var a = ANS[String(r && r.answer).trim().toUpperCase()]; if (!a) e.push('answer A, B, C ಅಥವಾ D ಇರಬೇಕು');
    if (!SUBS.some(function (s) { return s[1] === sub; })) e.push('subject ಪಟ್ಟಿಯಲ್ಲಿಲ್ಲ');
    if (r && r.exam && !window.EXAMS.some(function (x) { return x.code === r.exam; })) e.push('exam ಹೆಸರು ತಪ್ಪು');
    if (r && r.exam && !/^\d{4}$/.test(String(r.year))) e.push('exam ಇದ್ದರೆ year ಬೇಕು');
    if (e.length) return { errors: e };
    return { errors: e, q: { id: 'Q' + hash(sub + r.q + o.join('|')), type: r.exam ? 'pyq' : 'practice', exam: r.exam || '', year: String(r.year || ''), paper: String(r.paper || '1'),
      qno: r.qno || '', subject: sub, topic: r.topic || '', q: String(r.q), o: o.map(String), a: a, exp: r.explanation || '', source: r.source || '', ca: r.month || '', status: 'verified' } };
  };
  function series(first, next, subject) {
    var out = [];
    function step(n) {
      var name = n === 1 ? first : next(n);
      return fetch(name, { cache: 'no-cache' }).then(function (res) {
        if (!res.ok) return out;
        return res.text().then(function (t) {
          try { var arr = JSON.parse(t.replace(/^﻿/, '')); if (!Array.isArray(arr)) throw 0;
            arr.forEach(function (r, i) { var c = checkQuestion(r, subject); if (c.q) out.push(c.q); else BAD.push(name + ' #' + (i + 1) + ': ' + c.errors.join(', ')); });
          } catch (e) { BAD.push(name + ': JSON ತಪ್ಪಾಗಿದೆ'); }
          return step(n + 1);
        });
      }).catch(function () { return out; });
    }
    return step(1);
  }
  var jobs = SUBS.map(function (s) { return series('q-' + s[0] + '.json', function (n) { return 'q-' + s[0] + '-' + n + '.json'; }, s[1]); });
  jobs.push(series('pyq-1.json', function (n) { return 'pyq-' + n + '.json'; }, null));
  Promise.all(jobs).then(function (lists) {
    var seen = new Set();
    window.QUESTIONS = [].concat.apply([], lists).filter(function (q) { if (seen.has(q.id)) return false; seen.add(q.id); return true; });
    window.BADLINES = BAD; window.boot();
  });
})();
