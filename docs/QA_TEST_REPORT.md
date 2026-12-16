# Verificare QA Pro Erudio

## Baseline

Evaluarea inițială a folosit catalogul de 208 pagini și 98 de aliasuri. HTML-ul existent din `dist` conținea 35 de destinații interne fără rută sau fișier, 785 de valori distincte în referințe WordPress, 54 de destinații distincte pentru formulare placeholder și trei surse distincte de imagini fără atribut `alt`. Valorile pot apărea în mai multe pagini. Verificarea este a artefactului local disponibil înainte de remediere.

`npx tsc --noEmit -p tsconfig.app.json` a trecut. `npm run lint` a raportat trei erori și șapte avertismente. Erorile inițiale sunt interfețele goale din `ui/command.tsx` și `ui/textarea.tsx`, respectiv folosirea `require()` din `tailwind.config.ts`.

Testul manual inițial cu Playwright CLI a deschis homepage-ul la portul 8080 fără erori JavaScript. Au apărut două avertismente React Router. Matricea extinsă pe serverul de dezvoltare a fost întreruptă de oprirea acestuia pentru actualizarea dependențelor. Pe buildul existent, servit separat la portul 4185, Chromium a înregistrat 1 scenariu trecut și 30 eșuate din 31. Paginile raportau limba HTML `en` și utilizau resurse WordPress. O parte din scenariile de funcționalitate verifică deja comportamentul cerut după remediere.

## Reproducere

- Rulează `npm run build` și pornește serverul local pentru artefactul generat. Browserul folosește portul 4173 implicit.
- Rulează `node scripts/qa-crawl.cjs` pentru HTML, linkuri, fișiere locale, metadate, sitemap și aliasuri.
- Rulează `node scripts/qa-browser.cjs` pentru toate rutele la 390 px, paginile reprezentative la toate cele 11 lățimi și scenariile funcționale.
- Folosește `QA_MODE=full` pentru toate combinațiile rută și lățime sau `QA_MODE=smoke` pentru un control scurt. `QA_BROWSER` selectează `chromium`, `firefox` sau `webkit`. Pentru Edge folosește `QA_BROWSER=chromium` și `QA_CHANNEL=msedge`, dacă este instalat.
- Setează `QA_REPORT` la o cale JSON pentru raportul complet. `QA_SCREENSHOTS` activează capturi la 390 și 1440 px pentru paginile reprezentative.
- `QA_AXE_MODULE` primește calea către pachetul local `axe-core`. La aceste două lățimi, testul verifică regulile automate relevante WCAG și păstrează selectorii pentru eșecuri. `QA_TRACE_DIR` păstrează trace-ul și captura scenariilor funcționale eșuate.
- Setează `QA_EXPECT_HTTP_404=1` când serverul local implementează statusul HTTP 404. Vite Preview servește un fallback pentru navigarea SPA și nu emulează directivele Apache.

Browserul acceptă numai origin local. Cererile externe sunt interceptate pentru a elimina dependențele de rețea și a măsura dacă resursa ar fi fost solicitată. Scenariile de înscriere folosesc date fictive și răspunsuri HTTP simulate. Trimiterea cererilor în afara acestor simulări este blocată.

## Matrice

| Zonă | Dovezi urmărite |
|---|---|
| Rute și pagini | Conținut prerandat, status HTTP pe rute active, 404, resurse și linkuri, Back și Forward |
| Hidratare | Identitatea elementului `main` înainte și după montare, erori din consolă, recuperare manuală dacă modulul paginii e indisponibil |
| Navigație | Submeniu desktop, închidere cu Escape, dialog mobil, focus și intrarea Cambridge Day |
| Accesibilitate | Un H1 vizibil, `alt`, link de salt, dialog foto cu focus păstrat și revenire la declanșator |
| Înscrieri | Preselectare, validare locală și API, submit repetat, răspuns pierdut, cheie de idempotency păstrată și confirmare unică |
| Confidențialitate | Refuz și persistență, cereri media după acord, retragere și scoaterea iframe-urilor |
| Responsive | Overflow și imagini locale, 320, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1920 și 2560 px |

## Prima verificare integrată

Buildul cu 166 de rute active, 113 redirecționări și 33 de rute retrase a avut 196 de destinații interne și 293 de resurse locale distincte. Au rămas patru destinații interne lipsă la acea versiune. Verificarea nu a găsit referințe WordPress, formulare placeholder, fișiere locale lipsă, imagini fără `alt` sau metadate lipsă. Testele statice au confirmat șase pagini de evenimente, ordinea celor patru articole de pe homepage, 40 de oferte în 19 comparații și 44 de carduri de ofertă. Două teste statice au găsit o diferență între fotografia articolului despre tabere și cea din card, respectiv o fotografie repetată pe Englishland.

Chromium a trecut 290 din 296 de verificări, inclusiv cele zece scenarii funcționale. Testarea a acoperit toate rutele active la 390 px și 12 pagini reprezentative la toate cele 11 lățimi. Șase verificări au eșuat, cinci din cauza hidratării pe articole, galerie și o arhivă Puppet Theatre, iar una din cauza celor două titluri H1 vizibile în modulul Cambridge la 390 px. Testul nu a semnalat overflow orizontal.

Testele scurte au trecut 27 din 34 în Firefox, 25 din 34 în WebKit și 27 din 34 în Edge. Firefox și WebKit au semnalat și ele erori de hidratare. WebKit pe Windows nu a afișat fotografia AVIF din homepage. Alte eșecuri au apărut la primul click pe HTML înainte de atașarea evenimentelor. Verificările funcționale așteaptă acum montarea aplicației înainte de interacțiune. Prima compilare a coincis cu editări în sursele folosite pentru HTML și JavaScript. Retestarea pe o compilare din surse stabile va arăta dacă erorile de hidratare persistă.

## Revalidare pe prima compilare din surse stabile

Crawl-ul static a trecut fără constatări pe 166 de rute active, 116 redirecționări și 33 de rute retrase. A verificat 195 de destinații interne, inclusiv ancorele dintre pagini, și 294 de resurse locale. Testul pentru fotografii a comparat 1.810 carduri și 1.136 fotografii de oferte. Verificarea separată a găsit repetarea aceleiași imagini în introducerea mobilă și în ofertă pe 57 de pagini de curs și pe Playday. Sursa a fost schimbată astfel încât fotografia să apară lângă ofertă în aceste pagini.

Chromium a trecut 294 din 296, inclusiv toate cele zece scenarii funcționale. Singurele două verificări care au eșuat au raportat aceleași două nume accesibile ale butoanelor pentru certificatele din homepage la 390 și 1440 px. Nicio rută din matrice nu a semnalat erori de hidratare, overflow sau titluri H1 vizibile simultan. Firefox a trecut 34 din 34.

Edge a trecut 33 din 34. Scenariul de recuperare după un modul lipsă a găsit cele două titluri responsive în fereastra scurtă de după reîncărcare, înainte de aplicarea stilurilor. Așteptarea montării aplicației a fost adăugată și după reîncărcare. WebKit a trecut 30 din 34. Scenariile cu navigarea la articol, lightbox, setările de consimțământ și recuperarea modulului au depășit timpul de așteptare. Aceste patru scenarii sunt reverificate izolat, cu trace și captură în caz de eșec. AVIF-ul din homepage nu a mai apărut ca imagine lipsă pe acest build.

Verificările WebKit izolate au trecut pentru articol în aceeași filă, Back și Forward, lightbox și recuperarea după eroarea modulului. Trace-ul arăta un click efectuat înainte ca antetul fix să își măsoare înălțimea. Testul așteaptă acum montarea antetului și verifică în continuare interacțiunea reală. Testul extins pentru consimțământ a detectat vechiul obiect din coada Google în locul valorii de tip `Arguments`, ceea ce confirmă că aserțiunea distinge implementările. Retestarea acestui contract folosește buildul corectat, cu cererile externe interceptate.

## Buildul verificat la 12:47:59

| Motor | Scop | Trecute | Eșuate |
|---|---|---:|---:|
| Chromium | Toate cele 166 de rute la 390 px, 12 pagini la toate cele 11 lățimi, axe-core pe paginile reprezentative la 390 și 1440 px, 10 scenarii funcționale | 296 | 0 |
| Firefox | 12 pagini la 390 și 1440 px, 10 scenarii funcționale | 34 | 0 |
| WebKit | 12 pagini la 390 și 1440 px, 10 scenarii funcționale | 34 | 0 |
| Edge | 12 pagini la 390 și 1440 px, 10 scenarii funcționale | 34 | 0 |
| Node | Teste statice de regresie | 9 | 0 |
| **Total** | **Executări ale verificărilor din tabel** | **407** | **0** |

Crawl-ul static separat a trecut fără constatări pe 166 de rute publice, 116 redirecționări și 33 de arhive retrase. A verificat 213 căi interne și 295 de resurse locale distincte, inclusiv ancorele dintre pagini. A confirmat HTML prerandat, metadate, sitemap, JSON-LD parseabil, reguli Apache generate pentru 301 și 410, pagina 404 și absența formularelor placeholder. HTML-ul activ nu trimite cereri către WordPress și nu include iframe-uri sau scripturi externe care se încarcă automat înainte de acord.

Scenariile de browser au trecut navigarea cu tastatura, Back și Forward, revenirea focusului din lightbox, meniul mobil și recuperarea după indisponibilitatea controlată a unui modul. Formularele au preselectat cursul și grupa, au respins un număr de telefon invalid, au focalizat câmpul cu eroare și au păstrat cheia de idempotency la reîncercare. Testul suitei confirmă o singură emitere a evenimentului de succes per solicitare simulată. Cererile de înscriere reale au rămas blocate.

Pentru consimțământ, toate cele patru browsere au confirmat absența cererilor media și de măsurare înainte de acord, personalizarea și retragerea acordului, redarea simulată după activare și formatul `Arguments` al comenzilor Google din coadă. Datele de test nu au părăsit browserul local.

Chromium a produs 24 de capturi la 390 și 1440 px în `%TEMP%/proerudio-qa-verified-screens`. Am inspectat vizual homepage-ul desktop și mobil, Contact desktop, înscrierea anuală mobilă, înscrierea de vară desktop, Storytime mobil și File de poveste mobil. Antetul și imaginile de hero apar integral în zona lor, cu bannerul de confidențialitate la baza ecranului la prima vizită. Matricea automată nu a semnalat erori de hidratare, overflow sau încălcări în regulile axe executate.

Verificările vizuale sunt reprezentative. Testarea tuturor rutelor la 390 px și automatizarea axe nu atestă conformitatea integrală WCAG. Verificarea statusurilor Apache, expedierea reală a solicitărilor, integrarea identificatorilor reali de analytics și măsurarea din producție necesită verificări pe infrastructura configurată.

## Retestarea corecturii Key/Preliminary

După corectarea textului aprobat, `node scripts/qa-course-age.cjs` a verificat intervalul de 12–14 ani în hero, ofertă și 10 carduri de pe 10 pagini. Verificarea parcurge întregul text al fiecărui card pentru a detecta diferențe între eticheta vârstei și descriere. Chromium a trecut încă 11 din 11 verificări pe pagina cursului, câte una pentru fiecare lățime. Crawl-ul tuturor celor 166 de rute a trecut din nou fără constatări.

## Artefactul final

Ultimul build a trecut din nou toate cele nouă teste statice și verificarea celor 166 de rute active, 116 redirecționări, 33 de rute retrase, 213 destinații interne și 295 de resurse. Verificarea pentru Cambridge Day confirmă cele două linkuri funcționale pentru hartă și album, fără sintaxă Markdown vizibilă sau iframe-uri încărcate automat. Intervalul Key/Preliminary rămâne 12–14 ani în hero, ofertă și cele 10 carduri.

După încărcarea amânată a imaginilor în „File de poveste”, galeria a trecut încă 21 de verificări. Chromium a trecut toate cele 11 lățimi și scenariul funcțional. Firefox, WebKit și Edge au trecut fiecare verificările la 390 și 1440 px și scenariul funcțional. În cele patru browsere, fotografia ascunsă a fost cerută și decodată după extindere și derulare. Albumul s-a deschis în aceeași filă. Capturile cu hero-ul desktop și cu lista extinsă pe mobil au fost inspectate vizual. Titlurile rămân lizibile peste fotografii. Capturile se găsesc în `%TEMP%/proerudio-qa-gallery-final-screens`.
