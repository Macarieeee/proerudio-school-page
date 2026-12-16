# Performanță mobilă și desktop — etapa 2

**A15 rămâne parțial rezolvat.** Entry-ul JavaScript este cu 18.656 B gzip mai mic, iar 163 de fotografii hero au preîncărcare corespunzătoare. În cohorta oficială, toate cele nouă pagini principale au mediane Performance de minimum 90 pe mobil și 95 pe desktop. Pe mobil, trei rute principale au depășit 2,5 s LCP, iar articolul Cambridge a avut TBT median 225 ms. Desktop a trecut toate cele patru ținte pe fiecare rută principală. Gazda a depășit criteriile de încărcare în timpul testelor. **Diferența de performanță atribuibilă modificărilor este N/A**, iar încrederea în evaluarea vitezei intrinseci este redusă. Dimensiunile fișierelor din build și auditul variantelor de imagini sunt verificabile independent de această limită. INP din trafic real rămâne indisponibil pentru acest build.

## Protocol stabilit înainte de măsurare

Analiza frontend a aplicat instrucțiunile instalate din `vercel-react-best-practices` pentru separarea bundle-urilor, hidratare și încărcarea resurselor. Mediul de distribuție verificat aici este buildul static destinat găzduirii cPanel. Testele au folosit Lighthouse, Microsoft Edge, Node.js, Pillow și Playwright pentru verificarea geometrică a antetului.

Testele folosesc buildul de producție prerandat, servit prin HTTP pe loopback. Serverul aplică gzip pentru HTML, CSS, JavaScript, JSON și SVG. Imaginile sunt servite în formatul din build. Fiecare navigare pornește într-un profil Microsoft Edge nou. Preseturile oficiale Lighthouse 12.8.2 pentru mobil și desktop folosesc throttling simulat. Același script, aceleași rute, aceleași preseturi și aceeași politică de compresie se aplică înainte și după remediere. Configurația rezolvată, versiunea browserului, agentul de utilizator și data fiecărui audit se găsesc în fișierul JSON al rulării.

| Profil Lighthouse | Viewport CSS | DPR | RTT simulat | Debit simulat | Factor CPU |
|---|---:|---:|---:|---:|---:|
| Mobil | 412 × 823 | 1,75 | 150 ms | 1.638,4 Kb/s | 4× |
| Desktop | 1.350 × 940 | 1 | 40 ms | 10.240 Kb/s | 1× |

Browserul gazdă raportează Microsoft Edge 159 pe Windows. Serviciul Vite de dezvoltare, care consuma procesor în repaus, a fost înlocuit cu o servire statică locală în timpul testelor. Rulările Lighthouse sunt secvențiale.

Nouă rute principale includ homepage, contact, ambele formulare de înscriere, Englishland, Cambridge Mock Tests, File de poveste, articolul despre examenul Cambridge și directorul cursurilor de vară. Cele trei rulări la rece pe dispozitiv permit calcularea medianei fiecărei metrici. Probele suplimentare acoperă directorul echipei, un profil, calendarul, regulamentul, un eveniment, albumul cu 171 de fotografii, arhiva editorială, prezentarea școlii și un curs de vară. Aceste pagini au câte o măsurare pe dispozitiv. În total, protocolul definește 72 de navigări pe etapă.

Notele pentru mobil și desktop urmează metodologia înghețată în [AUDIT_METHOD.md](AUDIT_METHOD.md). Pragurile sunt Performance ≥90 pentru mobil și ≥95 pentru desktop, LCP ≤2,5 s, CLS ≤0,1 și TBT ≤200 ms. INP și evaluarea Core Web Vitals din trafic real necesită date de teren. TBT măsoară blocarea firului principal în laborator.

Rezultatele brute sunt păstrate ca JSON și HTML independente, comprimate fără pierderi cu gzip. Fișierele pot fi extrase cu un utilitar gzip. `runs.json` consemnează și timpul, memoria disponibilă și utilizarea medie a procesorului pe durata fiecărui test. Statusul unei rulări arată dacă auditul a obținut toate categoriile, iar atingerea pragurilor este evaluată separat. Testele funcționale de browser folosesc o fereastră separată.

Pentru repetare, configurați `CHROME_PATH` și `LIGHTHOUSE_TOOLS_DIR` către browser și instalarea izolată a Lighthouse și chrome-launcher. Comanda `node scripts/performance-stage2.mjs <director-dist> <baseline|final>` scanează toate rutele indexabile și rulează cohortele. Opțiunea finală `inventory` execută numai inventarul static. Scriptul verifică amprenta buildului înainte de reluarea unei măsurători întrerupte.

## Inventar înainte de etapa 2

Cele 166 de pagini indexabile sunt prezente în inventar. Dintre ele, 162 au imagini hero identificabile, una setează explicit prioritatea ridicată, iar 114 declară fotografii în CSS inline. Niciuna nu conține resurse externe în elementele inițiale img, script, iframe sau link de stylesheet. Scanarea HTML nu surprinde eventuale solicitări ulterioare introduse prin JavaScript sau interacțiune.

Cohorta Lighthouse acoperă toate cele 12 familii indexabile din inventarul vizual. Paginile de eroare, rutele retrase și redirecturile istorice au inventar static și verificări funcționale separate. Scorurile SEO și viteza unei pagini de conținut se evaluează pe destinația indexabilă.

| Resursă | Raw | Gzip |
|---|---:|---:|
| JavaScript inițial | 400.893 B | 119.744 B |
| Toate chunkurile JavaScript | 4.332.927 B | 1.189.843 B |
| CSS inițial comun | 131.570 B | 23.301 B |
| Toate fișierele CSS | 220.689 B | 45.929 B |

Dimensiunile tuturor chunkurilor și datele pentru fiecare pagină sunt disponibile în [inventarul bundle-ului](evidence/performance/baseline/bundle.json) și [inventarul rutelor](evidence/performance/baseline/all-routes.json). Imaginile declarate, inclusiv cele cu încărcare întârziată, însumează 4,95 MB pe File de poveste și 4,11 MB pe directorul cursurilor de vară. Transferul efectiv se măsoară separat în Lighthouse.

## Rezultatele inițiale

Cele 72 de navigări s-au încheiat pe 16 decembrie 2026 între 12:24 și 12:42 UTC. Utilizarea procesorului gazdă a avut mediana 20,1%, cu valori între 12,2% și 36,4%. Mașina a avut procesor Intel Core i7-9750H. Hash-ul SHA-256 al listei celor 166 de documente HTML este `0d60e791fc5957f2d91b3001eee4322873eda7696d90dd1f088f82f5bff7f18c`. Cele 144 de fișiere Lighthouse JSON și HTML complete ocupă împreună 62.858.864 B după gzip. QA a verificat independent toate perechile și a recalculat medianele din valorile brute. [Execuții](evidence/performance/baseline/runs.json) · [Mediane](evidence/performance/baseline/medians.json) · [Verificare QA](evidence/qa/baseline-lighthouse-verification.json).

Singura probă cu CLS peste prag din toate cele 72 a fost calendarul școlar pe mobil, cu 0,1331. Lighthouse a identificat două deplasări, una de 0,08862 în conținutul de sub poster și alta de 0,04449 la secțiunea corpului paginii. Afișul de 1.115 × 628 px nu avea dimensiuni declarate. Nicio probă inițială nu a depășit 200 ms TBT. [Raportul calendarului](evidence/performance/baseline/calendar-mobile-1.html.gz).

| Criteriu pe cele nouă rute principale | Mobil înainte | Desktop înainte |
|---|---:|---:|
| Scor Performance la prag | 6/9 | 8/9 |
| LCP ≤2,5 s | 1/9 | 9/9 |
| CLS ≤0,1 | 9/9 | 9/9 |
| TBT ≤200 ms | 9/9 | 9/9 |
| Nota pe cele patru criterii | 69,44/100 | 97,22/100 |

Pe mobil, fotografia hero a fost elementul LCP pentru toate cele nouă rute principale în rularea reprezentativă. Prima afișare de conținut a avut mediana între 1,91 și 2,15 s pe aceste rute. În galeria File de poveste s-au transferat 1.597.672 B în 28 de solicitări, iar LCP median a fost 5,11 s. Fotografia calendarului, afișată ca miniatură pe mai multe pagini, a costat 585.191 B cu headere. Pe pagina de contact, portretul vizibil imediat avea încărcare întârziată. Componenta TeamGrid afișa portrete de 112 px din fișiere de până la 179 KB. La albumul de Crăciun din 2017, primele 18 miniaturi aveau deja lățimi de aproximativ 320 px și au transferat împreună 190 KB. Fotografiile de fundal ale cardurilor asociate și imaginea hero au dominat transferul acestui album. [Diagnostic și ordinea solicitărilor](evidence/performance/baseline/diagnostics.json).

Waterfall-urile reprezentative ale celor 18 rute pe ambele dispozitive nu conțin solicitări de fonturi sau către domenii externe. Analiza Lighthouse a semnalat circa 35–36 KB de JavaScript neutilizat din entry la prima navigare pe rutele principale. Pe homepage s-au solicitat 24 de scripturi, între care module foarte mici pentru iconuri. TBT a trecut pragul pe întreaga cohortă principală. Întârzierile mari ale LCP în galeria File de poveste, înscrierea de vară și articolul Cambridge au inclus peste trei secunde între încărcarea imaginii și afișarea elementului în rulări reprezentative.

## Remedierea imaginilor

Cele 162 de module de pagină convertite au păstrat fotografia originală și conținutul textual. Cele 1.349 de fundaluri ale cardurilor au devenit imagini decorative cu `loading="lazy"`, `decoding="async"` și încadrare identică prin `object-fit: cover`. Titlul vizibil continuă să numească destinația. Cele 162 de imagini hero primesc prioritate înaltă, iar HTML-ul prerandat poate preîncărca varianta aleasă prin aceeași listă de lățimi ca fotografia din pagină. Portretul de contact se încarcă imediat. Cardurile de articole, recomandările laterale, cele 14 portrete de echipă și alte 58 de imagini de card din pagini au primit dimensiuni responsive. Albumul din 2017 păstrează cele 171 de fotografii și afișarea în tranșe de 18.

Pentru 159 de surse s-au generat 685 de variante WebP. Fiecare variantă salvată este mai mică decât sursa. Testul a verificat pentru toate fișierele decodarea, lățimea, înălțimea și hash-ul SHA-256. Aceste fișiere adaugă 28.647.450 B pe disc. Browserul alege câte o lățime în funcție de ecran și densitatea pixelilor. Imaginea calendarului scade de la 585.038 B la 17.114 B la 320 px sau 74.294 B la 768 px. Fotografia hero din File de poveste scade de la 177.702 B la 28.172 B la 768 px. Portretul de 178.944 B de pe cardul de 112 px cântărește 4.342 B la 112 px și 12.090 B la 224 px. [Manifestul de generare](evidence/performance/media-generation.json).

URL-ul unei variante include versiunea rețetei de encodare, lățimea și primele 20 de cifre hexazecimale din SHA-256 al sursei. O sursă nouă primește o adresă nouă, iar schimbarea rețetei necesită o versiune nouă de director. Configurația Apache marchează mediile publice cu identificator de conținut ca `public, max-age=31536000, immutable`, iar HTML-ul se revalidează. Această politică privește doar fișierele publice. Funcționarea headerelor pe hosting se verifică după instalare. Testul la rece pornește cu un profil gol pentru fiecare navigare.

În snapshotul inițial, toate cele 163 de bannere cu clasa istorică `.desktop-page-hero` apar sub `.friendly-course`, unde rămân vizibile și pe mobil. Cele 149 de secțiuni `.mobile-page-intro` rămân ascunse în același layout. Din cele 70 cu fotografie, 68 aveau deja încărcare întârziată. Cele două excepții au fost arhiva editorială și articolul „8 motive”. Verificarea structurii HTML și a elementului LCP din Lighthouse a permis păstrarea unei singure preîncărcări a imaginii vizibile pe fiecare pagină.

## Probe de diagnostic pe primul build integrat

Trei rute mobile au fost selectate înaintea probei. Primul test a folosit buildul integrat cu variantele de imagini. A doua probă a folosit o copie izolată a aceluiași build, cu `fetchpriority="low"` numai pe scriptul de intrare și pe preîncărcarea modulului rutei. Numărul de cereri a rămas identic, iar atributele au adăugat 7 B comprimați per pagină. Fiecare celulă reprezintă o singură navigare. Rezultatele oficiale ale etapei folosesc separat toate cele 72 de navigări pe buildul final.

| Rută | Pilot inițial Performance / LCP | Prioritate JS redusă Performance / LCP | Transfer pilot inițial |
|---|---:|---:|---:|
| File de poveste | 93 / 2,953 s | 94 / 3,025 s | 589.089 B |
| Înscriere de vară | 90 / 3,369 s | 90 / 3,480 s | 498.681 B |
| Articol Cambridge | 97 / 2,166 s | 98 / 2,163 s | 212.376 B |

În proba cu prioritatea redusă, timpul până la primul conținut a fost mai scurt pe toate cele trei rute. LCP a fost mai mare pe două rute, iar TBT pe toate trei. Buildul final păstrează prioritățile inițiale ale modulelor. La înscrierea de vară, componenta de întârziere între transferul imaginii și afișarea LCP a fost de 2,28 s în primul pilot. La galerie a fost 1,90 s. O primă copie incompletă a returnat un 404 pentru favicon. Am păstrat încercarea invalidă și am repetat toate cele trei rute cu faviconul corect. [Pilot](evidence/performance/pilot/probe.json) · [Experiment repetat](evidence/performance/pilot-lower-script-priority/probe.json) · [Hash-uri HTML](evidence/performance/pilot/priority-experiment-definition.json) · [Încercare exclusă](evidence/performance/pilot-lower-script-priority-invalid-favicon/README.md).

Înainte de hidratare, conținutul pornea la 88 px de marginea superioară. Măsurarea fără JavaScript la 20 de lățimi, cu textul final al programului, a găsit înălțimi reale ale antetului de 153 px la 320–374 px, 129 px la 375–639 px, 137 px la 640–643 px și 109 px începând de la 644 px. Aceste intervale provin din rearanjarea datelor de contact și trecerea rândului de navigare de la 64 la 72 px. După hidratare, recalcularea înălțimii contribuia la deplasarea uniformă de 0,04449 pe mobil și aproximativ 0,014 pe desktop. La 200% mărire a textului, înălțimea reală depinde și de încadrarea fiecărui rând. [Geometrie și praguri măsurate](evidence/performance/pilot/header-geometry.json).

## Controlul comparabilității gazdei pentru buildul final

Prima serie completă pe buildul final a păstrat același protocol ca seria inițială. Monitorizarea procesorului a detectat însă valori de până la 94,5% în fereastra rundei a treia. În cele 72 de probe de referință, maximul a fost 36,4%. Echipa a decis repetarea întregii cohorte înaintea noii serii. Toate cele 72 de probe din prima serie rămân în directorul `evidence/performance/final-first/`. Scorurile noii serii vor reprezenta comparația oficială indiferent de direcția diferențelor. Rezultatele fiecărei faze se analizează ca grup complet.

Precondiția stabilită pentru repetare este o fereastră de 60 s înaintea primei navigări, cu utilizare medie a procesorului de maximum 10% și fiecare interval de 10 s la maximum 15%. Toate verificările celorlalte echipe trebuie să fie închise. După măsurători, comparabilitatea încărcării este evaluată prin două criterii stabilite anterior. Mediana CPU la rulare trebuie să fie cel mult egală cu a treia cuartilă a valorilor de referință, adică 25,3%. Cel puțin 95% dintre cele 72 de probe trebuie să aibă utilizare CPU cel mult egală cu maximul inițial de 36,4%.

Precondiția a trecut în a treia fereastră, cu media 5,60% și intervale de 4,19–7,81%. În timpul navigărilor oficiale, mediana a fost 48,9% și maximul 100%. Numai 24/72 de navigări au rămas la maximum 36,4%, față de minimum 69 cerute. În timpul saturării, contorul nativ Windows GetSystemTimes a înregistrat zero timp idle în intervalul care a inclus întreaga probă Node, iar os.cpus() a înregistrat tot zero idle. Ambele au indicat 100%. Un eșantion de procese a observat între consumatorii activi Python, chrome-headless-shell, FFmpeg și rendererul Edge al probei. Acest instantaneu descrie încărcarea gazdei în acel moment și nu permite atribuirea tuturor vârfurilor unui proces anume. [Precondiția îndeplinită](evidence/performance/idle-before-repeat-2026-12-16T13-40-01.629Z.json) · [Validarea contoarelor](evidence/performance/cpu-counter-validation.json) · [Eșantion de procese](evidence/performance/active-process-check.json).

Pe Windows, chrome-launcher închide sincron arborele procesului Edge, iar runnerul așteaptă terminarea operației. Cele două procese Edge cu profiluri Lighthouse identificate în eșantion s-au închis, iar directoarele lor temporare au fost eliminate. La ieșirea runnerului au rămas zero procese Edge cu profil Lighthouse și zero directoare temporare Lighthouse create în fereastra cohortei. QA a verificat independent toate cele 72 de perechi JSON/HTML și 36 de mediane din seria oficială, aceeași configurație și același hash de build. Au fost păstrate în total 216 rapoarte JSON complete și 216 HTML complete pentru baseline și cele două cohorte finale. [Verificare post-rulare](evidence/performance/post-final-browser-check.json) · [Recalculare independentă QA](evidence/qa/final-lighthouse-verification.json) · [Evaluarea CPU de către QA](evidence/qa/final-lighthouse-comparability.json).

## Resursele distribuite

Comparația folosește dimensiunile fișierelor și aceeași funcție Node `gzipSync` pentru JavaScript și CSS, fără headere HTTP. Valorile istorice provin din snapshotul păstrat înaintea primei remedieri. Aceste dimensiuni au aceeași unitate în toate cele trei coloane. Scorurile Lighthouse istorice din prima etapă au avut alt protocol și nu intră în calculul diferenței dintre medianele etapei 2.

| Resursă | Înaintea primei remedieri | Înaintea etapei 2 | Buildul final, etapa 2 |
|---|---:|---:|---:|
| Entry JS, raw / gzip | 636.150 / 156.774 B | 400.893 / 119.744 B | 328.972 / 101.088 B |
| Toate chunkurile JS, raw / gzip | 5.664.483 / 1.418.706 B | 4.332.927 / 1.189.843 B | 4.239.169 / 1.152.989 B |
| Număr fișiere JS în assets | 228 | 226 | 230 |
| CSS comun inițial, raw / gzip | 155.748 / 27.901 B | 131.570 / 23.301 B | 133.231 / 23.584 B |
| Toate fișierele CSS, raw / gzip | 221.459 / 45.318 B | 220.689 / 45.929 B | 223.099 / 46.376 B |
| Imagini raster din assets, număr / dimensiune | 54 / 64.576.808 B | 116 / 12.684.760 B | 117 / 12.733.638 B |
| Media publică locală, număr / dimensiune | 0 / 0 B | 1.343 / 61.603.806 B | 2.028 / 90.251.256 B |

Față de începutul etapei 2, entry-ul economisește 18.656 B gzip, iar totalul JavaScript economisește 36.854 B gzip. Metadatele complete au devenit un modul dinamic încărcat la nevoie. HTML-ul prerandat păstrează metadatele pentru prima navigare. CSS-ul total a crescut cu 447 B gzip. Fișierele originale, fotografiile în rezoluție completă și variantele responsive ocupă împreună mai mult spațiu pe disc. Transferul efectiv pe rută este raportat în tabelul Lighthouse. [Inventar inițial](evidence/performance/baseline/bundle.json) · [Inventar final](evidence/performance/final/bundle.json).

Inventarul istoric păstrează numele, dimensiunea și SHA-256 pentru 298 de fișiere ale primei versiuni. Analiza AST a versiunii curente a urmărit importurile obișnuite și importurile dinamice cu adresă literală din `src/main.tsx` către toate rutele. Din 297 de module JS/TS examinate, 235 sunt accesibile din această intrare, fără importuri active nerezolvate. Din cele 46 de dependențe directe declarate, nouă sunt referite în graful activ al clientului: React, React DOM, React Router DOM, Lucide React, Radix Dialog, Radix Slot, class-variance-authority, clsx și tailwind-merge. Alte 35 apar doar în module sursă din afara grafului activ, inclusiv componente reutilizabile de interfață. Date-fns și tailwindcss-animate nu au import direct în sursa JavaScript activă. Tailwind folosește pluginul de animații la compilarea CSS. Clasificarea pachetelor directe este distinctă de dependențele lor tranzitive și de solicitările efective pe fiecare rută. [Fișiere istorice](evidence/performance/historical-bundle.json) · [Inventar complet de dependențe](evidence/performance/dependency-reachability.json).

Hidratarea încarcă modulul rutei SSR înainte de atașarea React la conținutul existent. Testele funcționale de navigare și hidratare urmăresc păstrarea documentului și a metadatelor. Antetul măsoară înălțimea prin ResizeObserver și actualizează o proprietate CSS. Galeria actualizează lista numai când se cere o nouă tranșă de fotografii. Fișierele CSS respectă preferința de mișcare redusă. Nu s-au introdus temporizări pentru a întârzia artificial interactivitatea sau memorări React fără un cost demonstrat. [Verificări funcționale](FINAL_QA_REGRESSION_REPORT.md).

La navigarea inițială există în continuare JavaScript și CSS neutilizate. Pe cele nouă rute mobile principale, estimările Lighthouse pentru JavaScript au fost de 35.761–36.152 B în prima etapă de măsurare și 36.850–37.833 B în seria oficială. Pentru CSS au fost 18.818–20.926 B și respectiv 18.916–21.047 B. Homepage-ul a solicitat 24 de scripturi în rularea reprezentativă inițială și 26 în cea finală. Totalul transferat observat a fost 237.444 B inițial și 219.810 B final. Profilele reprezentative finale pentru toate cele 18 rute pe ambele dispozitive nu au solicitat fonturi externe sau resurse de pe alte origini. Niciunul nu a descărcat modulul separat de metadate la prima navigare. Acoperirea JS/CSS măsoară prima vizită și nu demonstrează că stilurile unui meniu deschis sau handler-ele formularului pot fi eliminate. [Diagnostic inițial](evidence/performance/baseline/diagnostics.json) · [Diagnostic final](evidence/performance/final/diagnostics.json).

Pe toate cele 166 de rute, HTML-ul comprimat a trecut de la 1.743.612 B la 1.788.337 B, o creștere cumulată de 44.725 B. Numărul elementelor img cu srcset a crescut de la 282 la 2.290. Cele 1.385 de declarații de fundal cu adresă locală din stiluri inline au ajuns la zero. Cele 163 de fotografii hero marcate au preload corespunzător, inclusiv portretul de pe pagina Contact. Selectorul generic din inventar numără 162 din ele și omite clasa specifică portretului. Niciuna dintre cele 166 de pagini nu declară resurse inițiale externe prin img, iframe, script sau stylesheet. [Inventar final pe rută](evidence/performance/final/all-routes.json).

În zona principală, imaginile fără ambele atribute width și height au scăzut de la 1.102 din 1.140 la 323 din 2.509. Cele 323 includ 69 de intro-uri ascunse prin CSS. Pentru 319, fișierul local și variantele srcset au raport de aspect verificabil. Atributele lipsă reprezintă un loc precis de verificat dacă apar deplasări ulterioare la scroll. CSS poate rezerva deja dimensiunile vizuale. Posterul calendarului, pentru care Lighthouse a măsurat deplasarea, are acum dimensiunile originale 1.115 × 628. [Audit imagini înainte](evidence/performance/baseline-body-images.json) · [Audit imagini după](evidence/performance/final-body-images.json).

<!-- performance-stage2-tables:start -->

## Rezultatele oficiale observate înainte și după

Fiecare celulă arată valoarea de referință urmată de valoarea finală. Transferul folosește KB zecimali. Pragurile se verifică înainte de rotunjire. Fișierele păstrează și FCP, TTFB, Accessibility, Best Practices și SEO. [Toate rutele și valorile exacte](evidence/performance/comparison.json) · [Mediane finale](evidence/performance/final/medians.json) · [Waterfall-uri finale](evidence/performance/final/diagnostics.json).

| Serie | CPU minim / median / maxim | Probe la sau sub maximul CPU de referință | Comparabilitate conform regulii stabilite |
|---|---:|---:|---|
| Referință | 12,2% / 20,1% / 36,4% | 72/72 | PASS |
| Prima cohortă finală, păstrată pentru verificare | 11,1% / 25,7% / 94,5% | 43/72 | FAIL |
| Cohorta finală aleasă înaintea repetării | 15,6% / 48,9% / 100,0% | 24/72 | FAIL |

Cele două serii finale utilizează același artefact de producție. Toate rulările sunt păstrate, inclusiv cele cu CPU ridicat. [Condiții măsurate](evidence/performance/host-comparability.json) · [Prima serie completă](evidence/performance/final-first/medians.json) · [Seria oficială](evidence/performance/final/medians.json).

**Delta înainte/după este N/A pentru efectul asupra performanței.** Încărcarea gazdei a depășit criteriul de comparabilitate. Tabelele prezintă valorile brute măsurate în cele două ferestre. [Precondiție și praguri](evidence/performance/environment-comparability.json).

### Mobil pe rutele principale, mediana a trei navigări

| Rută | Performance | LCP (s) | CLS | TBT (ms) | Cereri | Transfer (KB) |
|---|---:|---:|---:|---:|---:|---:|
| Homepage | 96 / 94 | 2,281 / 2,289 | 0,0445 / 0,0000 | 99 / 130 | 30 / 32 | 237,4 / 219,8 |
| Contact | 93 / 98 | 2,825 / 1,821 | 0,0445 / 0,0000 | 33 / 83 | 25 / 28 | 228,8 / 206,1 |
| Înscriere anuală | 91 / 95 | 3,298 / 2,363 | 0,0445 / 0,0000 | 16 / 144 | 22 / 25 | 449,9 / 325,2 |
| Înscriere de vară | 80 / 94 | 4,814 / 2,902 | 0,0445 / 0,0000 | 25 / 71 | 24 / 27 | 1.298,7 / 499,0 |
| Englishland | 92 / 93 | 3,121 / 2,195 | 0,0445 / 0,0000 | 26 / 196 | 33 / 33 | 556,4 / 295,8 |
| Cambridge Mock Tests | 93 / 96 | 2,901 / 1,986 | 0,0445 / 0,0000 | 12 / 161 | 18 / 19 | 379,5 / 220,7 |
| File de poveste | 80 / 93 | 5,112 / 3,021 | 0,0445 / 0,0000 | 18 / 84 | 28 / 31 | 1.597,7 / 589,2 |
| Articol examen Cambridge | 83 / 94 | 4,404 / 1,975 | 0,0445 / 0,0000 | 28 / 225 | 23 / 20 | 1.390,2 / 212,5 |
| Director cursuri de vară | 90 / 95 | 3,389 / 2,605 | 0,0445 / 0,0000 | 24 / 75 | 18 / 21 | 507,6 / 350,0 |

### Desktop pe rutele principale, mediana a trei navigări

| Rută | Performance | LCP (s) | CLS | TBT (ms) | Cereri | Transfer (KB) |
|---|---:|---:|---:|---:|---:|---:|
| Homepage | 100 / 100 | 0,782 / 0,758 | 0,0149 / 0,0000 | 0 / 0 | 32 / 34 | 432,6 / 414,9 |
| Contact | 98 / 100 | 1,178 / 0,638 | 0,0143 / 0,0000 | 0 / 0 | 28 / 31 | 1.073,7 / 251,6 |
| Înscriere anuală | 96 / 100 | 1,452 / 0,753 | 0,0143 / 0,0000 | 0 / 0 | 29 / 32 | 1.560,2 / 443,6 |
| Înscriere de vară | 98 / 100 | 1,134 / 0,820 | 0,0143 / 0,0000 | 0 / 0 | 24 / 27 | 1.470,7 / 467,4 |
| Englishland | 94 / 99 | 1,597 / 0,869 | 0,0143 / 0,0000 | 0 / 17 | 42 / 42 | 1.684,6 / 624,4 |
| Cambridge Mock Tests | 100 / 100 | 0,724 / 0,654 | 0,0143 / 0,0000 | 0 / 0 | 21 / 24 | 1.224,4 / 290,6 |
| File de poveste | 99 / 100 | 0,951 / 0,753 | 0,0143 / 0,0000 | 0 / 0 | 32 / 36 | 1.877,4 / 490,2 |
| Articol examen Cambridge | 96 / 100 | 1,433 / 0,622 | 0,0143 / 0,0000 | 0 / 0 | 25 / 23 | 1.649,8 / 274,5 |
| Director cursuri de vară | 99 / 100 | 0,910 / 0,769 | 0,0143 / 0,0000 | 0 / 0 | 26 / 29 | 1.986,8 / 481,1 |

### Mobil pe familiile suplimentare, o navigare

| Rută | Performance | LCP (s) | CLS | TBT (ms) | Cereri | Transfer (KB) |
|---|---:|---:|---:|---:|---:|---:|
| Echipa | 96 / 96 | 2,475 / 2,263 | 0,0445 / 0,0000 | 25 / 127 | 18 / 21 | 258,6 / 237,1 |
| Profil Roxana Popescu | 88 / 93 | 3,763 / 2,875 | 0,0445 / 0,0000 | 31 / 102 | 19 / 22 | 475,3 / 287,5 |
| Calendar școlar 2026–2027 | 74 / 93 | 5,486 / 3,014 | 0,1331 / 0,0000 | 35 / 61 | 23 / 20 | 1.637,5 / 395,3 |
| Regulament | 98 / 94 | 1,858 / 1,936 | 0,0445 / 0,0000 | 41 / 231 | 17 / 19 | 199,4 / 186,6 |
| Atelierul lui Moș Crăciun | 81 / 93 | 4,727 / 3,008 | 0,0445 / 0,0000 | 27 / 107 | 32 / 35 | 1.557,1 / 593,4 |
| Album Crăciun 2017 | 80 / 93 | 4,814 / 2,975 | 0,0445 / 0,0000 | 18 / 114 | 38 / 36 | 1.257,4 / 443,0 |
| Director articole | 83 / 95 | 4,349 / 2,469 | 0,0445 / 0,0000 | 18 / 135 | 23 / 24 | 962,4 / 350,3 |
| Cine suntem | 86 / 90 | 4,063 / 2,483 | 0,0445 / 0,0000 | 21 / 290 | 26 / 29 | 976,4 / 309,8 |
| Arts and Crafts | 80 / 93 | 5,036 / 2,492 | 0,0445 / 0,0000 | 11 / 194 | 27 / 25 | 1.123,9 / 381,1 |

### Desktop pe familiile suplimentare, o navigare

| Rută | Performance | LCP (s) | CLS | TBT (ms) | Cereri | Transfer (KB) |
|---|---:|---:|---:|---:|---:|---:|
| Echipa | 100 / 100 | 0,800 / 0,630 | 0,0143 / 0,0000 | 0 / 0 | 24 / 27 | 1.318,8 / 300,8 |
| Profil Roxana Popescu | 94 / 100 | 1,674 / 0,785 | 0,0143 / 0,0000 | 0 / 20 | 22 / 25 | 1.599,1 / 488,0 |
| Calendar școlar 2026–2027 | 91 / 100 | 1,712 / 0,815 | 0,0916 / 0,0000 | 0 / 0 | 25 / 23 | 2.306,3 / 589,1 |
| Regulament | 100 / 100 | 0,708 / 0,550 | 0,0143 / 0,0000 | 0 / 2 | 20 / 22 | 1.044,3 / 232,1 |
| Atelierul lui Moș Crăciun | 99 / 100 | 0,977 / 0,801 | 0,0143 / 0,0000 | 0 / 0 | 33 / 36 | 1.648,5 / 462,8 |
| Album Crăciun 2017 | 93 / 99 | 1,749 / 0,854 | 0,0143 / 0,0000 | 0 / 0 | 42 / 43 | 2.106,1 / 638,5 |
| Director articole | 99 / 100 | 0,852 / 0,676 | 0,0143 / 0,0000 | 0 / 8 | 22 / 24 | 908,4 / 305,3 |
| Cine suntem | 92 / 100 | 1,874 / 0,733 | 0,0143 / 0,0000 | 0 / 5 | 34 / 37 | 2.406,8 / 334,2 |
| Arts and Crafts | 91 / 99 | 1,911 / 0,861 | 0,0143 / 0,0000 | 0 / 0 | 30 / 33 | 2.248,8 / 633,2 |

### Criterii de performanță

| Criteriu | Mobil, înainte / după | Desktop, înainte / după |
|---|---:|---:|
| Performance la prag | 6 din 9 / 9 din 9 | 8 din 9 / 9 din 9 |
| LCP ≤2,5 s | 1 din 9 / 6 din 9 | 9 din 9 / 9 din 9 |
| CLS ≤0,1 | 9 din 9 / 9 din 9 | 9 din 9 / 9 din 9 |
| TBT ≤200 ms | 9 din 9 / 8 din 9 | 9 din 9 / 9 din 9 |
| Nota laborator | 69,44 / 88,89 | 97,22 / 100,00 |

Pentru C10, observația inițială este 77,78/100, iar observația finală este 91,67/100. Acoperirea este 50% în ambele etape. Cele două criterii de teren rămân BLOCKED. LCP de laborator trece pe 15/18 combinații principale rută–dispozitiv, iar CLS pe 18/18. [Cele 12 criterii cu numărător și numitor](evidence/performance/score-criteria.json).

### Praguri încă depășite

Sunt incluse toate combinațiile care depășesc cel puțin un prag, inclusiv probele suplimentare. Tabelul anterior conține valorile finale CLS și TBT. Faza LCP provine din rularea cu scor Performance cel mai apropiat de mediana rutei. Soluțiile propuse necesită comparații separate și verificarea navigării, imaginilor și formularelor.

| Rută și profil | Prag depășit și impact | Faza LCP cea mai lungă în rularea reprezentativă | Verificare suplimentară |
|---|---|---|---|
| Înscriere de vară, mobil (n=3) | LCP 2,902 s, cu 0,402 s peste țintă | afișarea după transfer, 1.978 ms · [raport](evidence/performance/final/summer-mobile-1.html.gz) | Testarea variantei cu încărcarea fotografiilor recomandărilor laterale mai aproape de viewport și cu fallback pentru HTML fără JavaScript. |
| File de poveste, mobil (n=3) | LCP 3,021 s, cu 0,521 s peste țintă | afișarea după transfer, 2.009 ms · [raport](evidence/performance/final/gallery-mobile-1.html.gz) | Testarea miniaturilor decupate pentru raportul cardului și a încărcării grilelor aflate mai departe de zona vizibilă. |
| Articol examen Cambridge, mobil (n=3) | TBT 225 ms, peste 200 ms | afișarea după transfer, 1.353 ms · [raport](evidence/performance/final/article-mobile-3.html.gz) | Verificarea imaginilor articolului și încărcarea separată a recomandărilor, cu păstrarea ambelor certificate. |
| Director cursuri de vară, mobil (n=3) | LCP 2,605 s, cu 0,105 s peste țintă | afișarea după transfer, 1.711 ms · [raport](evidence/performance/final/summerDirectory-mobile-1.html.gz) | Testarea unei foi de stil inițiale dedicate directorului și verificarea pragului de încărcare a cardurilor. |
| Profil Roxana Popescu, mobil (n=1) | LCP 2,875 s, cu 0,375 s peste țintă | afișarea după transfer, 1.461 ms · [raport](evidence/performance/final/profile-mobile-1.html.gz) | Verificarea decupării bannerului pentru profil și a resurselor necesare portretului la prima afișare. |
| Calendar școlar 2026–2027, mobil (n=1) | LCP 3,014 s, cu 0,514 s peste țintă | afișarea după transfer, 1.855 ms · [raport](evidence/performance/final/calendar-mobile-1.html.gz) | Testarea dimensiunilor servite pentru coloana posterului și a încărcării recomandărilor din ceilalți ani. |
| Regulament, mobil (n=1) | TBT 231 ms, peste 200 ms | afișarea după transfer, 1.469 ms · [raport](evidence/performance/final/legal-mobile-1.html.gz) | Separarea stilurilor critice ale conținutului legal și verificarea primei afișări a textului prerandat. |
| Atelierul lui Moș Crăciun, mobil (n=1) | LCP 3,008 s, cu 0,508 s peste țintă | afișarea după transfer, 1.579 ms · [raport](evidence/performance/final/event-mobile-1.html.gz) | Testarea încărcării grilei de evenimente asociate mai aproape de viewport. |
| Album Crăciun 2017, mobil (n=1) | LCP 2,975 s, cu 0,475 s peste țintă | afișarea după transfer, 1.813 ms · [raport](evidence/performance/final/album-mobile-1.html.gz) | Măsurarea pragului de încărcare pentru miniaturi și recomandări, păstrând accesul la toate cele 171 de fotografii. |
| Cine suntem, mobil (n=1) | TBT 290 ms, peste 200 ms | afișarea după transfer, 1.446 ms · [raport](evidence/performance/final/organization-mobile-1.html.gz) | Separarea costului bannerului de costul portretelor deja redimensionate și verificarea stilurilor critice. |

<!-- performance-stage2-tables:end -->
