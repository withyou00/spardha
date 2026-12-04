// ಹೊಸ ಸೈಟ್: ಬೇಕಾದ ಫೈಲ್‌ಗಳನ್ನು ಮಾತ್ರ _site ಗೆ ನಕಲಿಸುತ್ತದೆ (ಹಳೆಯ ಫೈಲ್‌ಗಳು ಇದ್ದರೂ ತೊಂದರೆ ಇಲ್ಲ)
const fs = require('fs');
fs.rmSync('_site', { recursive: true, force: true }); fs.mkdirSync('_site');
const keep = /^(index\.html|site\.css|exams\.js|masthead\.js|loader\.js|ads\.txt|CNAME|AnekKannada-Variable\.woff2|(q-[a-z-]+(-\d+)?|pyq-\d+)\.json)$/;
const files = fs.readdirSync('.').filter(f => keep.test(f));
files.forEach(f => fs.copyFileSync(f, '_site/' + f));
console.log(files.length + ' files published');
