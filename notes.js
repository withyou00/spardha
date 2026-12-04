/* =====================================================================
   ಟಿಪ್ಪಣಿಗಳ ರಚನೆ: ವಿಷಯ → ವಿಭಾಗ → ಅಧ್ಯಾಯ
   - ch: ["ಐಡಿ:ಅಧ್ಯಾಯದ ಹೆಸರು", ...]. ಐಡಿ ಇಂಗ್ಲಿಷ್ ಸಣ್ಣ ಅಕ್ಷರ/ಅಂಕಿ/- ಮಾತ್ರ; ಒಮ್ಮೆ ಇಟ್ಟ ಮೇಲೆ ಬದಲಿಸಬೇಡಿ
     (ಪ್ರಶ್ನೆಗಳ chapter ಕಾಲಂ ಮತ್ತು ಲಿಂಕ್‌ಗಳು ಇದನ್ನೇ ಬಳಸುತ್ತವೆ).
   - ಅಧ್ಯಾಯದ ಟಿಪ್ಪಣಿ ವಿಷಯ notebodies.js ನಲ್ಲಿ ಇರುತ್ತದೆ (ಈ ಫೈಲ್‌ನಲ್ಲಿ ಅಲ್ಲ).
   ===================================================================== */
window.NOTES = [
 { id: "history", name: "ಇತಿಹಾಸ", icon: "🏛️", sections: [
  { id: "ancient", name: "ಪ್ರಾಚೀನ ಭಾರತ", ch: ["prehistory:ಇತಿಹಾಸಪೂರ್ವ ಕಾಲ", "indus:ಸಿಂಧೂ ನಾಗರಿಕತೆ", "vedic:ವೈದಿಕ ಯುಗ", "jain-buddha:ಜೈನ ಮತ್ತು ಬೌದ್ಧ ಧರ್ಮ", "mahajanapada:ಮಹಾಜನಪದಗಳು ಮತ್ತು ಮಗಧ", "maurya:ಮೌರ್ಯ ಸಾಮ್ರಾಜ್ಯ", "gupta:ಗುಪ್ತರ ಕಾಲ", "harsha:ಹರ್ಷವರ್ಧನ", "south-ancient:ದಕ್ಷಿಣ ಭಾರತದ ಪ್ರಾಚೀನ ರಾಜವಂಶಗಳು"] },
  { id: "medieval", name: "ಮಧ್ಯಕಾಲೀನ ಭಾರತ", ch: ["rajputs:ರಜಪೂತರು ಮತ್ತು ಆರಂಭಿಕ ಆಕ್ರಮಣಗಳು", "sultanate:ದೆಹಲಿ ಸುಲ್ತಾನರು", "bhakti-sufi:ಭಕ್ತಿ ಮತ್ತು ಸೂಫಿ ಚಳವಳಿ", "mughals:ಮೊಘಲರು", "marathas:ಮರಾಠರು", "vijayanagara:ವಿಜಯನಗರ ಸಾಮ್ರಾಜ್ಯ", "bahmani:ಬಹಮನಿ ಸುಲ್ತಾನರು"] },
  { id: "modern", name: "ಆಧುನಿಕ ಭಾರತ", ch: ["europeans:ಯುರೋಪಿಯನ್ನರ ಆಗಮನ", "company-rule:ಈಸ್ಟ್ ಇಂಡಿಯಾ ಕಂಪನಿಯ ಆಳ್ವಿಕೆ", "revolt-1857:1857ರ ದಂಗೆ", "reforms:ಸಾಮಾಜಿಕ ಮತ್ತು ಧಾರ್ಮಿಕ ಸುಧಾರಣಾ ಚಳವಳಿಗಳು", "congress:ಕಾಂಗ್ರೆಸ್ ಸ್ಥಾಪನೆ ಮತ್ತು ಆರಂಭಿಕ ಹಂತ", "swadeshi:ಬಂಗಾಳ ವಿಭಜನೆ ಮತ್ತು ಸ್ವದೇಶಿ", "gandhi-era:ಗಾಂಧಿ ಯುಗ", "constitutional-acts:ಸಂವಿಧಾನಾತ್ಮಕ ಕಾಯ್ದೆಗಳು", "independence:ಸ್ವಾತಂತ್ರ್ಯ ಮತ್ತು ವಿಭಜನೆ"] },
  { id: "world", name: "ವಿಶ್ವ ಇತಿಹಾಸ", ch: ["renaissance:ಪುನರುಜ್ಜೀವನ", "revolutions:ಅಮೆರಿಕ ಮತ್ತು ಫ್ರೆಂಚ್ ಕ್ರಾಂತಿ", "industrial:ಕೈಗಾರಿಕಾ ಕ್ರಾಂತಿ", "ww1:ಮೊದಲ ವಿಶ್ವಯುದ್ಧ", "russia:ರಷ್ಯಾ ಕ್ರಾಂತಿ", "ww2:ಎರಡನೇ ವಿಶ್ವಯುದ್ಧ", "un:ವಿಶ್ವಸಂಸ್ಥೆ ಮತ್ತು ಶೀತಲ ಸಮರ"] }
 ]},
 { id: "geography", name: "ಭೂಗೋಳ", icon: "🌏", sections: [
  { id: "physical", name: "ಭೌತಿಕ ಭೂಗೋಳ", ch: ["universe:ವಿಶ್ವ ಮತ್ತು ಸೌರವ್ಯೂಹ", "earth:ಭೂಮಿಯ ಚಲನೆಗಳು", "interior:ಭೂಮಿಯ ಆಂತರಿಕ ರಚನೆ", "rocks:ಶಿಲೆಗಳು ಮತ್ತು ಭೂರೂಪಗಳು", "atmosphere:ವಾತಾವರಣ", "winds:ಗಾಳಿ ಮತ್ತು ಮಳೆ", "oceans:ಸಾಗರಗಳು", "climate:ಹವಾಮಾನ ವಲಯಗಳು"] },
  { id: "india", name: "ಭಾರತದ ಭೂಗೋಳ", ch: ["location:ಸ್ಥಾನ ಮತ್ತು ವಿಸ್ತಾರ", "relief:ಭೂ ಲಕ್ಷಣಗಳು", "rivers:ನದಿಗಳು", "monsoon:ಮಾನ್ಸೂನ್ ಮತ್ತು ಹವಾಮಾನ", "soils:ಮಣ್ಣುಗಳು", "agriculture:ಕೃಷಿ ಮತ್ತು ಬೆಳೆಗಳು", "minerals:ಖನಿಜ ಮತ್ತು ಶಕ್ತಿ ಸಂಪನ್ಮೂಲಗಳು", "industries:ಕೈಗಾರಿಕೆಗಳು", "transport:ಸಾರಿಗೆ ಮತ್ತು ಸಂವಹನ", "population:ಜನಸಂಖ್ಯೆ"] },
  { id: "world", name: "ವಿಶ್ವ ಭೂಗೋಳ", ch: ["continents:ಖಂಡಗಳು ಮತ್ತು ಸಾಗರಗಳು", "countries:ದೇಶಗಳು ಮತ್ತು ರಾಜಧಾನಿಗಳು", "resources:ವಿಶ್ವದ ಸಂಪನ್ಮೂಲಗಳು", "maps:ನಕ್ಷೆ ಮತ್ತು ಅಕ್ಷಾಂಶ-ರೇಖಾಂಶ"] }
 ]},
 { id: "karnataka", name: "ಕರ್ನಾಟಕ ವಿಶೇಷ", icon: "🦁", sections: [
  { id: "history", name: "ಕರ್ನಾಟಕ ಇತಿಹಾಸ", ch: ["early:ಕರ್ನಾಟಕದ ಪ್ರಾಚೀನ ಇತಿಹಾಸ", "kadamba-ganga:ಕದಂಬರು ಮತ್ತು ಗಂಗರು", "chalukya:ಬಾದಾಮಿ ಚಾಲುಕ್ಯರು", "rashtrakuta:ರಾಷ್ಟ್ರಕೂಟರು", "kalyani:ಕಲ್ಯಾಣದ ಚಾಲುಕ್ಯರು", "hoysala:ಹೊಯ್ಸಳರು", "vijayanagara-k:ವಿಜಯನಗರ ಮತ್ತು ಬಹಮನಿ", "wodeyar:ಮೈಸೂರು ಒಡೆಯರು ಮತ್ತು ಹೈದರ್-ಟಿಪ್ಪು", "freedom-k:ಕರ್ನಾಟಕದ ಸ್ವಾತಂತ್ರ್ಯ ಹೋರಾಟ", "unification:ಕರ್ನಾಟಕ ಏಕೀಕರಣ"] },
  { id: "geography", name: "ಕರ್ನಾಟಕ ಭೂಗೋಳ", ch: ["location-k:ಸ್ಥಾನ, ವಿಸ್ತಾರ ಮತ್ತು ಜಿಲ್ಲೆಗಳು", "relief-k:ಭೂ ಲಕ್ಷಣಗಳು", "rivers-k:ನದಿಗಳು ಮತ್ತು ಜಲಪಾತಗಳು", "climate-k:ಹವಾಮಾನ ಮತ್ತು ಮಣ್ಣು", "agri-k:ಕೃಷಿ ಮತ್ತು ನೀರಾವರಿ", "minerals-k:ಖನಿಜ ಮತ್ತು ಕೈಗಾರಿಕೆಗಳು", "forest-k:ಅರಣ್ಯ ಮತ್ತು ವನ್ಯಜೀವಿ", "population-k:ಜನಸಂಖ್ಯೆ ಮತ್ತು ಸಾರಿಗೆ"] },
  { id: "culture", name: "ಕಲೆ ಮತ್ತು ಸಂಸ್ಕೃತಿ", ch: ["architecture:ವಾಸ್ತುಶಿಲ್ಪ", "music-dance:ಸಂಗೀತ, ನೃತ್ಯ ಮತ್ತು ಜಾನಪದ", "festivals:ಹಬ್ಬಗಳು ಮತ್ತು ಜಾತ್ರೆಗಳು", "heritage:ವಿಶ್ವ ಪಾರಂಪರಿಕ ತಾಣಗಳು", "painting:ಚಿತ್ರಕಲೆ ಮತ್ತು ಕರಕುಶಲ"] },
  { id: "literature", name: "ಕನ್ನಡ ಸಾಹಿತ್ಯ", ch: ["old:ಹಳೆಗನ್ನಡ ಸಾಹಿತ್ಯ", "vachana:ವಚನ ಸಾಹಿತ್ಯ", "haridasa:ದಾಸ ಸಾಹಿತ್ಯ", "navodaya:ನವೋದಯ ಸಾಹಿತ್ಯ", "navya:ನವ್ಯ, ದಲಿತ-ಬಂಡಾಯ ಸಾಹಿತ್ಯ", "jnanpith:ಜ್ಞಾನಪೀಠ ಪುರಸ್ಕೃತರು"] },
  { id: "admin", name: "ಆಡಳಿತ ಮತ್ತು ಯೋಜನೆಗಳು", ch: ["govt:ರಾಜ್ಯ ಸರ್ಕಾರದ ರಚನೆ", "panchayat:ಪಂಚಾಯತ್ ರಾಜ್ ವ್ಯವಸ್ಥೆ", "schemes:ರಾಜ್ಯದ ಪ್ರಮುಖ ಯೋಜನೆಗಳು", "commissions:ಆಯೋಗಗಳು ಮತ್ತು ಸಂಸ್ಥೆಗಳು", "budget:ರಾಜ್ಯ ಬಜೆಟ್"] }
 ]},
 { id: "science", name: "ಸಾಮಾನ್ಯ ವಿಜ್ಞಾನ", icon: "🔬", sections: [
  { id: "physics", name: "ಭೌತಶಾಸ್ತ್ರ", ch: ["motion:ಚಲನೆ ಮತ್ತು ಬಲ", "work-energy:ಕೆಲಸ, ಶಕ್ತಿ ಮತ್ತು ಸಾಮರ್ಥ್ಯ", "gravitation:ಗುರುತ್ವಾಕರ್ಷಣೆ", "heat:ಶಾಖ ಮತ್ತು ತಾಪಮಾನ", "light:ಬೆಳಕು", "sound:ಧ್ವನಿ", "electricity:ವಿದ್ಯುತ್", "magnetism:ಕಾಂತತ್ವ", "modern-physics:ಪರಮಾಣು ಮತ್ತು ನ್ಯೂಕ್ಲಿಯರ್ ಭೌತಶಾಸ್ತ್ರ"] },
  { id: "chemistry", name: "ರಸಾಯನಶಾಸ್ತ್ರ", ch: ["matter:ದ್ರವ್ಯ ಮತ್ತು ಅದರ ಸ್ವರೂಪ", "atom:ಪರಮಾಣು ರಚನೆ", "periodic:ಆವರ್ತಕ ಕೋಷ್ಟಕ", "reactions:ರಾಸಾಯನಿಕ ಕ್ರಿಯೆಗಳು", "acid-base:ಆಮ್ಲ, ಪ್ರತ್ಯಾಮ್ಲ ಮತ್ತು ಲವಣ", "metals:ಲೋಹ ಮತ್ತು ಅಲೋಹ", "carbon:ಕಾರ್ಬನ್ ಮತ್ತು ಸಂಯುಕ್ತಗಳು", "everyday-chem:ದೈನಂದಿನ ಜೀವನದಲ್ಲಿ ರಸಾಯನಶಾಸ್ತ್ರ"] },
  { id: "biology", name: "ಜೀವಶಾಸ್ತ್ರ", ch: ["cell:ಜೀವಕೋಶ", "tissues:ಅಂಗಾಂಶಗಳು", "plants:ಸಸ್ಯ ಶರೀರ ವಿಜ್ಞಾನ", "human-body:ಮಾನವ ದೇಹದ ವ್ಯವಸ್ಥೆಗಳು", "nutrition:ಪೋಷಣೆ ಮತ್ತು ಜೀವಸತ್ವಗಳು", "diseases:ರೋಗಗಳು", "heredity:ಅನುವಂಶಿಕತೆ ಮತ್ತು ವಿಕಾಸ", "classification:ಜೀವಿ ವರ್ಗೀಕರಣ"] },
  { id: "technology", name: "ತಂತ್ರಜ್ಞಾನ", ch: ["space:ಬಾಹ್ಯಾಕಾಶ ಮತ್ತು ಇಸ್ರೋ", "defence:ರಕ್ಷಣಾ ತಂತ್ರಜ್ಞಾನ", "it:ಮಾಹಿತಿ ತಂತ್ರಜ್ಞಾನ", "energy-tech:ಶಕ್ತಿ ಮೂಲಗಳು", "biotech:ಜೈವಿಕ ತಂತ್ರಜ್ಞಾನ"] }
 ]},
 { id: "polity", name: "ಸಂವಿಧಾನ ಮತ್ತು ರಾಜ್ಯಶಾಸ್ತ್ರ", icon: "⚖️", sections: [
  { id: "constitution", name: "ಭಾರತದ ಸಂವಿಧಾನ", ch: ["making:ಸಂವಿಧಾನ ರಚನೆ", "preamble:ಪೀಠಿಕೆ", "union:ಒಕ್ಕೂಟ ಮತ್ತು ಅದರ ಪ್ರದೇಶ", "citizenship:ಪೌರತ್ವ", "fundamental-rights:ಮೂಲಭೂತ ಹಕ್ಕುಗಳು", "dpsp:ರಾಜ್ಯ ನೀತಿ ನಿರ್ದೇಶಕ ತತ್ವಗಳು", "duties:ಮೂಲಭೂತ ಕರ್ತವ್ಯಗಳು", "amendments:ಸಂವಿಧಾನ ತಿದ್ದುಪಡಿ", "emergency:ತುರ್ತು ಪರಿಸ್ಥಿತಿ"] },
  { id: "institutions", name: "ಸರ್ಕಾರದ ಅಂಗಗಳು", ch: ["president:ರಾಷ್ಟ್ರಪತಿ ಮತ್ತು ಉಪರಾಷ್ಟ್ರಪತಿ", "parliament:ಸಂಸತ್ತು", "pm:ಪ್ರಧಾನಮಂತ್ರಿ ಮತ್ತು ಮಂತ್ರಿಮಂಡಲ", "judiciary:ನ್ಯಾಯಾಂಗ", "state-govt:ರಾಜ್ಯಪಾಲ ಮತ್ತು ವಿಧಾನಮಂಡಲ", "local:ಸ್ಥಳೀಯ ಸ್ವಯಂ ಆಡಳಿತ", "bodies:ಸಾಂವಿಧಾನಿಕ ಮತ್ತು ಕಾನೂನು ಸಂಸ್ಥೆಗಳು", "elections:ಚುನಾವಣಾ ವ್ಯವಸ್ಥೆ"] }
 ]},
 { id: "economy", name: "ಅರ್ಥಶಾಸ್ತ್ರ", icon: "📈", sections: [
  { id: "indian-economy", name: "ಭಾರತದ ಆರ್ಥಿಕತೆ", ch: ["basics:ಮೂಲ ಪರಿಕಲ್ಪನೆಗಳು", "planning:ಯೋಜನೆ ಮತ್ತು ನೀತಿ ಆಯೋಗ", "agri-eco:ಕೃಷಿ ಮತ್ತು ಆಹಾರ ಭದ್ರತೆ", "banking:ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು RBI", "budget-tax:ಬಜೆಟ್, ತೆರಿಗೆ ಮತ್ತು GST", "inflation:ಹಣದುಬ್ಬರ", "poverty:ಬಡತನ ಮತ್ತು ನಿರುದ್ಯೋಗ", "trade:ವಿದೇಶಿ ವ್ಯಾಪಾರ ಮತ್ತು ಅಂತರರಾಷ್ಟ್ರೀಯ ಸಂಸ್ಥೆಗಳು"] }
 ]},
 { id: "environment", name: "ಪರಿಸರ", icon: "🌿", sections: [
  { id: "environment", name: "ಪರಿಸರ ಮತ್ತು ಜೀವವೈವಿಧ್ಯ", ch: ["ecosystem:ಪರಿಸರ ವ್ಯವಸ್ಥೆ", "biodiversity:ಜೀವವೈವಿಧ್ಯ", "protected:ಸಂರಕ್ಷಿತ ಪ್ರದೇಶಗಳು", "pollution:ಮಾಲಿನ್ಯ", "climate-change:ಹವಾಮಾನ ಬದಲಾವಣೆ", "env-laws:ಪರಿಸರ ಕಾಯ್ದೆಗಳು ಮತ್ತು ಸಮಾವೇಶಗಳು"] }
 ]},
 { id: "gk", name: "ಸಾಮಾನ್ಯ ಜ್ಞಾನ", icon: "💡", sections: [
  { id: "awards", name: "ಪ್ರಶಸ್ತಿಗಳು", ch: ["national-awards:ರಾಷ್ಟ್ರೀಯ ಪ್ರಶಸ್ತಿಗಳು", "intl-awards:ಅಂತರರಾಷ್ಟ್ರೀಯ ಪ್ರಶಸ್ತಿಗಳು", "literary-awards:ಸಾಹಿತ್ಯ ಪ್ರಶಸ್ತಿಗಳು"] },
  { id: "books", name: "ಪುಸ್ತಕ ಮತ್ತು ಲೇಖಕರು", ch: ["books-authors:ಪ್ರಸಿದ್ಧ ಪುಸ್ತಕಗಳು ಮತ್ತು ಲೇಖಕರು"] },
  { id: "days", name: "ದಿನಾಚರಣೆಗಳು", ch: ["national-days:ರಾಷ್ಟ್ರೀಯ ದಿನಗಳು", "intl-days:ಅಂತರರಾಷ್ಟ್ರೀಯ ದಿನಗಳು"] },
  { id: "sports", name: "ಕ್ರೀಡೆ", ch: ["games:ಕ್ರೀಡೆಗಳು ಮತ್ತು ಪಂದ್ಯಾವಳಿಗಳು", "records:ದಾಖಲೆಗಳು ಮತ್ತು ಕ್ರೀಡಾ ಪ್ರಶಸ್ತಿಗಳು"] },
  { id: "culture", name: "ಭಾರತೀಯ ಕಲೆ ಮತ್ತು ಸಂಸ್ಕೃತಿ", ch: ["dances:ಶಾಸ್ತ್ರೀಯ ನೃತ್ಯಗಳು", "music:ಸಂಗೀತ ಮತ್ತು ವಾದ್ಯಗಳು", "monuments:ಸ್ಮಾರಕ ಮತ್ತು ಪಾರಂಪರಿಕ ತಾಣಗಳು", "festivals-in:ಹಬ್ಬಗಳು"] },
  { id: "firsts", name: "ಮೊದಲುಗಳು ಮತ್ತು ಸಂಸ್ಥೆಗಳು", ch: ["firsts-india:ಭಾರತದ ಮೊದಲುಗಳು", "organisations:ಪ್ರಮುಖ ಸಂಸ್ಥೆಗಳು ಮತ್ತು ಕೇಂದ್ರಕಚೇರಿಗಳು"] }
 ]},
 { id: "aptitude", name: "ಮಾನಸಿಕ ಸಾಮರ್ಥ್ಯ ಮತ್ತು ಗಣಿತ", icon: "🧮", sections: [
  { id: "reasoning", name: "ಮಾನಸಿಕ ಸಾಮರ್ಥ್ಯ", ch: ["series:ಸರಣಿಗಳು", "coding:ಕೋಡಿಂಗ್-ಡಿಕೋಡಿಂಗ್", "relations:ರಕ್ತ ಸಂಬಂಧಗಳು", "direction:ದಿಕ್ಕು ಮತ್ತು ದೂರ", "syllogism:ತಾರ್ಕಿಕ ನಿರ್ಣಯ", "clock-calendar:ಗಡಿಯಾರ ಮತ್ತು ಕ್ಯಾಲೆಂಡರ್", "venn:ವೆನ್ ರೇಖಾಚಿತ್ರ"] },
  { id: "maths", name: "ಗಣಿತ", ch: ["number-system:ಸಂಖ್ಯಾ ಪದ್ಧತಿ", "percent:ಶೇಕಡಾವಾರು", "profit-loss:ಲಾಭ-ನಷ್ಟ", "ratio:ಅನುಪಾತ ಮತ್ತು ಸಮಾನುಪಾತ", "interest:ಸರಳ ಮತ್ತು ಚಕ್ರಬಡ್ಡಿ", "time-work:ಕಾಲ ಮತ್ತು ಕೆಲಸ", "speed:ವೇಗ, ಸಮಯ ಮತ್ತು ದೂರ", "average:ಸರಾಸರಿ", "geometry:ರೇಖಾಗಣಿತ ಮತ್ತು ಮಾಪನ", "algebra:ಬೀಜಗಣಿತ"] }
 ]},
 { id: "language", name: "ಕನ್ನಡ, ಇಂಗ್ಲಿಷ್ ಮತ್ತು ಕಂಪ್ಯೂಟರ್", icon: "✍️", sections: [
  { id: "kannada", name: "ಸಾಮಾನ್ಯ ಕನ್ನಡ", ch: ["varna:ವರ್ಣಮಾಲೆ ಮತ್ತು ಸಂಧಿ", "samasa:ಸಮಾಸ", "vyakarana:ನಾಮಪದ, ಕ್ರಿಯಾಪದ ಮತ್ತು ವಿಭಕ್ತಿ", "alankara:ಛಂದಸ್ಸು ಮತ್ತು ಅಲಂಕಾರ", "gade:ಗಾದೆ, ನುಡಿಗಟ್ಟು ಮತ್ತು ಪರ್ಯಾಯ ಪದ", "kavi:ಕವಿ-ಕೃತಿಗಳು"] },
  { id: "english", name: "ಸಾಮಾನ್ಯ ಇಂಗ್ಲಿಷ್", ch: ["parts-of-speech:Parts of Speech", "tenses:Tenses", "articles:Articles and Prepositions", "voice-speech:Voice and Narration", "vocab:Vocabulary – Synonyms and Antonyms", "idioms:Idioms and Phrases", "comprehension:Comprehension and Error Spotting"] },
  { id: "computer", name: "ಕಂಪ್ಯೂಟರ್ ಜ್ಞಾನ", ch: ["basics-cs:ಕಂಪ್ಯೂಟರ್ ಮೂಲಗಳು", "hardware:ಹಾರ್ಡ್‌ವೇರ್ ಮತ್ತು ಸಾಫ್ಟ್‌ವೇರ್", "office:MS Office", "internet:ಇಂಟರ್ನೆಟ್ ಮತ್ತು ಸೈಬರ್ ಸುರಕ್ಷತೆ", "shortcuts:ಶಾರ್ಟ್‌ಕಟ್ ಕೀಗಳು"] }
 ]},
 { id: "education", name: "ಶೈಕ್ಷಣಿಕ ಮನೋವಿಜ್ಞಾನ", icon: "🎓", sections: [
  { id: "psychology", name: "ಶೈಕ್ಷಣಿಕ ಮನೋವಿಜ್ಞಾನ", ch: ["growth:ಬೆಳವಣಿಗೆ ಮತ್ತು ವಿಕಾಸ", "piaget-etc:ಪಿಯಾಜೆ, ವೈಗೋಟ್ಸ್ಕಿ, ಕೋಲ್ಬರ್ಗ್", "learning:ಕಲಿಕೆಯ ಸಿದ್ಧಾಂತಗಳು", "intelligence:ಬುದ್ಧಿಶಕ್ತಿ", "motivation:ಪ್ರೇರಣೆ ಮತ್ತು ವ್ಯಕ್ತಿತ್ವ", "inclusive:ಸಮಗ್ರ ಶಿಕ್ಷಣ ಮತ್ತು ವಿಶೇಷ ಅಗತ್ಯದ ಮಕ್ಕಳು", "assessment:ಮೌಲ್ಯಮಾಪನ", "policy:ಶಿಕ್ಷಣ ನೀತಿ ಮತ್ತು RTE ಕಾಯ್ದೆ", "pedagogy:ಬೋಧನಾ ವಿಧಾನಗಳು"] }
 ]}
];
