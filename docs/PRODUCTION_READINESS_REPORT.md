# Pro Erudio — raport de remediere și pregătire pentru producție

Data verificării: 16 decembrie 2026. Destinație confirmată: cPanel/Apache. Emailul și trackingul vor fi configurate ulterior, conform deciziei utilizatorului. Intervalul aprobat pentru Head for Key/Preliminary este 12–14 ani. Nu s-a făcut deployment și nu s-au trimis emailuri reale.

## Rezultat

Cele 41 de constatări au fost adresate individual: 29 rezolvate, patru rezolvate prin migrare, două parțial rezolvate și șase dependente de aprobări ori verificări externe. Nicio constatare nu a fost clasificată artificial drept „deja rezolvată”. Tabelul complet cu severitate, autor și dovezi este în [AUDIT_REMEDIATION_TRACKER.md](AUDIT_REMEDIATION_TRACKER.md).

Catalogul a trecut de la 208 la 166 de pagini: 39 de pagini de tabere separate, patru duplicate consolidate și o pagină de termeni autentică adăugată. Sunt pregătite 116 redirecturi și 33 de răspunsuri 410 pentru arhive fără destinație echivalentă verificată. Conținutul arhivat este păstrat în repository, în afara aplicației distribuite.

Runda completă a trecut 407 verificări din 407: Chromium 296, Firefox 34, WebKit 34, Edge 34 și nouă teste Node. După ultimele corecții au trecut încă 11 verificări pentru vârstă și 21 pentru galerie. Rezultatul este de 430 executări de verificări în browsere și nouă teste statice trecute pe artefactul final, fără eșecuri rămase. Separat, cele șapte scenarii de integrare PHP au trecut cu transport de email simulat. Crawl-ul tuturor paginilor are zero constatări. Buildul final, TypeScript strict și ESLint au trecut; npm audit raportează zero vulnerabilități cunoscute.

Opt probleme suplimentare identificate în integrare au primit corecții: markup HTML cu paragrafe imbricate, stiluri inițiale lipsă pe două rute, fotografie AVIF incompatibilă în WebKit, fotografii duplicate pe mobil, titlu H1 duplicat, etichete de certificat diferite de textul vizibil, revocare de consimțământ în condiții de stocare blocată și reutilizarea greșită a șablonului la o a doua generare HTML. Testele au separat problemele reale de interacțiunile pornite înainte de hidratare. Numerele finale de teste și limitele lor sunt în [raportul QA](QA_TEST_REPORT.md); rundele intermediare cu eșecuri sunt păstrate, nu ascunse.

## Cererile de pagină și design

Storytime 4–7 ani și File de poveste folosesc aspectul comun și imagini de hero locale. Cele două butoane indicate de utilizator au fost eliminate din hero Storytime. Articolul despre tabere are opt secțiuni lizibile. Articolul Cambridge include ambele certificate GOLD și o listă structurată de examene. Starters este afișat separat la Pre A1, conform [Cambridge English](https://www.cambridgeenglish.org/exams-and-tests/qualifications/young-learners/paper/).

Telefoanele de contact trimit către WhatsApp și emailurile folosesc mailto. Articolele se deschid în aceeași filă; legătura Cambridge din articolul despre copilăria fericită duce la pregătirea pentru examene din site. Declarația, regulamentul și articolul despre nivelurile A1–C2 sunt incluse local. Cele patru articole de pe homepage și cele șase evenimente urmează selecția cerută.

## Independența de WordPress

Formularele folosesc API PHP și SQLite privat. Site-ul servește imaginile, documentele, stilurile și scripturile din propriul build. Au fost migrate 1.269 adrese în 1.261 fișiere unice locale. Manifestele de proveniență și arhivele păstrează adrese istorice doar pentru trasabilitate; nu sunt dependențe de runtime.

Scanarea HTML/JS/CSS a găsit zero wp-content, wp-includes, wp-json, contact-form-7 sau data-original-form operaționale. Nu există iframe-uri în HTML înainte de acord. [Raportul de migrare](WORDPRESS_MIGRATION_REPORT.md) și [harta completă de URL-uri](URL_REDIRECT_MAP.md) explică migrarea și rutele retrase.

## Comparație bazată pe dovezi

| Categorie | Înainte | După / limită |
|---|---|---|
| UI/UX | Aspect diferit pe pagini, oferte greu de găsit | Componente comune, oferte explicite, hero corect și legături contextuale |
| Responsive | Navigație desktop ascunsă inutil și suprapunere WhatsApp | Matrice 320–2560 px, meniu adaptat și formular fără buton flotant pe mobil |
| Branding | Pagini vechi amestecate cu tema nouă | Aceeași identitate vizuală și fotografii autentice, fără scor subiectiv inventat |
| SEO tehnic | Metadata și limbă inconsecvente, duplicate | 166 documente prerandate cu metadate distincte, lang=ro, sitemap și JSON-LD |
| On-page SEO | Titluri duplicate și pagini slab conectate | Titlu vizibil unic, legături contextuale; revizia editorială completă rămâne distinctă |
| Local SEO | Contact și hărți fără control adecvat | Contact semantic și hărți cu acord; Google Business Profile nu a fost modificat |
| Marketing/CRO | Placeholder și pierderea cursului selectat | Solicitări proprii cu preselectare; conversiile reale nu au fost măsurate |
| Conținut | Arhive amestecate cu oferte și vârste contradictorii | Arhive etichetate, 12–14 confirmat; datele și tarifele viitoare așteaptă operatorul |
| Frontend | Catalog mare, extragere JSX, createRoot peste SSR | Manifeste compacte, props tipate, hidratare și Error Boundary |
| Backend | Dependență WordPress/CF7 | PHP/SQLite, validare, rate limit, idempotency și outbox testate local |
| Security | 21 alerte npm | Zero alerte cunoscute; hostingul și emailul încă neverificate |
| GDPR/tracking | Embeduri fără control și colectare extinsă | Consimțământ, minimizare și evenimente fără PII; documente juridice de aprobat |
| Performance | JS entry 636.150 bytes, imagini 64,58 MB | Entry aproximativ 400 KB, imagini 12,68 MB; homepage gzip: Performance 92 și LCP 2,22 s |
| Accessibility | Focus/skip/lightbox incomplete | Tastatură, dialoguri și scanare axe; nu reprezintă certificare WCAG integrală |
| QA funcțional | Erori statice și incompatibilități de hidratare | Crawl, teste Node/PHP și Chromium/Firefox/WebKit/Edge; detalii în raportul QA |
| Scalabilitate | Pagini și formulare dependente de sisteme externe | Site static cacheabil; SQLite este pentru un singur hosting, nu cluster multi-server |
| Mentenabilitate | Date comerciale extrase implicit din markup | Catalog comun, oferte tipate, scripturi reproductibile și documentație de instalare |

## Performanță

[PERFORMANCE_REPORT.md](PERFORMANCE_REPORT.md) conține tabelul pe opt rute: JS, CSS, imagini, cereri, transfer, Lighthouse, LCP, CLS și TBT. Comparația principală folosește aceeași configurație de laborator fără compresie; scenariul gzip este separat. Homepage-ul cu gzip a trecut de la Performance 67 și LCP 10,72 s la Performance 92 și LCP 2,22 s, cu transfer redus de la 2.796 KB la 237 KB. Această rulare atinge țintele pentru homepage; nu se extrapolează la toate rutele. Nu există date de trafic real pentru INP ori verdict Core Web Vitals.

În profilul final gzip, cinci din opt pagini ating Performance ≥90, două din opt ating LCP ≤2,5 s și toate opt ating CLS ≤0,1. Toate opt au SEO 100, accesibilitate 98 și Best Practices 100 în Lighthouse. Scorurile automate nu înlocuiesc evaluarea completă a accesibilității sau măsurătorile pe găzduirea finală. JavaScript-ul inițial măsoară 400.893 bytes, respectiv 119.744 bytes gzip, față de 636.150/156.774 inițial.

## Module modificate

| Responsabilitate | Fișiere / directoare |
|---|---|
| Rutare, SEO, distribuție | App, main, AppShell, SiteRouting, site-routes, manifeste generate, scripts/render-pages.tsx, build-static-pages.cjs, generate-site-manifests.cjs, public/robots.txt |
| Design și accesibilitate | Header/EnhancedHeader, Footer, ContentPageLayout, MobilePageIntro, AboutUsSection, WhatsAppButton și styles/friendly-* |
| Conținut | src/pages, ContentPresentation, CourseDetailsCard, CourseComparison, PlaydayDetails, CambridgeExamOptions, datele pentru articole și evenimente |
| Formulare | CourseRegistrationForm, SummerRegistrationForm, backend/registration, backend/tests, public/api/registration.php, .env.example |
| Confidențialitate | PrivacyConsent, ConsentEmbed, DiplomasFacebookPost, lib/consent.ts, lib/analytics.ts |
| Media și performanță | public/media, src/assets/optimized, FriendlyHero, ChristmasGallery, scripturile performance-* și migrate-assets.py |
| Verificări și documentație | scripts/qa-*, testele statice, docs, README, tsconfig, ESLint, package.json și lockfile |
| Arhive | migration/camp-archive și migration/inactive-pages — păstrate separat de bundle |

## Ce trebuie configurat înainte de lansare

1. PHP 8.1+ cu PDO SQLite, director privat și secret aleatoriu. Configurația din `.env.example` trebuie introdusă în mediul PHP/cron; fișierul nu este încărcat automat.
2. Retenție aprobată, cron monitorizat și politica pentru emailuri/backupuri. Configurați domeniul expeditorului și verificați primirea unei solicitări fictive în căsuța de test.
3. Texte juridice actuale și aprobarea programelor/tarifelor. Importarea paginii vechi nu o transformă într-o politică GDPR actualizată.
4. Instalarea artefactului `dist`, inclusiv `.htaccess`, cu HTTPS, redirecturi, cache și compresie verificate pe cPanel. Păstrați asseturile vechii versiuni pe durata tranziției.
5. GTM/GA4 și eventual Meta Pixel, când sunt aprobate și furnizate. Meta Pixel nu este activat. Testați conversiile numai după consimțământ și fără date personale.

[Ghidul de deployment](DEPLOYMENT_GUIDE.md), [instalarea formularelor](FORMS_IMPLEMENTATION_REPORT.md) și [raportul de securitate](SECURITY_REPORT.md) precizează comenzile și verificările. Nu sunt necesare chei secrete în conversație.

## Verdict explicit

1. **Toate cele 41 sunt adresate?** Da, individual documentate. Nu toate sunt închise: două rămân parțiale și șase depind de operator ori producție.
2. **Independent de WordPress?** Da, pentru runtime-ul implementat și artefactele verificate.
3. **Poate funcționa după dezactivarea WordPress?** Da, după instalarea buildului și backendului propriu. Verificarea livrării emailurilor rămâne necesară.
4. **Taberele sunt separate?** Da. Site-ul principal păstrează promovarea și legăturile; paginile de tabere sunt separate/arhivate.
5. **Formularele sunt end-to-end?** Fluxul local și transportul simulat sunt testate. Recepția reală în inbox pe cPanel nu este verificată.
6. **Pregătit pentru producție?** Buildul este pregătit pentru instalare și verificare în staging. Lansarea completă așteaptă configurația, aprobările și verificările enumerate.
7. **Optimizat SEO?** Implementarea tehnică este verificată local; indexarea, Search Console și răspunsurile serverului se verifică după publicare.
8. **Pregătit pentru Google/Meta Ads?** Nu pentru o lansare de campanii măsurată complet: lipsesc configurarea platformelor, verificarea conversiilor și aprobarea juridică.
9. **Riscuri sau blocaje?** Da: performanța tuturor rutelor pe hosting încă neconfirmată, configurarea emailului, aprobările comerciale/juridice și comportamentul real al hostingului.
10. **Ce configurează operatorul?** Hosting PHP privat și cron, email/DNS, retenție/documente, oferte actuale, apoi tracking și validarea staging înainte de publicare.
