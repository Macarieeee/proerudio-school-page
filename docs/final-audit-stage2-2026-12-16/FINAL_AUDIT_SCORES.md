# Notele auditului final

Scările sunt afișate ca **0–100 / 0–10**. Cele 20 de categorii au ponderi egale de 5%, fiecare cu patru criterii de 25%. Nota locală exclude criteriile BLOCKED/NOT RUN și arată separat acoperirea; coloana conservatoare păstrează ponderea lor fără puncte confirmate. Un 100 local privește doar criteriile și eșantionul verificate, nu certifică securitatea, conformitatea juridică sau perfecțiunea întregului site.

Metoda a fost fixată înainte de scoruri în [AUDIT_METHOD.md](AUDIT_METHOD.md). Datele complete, fracțiile, limitele și dovezile fiecărui criteriu sunt în [final-scores.json](evidence/final-scores.json). Metodologia/notarea istorică absentă nu a fost reconstruită arbitrar; [corespondența celor 17 categorii inițiale](HISTORICAL_AUDIT_MAPPING.md) este separată.

| Categorie | Inițial | Înainte etapa 2 | După etapa 2 | Δ puncte /100 | Acoperire finală | Conservator /100 |
|---|---:|---:|---:|---:|---:|---:|
| C01 Design vizual și branding | N/A | 99.15 / 9.92 | 100.00 / 10.00 | +0.85 | 100.00% | 100.00 |
| C02 UI/UX | N/A | 95.00 / 9.50 | 100.00 / 10.00 | +5.00 | 100.00% | 100.00 |
| C03 Responsive design | N/A | 75.00 / 7.50 | 100.00 / 10.00 | +25.00 | 100.00% | 100.00 |
| C04 Accesibilitate | N/A | 57.80 / 5.78 | 100.00 / 10.00 | +42.20 | 100.00% | 100.00 |
| C05 SEO tehnic | N/A | 75.00 / 7.50 | 100.00 / 10.00 | +25.00 | 100.00% | 100.00 |
| C06 SEO on-page | N/A | 69.28 / 6.93 | 100.00 / 10.00 | +30.72 | 100.00% | 100.00 |
| C07 Calitatea conținutului | N/A | 34.89 / 3.49 | 100.00 / 10.00 | +65.11 | 100.00% | 100.00 |
| C08 Performanță mobile | N/A | 69.44 / 6.94 | 88.89 / 8.89 | N/A | 100.00% | 88.89 |
| C09 Performanță desktop | N/A | 97.22 / 9.72 | 100.00 / 10.00 | N/A | 100.00% | 100.00 |
| C10 Core Web Vitals | N/A | 77.78 / 7.78 | 91.67 / 9.17 | N/A | 50.00% | 45.83 |
| C11 Calitatea codului frontend | N/A | 75.00 / 7.50 | 100.00 / 10.00 | +25.00 | 100.00% | 100.00 |
| C12 Arhitectura aplicației | N/A | 100.00 / 10.00 | 100.00 / 10.00 | +0.00 | 100.00% | 100.00 |
| C13 Calitatea backendului | N/A | 87.50 / 8.75 | 100.00 / 10.00 | +12.50 | 100.00% | 100.00 |
| C14 Securitate | N/A | 100.00 / 10.00 | 100.00 / 10.00 | +0.00 | 100.00% | 100.00 |
| C15 Formulare și conversii | N/A | 100.00 / 10.00 | 100.00 / 10.00 | +0.00 | 100.00% | 100.00 |
| C16 Confidențialitate și protecția datelor | N/A | 83.33 / 8.33 | 100.00 / 10.00 | +16.67 | 75.00% | 75.00 |
| C17 Compatibilitate cPanel | N/A | 50.00 / 5.00 | 100.00 / 10.00 | +50.00 | 50.00% | 50.00 |
| C18 Mentenabilitate și scalabilitate | N/A | 100.00 / 10.00 | 100.00 / 10.00 | +0.00 | 100.00% | 100.00 |
| C19 Independență față de WordPress | N/A | 100.00 / 10.00 | 100.00 / 10.00 | +0.00 | 100.00% | 100.00 |
| C20 Pregătire pentru producție | N/A | 75.00 / 7.50 | 100.00 / 10.00 | +25.00 | 25.00% | 25.00 |

Scor local observat: **82.25/100 înainte**, **99.15/100 după**. Acoperire: **90.00%**. Scor conservator observat: **74.02/100 înainte**, **89.24/100 după**. **Diferența generală: N/A**, deoarece încărcarea gazdei nu este comparabilă.

Diferența C08–C10 și diferența generală sunt N/A: încărcarea CPU finală nu este comparabilă cu baseline-ul. Notele de performanță sunt observații de laborator cu încredere redusă pentru viteza intrinsecă. Vezi evidence/performance/environment-comparability.json. Dacă acoperirea unei categorii se schimbă, diferența ei este de asemenea N/A; valorile rămân raportate, fără a pretinde comparabilitate. Scorul general normalizează suma celor 80 de contribuții verificate, păstrând ponderile egale inițiale. Producția necesită în continuare verificările și aprobările din checklist.

## C01 Design vizual și branding

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C01.1 Identitate/logo autentice în familiile inspectate | PASS 57/57 | PASS 57/57 | `evidence/ui/after-visual-checklist.json`, `evidence/ui/freeze2-key-details.json` Montaje comparative pe rute reprezentative, capturi la 360 și 1440 px. |
| C01.2 Tipografie și ierarhie consecvente în fișele vizuale | FAIL 58/59 | PASS 59/59 | `evidence/ui/after-visual-checklist.json`, `evidence/ui/freeze2-key-details.json` Inspecție de tipografie și ierarhie în cadrele capturate. |
| C01.3 Imagini proporționate și lizibilitate text peste imagini | FAIL 58/59 | PASS 59/59 | `evidence/ui/after-visual-checklist.json`, `evidence/ui/freeze2-key-details.json` Lizibilitate în cadrele capturate. Contrastul culorilor asupra imaginilor se verifică vizual. |
| C01.4 Spațieri/aliniere fără defecte confirmate în eșantion | PASS 59/59 | PASS 59/59 | `evidence/ui/after-visual-checklist.json`, `evidence/ui/freeze2-key-details.json` Spațiere și aliniere în starea statică a cadrelor capturate. |

Încredere: medie; medie; medie; medie

## C02 UI/UX

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C02.1 Navigație desktop/mobil și înapoi/înainte | PASS 3/3 | PASS 3/3 | `evidence/qa/final-regression-chromium.json`, `evidence/qa/freeze1-regression-chromium.json` Scenarii funcționale locale din suitele QA. |
| C02.2 CTA/context de curs și acces la contact | PASS 3/3 | PASS 3/3 | `evidence/qa/final-regression-chromium.json`, `evidence/qa/freeze1-regression-chromium.json`, `evidence/qa/final-stage2-flows-chromium.json`, `evidence/qa/freeze1-stage2-flows-chromium.json` Scenarii funcționale locale din suitele QA. |
| C02.3 Stări de încărcare, eroare, retry și confirmare | FAIL 4/5 | PASS 5/5 | `evidence/qa/final-regression-chromium.json`, `evidence/qa/freeze1-regression-chromium.json`, `evidence/qa/final-stage2-flows-chromium.json`, `evidence/qa/freeze1-stage2-flows-chromium.json` Scenariile de confirmare și retry folosesc solicitări controlate în browser. |
| C02.4 Galerii/dialoguri și păstrarea contextului/focusului | PASS 3/3 | PASS 3/3 | `evidence/qa/final-regression-chromium.json`, `evidence/qa/freeze1-regression-chromium.json` Scenarii funcționale locale din suitele QA. |

Încredere: ridicată; ridicată; ridicată; ridicată

## C03 Responsive design

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C03.1 Fără overflow la matricea cerută | PASS 649/649 | PASS 649/649 | `evidence/ui/after-browser-matrix.json`, `evidence/ui/freeze2-key-details.json` Scenarii funcționale locale din suitele QA. |
| C03.2 Fără suprapuneri sau texte tăiate în eșantion | FAIL 0/3 | PASS 3/3 | `evidence/ui/after-focus-deep.json`, `evidence/ui/freeze2-key-details.json` Eșantion comparabil la 360 × 720, banner de confidențialitate și navigare cu Tab. Dimensiunile suplimentare sunt documentate separat. |
| C03.3 Meniu, formulare și CTA utilizabile la toate lățimile | PASS 649/649 | PASS 649/649 | `evidence/ui/after-browser-matrix.json`, `evidence/ui/freeze2-key-details.json` Matricea verifică pragul vizual al meniului la toate lățimile. Utilizarea funcțională a meniului, formularelor și CTA are acoperirea eșantioanelor QA. |
| C03.4 Imagini/carduri proporționate pe desktop și mobil | PASS 59/59 | PASS 59/59 | `evidence/ui/after-visual-checklist.json`, `evidence/ui/freeze2-key-details.json` Proporțiile imaginilor și cardurilor efectiv disponibile în cadrele capturate. |

Încredere: ridicată; ridicată; ridicată; medie

## C04 Accesibilitate

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C04.1 Axe: proporția paginilor verificate fără încălcări | FAIL 22/23 | PASS 23/23 | `evidence/qa/final-responsive.json`, `evidence/qa/freeze1-responsive.json` Aceleași 23 de familii la 360 px, raportare axe scoped. |
| C04.2 Tastatură, focus și skip navigation | FAIL 0/3 | PASS 3/3 | `evidence/ui/after-focus-deep.json`, `evidence/qa/final-stage2-flows-chromium.json`, `evidence/qa/final-stage2-flows-firefox.json`, `evidence/qa/final-stage2-flows-webkit.json` Secvențe comparabile Chromium la 360 × 720; controalele multi-browser au dovezi QA separate. |
| C04.3 Nume accesibile, formulare/erori și dialoguri | PASS 5/5 | PASS 5/5 | `evidence/qa/final-regression-chromium.json`, `evidence/qa/freeze1-regression-chromium.json` Scenarii funcționale locale din suitele QA. |
| C04.4 Structură semantică, headings, limbă și alternative media | FAIL 59/166 | PASS 166/166 | `evidence/ui/freeze2-static-semantics.json`, `evidence/ui/after-static-semantics.json`, `evidence/qa/final-no-js.json`, `evidence/qa/freeze1-no-js.json` Uniunea rutelor cu defecte HTML statice sau ierarhie defectuoasă a titlurilor măsurată în browser. Textele alternative verificate ca prezență. |

Încredere: ridicată; ridicată; ridicată; ridicată

## C05 SEO tehnic

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C05.1 Canonical, indexabilitate, sitemap și robots corecte pe rute | PASS 166/166 | PASS 166/166 | `evidence/frontend/static-final.json`  |
| C05.2 Unicitate și prezență pentru titluri și descrieri | PASS 166/166 | PASS 166/166 | `evidence/frontend/static-final.json`  |
| C05.3 Linkuri interne, pagini orfane, aliasuri și documente 404/410 locale | FAIL 0/1 | PASS 1/1 | `evidence/frontend/static-final.json`, `evidence/qa/final-stage2-flows-chromium.json`, `evidence/qa/final-regression-chromium.json`, `evidence/qa/final-regression-firefox.json`, `evidence/qa/final-regression-webkit.json` Controale de crawl, template și navigare locale. Statusurile HTTP reale ale cPanel sunt în verificările mediului de găzduire. |
| C05.4 HTML fără JS și metadata/JSON-LD corecte după navigare | PASS 167/167 | PASS 167/167 | `evidence/qa/final-no-js.json`, `evidence/qa/final-stage2-flows-chromium.json`  |

Încredere: ridicată pentru execuțiile automate documentate, medie pentru eșantioanele vizuale/editoriale; fără concluzie pentru verificările externe blocate.

## C06 SEO on-page

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C06.1 Titluri relevante, neîntrerupte și fără duplicate accidentale | FAIL 164/166 | PASS 166/166 | `evidence/frontend/static-final.json`  |
| C06.2 Descrieri editoriale complete fără marcaje de trunchiere | FAIL 70/166 | PASS 166/166 | `evidence/frontend/static-final.json`  |
| C06.3 Headinguri semantice relevante pe conținut vizibil | FAIL 60/166 | PASS 166/166 | `evidence/qa/final-no-js.json` Comparația folosește rutele la lățimea comună de 390 px. Măsurarea finală cuprinde și lățimea de 1440 px, pentru un total de 332 combinații. |
| C06.4 Alt și linking contextual verificate | PASS 13/13 | PASS 13/13 | `evidence/frontend/static-final.json`  |

Încredere: ridicată pentru execuțiile automate documentate, medie pentru eșantioanele vizuale/editoriale; fără concluzie pentru verificările externe blocate.

## C07 Calitatea conținutului

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C07.1 Pagini revizuite fără erori certe rămase | FAIL 2/207 | PASS 207/207 | `FINAL_EDITORIAL_REPORT.md`, `evidence/editorial/score-counts.json`, `evidence/editorial/confirmed-residuals.json`, `evidence/editorial/archive-applied.json`, `evidence/editorial/archive-final-applied.json`, `evidence/editorial/archive-final-verification.json` 166 rute active și 41 module arhivate; aliasul fără text este verificat ca alias. Notele privesc lista de defecte confirmate, nu perfecțiunea literară. |
| C07.2 Gramatică, diacritice și punctuație în corpusul revizuit | FAIL 9106/10277 | PASS 10277/10277 | `FINAL_EDITORIAL_REPORT.md`, `evidence/editorial/score-counts.json`, `evidence/editorial/confirmed-residuals.json`, `evidence/editorial/archive-applied.json`, `evidence/editorial/archive-final-applied.json`, `evidence/editorial/archive-final-verification.json` Fracția folosește registrul inițial fix: 1.171 blocuri cu defecte din 10.277. Textele comune rămân ponderate per pagină; nu sunt greșeli unice. Revizia suplimentară S2-020 are un ledger separat, deoarece pornește dintr-un snapshot intermediar fără mapare 1:1 la blocurile inițiale; corecțiile ei nu modifică retroactiv numitorul. |
| C07.3 Terminologie, nomenclatură și texte UI consecvente | FAIL 0/3 | PASS 3/3 | `FINAL_EDITORIAL_REPORT.md`, `evidence/editorial/score-counts.json`, `evidence/editorial/confirmed-residuals.json`, `evidence/editorial/archive-applied.json`, `evidence/editorial/archive-final-applied.json`, `evidence/editorial/archive-final-verification.json` Trei controale explicite: Pre A1/Starters, LinkedIn, descrieri de carduri complete; nu o măsurare universală a stilului. |
| C07.4 Fapte păstrate și incertitudini inventariate | FAIL 2/4 | PASS 4/4 | `evidence/preservation-verification.json`, `evidence/editorial/factual-corrections.json`, `CLIENT_CONFIRMATIONS.md` Patru controale: catalog comercial păstrat; inventarierea incertitudinilor; două fapte verificabile NATO/David Copperfield. Confirmările comerciale/juridice rămân BLOCKED în categoriile lor. |

Încredere: medie: lectură integrală documentată și verificări exacte suplimentare; medie: evaluare editorială umană asistată de potriviri exacte; medie; medie

## C08 Performanță mobile

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C08.1 Performance ≥90 pe mobil | FAIL 6/9 | PASS 9/9 | `evidence/performance/final/medians.json`, `evidence/performance/final/runs.json` Nouă rute principale, mediana a trei navigări la rece pe rută și profil Lighthouse. Date de laborator. Delta înainte/după este N/A deoarece încărcarea gazdei nu a îndeplinit pragul de comparabilitate. |
| C08.2 LCP ≤2,5 s pe mobil | FAIL 1/9 | FAIL 6/9 | `evidence/performance/final/medians.json`, `evidence/performance/final/runs.json` Nouă rute principale, mediana a trei navigări la rece pe rută și profil Lighthouse. Date de laborator. Delta înainte/după este N/A deoarece încărcarea gazdei nu a îndeplinit pragul de comparabilitate. |
| C08.3 CLS ≤0,1 pe mobil | PASS 9/9 | PASS 9/9 | `evidence/performance/final/medians.json`, `evidence/performance/final/runs.json` Nouă rute principale, mediana a trei navigări la rece pe rută și profil Lighthouse. Date de laborator. Delta înainte/după este N/A deoarece încărcarea gazdei nu a îndeplinit pragul de comparabilitate. |
| C08.4 TBT ≤200 ms pe mobil | PASS 9/9 | FAIL 8/9 | `evidence/performance/final/medians.json`, `evidence/performance/final/runs.json` Nouă rute principale, mediana a trei navigări la rece pe rută și profil Lighthouse. Date de laborator. Delta înainte/după este N/A deoarece încărcarea gazdei nu a îndeplinit pragul de comparabilitate. |

Încredere: redusă pentru viteza intrinsecă; redusă pentru viteza intrinsecă; redusă pentru viteza intrinsecă; redusă pentru viteza intrinsecă

## C09 Performanță desktop

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C09.1 Performance ≥95 pe desktop | FAIL 8/9 | PASS 9/9 | `evidence/performance/final/medians.json`, `evidence/performance/final/runs.json` Nouă rute principale, mediana a trei navigări la rece pe rută și profil Lighthouse. Date de laborator. Delta înainte/după este N/A deoarece încărcarea gazdei nu a îndeplinit pragul de comparabilitate. |
| C09.2 LCP ≤2,5 s pe desktop | PASS 9/9 | PASS 9/9 | `evidence/performance/final/medians.json`, `evidence/performance/final/runs.json` Nouă rute principale, mediana a trei navigări la rece pe rută și profil Lighthouse. Date de laborator. Delta înainte/după este N/A deoarece încărcarea gazdei nu a îndeplinit pragul de comparabilitate. |
| C09.3 CLS ≤0,1 pe desktop | PASS 9/9 | PASS 9/9 | `evidence/performance/final/medians.json`, `evidence/performance/final/runs.json` Nouă rute principale, mediana a trei navigări la rece pe rută și profil Lighthouse. Date de laborator. Delta înainte/după este N/A deoarece încărcarea gazdei nu a îndeplinit pragul de comparabilitate. |
| C09.4 TBT ≤200 ms pe desktop | PASS 9/9 | PASS 9/9 | `evidence/performance/final/medians.json`, `evidence/performance/final/runs.json` Nouă rute principale, mediana a trei navigări la rece pe rută și profil Lighthouse. Date de laborator. Delta înainte/după este N/A deoarece încărcarea gazdei nu a îndeplinit pragul de comparabilitate. |

Încredere: redusă pentru viteza intrinsecă; redusă pentru viteza intrinsecă; redusă pentru viteza intrinsecă; redusă pentru viteza intrinsecă

## C10 Core Web Vitals

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C10.1 LCP de laborator ≤2,5 s | FAIL 10/18 | FAIL 15/18 | `evidence/performance/final/medians.json`, `evidence/performance/final/runs.json` Proxy de laborator pentru 18 combinații rută–dispozitiv, trei navigări pentru fiecare combinație. Delta înainte/după este N/A deoarece încărcarea gazdei nu a îndeplinit pragul de comparabilitate. |
| C10.2 CLS de laborator ≤0,1 | PASS 18/18 | PASS 18/18 | `evidence/performance/final/medians.json`, `evidence/performance/final/runs.json` Proxy de laborator pentru 18 combinații rută–dispozitiv, trei navigări pentru fiecare combinație. Delta înainte/după este N/A deoarece încărcarea gazdei nu a îndeplinit pragul de comparabilitate. |
| C10.3 INP field cu trafic suficient | BLOCKED | BLOCKED | `FINAL_PERFORMANCE_REPORT.md` Sursa locală nu furnizează trafic real pentru acest build. |
| C10.4 LCP și CLS field cu populație și interval documentate | BLOCKED | BLOCKED | `FINAL_PERFORMANCE_REPORT.md` Sursa locală nu furnizează trafic real pentru acest build. |

Încredere: redusă pentru viteza intrinsecă; redusă pentru viteza intrinsecă; N/A; N/A

## C11 Calitatea codului frontend

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C11.1 TypeScript strict fără erori | PASS 1/1 | PASS 1/1 | `evidence/typecheck-freeze2.log`  |
| C11.2 ESLint fără erori sau avertismente nejustificate | PASS 1/1 | PASS 1/1 | `evidence/lint-freeze2.log`  |
| C11.3 Lipsa erorilor JavaScript și de hidratare în matrice | PASS 214/214 | PASS 214/214 | `evidence/qa/final-runtime.json`, `evidence/qa/final-regression-chromium.json`, `evidence/qa/final-regression-firefox.json`, `evidence/qa/final-regression-webkit.json` Matricea finală include 166 rute în Chromium și 48 combinații de rută și lățime în Firefox și WebKit. |
| C11.4 Defecte certe de stare/date/componente rezolvate și retestate | FAIL 0/3 | PASS 3/3 | `evidence/qa/final-stage2-flows-chromium.json`, `evidence/qa/final-stage2-flows-firefox.json`, `evidence/qa/final-stage2-flows-webkit.json` Comparația păstrează cele trei fluxuri de defect din Chromium. Celelalte motoare sunt consemnate în anexă. |

Încredere: ridicată pentru execuțiile automate documentate, medie pentru eșantioanele vizuale/editoriale; fără concluzie pentru verificările externe blocate.

## C12 Arhitectura aplicației

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C12.1 SSG și hidratare reutilizează HTML corect | PASS 214/214 | PASS 214/214 | `evidence/qa/final-runtime.json`, `evidence/qa/final-regression-chromium.json`, `evidence/qa/final-regression-firefox.json`, `evidence/qa/final-regression-webkit.json` Identitatea nodului main este verificată după montarea React. Testul final verifică și păstrarea metadatelor SSG. |
| C12.2 Rutare, code splitting și recuperare lazy funcționale | PASS 1/1 | PASS 1/1 | `evidence/qa/final-runtime.json`, `evidence/qa/final-regression-chromium.json`, `evidence/qa/final-regression-firefox.json`, `evidence/qa/final-regression-webkit.json`, `evidence/qa/final-stage2-flows-chromium.json` Rute directe și scenariul de eșec al chunk-ului din suita funcțională moștenită. |
| C12.3 Date explicite și contracte între frontend și backend | PASS 1/1 | PASS 1/1 | `evidence/backend/final-php.tap`, `evidence/backend/browser-freeze2.tap` Contractul browser–PHP–SQLite este testat local. |
| C12.4 Build reproductibil fără sisteme externe necesare | PASS 1/1 | PASS 1/1 | `evidence/build-freeze2.log`, `evidence/frontend/static-final.json` Build local din resursele și modulele proiectului, cu dependențele de dezvoltare instalate. |

Încredere: ridicată pentru execuțiile automate documentate, medie pentru eșantioanele vizuale/editoriale; fără concluzie pentru verificările externe blocate.

## C13 Calitatea backendului

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C13.1 Validare și contract API | PASS 1/1 | PASS 1/1 | `backend/final-php.tap`  |
| C13.2 Persistență privată, concurență și replay | PASS 1/1 | PASS 1/1 | `backend/final-php.tap`  |
| C13.3 Predare simulată cu retry și cron realist cu retenție | FAIL 1/2 | PASS 2/2 | `backend/final-php.tap`, `backend/cron-final.tap`  |
| C13.4 Erori JSON și indisponibilitate fără confirmare falsă | PASS 4/4 | PASS 4/4 | `backend/availability-final.tap`  |

Încredere: ridicată pentru execuțiile automate documentate, medie pentru eșantioanele vizuale/editoriale; fără concluzie pentru verificările externe blocate.

## C14 Securitate

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C14.1 Dependențe fără alerte confirmate rămase | PASS 1/1 | PASS 1/1 | `FINAL_SECURITY_REPORT.md`, `evidence/security-independent-audit.json` Audit local read-only, nu certificare de securitate. Antetele efectiv servite, hostingul și aprobările juridice nu sunt verificate prin acest criteriu. |
| C14.2 API: injection, origine, limite și idempotency | PASS 4/4 | PASS 4/4 | `FINAL_SECURITY_REPORT.md`, `evidence/security-independent-audit.json` Audit local read-only, nu certificare de securitate. Antetele efectiv servite, hostingul și aprobările juridice nu sunt verificate prin acest criteriu. |
| C14.3 Secrete, directoare private și loguri | PASS 3/3 | PASS 3/3 | `FINAL_SECURITY_REPORT.md`, `evidence/security-independent-audit.json` Audit local read-only, nu certificare de securitate. Antetele efectiv servite, hostingul și aprobările juridice nu sunt verificate prin acest criteriu. |
| C14.4 Headers, redirecturi și consimțământ — control local | PASS 3/3 | PASS 3/3 | `FINAL_SECURITY_REPORT.md`, `evidence/security-independent-audit.json` Audit local read-only, nu certificare de securitate. Antetele efectiv servite, hostingul și aprobările juridice nu sunt verificate prin acest criteriu. |

Încredere: ridicată pentru verificările executate; ridicată pentru verificările executate; ridicată pentru verificările executate; ridicată pentru verificările executate

## C15 Formulare și conversii

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C15.1 Flux anual, eroare client, 422 real și 201 cu persistență | PASS 1/1 | PASS 1/1 | `backend/browser-freeze2.tap`  |
| C15.2 Flux vară, eroare client, 422 real și 201 cu persistență | PASS 1/1 | PASS 1/1 | `backend/browser-freeze2.tap`  |
| C15.3 Retry, dublă trimitere și erori pe ambele formulare; expirarea timerului | PASS 3/3 | PASS 3/3 | `qa/final-regression-chromium.json`, `qa/final-stage2-flows-chromium.json`  |
| C15.4 Conversie locală unică pe fiecare formular și zero tracking înainte de acord | PASS 3/3 | PASS 3/3 | `qa/final-regression-chromium.json`  |

Încredere: ridicată pentru execuțiile automate documentate, medie pentru eșantioanele vizuale/editoriale; fără concluzie pentru verificările externe blocate.

## C16 Confidențialitate și protecția datelor

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C16.1 Minimizarea și separarea marketingului în ambele formulare | PASS 2/2 | PASS 2/2 | `src/components/CourseRegistrationForm.tsx`, `backend/registration/service.php`, `backend/final-php.tap`  |
| C16.2 Refuz/retragere/cross-tab/stocare blocată | PASS 4/4 | PASS 4/4 | `qa/final-regression-chromium.json`, `backend/browser-freeze2.tap`  |
| C16.3 Retenție și respingere stocare publică; payload eliminat după predare | FAIL 1/2 | PASS 2/2 | `backend/cron-final.tap`, `backend/final-php.tap`, `backend/availability-final.tap`  |
| C16.4 Aprobarea operatorului pentru documente, temei și retenție | BLOCKED | BLOCKED |  Așteaptă aprobarea documentelor și durata de retenție a operatorului. |

Încredere: ridicată pentru execuțiile automate documentate, medie pentru eșantioanele vizuale/editoriale; fără concluzie pentru verificările externe blocate.

## C17 Compatibilitate cPanel

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C17.1 Artefact SSG/PHP complet și cerințe documentate | PASS 1/1 | PASS 1/1 | `backend/artifact-final.json`, `CPANEL_DEPLOYMENT_GUIDE.md`  |
| C17.2 Apache echivalent, statusuri și headere servite de Apache | BLOCKED | BLOCKED |  Apache/Docker/distribuție WSL lipsesc din mediul disponibil. |
| C17.3 PHP/SQLite și cron din directorul de lucru al contului | FAIL 0/1 | PASS 1/1 | `backend/cron-final.tap`  |
| C17.4 Hosting, HTTPS și livrarea în inbox | BLOCKED | BLOCKED |  Necesită acces autorizat la hosting și email configurat. |

Încredere: ridicată pentru execuțiile automate documentate, medie pentru eșantioanele vizuale/editoriale; fără concluzie pentru verificările externe blocate.

## C18 Mentenabilitate și scalabilitate

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C18.1 Build și teste reproductibile, cu documentație de instalare | PASS 1/1 | PASS 1/1 | `build-freeze2.log`, `lint-freeze2.log`, `typecheck-freeze2.log`, `CPANEL_DEPLOYMENT_GUIDE.md`  |
| C18.2 Catalog și contracte explicite pentru formulare, fără parsarea paginilor în backend | PASS 1/1 | PASS 1/1 | `backend/artifact-final.json`, `backend/final-php.tap`, `backend/forms-freeze2.json`  |
| C18.3 Backup consistent; rollback și restaurare păstrând cererea nouă | PASS 1/1 | PASS 1/1 | `backend/rollback-final.tap`  |
| C18.4 Limitele stocării, monitorizare și reconciliere operațională documentate | PASS 1/1 | PASS 1/1 | `CPANEL_DEPLOYMENT_GUIDE.md`, `ROLLBACK_GUIDE.md`, `FINAL_BACKEND_REPORT.md`  |

Încredere: ridicată pentru execuțiile automate documentate, medie pentru eșantioanele vizuale/editoriale; fără concluzie pentru verificările externe blocate.

## C19 Independență față de WordPress

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C19.1 Zero dependențe WordPress runtime/API/formulare | PASS 1/1 | PASS 1/1 | `FINAL_WORDPRESS_INDEPENDENCE_REPORT.md`, `evidence/security-independent-audit.json` Atribute decorative CF7 în baseline nu erau integrare funcțională. |
| C19.2 Zero dependențe WordPress obligatorii la build/dezvoltare | PASS 1/1 | PASS 1/1 | `evidence/build-freeze2.log`, `FINAL_WORDPRESS_INDEPENDENCE_REPORT.md`, `evidence/security-independent-audit.json` Instrumentele opționale de migrare și proveniența nu sunt necesare aplicației. |
| C19.3 Toate rutele funcționează cu infrastructura WordPress blocată | PASS 166/166 | PASS 166/166 | `evidence/qa/final-runtime.json` Verificare locală în Chromium; nu test pe hosting. |
| C19.4 Resurse locale și referințe istorice clasificate | PASS 1/1 | PASS 1/1 | `FINAL_WORDPRESS_INDEPENDENCE_REPORT.md`, `evidence/security-independent-audit.json` 1.730 URL-uri locale unice existente în artefactul final; referințele istorice sunt păstrate și clasificate. |

Încredere: ridicată pentru verificările executate; ridicată pentru verificările executate; ridicată pentru verificările executate; ridicată pentru verificările executate

## C20 Pregătire pentru producție

| Criteriu | Înainte | Final | Dovezi / limite |
|---|---|---|---|
| C20.1 Build și regresie locală finală trecute | FAIL 3/4 | PASS 4/4 | `evidence/build-freeze2.log`, `evidence/lint-freeze2.log`, `evidence/typecheck-freeze2.log`, `FINAL_QA_REGRESSION_REPORT.md` Patru porți: build, lint, tipuri, regresie. Suita extinsă a descoperit defecte reale în baseline, deși suita anterioară trecea. |
| C20.2 Instalare, backup și rollback în mediu local echivalent | BLOCKED | BLOCKED | `PRODUCTION_CHECKLIST.md` Rollback PHP/SQLite a trecut separat, dar un mediu Apache echivalent nu este disponibil. |
| C20.3 Hosting, HTTPS, headers, cache și email real | BLOCKED | BLOCKED | `PRODUCTION_CHECKLIST.md` Nicio modificare sau verificare pe hosting; emailul real este amânat. |
| C20.4 Aprobări comerciale/juridice și tracking de producție | BLOCKED | BLOCKED | `PRODUCTION_CHECKLIST.md` Necesită decizia operatorului. Trackingul rămâne dezactivat; nu este obligatoriu pentru funcționarea unui site fără analytics. |

Încredere: ridicată pentru verificările executate; fără concluzie de execuție pentru controalele blocate; fără concluzie de execuție pentru controalele blocate; fără concluzie de execuție pentru controalele blocate

