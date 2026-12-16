# Audit SEO și frontend în etapa 2

Evaluare locală, 16 decembrie 2026, în faza de inventariere fără modificări ale aplicației. Sunt 166 de rute active: 127 de pagini și 39 de articole, 116 aliasuri și 33 de rute retrase. Catalogul include pagina principală, contact și înscrieri, cursuri anuale, cursuri de weekend și de vară, evenimente, galerii, profiluri, calendare, articole și documente juridice. Rezultatele de mai jos descriu artefactul înghețat înaintea etapei 2.

## Dovezi măsurate înainte de etapa 2

| Verificare | Rezultat | Observație |
|---|---:|---|
| Limba română, HTML prerandat, URL canonic, prezența titlului și a descrierii | 166/166 | Verificare pe toate rutele. |
| OG/Twitter complet și fișier OG local existent | 166/166 | Fără imagini OG externe. |
| Pagini fără intrare din altă pagină în HTML | 0 | Pagina principală nu intră în calcul; aliasurile sunt normalizate. |
| Corpuri de conținut identice | 0 | Hash SHA-256 pe text normalizat. |
| Perechi foarte similare la pragul Jaccard 0,67 | 1 | „Creioane și culori” anual/vară: 0,782 pe seturi de câte cinci cuvinte; nu justifică redirecționare automată. |
| Descrieri cu marcaj de trunchiere tipic importului | 90/166 | Confirmat prin marcajele literale de tip „[…]”. |
| Descrieri generice din formula de rezervă | 5/166 | Exemple: Evenimente, Test de plasare și A World of Words. |
| Descriere limitată la numele cursului | 1/166 | Arts and Crafts. |
| Descrieri peste 240 de caractere, titluri peste 90 | 33/166, 9/166 | Indicatori de revizie, nu erori automate. |
| HTML vizibil și un H1 vizibil fără JavaScript | 26/26 | Chromium, CSS încărcat, 13 rute la 390 și 1440 px; cererile externe blocate. |
| Ierarhie fără salturi în titlurile vizibile | 60/166 | Matricea completă la 390 px a găsit 162 de salturi pe 106 rute. În eșantionul inițial de 13 pagini au trecut 20/26 de combinații la 390 și 1440 px. |
| Actualizare metadata și JSON-LD după navigare SPA | PASS | Articole → Niveluri A1–C2, același document, titlu/canonice/schema actualizate. |
| Recuperare la încărcarea eșuată a unui chunk lazy | PASS | Chunk Cambridge blocat local în Chromium, mesaj și buton de reîncărcare prezente. |
| Deschiderea directă a documentului de eroare 410 | FAIL | `/410.html` arată corect pagina arhivată în HTML, apoi schimbă titlul principal în „404” după pornirea React. Aliasurile istorice rămân distincte de acest document generic. |

Cele trei salturi vizibile verificate sunt h1→h3 „2011” pe pagina principală, h2→h4 „MAKE THE MOST OF YOUR SUMMER” în portalul de vară și h1→h3 „Înscriere la cursuri” în înscrierea anuală. Scanarea HTML brut arată 149 de documente cu mai multe elemente h1 și 106 cu posibile salturi. Dublarea desktop/mobil este filtrată de CSS și a dus la un singur h1 vizibil după încărcarea stilurilor în toate cele 26 de rulări. Rezultatele brute nu sunt prezentate ca defecte vizuale.

## Constatări și criterii

C05.1 și C05.2 trec pe artefactul local. C05.3 are un eșec confirmat la deschiderea directă a documentului generic 410. Canonicele sunt distincte și sitemap-ul exclude rutele retrase. Configurația distribuției pregătește răspunsuri HTTP 301, 404 și 410. Vite Preview nu emulează aceste statusuri. Verificarea HTTP reală pe Apache și verificările Search Console rămân separate. C05.4 trece în eșantionul local pentru HTML fără JS și actualizarea metadatelor prin navigare SPA.

C06.2 este FAIL înainte de etapa 2, cu 70/166 descrieri fără marcaje de trunchiere, formule generice de rezervă și descriere limitată la numele cursului. C06.1 este FAIL cu 164/166 titluri: două titluri păstrau un backslash literal înaintea apostrofului. C06.3 este FAIL cu 60/166 documente fără salturi în titlurile vizibile la 390 px. Verificarea notează separat setul inițial de 26 de observații. Separarea celor două variante ale titlului în HTML poate fi îmbunătățită ulterior cu o singură sursă semantică, dacă păstrarea designului permite.

C11.1: configurația TypeScript activează `strict`, `noImplicitAny` și `noFallthroughCasesInSwitch`. Referința pentru execuțiile de lint, typecheck și matricea de browser este raportul QA al etapei 2. C11.4: erorile certe de metadate și ierarhie sunt inventariate aici pentru verificare înainte/după. Regula ESLint `no-unused-vars` este dezactivată, deci succesul lint nu atestă lipsa importurilor neutilizate.

C12: buildul de producție separă modulele paginilor, iar aceeași structură React deservește browserul și prerandarea. Testul controlat de recuperare lazy trece. Cardurile au contracte explicite de date în componente și nu extrag tarife sau alte detalii din nodurile JSX. Rendererul SSR încă descoperă toate modulele din directorul de pagini, dar selectează din catalog rutele publicate. Fișierele necesare hidratării se livrează local.

## A07–A12 și A16–A20

| ID | Dovezi independente și limitări |
|---|---|
| A07 | Zero corpuri identice. O pereche anual/vară merită diferențiere editorială și comercială. Canonicalile distincte nu transformă singure paginile în conținut unic. |
| A08 | Prezența și unicitatea datelor sunt confirmate la 166 de rute; calitatea descrierilor moștenite rămâne de îmbunătățit. |
| A09 | 166 de documente cu `lang=ro`. |
| A10 | JSON-LD parsabil în toate paginile. Etichetele Article și EducationalOrganization sunt folosite pe baza catalogului. Eligibilitatea Google și raportarea live necesită verificări separate. |
| A11 | Metadate OG/Twitter pe 166 de rute și imagini locale; redarea socială live nu a fost verificată. |
| A12 | Zero rute orfane în graful linkurilor statice. |
| A16 | `hydrateRoot` pornește după încărcarea modulului rutei. HTML public fără JavaScript trece în eșantionul descris. Retestarea identității DOM și a consolei se consemnează în raportul QA. |
| A17 | Niciun MutationObserver global în fluxul de navigare. Linkurile interne sunt tratate de un listener delegat și de catalog. |
| A18 | Componente cu proprietăți explicite pentru titluri/descrieri/tarife. Conservarea ofertelor rămâne parte din regresia modelului de conținut. |
| A19 | Eșec controlat de chunk testat pe artefactul de producție local. |
| A20 | TypeScript strict configurat. Verificarea codului final după toate modificările rămâne în raportul QA. |

## Remedieri și constatări noi

| ID | Schimbare | Verificare |
|---|---|---|
| SEO-S2-01 | Descrierile de import au fost înlocuite cu 166 de titluri și descrieri redactate pentru pagina respectivă, în `src/data/editorial-seo.json`. Catalogul editorial de pagini rămâne sursa separată a conținutului. | Generatorul a fost executat în memorie: 166/166 titluri și descrieri distincte, zero descrieri trunchiate, interval 95–142 caractere, zero imagini OG externe. |
| SEO-S2-02 | `/410.html` folosește acum aceeași clasificare în SSG și în browser, împreună cu rutele istorice deja retrase. | Documentul generic 410 și ruta retrasă trec testele în Chromium, Firefox și WebKit. |
| FRONT-S2-01 | Catalogul SEO generat avea 76.201 B în calea critică. Aplicația păstrează head-ul SSG la hidratarea rutei potrivite și încarcă modulul SEO la navigare internă sau pornire fără SSR. Cererile vechi sunt ignorate după schimbarea destinației. | Testele finale confirmă importul dinamic și actualizarea metadatelor când istoricul se schimbă în timpul cererii. |
| FRONT-S2-02 | Marcajul `data-site-ready` este scris după montarea conținutului rutei și nu mai depinde de înlocuirea metadatelor. Butonul WhatsApp este după conținut în ordinea DOM. | Matricea reutilizează `main` și toate cele trei motoare verifică primul Tab. |
| FRONT-S2-03 | Prerandarea preîncarcă prima fotografie hero marcată de rută. Elementul de preload preia atributele responsive din imaginea generată. | 163/163 elemente marcate au preload potrivit în HTML-ul final. |
| SEO-S2-03 | Am corectat nivelurile observate de QA și nivelurile care depindeau de ele. Titlurile de secțiuni rămân headinguri, funcțiile și calificativele devin paragrafe, iar fotografiile sunt în elemente dedicate. Pagina Articole are un singur hero cu H1. | Sursa are 236 intervenții în 104 module și un contract pentru păstrarea aspectului vizual. Toate cele 166 de module trec parsarea TSX. Testele fără JavaScript confirmă 332/332 combinații cu ierarhie validă. |
| SEO-S2-04 | În două loturi editoriale de câte 33 de pagini am corectat fraze fragmentate, rezumate duplicate și elemente semantice fără text. | Compararea JSX păstrează destinațiile linkurilor și imaginile, cu înlocuirea aprobată a fotografiei greșite din antetul vechi al paginii Ziua certificatelor Cambridge. |

## Calea inițială de încărcare

Încărcarea dinamică a datelor SEO păstrează metadatele prerandate și întârzie importul lor până când ruta nouă are nevoie de ele. Verificăm separat prezența datelor SEO în HTML, lipsa descărcării chunk-ului la hidratarea directă și actualizarea metadatelor după navigare. Testele de browser verifică vizibilitatea linkului de salt și păstrarea nodurilor HTML. Măsurătorile Lighthouse privesc separat costul scripturilor, stilurilor, animațiilor și recalculelor de layout.

Artefactul final reduce fișierul JS principal de la 400.893 la 328.972 B, respectiv de la 119.744 la 101.088 B prin aceeași compresie gzip. Diferența include toate modificările integrate. Modulul SEO este o intrare dinamică de 67.500 B, respectiv 15.657 B gzip, absentă din importurile statice și din HTML-ul paginii principale. [Manifestul și măsurătorile fișierelor](evidence/frontend/final-client-seo-chunk.json)

## Prima verificare a artefactului integrat

Scanarea a verificat toate cele 166 de rute. Canonicele, sitemap-ul, indexabilitatea, titlurile și descrierile redactate, JSON-LD, OG/Twitter și unicitatea textului prerandat trec integral. Toate cele 163 de pagini cu imagine hero marcată au un preload corespunzător. Crawl-ul a identificat trei adrese locale ale căror sluguri au fost alterate de o corectură editorială, toate în aceeași pagină, și o rută de profil fără link static către ea. Aceste constatări aparțin primului build integrat. [Rezultat static](evidence/frontend/static-freeze1.json)

Chromium a confirmat că la acces direct nu se încarcă modulul SEO. După navigarea internă, testul a întârziat intenționat cererea pentru modul, a folosit istoricul browserului și a verificat că toate actualizările metadatelor și ale JSON-LD corespund rutei curente. Atât documentul generic 410, cât și o rută retrasă au rămas în starea corectă după hidratare. [Fluxul Chromium](evidence/qa/freeze1-stage2-flows-chromium.json)

Toate cele 166 de rute au avut un singur H1 vizibil, fără salturi și fără titluri goale, la 390 și 1440 px, cu JavaScript dezactivat. Aceeași verificare a trecut la 390 px cu JavaScript activ, site-ul WordPress și cererile externe blocate. Browserul a păstrat elementul `main` și metadatele generate în HTML. [Matricea fără JavaScript](evidence/qa/freeze1-no-js.json), [matricea cu hidratare](evidence/qa/freeze1-runtime.json)

## Verificarea statică a artefactului final

| Control | Trecute / executate |
|---|---:|
| Canonical, indexabilitate și includere în sitemap | 166/166 |
| Titluri și descrieri distincte, complete și conforme cu catalogul editorial | 166/166 |
| Documente prerandate în română, JSON-LD, OG/Twitter și corpuri distincte | 166/166 |
| Pagini cu atribut alt și cel puțin un link contextual în eșantion | 13/13 |
| Preload-uri potrivite pentru hero-urile marcate | 163/163 |
| Destinații locale verificate în crawl | 213/213 |
| Aliasuri configurate în artefact | 116/116 |
| Rute retrase cu pagină și regulă locală | 33/33 |
| Fișiere locale referite | 295/295 |

Robots permite indexarea rutelor active și indică sitemap-ul corect. Destinațiile alterate în primul build au fost corectate, iar profilul Corina Guguluș primește un link din arhiva echipei. Scanarea finală are zero probleme de crawl și zero rute orfane. [Rezultat static final](evidence/frontend/static-final.json)

Matricea finală fără JavaScript a trecut 332/332 combinații la 390 și 1440 px, cu un singur H1 vizibil pe fiecare rută, zero salturi de nivel și zero headinguri goale. La 390 px, rezultatul comparabil trece de la 60/166 la 166/166. [Matricea finală fără JavaScript](evidence/qa/final-no-js.json)

În Chromium, toate cele 166 de rute au reutilizat nodurile prerandate pentru conținut și metadate, cu cererile externe și WordPress blocate. Au trecut și cele 253 de combinații de pagină și lățime din matricea responsive. Fluxul final Chromium confirmă că modulul de metadate se cere numai după navigare, istoricul nu lasă metadate vechi și pagina 410 rămâne corectă după hidratare. [Rute cu hidratare](evidence/qa/final-runtime.json), [matrice responsive](evidence/qa/final-responsive.json), [fluxul final de navigare](evidence/qa/final-stage2-flows-chromium.json)

Matricea comparabilă de 214 verificări include Chromium, Firefox și WebKit. Toate verificările au trecut fără erori JavaScript sau de hidratare. Fiecare motor a trecut cele opt fluxuri suplimentare, inclusiv istoricul SPA și 410. TypeScript strict, lint și build au ieșit cu codul 0. [Firefox](evidence/qa/final-regression-firefox.json), [WebKit](evidence/qa/final-regression-webkit.json), [TypeScript](evidence/typecheck-freeze2.log), [lint](evidence/lint-freeze2.log), [build](evidence/build-freeze2.log)

## Scoruri locale înainte și după

| Categorie | Referință /100 | Final /100 | Diferență | Acoperire |
|---|---:|---:|---:|---:|
| C05 SEO tehnic | 75,00 | 100,00 | +25,00 | 4/4 criterii |
| C06 SEO on-page | 69,28 | 100,00 | +30,72 | 4/4 criterii |
| C11 Calitatea codului frontend | 75,00 | 100,00 | +25,00 | 4/4 criterii |
| C12 Arhitectura aplicației | 100,00 | 100,00 | 0,00 | 4/4 criterii |

Fiecare criteriu folosește un numărător, un numitor și o dovadă. La C06.3, diferența folosește aceeași lățime de 390 px. Testele locale confirmă corectitudinea documentelor și a navigării. Statusurile pe cPanel, rezultatele Search Console și afișarea socială live necesită verificări pe domeniul public. [Fișa cu 16 criterii](evidence/frontend/score-criteria.json), [metodologia](AUDIT_METHOD.md)

## Dovezi și metodologie

- [Scanarea tuturor rutelor](SEO_BASELINE_EVIDENCE.json)
- [Sesiunile fără JavaScript](SEO_BASELINE_NO_JS.json)
- [Verificările de navigare și recuperare](SEO_BASELINE_SPA.json)
- [Comportamentul documentului 410 deschis direct](SEO_BASELINE_DIRECT_410.json)
- [Perechea de pagini similare](SEO_BASELINE_SIMILARITY.json)
- [Comparația integrală a metadatelor înainte și după redactare](SEO_EDITORIAL_METADATA_BEFORE_AFTER.json)
- [Revizia editorială a celor 33 de pagini repartizate](evidence/editorial/frontend-review.json)
- [Metodologia fixată pentru etapa 2](AUDIT_METHOD.md)
- [Corespondența cu cele 17 categorii istorice](HISTORICAL_AUDIT_MAPPING.md)
- [Inventarul de headinguri și corecții](evidence/frontend/heading-remediation.json)
- [Corecturile din lotul editorial frontend](evidence/editorial/frontend-applied.json)
- [Corecturile suplimentare din lotul editorial performance](evidence/editorial/performance-pages-applied.json)
- [Fișa de criterii C05, C06, C11 și C12](evidence/frontend/score-criteria.json)

Brief-ul auditului inițial enumeră 17 categorii și cere scoruri motivate de la 0 la 100. Nu conține valori acordate și nu fixează ponderi. Nici rapoartele locale vechi nu reproduc ponderile și notele originale. Scorurile originale sunt N/A în lipsa dovezii și nu pot fi reconstituite din Lighthouse.

## Skill-uri aplicate

- `C:/Users/Mihai/.agents/skills/vercel-react-best-practices/SKILL.md` a ghidat verificarea dependențelor inițiale și încărcarea metadatelor numai când ruta o cere.
- `C:/Users/Mihai/.agents/skills/vercel-composition-patterns/SKILL.md` a ghidat contractul explicit pentru elementul semantic și păstrarea prezentării vizuale, fără copierea structurii interne a componentei.
