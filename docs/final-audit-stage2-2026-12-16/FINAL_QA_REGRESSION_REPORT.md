# Verificare QA și regresii, etapa 2

Etapa 2 pornește de la artefactul local servit la `http://127.0.0.1:4173` și catalogul de 166 de rute active. Am reluat verificările. Rezultatele din etapa 1 rămân în raportul lor original.

| Verificare inițială | Status | Rezultat | Dovadă |
|---|---|---|---|
| Identitatea artefactului | PASS | SHA-256 pentru HTML-ul principal, sitemap, reguli Apache, catalog și lockfile | [Identitate baseline](evidence/qa/baseline-identity.json) |
| Rute, configurare 301/410, linkuri, asseturi și SEO în HTML | PASS | 166 de rute active, 116 aliasuri, 33 de rute retrase, 213 destinații și 295 de fișiere locale. Zero constatări în scanare | [Crawl baseline](evidence/qa/baseline-static.json) |
| Testele statice Node | PASS | 9 trecute, 0 eșuate | [Jurnal TAP](evidence/qa/baseline-node.tap) |
| Vârstă Key/Preliminary | PASS | 12–14 ani în hero, ofertă și 10 carduri | [Test țintit](evidence/qa/baseline-age.txt) |
| Chromium, inclusiv axe pe pagini reprezentative | PASS | 297/297 | [Rezultat Chromium](evidence/qa/baseline-chromium.json) |
| Firefox | PASS | 35/35 | [Rezultat Firefox](evidence/qa/baseline-firefox.json) |
| WebKit | PASS | 35/35 | [Rezultat WebKit](evidence/qa/baseline-webkit.json) |
| Matrice suplimentară la 360 px | FAIL | 23/23 fără overflow. Axe a semnalat două noduri cu contrast redus în CTA-ul articolului despre tabere. | [Rezultat](evidence/qa/baseline-width-360.json) |
| Browser cu JavaScript dezactivat | PASS | Toate cele 166 de pagini au avut conținut vizibil. Lista de articole conținea două H1 în HTML, dar cu stilurile încărcate era vizibil unul la 390 și 1440 px. | [Prima rulare](evidence/qa/baseline-no-js.json) · [Retest articole](evidence/qa/baseline-no-js-article-styles-loaded.json) |
| Ierarhie de headinguri vizibile | FAIL | Inventarul inițial a semnalat 162 de salturi pe 106 din 166 de rute la 390 px, fără JavaScript. Matricea finală verifică ierarhia după încărcarea completă a stilurilor. | [Inventar](evidence/qa/baseline-heading-audit.json) |
| Fluxuri suplimentare | FAIL | 5/8 după reluarea locatorului pentru certificate. Primul Tab, focusul cu bannerul și accesul direct la documentul 410 au reprodus probleme. | [Prima rulare](evidence/qa/baseline-stage2-flows.json) · [Retest certificate](evidence/qa/baseline-content-flow-recheck.json) |
| Recalculare independentă Lighthouse | PASS | 72 de perechi JSON/HTML și 36 de mediane verificate. Toate valorile publicate coincid cu datele brute. | [Rezultat](evidence/qa/baseline-lighthouse-verification.json) |

Rularea inițială folosește infrastructura Playwright din proiect. Ferestrele de browser și Lighthouse sunt coordonate pentru a evita încărcarea simultană a sistemului.

Cele 367 de verificări trecute includ acces direct la toate cele 166 de rute în Chromium la 390 px, 12 pagini reprezentative la lățimile suitei anterioare și 11 scenarii funcționale în fiecare din cele trei motoare. Firefox și WebKit au testat paginile reprezentative la 390 și 1440 px. Axe a rulat pe paginile reprezentative în Chromium la aceste două lățimi, fără constatări raportate. Fiecare verificare de rută a blocat cererile externe și a verificat reutilizarea nodului `main` prerandat, erorile locale de rețea și JavaScript și overflow-ul. Scenariile cu formulare și media au folosit răspunsuri locale controlate. Acesta este un baseline nou, anterior remedierilor etapei 2.

| Criteriu din grila fixată | Baseline QA | Acoperire |
|---|---|---|
| C02.1 Navigație desktop și mobil, Back și Forward | PASS | Scenarii în Chromium, Firefox și WebKit |
| C02.3 Încărcare, eroare, retry și confirmare | PASS | Chunk indisponibil, recuperare manuală, 422, răspuns pierdut și confirmare simulată |
| C02.4 Galerii, dialoguri și focus | PASS | Extindere și decodare după scroll, lightbox, Escape și revenire focus |
| C03.1 Overflow la toate lățimile cerute | PASS | Matricea inițială de 12 pagini și verificarea suplimentară a 23 de familii la 360 px au trecut controlul de overflow |
| C04.1 Pagini fără încălcări axe | FAIL | 24/24 combinații au trecut în suita inițială. La 360 px auditul extins a găsit două noduri cu contrast redus în articolul despre tabere |
| C04.2 Tastatură, focus și skip navigation | FAIL | Navigația și saltul cu linkul focalizat au trecut. Primul Tab nu focaliza linkul de salt, iar bannerul acoperea câmpul de curs |
| C05.4 Fără JavaScript și metadate după navigare | PASS | Metadata SPA a trecut, iar conținutul a fost vizibil pe 166/166 rute fără JavaScript. Retestul listei de articole a confirmat un singur H1 vizibil după încărcarea CSS |
| C11.3 Erori JavaScript și hidratare | PASS | 286/286 verificări de rută Chromium, 24/24 Firefox și 24/24 WebKit |
| C12.1 Reutilizarea HTML-ului SSG | PASS | Nodul prerandat a fost reutilizat în matricea browserului |
| C12.2 Rutare și recuperare lazy | PASS | Acces direct pe toate rutele active și recuperare după blocarea controlată a chunk-ului în trei motoare |
| C15.3 Timeout și retry | PASS | Timeout-ul clientului la 15 secunde și HTTP 503 permit retry cu aceeași cheie. O singură confirmare este afișată |
| C19.3 Rute cu infrastructura WordPress indisponibilă | PASS | 166/166 accesări directe în Chromium, cu cererile externe blocate |

Calificativele privesc numai criteriile acoperite de aceste teste. Validarea reală de backend, stațiile de hosting, livrarea emailurilor și aprobările operatorului sunt documentate separat.

## Reproducerea verificărilor noi

Am citit și aplicat [Playwright](C:/Users/Mihai/.agents/skills/playwright/SKILL.md) și [Web Application Testing](C:/Users/Mihai/.agents/skills/webapp-testing/SKILL.md). Am folosit API-ul Playwright din infrastructura JavaScript existentă a proiectului, cu locatori după rol și nume, așteptarea montării rutei, capturi și trace pentru reproducere. Preview-ul era deja pornit local.

- `QA_STAGE2_MODE=no-js` cu `node scripts/qa-stage2-runtime.cjs` verifică toate rutele la 390 px cu JavaScript dezactivat. `QA_STAGE2_WIDE=1` adaugă 1440 px, pentru ambele variante de markup responsive.
- `QA_EXPECT_NOSCRIPT_FORM=1` verifică pe ambele pagini de înscriere că trimiterea nativă este dezactivată și alternativa de contact este vizibilă fără JavaScript.
- `QA_STAGE2_MODE=runtime` verifică toate rutele cu rețelele externe și căile WordPress blocate. Raportul păstrează dovada de reutilizare a conținutului prerandat și verifică SHA-256 al homepage-ului înainte și după.
- `QA_STAGE2_MODE=responsive` verifică 23 de familii la toate cele 11 lățimi. `QA_STAGE2_MODE=width-360` verifică numai lățimea suplimentară de 360 px. `QA_AXE_MODULE` primește calea către pachetul local axe-core și activează scanarea la 360 și 1440 px.
- `node scripts/qa-stage2-flows.cjs` verifică metadatele și JSON-LD în navigare SPA, focusul cu bannerul vizibil, ruta 410, contactul, selecția de articole, meniul Evenimente, certificatele Cambridge și imaginile hero. Testul formularului folosește un ceas controlat, un răspuns HTTP 503 și retry cu aceeași cheie de idempotency.
- `QA_EXPECT_APP_READY=1` cere confirmarea montării rutei în aplicația finală. Testele de rute compară nodurile inițiale ale conținutului și ale metadatelor cu cele rămase după hidratare.
- `QA_ORIGIN` permite doar adrese locale. `QA_REPORT` salvează rezultatele JSON.
- `node docs/final-audit-stage2-2026-12-16/evidence/qa/audit-lighthouse.cjs <directorul-etapei> <identitate-QA.json> [verificare-baseline.json]` recalculează medianele din JSON, asociază rapoartele HTML și compară buildul folosit cu verificarea QA. Raportul de referință permite verificarea acelorași cohorte și profiluri de browser.

Matricea finală a verificat rutele publice la 390 px, cu accesul către WordPress blocat. Verificarea fără JavaScript a inclus toate rutele la 390 și 1440 px. Matricea responsive a folosit 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920 și 2560 px. Înscrierile în browser au folosit răspunsuri simulate și, în suita backend, PHP local.

## Revizia editorială a arhivei

Am revizuit manual 41 de module arhivate. Corpusul conține 2.153 de blocuri, dintre care 951 sunt distincte. Registrul păstrează 341 de exemple certe cu textul original, corecția propusă și indicii din corpus. Afirmațiile istorice incerte au fost consemnate pentru verificare. Rezultatul descrie revizia înainte de aplicarea corecțiilor. [Registrul arhivei](evidence/editorial/archive-review.json)

La relectura S2-020 am verificat opt module din arhivă și am documentat 138 de înlocuiri certe. Cinci module împart același text, iar unul este un alias fără conținut editorial. Jurnalul din Winchester și articolul arhivat despre tabere au fost recitite integral. Ambiguitățile istorice și comerciale sunt păstrate în registru. [Relectura independentă](evidence/editorial/archive-final-qa-review.json)

După integrare, verificarea independentă a confirmat 41/41 module, cu 774 de editări în 925 de înlocuiri în 40 de fișiere. Cele 1.355 de atribute de link și media au rămas identice. În 28 de editări, numerele eliminate din descrierea repetată a cardului sunt prezente în titlu. Cele două entități afișate literal au fost corectate. Sintaxa TSX și amprenta homepage-ului au trecut controlul. [Verificarea arhivei](evidence/editorial/archive-final-verification.json)

## Prima verificare a buildului integrat

| Verificare | Status | Rezultat | Dovadă |
|---|---|---|---|
| Integritatea rutelor și a linkurilor | FAIL | 3 destinații canonice au căpătat diacritice în URL pe aceeași pagină de curs. | [Crawl](evidence/qa/freeze1-static.json) |
| Browser fără JavaScript | PASS | 332/332 combinații pentru 166 de rute, la 390 și 1440 px. Un H1, zero salturi și zero headinguri goale după încărcarea stilurilor și a fonturilor. | [Matrice](evidence/qa/freeze1-no-js.json) |
| Acces cu infrastructura WordPress blocată | PASS | 166/166 accesări la 390 px, cu reutilizarea nodurilor principale prerandate și a metadatelor. | [Crawl browser](evidence/qa/freeze1-runtime.json) |
| Responsive și axe | PASS | 253/253 combinații, 23 de familii la 11 lățimi. Axe a trecut 46/46, inclusiv articolul despre tabere. | [Matrice și axe](evidence/qa/freeze1-responsive.json) |
| Regresiile moștenite | PASS | 11/11 Chromium, 35/35 Firefox și 35/35 WebKit. | [Chromium](evidence/qa/freeze1-regression-chromium.json) · [Firefox](evidence/qa/freeze1-regression-firefox.json) · [WebKit](evidence/qa/freeze1-regression-webkit.json) |
| Fluxurile noi | FAIL | 8/8 Chromium, 8/8 Firefox și 7/8 WebKit. Primul Tab în WebKit a sărit peste link. Proba de control a reprodus comportamentul și a confirmat că un `tabindex="0"` explicit pune linkul primul. | [Chromium](evidence/qa/freeze1-stage2-flows-chromium.json) · [Firefox](evidence/qa/freeze1-stage2-flows-firefox.json) · [WebKit](evidence/qa/freeze1-stage2-flows-webkit.json) · [Probă de control](evidence/qa/freeze1-webkit-keyboard-tabindex.json) |
| Testele statice Node | FAIL | Prima rulare 7/9 a semnalat o fotografie duplicată la Cambridge Day și un test care considera toate subtitlurile stilizate headinguri. Testul actualizat păstrează verificările de accesibilitate și context și a confirmat 711 de iconuri în headinguri. Fotografia duplicată rămâne constatare de produs. | [TAP inițial](evidence/qa/freeze1-node.tap) · [Retest prezentare](evidence/qa/freeze1-node-presentation-recheck.tap) |
| Cron, retenție și stocare privată | PASS | Reexecutare independentă, 1/1 test PHP local. | [TAP cron](evidence/qa/independent-cron.tap) |

## Verificarea buildului integrat final

| Verificare | Status | Rezultat | Dovadă |
|---|---|---|---|
| Crawl static și inventar | PASS | 166 de rute active, 116 aliasuri, 33 de rute retrase și 213 destinații. Crawlerul QA a verificat 295 de fișiere locale, iar inventarul extins a verificat 1.730 de URL-uri de resurse. Zero probleme. | [Crawl](evidence/qa/final-static.json) · [Inventar extins](evidence/security-independent-audit.json) · [SHA-256](evidence/qa/final-identity.json) |
| Graf de linkuri și autocomplete | PASS | Zero pagini orfane. Ambele formulare oferă completare automată pentru nume, telefon și email. | [Graf și formulare](evidence/qa/final-route-graph.json) |
| Fără JavaScript și headinguri | PASS | 332/332. Toate cele 166 de rute afișează conținutul la 390 și 1440 px, cu un H1 vizibil, zero headinguri goale și zero salturi. În ambele formulare trimiterea nativă este dezactivată, iar contactul alternativ este vizibil. | [Matrice fără JavaScript](evidence/qa/final-no-js.json) |
| WordPress blocat și hidratare SSG | PASS | 166/166 la 390 px, zero cereri externe, zero erori JS. Nodurile inițiale pentru conținut și metadata au fost reutilizate. | [Matrice runtime](evidence/qa/final-runtime.json) |
| Responsive și axe | PASS | 253/253 combinații pentru 23 de familii la 11 lățimi, fără overflow. Axe a trecut 46/46 la 360 și 1440 px. | [Matrice responsive](evidence/qa/final-responsive.json) |
| Regresii moștenite | PASS | 11/11 Chromium, 35/35 Firefox și 35/35 WebKit. | [Chromium](evidence/qa/final-regression-chromium.json) · [Firefox](evidence/qa/final-regression-firefox.json) · [WebKit](evidence/qa/final-regression-webkit.json) |
| Fluxuri suplimentare | PASS | 8/8 în fiecare dintre cele trei motoare, inclusiv primul Tab în WebKit, focus cu banner, 410 direct, metadata SPA la navigare rapidă și retry după timeout. | [Chromium](evidence/qa/final-stage2-flows-chromium.json) · [Firefox](evidence/qa/final-stage2-flows-firefox.json) · [WebKit](evidence/qa/final-stage2-flows-webkit.json) |
| Album foto 2017, verificare țintită | PASS | 18 fotografii înainte de extindere, apoi 36 și toate cele 171. Focusul ajunge la prima fotografie adăugată, iar încărcarea rămâne lazy. | [Rezultat](evidence/qa/final-gallery-batches.json) |
| Testele statice Node și vârsta Key/Preliminary | PASS | 9/9. Intervalul aprobat 12–14 ani apare în hero, ofertă și 10 carduri. | [TAP](evidence/qa/final-node.tap) · [Vârstă](evidence/qa/final-age.txt) |
| Formular cu PHP local și consimțământ în browser | PASS | 5/5 scenarii independente. Au trecut înscrierile anuală și de vară, sincronizarea între file, funcționarea cu stocare blocată și introducerea datelor înaintea activării JavaScript. | [PHP / Chromium](evidence/backend/browser-freeze2.tap) |
| Integritatea și recalcularea Lighthouse | PASS | 72/72 perechi brute și 36 de mediane recalculate. Rutele și profilurile coincid cu referința. Amprenta corespunde artefactului verificat în browser. | [Verificare independentă](evidence/qa/final-lighthouse-verification.json) |
| Comparabilitatea înainte/după Lighthouse | FAIL | 48 din cele 72 de probe repetate au depășit maximul CPU din referință, de 36,4%. CPU median a fost 20,1% la referință, 25,7% în prima serie finală și 48,9% în seria repetată. | [Comparabilitate](evidence/qa/final-lighthouse-comparability.json) · [Prima serie finală](evidence/qa/first-final-lighthouse-verification.json) |

Totalul cu deduplicare este de 776 de combinații browser/rută/lățime/stare JavaScript. Include 332 fără JavaScript, 396 în Chromium cu JavaScript și 48 în Firefox și WebKit. Cele 23 de combinații comune la 390 px din matricele runtime și responsive sunt numărate o singură dată. Cele 57 de scenarii funcționale și proba separată de album au rezultate proprii. Trimiterile de probă au rămas pe loopback sau au primit răspunsuri simulate.

Inventarul de execuții finale include 776 de combinații browser, 57 de fluxuri, o probă separată de album, 9 teste Node, 13 teste backend individuale, 5 scenarii browser cu backend, o reluare QA independentă a testului cron și 72 de navigări Lighthouse. Totalul este 934 de execuții și 933 de controale distincte. Scanările axe sunt incluse în matricea browser. În inventar, seriile de referință, prima etapă de integrare și măsurătorile preliminare au evidențe proprii.

Verificarea axe acoperă combinațiile și regulile raportate. Comportamentul serverului Apache, răspunsul HTTP 410 în mediul de găzduire și livrarea emailurilor reale rămân de confirmat într-un mediu autorizat. Preview-ul local a confirmat conținutul și markerii de indexare ai documentului 410.

## Rezultatele Lighthouse observate

Prima serie după integrare a fost păstrată complet. Încărcarea ridicată a calculatorului a declanșat repetarea tuturor celor 72 de navigări cu aceeași configurație. În seria repetată, 48 de probe au depășit încărcarea CPU maximă din referință, iar maximul a atins 100%. Diferențele de scor și de timpi înainte/după sunt N/A ca măsură a efectului optimizărilor. Dimensiunile fișierelor rămân măsurabile direct. [Raport de performanță](FINAL_PERFORMANCE_REPORT.md) · [Verificare independentă](evidence/qa/final-lighthouse-comparability.json)

Pe cele nouă rute principale, seria repetată a atins pragul Performance la 9/9 pe mobil și desktop. Pe mobil, LCP a atins pragul la 6/9, CLS la 9/9 și TBT la 8/9. Desktop a trecut 9/9 pentru fiecare prag. Rezultatele sunt observații locale cu încredere redusă pentru timpi, din cauza încărcării variabile.

- LCP mobil de 2,90 s la formularul de vară, 3,02 s la File de poveste și 2,60 s la directorul cursurilor de vară.
- TBT mobil de 225 ms în articolul despre examenele Cambridge. [Toate medianele](evidence/performance/final/medians.json)

## Corespondență cu A01–A41

Statusul privește criteriul din rând și mediul verificat. Referințele către celelalte rapoarte indică măsurători ale specialiștilor din etapa 2.

| ID | Status | Dovadă și limită |
|---|---|---|
| A01 | PASS | Vite 6.4.6 și loopback implicit. Zero vulnerabilități cunoscute în auditul npm al celor 456 de dependențe. [Audit](evidence/dependency-audit-final.json) · [Configurație](../../vite.config.ts) |
| A02 | PASS | Crawl-ul celor 166 de rute nu a semnalat formulare placeholder. Cele două formulare active au trecut probele browser. [Crawl](evidence/qa/final-static.json) · [PHP](evidence/backend/browser-freeze2.tap) |
| A03 | PASS | 166 de rute au funcționat cu WordPress blocat. Cele două formulare au salvat cereri prin PHP local. [Browser](evidence/qa/final-runtime.json) · [PHP](evidence/backend/browser-freeze2.tap) |
| A04 | PASS | Crawl final fără destinații sau fragmente interne defecte. Cele trei linkuri semnalate la prima verificare au fost corectate. [Crawl](evidence/qa/final-static.json) |
| A05 | PASS | Media externă a fost blocată înaintea acordului, încărcată după opt-in și eliminată la retragere. [Fluxuri](evidence/qa/final-regression-chromium.json) · [Preferințe în două file](evidence/backend/browser-freeze2.tap) |
| A06 | PASS | Primul contact folosește datele adultului și câmpurile cererii de curs. Probe separate pentru consimțământ și formă de stocare. [Backend](FINAL_BACKEND_REPORT.md) |
| A07 | PASS | 166 de rute canonice și 116 aliasuri disjuncte. Răspunsurile HTTP native ale configurației Apache rămân verificare de hosting. [Crawl și aliasuri](evidence/qa/final-static.json) |
| A08 | PASS | Prezența, unicitatea și concordanța titlurilor, descrierilor și canonicalelor au fost verificate pe toate rutele. [Crawl](evidence/qa/final-static.json) · [SEO](FINAL_SEO_REPORT.md) |
| A09 | PASS | `lang="ro"` în 166 de documente prerandate și în matricea browser. [Crawl](evidence/qa/final-static.json) · [Fără JavaScript](evidence/qa/final-no-js.json) |
| A10 | PASS | JSON-LD parseabil în HTML și actualizat după navigarea SPA și Back/Forward. [Crawl](evidence/qa/final-static.json) · [Fluxuri](evidence/qa/final-stage2-flows-chromium.json) |
| A11 | PASS | Metadata Open Graph și Twitter a trecut inventarul complet al paginilor. [SEO](FINAL_SEO_REPORT.md) |
| A12 | PASS | Zero pagini orfane. Profilul Corina are o intrare de pe pagina echipei. [Graf](evidence/qa/final-route-graph.json) |
| A13 | PASS | Sunt verificate variantele responsive, dimensiunile și decodarea imaginilor generate, plus încărcarea locală în matricea de browser. [Manifest imagini](evidence/performance/media-generation.json) · [Browser](evidence/qa/final-runtime.json) |
| A14 | PASS | Albumul 2017 se extinde de la 18 la 171, în loturi, cu focus și imagini lazy. Galeria principală trece verificarea la derulare. [Album](evidence/qa/final-gallery-batches.json) · [Galerie](evidence/qa/final-regression-chromium.json) |
| A15 | FAIL | Remediere parțială. Importul metadata lazy a fost verificat în trei motoare. Patru valori mediane au depășit pragurile orientative pe mobil, iar încărcarea CPU face diferențele înainte/după neconcludente. [Performanță](FINAL_PERFORMANCE_REPORT.md) · [Comparabilitate](evidence/qa/final-lighthouse-comparability.json) |
| A16 | PASS | Reutilizarea nodurilor principale și a metadatelor SSG, fără erori de hidratare în matrice. [Runtime](evidence/qa/final-runtime.json) |
| A17 | PASS | Navigație delegată și aliasuri explicite. Clientul folosește contractul de rutare verificat fără rescrierea globală a linkurilor. [Rutare](../../src/components/SiteRouting.tsx) · [Fluxuri](evidence/qa/final-regression-chromium.json) |
| A18 | PASS | Verificate 40 de oferte comparabile și 44 de oferte individuale, inclusiv structura rândurilor și linkul de înscriere. [TAP](evidence/qa/final-node.tap) |
| A19 | PASS | Încărcarea unui modul a fost întreruptă controlat, iar reîncărcarea manuală a restabilit pagina în cele trei motoare. [Regresii](evidence/qa/final-regression-chromium.json) |
| A20 | PASS | TypeScript strict și ESLint pe sursa integrată. [TypeScript](evidence/typecheck-freeze2.log) · [ESLint](evidence/lint-freeze2.log) |
| A21 | PASS | Deschidere și închidere cu tastatura, Escape și revenire focus. Axe 46/46 în eșantionul responsive. [Regresii](evidence/qa/final-regression-chromium.json) · [Axe](evidence/qa/final-responsive.json) |
| A22 | PASS | Lightbox cu focus păstrat, Escape și revenire la fotografie în Chromium, Firefox și WebKit. [Regresii](evidence/qa/final-regression-webkit.json) |
| A23 | PASS | Primul Tab focalizează linkul de salt, apoi Enter focalizează conținutul în toate cele trei motoare. [WebKit](evidence/qa/final-stage2-flows-webkit.json) |
| A24 | PASS | Zero imagini fără atribut alt în crawl-ul celor 166 de rute. [Crawl](evidence/qa/final-static.json) |
| A25 | PASS | Formularele, contextul de curs și ofertele au trecut controlul de layout și fluxurile de înscriere. [UI](FINAL_UI_UX_REPORT.md) · [Browser](evidence/qa/final-regression-chromium.json) |
| A26 | PASS | Navigația desktop și mobil verificată funcțional, fără overflow în 23 de familii la 11 lățimi. [Matrice](evidence/qa/final-responsive.json) |
| A27 | PASS | Linkurile de înscriere păstrează cursul și grupa, iar fluxul poate continua cu valorile preselectate. [Regresii](evidence/qa/final-regression-chromium.json) · [PHP](evidence/backend/browser-freeze2.tap) |
| A28 | PASS | Formular anual valid și invalid, validare în browser, răspuns PHP 422 și confirmare 201. [PHP](evidence/backend/browser-freeze2.tap) |
| A29 | PASS | Formular de vară, erori pe câmp și confirmare 201 la date corecte. [PHP](evidence/backend/browser-freeze2.tap) |
| A30 | PASS | `autocomplete` verificat pentru nume, telefon și email în ambele formulare. [Graf și formulare](evidence/qa/final-route-graph.json) |
| A31 | PASS | Acțiunea flotantă WhatsApp este ascunsă pe mobil în fluxul de înscriere. [UI](FINAL_UI_UX_REPORT.md) · [Regresii](evidence/qa/final-regression-chromium.json) |
| A32 | PASS | Intervalul 12–14 ani este consecvent în hero, ofertă și 10 carduri. [Test](evidence/qa/final-age.txt) |
| A33 | BLOCKED | Datele curente ale ofertelor și calendarului necesită confirmarea operatorului. Afișele istorice sunt tratate ca arhivă. [Confirmări](CLIENT_CONFIRMATIONS.md) |
| A34 | PASS | Revizie manuală pentru 166 de rute și 41 de module arhivate. Corecțiile certe și întrebările factuale sunt documentate. [Editorial](FINAL_EDITORIAL_REPORT.md) · [Registrul arhivei](evidence/editorial/archive-review.json) · [Relectura independentă](evidence/editorial/archive-final-qa-review.json) |
| A35 | PASS | 33 documente locale retrase, reguli de migrare și pagina de arhivă hidratată coerent. Destinațiile externe rămân în afara probei locale. [Crawl](evidence/qa/final-static.json) · [Fluxuri 410](evidence/qa/final-stage2-flows-chromium.json) |
| A36 | BLOCKED | Evenimentul local unic de succes și Consent Mode au trecut. Configurarea trackingului de producție rămâne amânată. [Fluxuri locale](evidence/qa/final-regression-chromium.json) · [Confirmări](CLIENT_CONFIRMATIONS.md) |
| A37 | BLOCKED | Configurația headerelor este în artefact. Aplicarea reală depinde de Apache și găzduire. [Ghid](CPANEL_DEPLOYMENT_GUIDE.md) |
| A38 | BLOCKED | Politica de cache este în artefact și compresia a fost evaluată local. Comportamentul pe cPanel necesită măsurare. [Performanță](FINAL_PERFORMANCE_REPORT.md) · [Ghid](CPANEL_DEPLOYMENT_GUIDE.md) |
| A39 | BLOCKED | Salvarea, idempotency, outbox, cron și retenția au teste reale locale. Recepția în inbox și configurarea cron pe cPanel necesită hosting autorizat. [Backend](FINAL_BACKEND_REPORT.md) |
| A40 | BLOCKED | Local, datele sunt limitate la solicitare și adultul de contact. Informarea, retenția și prelucrarea cu caracter sensibil necesită aprobările operatorului. [Confirmări](CLIENT_CONFIRMATIONS.md) |
| A41 | PASS | Timeout real al clientului, răspuns 503, retry cu aceeași cheie, o confirmare și persistență idempotentă în probele serverului. [Browser](evidence/qa/final-stage2-flows-chromium.json) · [PHP](evidence/backend/final-php.tap) |
