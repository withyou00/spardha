/* =====================================================================
   ಸೈಟ್ ಮತ್ತು ಪರೀಕ್ಷೆಗಳ ಸೆಟ್ಟಿಂಗ್ (ಈ ಫೈಲ್ ಮಾತ್ರ ಬದಲಿಸಿದರೆ ಸಾಕು)
   - ಪರೀಕ್ಷೆಯ ದಿನಾಂಕ ಬದಲಾದರೆ: date ಮತ್ತು dateLabel ಬದಲಿಸಿ
   - ಅಧಿಕೃತ ದಿನಾಂಕ ಪ್ರಕಟವಾದರೆ dateConfirmed: true ಮಾಡಿ (ಆಗ ದಿನಗಣನೆ ಕಾಣುತ್ತದೆ)
   - ಪರೀಕ್ಷಾ ಮಾದರಿ (ಪ್ರಶ್ನೆ, ನಿಮಿಷ, ಋಣಾತ್ಮಕ ಅಂಕ) ಅಧಿಸೂಚನೆಯಂತೆ ಪರಿಶೀಲಿಸಿ
   ===================================================================== */

window.SITE = {
  name: "ಸ್ಪರ್ಧಾ ಮಿತ್ರ",
  tagline: "ಹಳೆಯ ಪ್ರಶ್ನೆಪತ್ರಿಕೆಗಳು, ಅಧಿಕೃತ ಕೀ ಉತ್ತರಗಳು ಮತ್ತು ಉಚಿತ ಆನ್‌ಲೈನ್ ಟೆಸ್ಟ್ — ಒಂದೇ ಕಡೆ",
  whatsapp: "",      // ತಪ್ಪು ವರದಿಗೆ WhatsApp ಸಂಖ್ಯೆ (ದೇಶದ ಕೋಡ್ ಸಹಿತ), ಉದಾ: "919876543210"
  email: "",         // ಅಥವಾ ಇಮೇಲ್, ಉದಾ: "spardhamitra@gmail.com"
  telegram: "",      // Telegram ಚಾನೆಲ್ ಲಿಂಕ್ (ಐಚ್ಛಿಕ)
  youtube: "",       // ನಿಮ್ಮ YouTube ಚಾನೆಲ್ ಲಿಂಕ್ (ಐಚ್ಛಿಕ)
  showDemo: true,     // ನಿಜವಾದ ಪ್ರಶ್ನೆಗಳನ್ನು ಸೇರಿಸಿದ ನಂತರ false ಮಾಡಿ
  url: "https://withyou00.github.io/spardha",           // ಸೈಟ್‌ನ ಪೂರ್ಣ ವಿಳಾಸ, ಉದಾ: "https://withyou00.github.io/spardha-mitra" ಅಥವಾ ಸ್ವಂತ ಡೊಮೇನ್ (Google sitemap‌ಗೆ ಅಗತ್ಯ)
  adsenseClient: ""  // AdSense ಅನುಮೋದನೆ ಸಿಕ್ಕ ನಂತರ, ಉದಾ: "ca-pub-1234567890123456"
};

/* ವಿಷಯಗಳ ಪಟ್ಟಿ — Excel‌ನ subject ಕಾಲಂನಲ್ಲಿ ಇವೇ ಹೆಸರುಗಳನ್ನು ಬಳಸಿ */
window.SUBJECTS = [
  "ಸಾಮಾನ್ಯ ಜ್ಞಾನ", "ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ", "ಇತಿಹಾಸ", "ಭೂಗೋಳ", "ಸಂವಿಧಾನ", "ಅರ್ಥಶಾಸ್ತ್ರ",
  "ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ", "ಭೌತಶಾಸ್ತ್ರ", "ರಸಾಯನಶಾಸ್ತ್ರ", "ಜೀವಶಾಸ್ತ್ರ", "ಗಣಿತ", "ಮಾನಸಿಕ ಸಾಮರ್ಥ್ಯ",
  "ಶೈಕ್ಷಣಿಕ ಮನೋವಿಜ್ಞಾನ", "ಸಾಮಾನ್ಯ ಕನ್ನಡ", "ಸಾಮಾನ್ಯ ಇಂಗ್ಲಿಷ್", "ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ"
];

var TEACHER_P1 = ["ಸಾಮಾನ್ಯ ಕನ್ನಡ", "ಸಾಮಾನ್ಯ ಇಂಗ್ಲಿಷ್", "ಶೈಕ್ಷಣಿಕ ಮನೋವಿಜ್ಞಾನ", "ಸಾಮಾನ್ಯ ಜ್ಞಾನ",
  "ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ", "ಇತಿಹಾಸ", "ಭೂಗೋಳ", "ಸಂವಿಧಾನ", "ಅರ್ಥಶಾಸ್ತ್ರ", "ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ", "ಮಾನಸಿಕ ಸಾಮರ್ಥ್ಯ"];
var GK_PAPER = ["ಸಾಮಾನ್ಯ ಜ್ಞಾನ", "ಪ್ರಚಲಿತ ವಿದ್ಯಮಾನ", "ಇತಿಹಾಸ", "ಭೂಗೋಳ", "ಸಂವಿಧಾನ", "ಅರ್ಥಶಾಸ್ತ್ರ",
  "ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ", "ಭೌತಶಾಸ್ತ್ರ", "ರಸಾಯನಶಾಸ್ತ್ರ", "ಜೀವಶಾಸ್ತ್ರ", "ಮಾನಸಿಕ ಸಾಮರ್ಥ್ಯ"];
var LANG_COMP = ["ಸಾಮಾನ್ಯ ಕನ್ನಡ", "ಸಾಮಾನ್ಯ ಇಂಗ್ಲಿಷ್", "ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ"];

/* ಪತ್ರಿಕೆಯ ಸೆಟ್ಟಿಂಗ್:
   id: "P1" ಎಂದರೆ Excel‌ನ paper ಕಾಲಂನಲ್ಲಿ 1
   questions: ಮಾಕ್ ಟೆಸ್ಟ್‌ನ ಪ್ರಶ್ನೆಗಳ ಸಂಖ್ಯೆ | minutes: ಸಮಯ | mark: ಪ್ರತಿ ಸರಿ ಉತ್ತರಕ್ಕೆ ಅಂಕ
   negative: ಪ್ರತಿ ತಪ್ಪು ಉತ್ತರಕ್ಕೆ ಕಳೆಯುವ ಅಂಕ (0.25 = ನಾಲ್ಕನೇ ಒಂದು ಭಾಗ)
   mix (ಐಚ್ಛಿಕ): ವಿಷಯವಾರು ಪ್ರಶ್ನೆ ಸಂಖ್ಯೆ, ಉದಾ: {"ಸಾಮಾನ್ಯ ಕನ್ನಡ":35,"ಸಾಮಾನ್ಯ ಇಂಗ್ಲಿಷ್":35,"ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ":30} */
window.EXAMS = [
  {
    code: "GPSTR", group: "teacher",
    hash: "gpstr",
    full: "ಪದವೀಧರ ಪ್ರಾಥಮಿಕ ಶಾಲಾ ಶಿಕ್ಷಕರ ನೇಮಕಾತಿ (6–8ನೇ ತರಗತಿ)",
    body: "ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆ, ಕರ್ನಾಟಕ",
    date: "2027-01-18", dateConfirmed: true, dateLabel: "18 ಜನವರಿ 2027",
    keySite: "https://schooleducation.karnataka.gov.in",
    note: "ಪತ್ರಿಕೆ 2ರ ವಿವರಣಾತ್ಮಕ ಭಾಗ ಮತ್ತು ಪತ್ರಿಕೆ 3 (ಭಾಷಾ ಸಾಮರ್ಥ್ಯ) ಬರವಣಿಗೆಯ ಪರೀಕ್ಷೆಗಳು; ಇಲ್ಲಿ ಬಹು ಆಯ್ಕೆ ಭಾಗದ ಅಭ್ಯಾಸ ಮಾತ್ರ. ಋಣಾತ್ಮಕ ಅಂಕ ಅಧಿಸೂಚನೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.",
    papers: [
      { id: "P1", name: "ಪತ್ರಿಕೆ 1 – ಸಾಮಾನ್ಯ ಪತ್ರಿಕೆ", questions: 150, minutes: 150, mark: 1, negative: 0, subjects: TEACHER_P1 },
      { id: "P2M", name: "ಪತ್ರಿಕೆ 2 – ಗಣಿತ ಮತ್ತು ವಿಜ್ಞಾನ (ಬಹು ಆಯ್ಕೆ ಭಾಗ)", questions: 50, minutes: 60, mark: 1, negative: 0, subjects: ["ಗಣಿತ", "ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ", "ಭೌತಶಾಸ್ತ್ರ", "ರಸಾಯನಶಾಸ್ತ್ರ", "ಜೀವಶಾಸ್ತ್ರ"] },
      { id: "P2S", name: "ಪತ್ರಿಕೆ 2 – ಸಮಾಜ ವಿಜ್ಞಾನ (ಬಹು ಆಯ್ಕೆ ಭಾಗ)", questions: 50, minutes: 60, mark: 1, negative: 0, subjects: ["ಇತಿಹಾಸ", "ಭೂಗೋಳ", "ಸಂವಿಧಾನ", "ಅರ್ಥಶಾಸ್ತ್ರ"] },
      { id: "P2E", name: "ಪತ್ರಿಕೆ 2 – ಇಂಗ್ಲಿಷ್ (ಬಹು ಆಯ್ಕೆ ಭಾಗ)", questions: 50, minutes: 60, mark: 1, negative: 0, subjects: ["ಸಾಮಾನ್ಯ ಇಂಗ್ಲಿಷ್"] }
    ]
  },
  {
    code: "HSTR", group: "teacher",
    hash: "hstr",
    full: "ಪ್ರೌಢಶಾಲಾ ಸಹ ಶಿಕ್ಷಕರ ನೇಮಕಾತಿ (9–10ನೇ ತರಗತಿ)",
    body: "ಶಾಲಾ ಶಿಕ್ಷಣ ಇಲಾಖೆ, ಕರ್ನಾಟಕ",
    date: "2027-01-18", dateConfirmed: true, dateLabel: "18 ಜನವರಿ 2027",
    keySite: "https://schooleducation.karnataka.gov.in",
    note: "ಪತ್ರಿಕೆಗಳ ವಿನ್ಯಾಸ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆಯಂತೆ ಪರಿಶೀಲಿಸಿ ಬದಲಿಸಿ. ಋಣಾತ್ಮಕ ಅಂಕ ಅಧಿಸೂಚನೆಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.",
    papers: [
      { id: "P1", name: "ಪತ್ರಿಕೆ 1 – ಸಾಮಾನ್ಯ ಪತ್ರಿಕೆ", questions: 150, minutes: 150, mark: 1, negative: 0, subjects: TEACHER_P1 },
      { id: "P2M", name: "ಪತ್ರಿಕೆ 2 – ಗಣಿತ ಮತ್ತು ವಿಜ್ಞಾನ (ಬಹು ಆಯ್ಕೆ ಭಾಗ)", questions: 50, minutes: 60, mark: 1, negative: 0, subjects: ["ಗಣಿತ", "ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ", "ಭೌತಶಾಸ್ತ್ರ", "ರಸಾಯನಶಾಸ್ತ್ರ", "ಜೀವಶಾಸ್ತ್ರ"] },
      { id: "P2S", name: "ಪತ್ರಿಕೆ 2 – ಸಮಾಜ ವಿಜ್ಞಾನ (ಬಹು ಆಯ್ಕೆ ಭಾಗ)", questions: 50, minutes: 60, mark: 1, negative: 0, subjects: ["ಇತಿಹಾಸ", "ಭೂಗೋಳ", "ಸಂವಿಧಾನ", "ಅರ್ಥಶಾಸ್ತ್ರ"] },
      { id: "P2E", name: "ಪತ್ರಿಕೆ 2 – ಇಂಗ್ಲಿಷ್ (ಬಹು ಆಯ್ಕೆ ಭಾಗ)", questions: 50, minutes: 60, mark: 1, negative: 0, subjects: ["ಸಾಮಾನ್ಯ ಇಂಗ್ಲಿಷ್"] }
    ]
  },
  {
    code: "FDA", group: "kea",
    hash: "fda",
    full: "ಪ್ರಥಮ ದರ್ಜೆ ಸಹಾಯಕರು (First Division Assistant)",
    body: "ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (KEA) / KPSC",
    date: "2027-02-01", dateConfirmed: false, dateLabel: "ಫೆಬ್ರವರಿ 2027 (ನಿರೀಕ್ಷಿತ)",
    keySite: "https://cetonline.karnataka.gov.in/kea/",
    note: "ಕನ್ನಡ ಭಾಷಾ ಪರೀಕ್ಷೆ ಅರ್ಹತಾ ಪರೀಕ್ಷೆ (ವಿವರಣಾತ್ಮಕ). ಪ್ರತಿ ತಪ್ಪು ಉತ್ತರಕ್ಕೆ 0.25 ಅಂಕ ಕಳೆಯಲಾಗುತ್ತದೆ.",
    papers: [
      { id: "P1", name: "ಪತ್ರಿಕೆ 1 – ಸಾಮಾನ್ಯ ಜ್ಞಾನ", questions: 100, minutes: 120, mark: 1, negative: 0.25, subjects: GK_PAPER },
      { id: "P2", name: "ಪತ್ರಿಕೆ 2 – ಸಾಮಾನ್ಯ ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್, ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ", questions: 100, minutes: 120, mark: 1, negative: 0.25, subjects: LANG_COMP }
    ]
  },
  {
    code: "SDA", group: "kea",
    hash: "sda",
    full: "ದ್ವಿತೀಯ ದರ್ಜೆ ಸಹಾಯಕರು (Second Division Assistant)",
    body: "ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (KEA) / KPSC",
    date: "2027-02-01", dateConfirmed: false, dateLabel: "ಫೆಬ್ರವರಿ 2027 (ನಿರೀಕ್ಷಿತ)",
    keySite: "https://cetonline.karnataka.gov.in/kea/",
    note: "ಕನ್ನಡ ಭಾಷಾ ಪರೀಕ್ಷೆ ಅರ್ಹತಾ ಪರೀಕ್ಷೆ (ವಿವರಣಾತ್ಮಕ). ಪ್ರತಿ ತಪ್ಪು ಉತ್ತರಕ್ಕೆ 0.25 ಅಂಕ ಕಳೆಯಲಾಗುತ್ತದೆ.",
    papers: [
      { id: "P1", name: "ಪತ್ರಿಕೆ 1 – ಸಾಮಾನ್ಯ ಜ್ಞಾನ", questions: 100, minutes: 120, mark: 1, negative: 0.25, subjects: GK_PAPER },
      { id: "P2", name: "ಪತ್ರಿಕೆ 2 – ಸಾಮಾನ್ಯ ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್, ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ", questions: 100, minutes: 120, mark: 1, negative: 0.25, subjects: LANG_COMP }
    ]
  }
];

/* ಇನ್ನಷ್ಟು ಪರೀಕ್ಷೆಗಳು: ಅಧಿಕೃತ ಅಧಿಸೂಚನೆ ನೋಡಿ ಮಾದರಿ ಸೇರಿಸುವವರೆಗೆ pattern:false
   (ಅಭ್ಯಾಸ ಮಾತ್ರ; ಮಾಕ್ ಟೆಸ್ಟ್ ಮತ್ತು ಪರೀಕ್ಷಾ ಮಾದರಿ ತೋರಿಸುವುದಿಲ್ಲ) */
function more(group, code, hash, full, body, site) {
  return { group: group, code: code, hash: hash, full: full, body: body, date: "", dateConfirmed: false, dateLabel: "ದಿನಾಂಕ ಸೇರಿಸಿಲ್ಲ",
    keySite: site, note: "", pattern: false,
    papers: [{ id: "P1", name: "ಅಭ್ಯಾಸ", questions: 100, minutes: 100, mark: 1, negative: 0, subjects: GK_PAPER.concat(LANG_COMP) }] };
}
var KPSC = "https://kpsc.kar.nic.in", KEA = "https://cetonline.karnataka.gov.in/kea/", KSP = "https://ksp.karnataka.gov.in";
window.EXAMS.push(
  more("kpsc", "KAS", "kas", "ಗೆಜೆಟೆಡ್ ಪ್ರೊಬೇಷನರ್ಸ್", "KPSC", KPSC),
  more("kpsc", "GROUP-C", "groupc", "ಗ್ರೂಪ್ ಸಿ ಹುದ್ದೆಗಳು", "KPSC", KPSC),
  more("kea", "VAO", "vao", "ಗ್ರಾಮ ಆಡಳಿತ ಅಧಿಕಾರಿ (ಗ್ರಾಮ ಲೆಕ್ಕಾಧಿಕಾರಿ)", "ನೇಮಕಾತಿ ಪರೀಕ್ಷೆ", KEA),
  more("kea", "PDO", "pdo", "ಪಂಚಾಯತ್ ಅಭಿವೃದ್ಧಿ ಅಧಿಕಾರಿ", "ನೇಮಕಾತಿ ಪರೀಕ್ಷೆ", KEA),
  more("police", "PSI", "psi", "ಪೊಲೀಸ್ ಸಬ್ ಇನ್ಸ್‌ಪೆಕ್ಟರ್", "ಪೊಲೀಸ್ ನೇಮಕಾತಿ", KSP),
  more("police", "PC", "pc", "ಪೊಲೀಸ್ ಕಾನ್‌ಸ್ಟೆಬಲ್", "ಪೊಲೀಸ್ ನೇಮಕಾತಿ", KSP),
  more("central", "RRB", "rrb", "ರೈಲ್ವೆ ನೇಮಕಾತಿ ಪರೀಕ್ಷೆಗಳು", "ರೈಲ್ವೆ ನೇಮಕಾತಿ ಮಂಡಳಿ", "https://www.rrbbnc.gov.in"),
  more("central", "SSC", "ssc", "ಸಿಬ್ಬಂದಿ ಆಯ್ಕೆ ಆಯೋಗದ ಪರೀಕ್ಷೆಗಳು", "SSC", "https://ssc.gov.in"),
  more("central", "IBPS", "ibps", "ಬ್ಯಾಂಕ್ ನೇಮಕಾತಿ ಪರೀಕ್ಷೆಗಳು", "IBPS", "https://www.ibps.in")
);
window.GROUPS = [
  ["teacher", "ಶಿಕ್ಷಕರ ನೇಮಕಾತಿ", "🎓"], ["kpsc", "KPSC ಪರೀಕ್ಷೆಗಳು", "🏛️"], ["kea", "FDA · SDA · ಗ್ರಾಮ ಆಡಳಿತ · PDO", "🗂️"],
  ["police", "ಪೊಲೀಸ್ ನೇಮಕಾತಿ", "🛡️"], ["central", "ರೈಲ್ವೆ ಮತ್ತು ಕೇಂದ್ರ ಪರೀಕ್ಷೆಗಳು", "🚆"]
];
