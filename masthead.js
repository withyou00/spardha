/* ಮಾಸ್ಟ್‌ಹೆಡ್: ಇಂದಿನ ದಿನಾಂಕ + "ನನ್ನ ಪರೀಕ್ಷೆ" ಆಯ್ಕೆ (ಎಲ್ಲಾ ಪುಟಗಳಲ್ಲಿ ಹಂಚಿಕೆ). exams.js ನಂತರ ಲೋಡ್ ಆಗಬೇಕು. */
(function () {
  var DAYS = ['ಭಾನುವಾರ', 'ಸೋಮವಾರ', 'ಮಂಗಳವಾರ', 'ಬುಧವಾರ', 'ಗುರುವಾರ', 'ಶುಕ್ರವಾರ', 'ಶನಿವಾರ'];
  var MONTHS = ['ಜನವರಿ', 'ಫೆಬ್ರವರಿ', 'ಮಾರ್ಚ್', 'ಏಪ್ರಿಲ್', 'ಮೇ', 'ಜೂನ್', 'ಜುಲೈ', 'ಆಗಸ್ಟ್', 'ಸೆಪ್ಟೆಂಬರ್', 'ಅಕ್ಟೋಬರ್', 'ನವೆಂಬರ್', 'ಡಿಸೆಂಬರ್'];
  var EXAMS = window.EXAMS || [], KEY = 'sm_myexam';
  function get() { try { return JSON.parse(localStorage.getItem(KEY)) || ''; } catch (e) { return ''; } }
  function set(v) { try { localStorage.setItem(KEY, JSON.stringify(v)); } catch (e) {} }
  window.myExamHash = get;
  var d = new Date();
  document.querySelectorAll('[data-today]').forEach(function (e) {
    e.textContent = DAYS[d.getDay()] + ', ' + d.getDate() + ' ' + MONTHS[d.getMonth()] + ' ' + d.getFullYear();
  });
  document.querySelectorAll('[data-examsel]').forEach(function (s) {
    var cur = get();
    s.innerHTML = '<option value="">— ಆರಿಸಿ —</option>' + EXAMS.map(function (x) {
      return '<option value="' + x.hash + '"' + (x.hash === cur ? ' selected' : '') + '>' + x.code + '</option>';
    }).join('');
    s.addEventListener('change', function () {
      set(s.value);
      if (typeof window.onExamChange === 'function') window.onExamChange(s.value);
      else location.href = (s.dataset.root || '') + 'index.html';
    });
  });
  window.setMyExam = function (h) {
    set(h);
    document.querySelectorAll('[data-examsel]').forEach(function (s) { s.value = h; });
  };
})();
