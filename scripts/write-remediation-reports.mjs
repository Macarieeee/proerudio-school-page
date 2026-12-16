import fs from 'node:fs';

const brief = fs.readFileSync('docs/REMEDIATION_BRIEF.md', 'utf8');
const initial = fs.readFileSync('docs/AUDIT_REMEDIATION_TRACKER.md', 'utf8');
const findings = [...brief.matchAll(/^### (A\d{2}) — (.+)$/gm)];
const results = [
  ['RESOLVED', 'Securitate / coordonator', 'Vite 6.4.6, loopback implicit, npm audit complet: zero vulnerabilități cunoscute.'],
  ['RESOLVED BY MIGRATION', 'Backend / coordonator', 'Zero placeholder în cele 166 de pagini; solicitări active către formularele proprii, arhive marcate separat.'],
  ['RESOLVED BY MIGRATION', 'Backend', 'API PHP și outbox SQLite proprii; fără endpoint WordPress/CF7. Livrarea reală este acoperită separat la A39.'],
  ['RESOLVED', 'Frontend / QA', 'Crawl local: zero destinații interne defecte; aliasuri canonice și fragmentul formularului verificate.'],
  ['RESOLVED', 'UI / securitate', 'Zero iframe în HTML inițial; acord explicit, refuz și retragere, persistență testată și stocare blocată.'],
  ['RESOLVED', 'Coordonator / securitate', 'SDK Facebook și publicarea diplomei eliminate; flux privat prin adult, fără încărcare de document la primul contact.'],
  ['RESOLVED BY MIGRATION', 'Frontend / coordonator', 'Patru duplicate consolidate; sitemap numai pentru rute canonice; 301 pregătite.'],
  ['RESOLVED', 'Frontend', '166 titluri, descrieri și canonice distincte în HTML prerandat.'],
  ['RESOLVED', 'Frontend', 'lang=ro în toate documentele generate.'],
  ['RESOLVED', 'Frontend', 'JSON-LD parseabil, tipuri potrivite paginii, fără ratinguri sau oferte inventate.'],
  ['RESOLVED', 'Frontend', 'Metadata Open Graph/Twitter și imagini locale; verificate în HTML.'],
  ['RESOLVED', 'Frontend / QA', 'Legături contextuale adăugate pentru profiluri, test de plasare și cursuri; verificare statică finală în raportul SEO.'],
  ['RESOLVED', 'Performanță', 'Imaginile importate în bundle au scăzut de la 64,58 MB la 12,68 MB; zero imagini peste 1 MB.'],
  ['RESOLVED', 'Performanță / UI', 'Galerie 2017: 18 apoi 36 și toate cele 171 fotografii; lazy, focus și lightbox testate.'],
  ['PARTIALLY RESOLVED', 'Performanță / frontend', 'Entry JS redus, catalog compact și lazy real; homepage gzip atinge 92 / LCP 2,22 s. Țintele nu sunt confirmate pe toate rutele sau pe hosting.'],
  ['RESOLVED', 'Frontend / QA', 'hydrateRoot cu aceeași structură SSR; reutilizarea main și lipsa erorilor verificate în browsere.'],
  ['RESOLVED', 'Frontend', 'MutationObserver global eliminat; navigație internă delegată și aliasuri explicite.'],
  ['RESOLVED', 'Model conținut', 'Date explicite tipate pentru 84 oferte, păstrate față de baseline; extragerea din JSX eliminată.'],
  ['RESOLVED', 'Frontend / QA', 'Error Boundary cu reîncărcare manuală; scenariu de modul indisponibil testat.'],
  ['RESOLVED', 'Coordonator / backend', 'Strict TypeScript în aplicație; erorile și warningurile ESLint remediate, verificări finale în raport QA.'],
  ['RESOLVED', 'UI / QA', 'Tastatură, Escape, focus și dialog mobil; verificări responsive și axe pe eșantion.'],
  ['RESOLVED', 'UI / QA', 'Dialog Radix, focus păstrat și întors la imagine, închidere Escape.'],
  ['RESOLVED', 'UI / QA', 'Link de salt și main focalizabil, verificate în browser.'],
  ['RESOLVED', 'Coordonator / QA', 'Zero imagini fără atribut alt în scanarea HTML; imaginile decorative au alt gol.'],
  ['RESOLVED', 'Coordonator / UI', 'Ofertele și înscrierea aduse sus pe paginile vizate; fotografii mobile duplicate eliminate.'],
  ['RESOLVED', 'UI / QA', 'Meniu desktop vizibil la lățimi uzuale; verificat la 11 lățimi, fără overflow.'],
  ['RESOLVED', 'Backend / QA', 'Curs și grupă preselectate prin identificatori comuni, modificabile și validate.'],
  ['RESOLVED', 'Backend / QA', 'Validare client și server, focus la primul câmp invalid, erori pe câmp.'],
  ['RESOLVED', 'Backend / QA', 'Erori explicite, retry, confirmare numai după salvarea cererii.'],
  ['RESOLVED', 'Backend / QA', 'Autocomplete adecvat numelui și datelor de contact.'],
  ['RESOLVED', 'UI / QA', 'Butonul flotant ascuns pe mobil la formulare; verificare la 390 și 1280 px.'],
  ['RESOLVED', 'Coordonator / utilizator', 'Head for Key/Preliminary: 12–14 ani, confirmat explicit de utilizator și aplicat.'],
  ['PENDING BUSINESS APPROVAL', 'Operator / coordonator', 'Arhivele sunt marcate; nu s-au inventat ediții, date sau tarife. Calendarul și ofertele actuale necesită confirmare.'],
  ['PARTIALLY RESOLVED', 'Coordonator / model conținut', 'Greșelile identificate și nomenclatura Cambridge corectate; nu este atestată o corectură editorială integrală a arhivei.'],
  ['RESOLVED BY MIGRATION', 'Coordonator / performanță', 'Taberele separate; șase destinații externe echivalente verificate și 33 arhive păstrate în migrare.'],
  ['BLOCKED BY EXTERNAL DEPENDENCY', 'Operator / coordonator', 'Evenimente și Consent Mode implementate și testate local; ID-urile și configurarea serviciilor sunt amânate explicit de utilizator.'],
  ['PENDING PRODUCTION VERIFICATION', 'Frontend / securitate', 'Headere Apache pregătite; nu au fost aplicate sau testate pe găzduirea finală.'],
  ['PENDING PRODUCTION VERIFICATION', 'Frontend / performanță', 'Cache și compresie configurate în artefact; eficiența pe cPanel necesită măsurare după instalare.'],
  ['PENDING PRODUCTION VERIFICATION', 'Backend / operator', 'PHP/SQLite și transport simulat testate local; secret, cron, domeniu și recepție email rămân pentru hosting.'],
  ['PENDING LEGAL APPROVAL', 'Operator / backend', 'Date reduse la contactul adultului; retenția și informarea juridică necesită aprobarea operatorului.'],
  ['RESOLVED', 'Backend / QA', 'Idempotency tranzacțional, cereri concurente și răspuns pierdut testate; retry identic nu dublează înregistrarea.'],
];
const counts = {};
const rows = findings.map(([, id, title], index) => {
  const [status, owner, evidence] = results[index];
  counts[status] = (counts[status] || 0) + 1;
  const severity = initial.match(new RegExp(`\\| ${id} \\|[^\\n]+?\\| (Critical|High|Medium|Low|Informational) \\|`))?.[1] || 'Vezi brief';
  return `| ${id} | ${title} | ${severity} | ${owner} | ${status} | ${evidence} |`;
});
fs.writeFileSync('docs/AUDIT_REMEDIATION_TRACKER.md', `# Remediere A01–A41\n\nEvaluare locală din 16 decembrie 2026. Toate cele 41 de constatări au fost adresate individual. Statusurile separă implementarea verificată de dependențele comerciale, juridice și de hosting. Nu s-a făcut deployment.\n\n${Object.entries(counts).map(([name, count]) => `- ${name}: ${count}`).join('\n')}\n\n| ID | Constatare | Severitate | Responsabil | Status | Dovezi / rezultat |\n|---|---|---|---|---|---|\n${rows.join('\n')}\n\nDovezi detaliate: [QA](QA_TEST_REPORT.md), [SEO](SEO_IMPLEMENTATION_REPORT.md), [performanță](PERFORMANCE_REPORT.md), [securitate](SECURITY_REPORT.md), [formulare](FORMS_IMPLEMENTATION_REPORT.md), [model de conținut](CONTENT_MODEL_REPORT.md), [UI](UI_IMPLEMENTATION_REPORT.md).\n`);

const aliases = JSON.parse(fs.readFileSync('src/data/route-aliases.json', 'utf8'));
const retired = JSON.parse(fs.readFileSync('src/data/retired-routes.json', 'utf8'));
fs.writeFileSync('docs/URL_REDIRECT_MAP.md', `# Migrarea URL-urilor\n\n${Object.keys(aliases).length} aliasuri pregătite ca 301 în Apache. Destinațiile interne au fost verificate față de catalog. Șase destinații pentru tabere au fost verificate prin HTTP și conținut. Nu s-a modificat site-ul de tabere.\n\n| URL anterior | Destinație |\n|---|---|\n${Object.entries(aliases).map(([from, to]) => `| ${from} | ${to} |`).join('\n')}\n\n## Rute retrase: 410\n\nNu există echivalent verificat pentru următoarele ${Object.keys(retired).length} rute. Conținutul este păstrat în migration/camp-archive pentru transfer ulterior; nu este redirecționat artificial la homepage. Codul HTTP real necesită instalarea configurației Apache.\n\n${Object.entries(retired).map(([path, value]) => `- ${path} — ${value.title}`).join('\n')}\n`);
console.log(JSON.stringify({ findings: findings.length, counts, redirects: Object.keys(aliases).length, retired: Object.keys(retired).length }, null, 2));
