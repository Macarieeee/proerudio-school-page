# Separarea remedierii de audit

## Baseline

Snapshotul surselor și artefactului a fost păstrat înaintea implementării etapei 2 în `C:/Users/Mihai/AppData/Local/Temp/proerudio-stage2-before-20261216-141102`. Starea Git necomisă și hashurile rapoartelor anterioare sunt în `evidence/baseline`. Lint, TypeScript, build, QA și 72 de execuții Lighthouse inițiale sunt dovezi distincte.

## Remediere 1

Șase specialiști cu responsabilități separate au lucrat la frontend, backend, UI/UX, securitate read-only, QA și performanță. Coordonatorul a integrat corecturile editoriale, datele și transformările media. Fotografiile și informațiile autentice au fost păstrate; sursele istorice au rămas disponibile. Nicio schimbare nu a fost publicată.

## Freeze 1 — 16 decembrie 2026, după buildul de la 14:54 EET

Lint, TypeScript și build au ieșit cu cod 0. Artefactul are 166 de rute canonice și 116 aliasuri. Specialiștii au primit instrucțiunea explicită de a nu modifica aplicația în timpul auditului. Scrierea dovezilor și rapoartelor a rămas permisă. Auditorul de securitate nu a scris nici rapoarte; coordonatorul consemnează constatările lui.

UI a verificat 649 de combinații de layout și nouă scenarii de focus. QA a verificat contractele statice, crawlul, codul și fluxurile; frontend a scanat toate metadatele și manifestul. Backend a reexaminat contractul real PHP și comportamentul înaintea hidratării. Performance a măsurat separat trei rute de diagnostic, care nu sunt substituite medianelor protocolului oficial. Toate eșecurile acestei runde sunt păstrate.

Constatări pentru runda următoare: trei slugs cu diacritice introduse de transformarea editorială, profilul Corina fără intrare contextuală după restaurarea biografiei Miguel, fotografia de calendar fără dimensiuni și trimiterea nativă incompatibilă a formularelor înainte de hidratare. Testul vechi care cerea ca fiecare icon de secțiune să fie într-un heading a fost revizuit pentru a reflecta paragrafele semantice deliberate; verificarea clasei, a iconurilor decorative și a headingurilor reale rămâne activă.

O observație inițială despre două H1 *vizibile* pe Articole a fost infirmată la repetarea cu toate stilurile încărcate. Era o problemă de sincronizare a testului. Cele două noduri HTML existau, însă CSS ascundea unul. Rezultatele inițiale nu au fost șterse și nu sunt contorizate ca defect vizual confirmat. Noul markup elimină duplicatul fără eliminarea titlului vizibil.

## Remediere 2

Auditul a fost întrerupt explicit pentru remedierea constatărilor S2-013–019. Au fost reparate cele trei URL-uri, legătura spre profilul Corina, fotografia duplicată Cambridge Day, dimensiunile afișului și comportamentul formularului înainte de hidratare. Primul Tab în WebKit este acum determinist. Geometria headerului măsurată înainte de JavaScript este reflectată în fallbackul CSS, păstrând măsurarea dinamică pentru schimbări ulterioare.

Un experiment izolat cu prioritate redusă pentru JavaScript nu a îmbunătățit LCP și nu a fost integrat. Rezultatele pilot sunt păstrate separat; nu sunt înlocuitoare pentru cohorta oficială și nu schimbă protocolul de notare.

## Freeze 2 și audit read-only final

După ultima modificare a aplicației, build, lint și TypeScript au fost executate din nou și au ieșit cu cod 0. Homepage-ul final are SHA-256 `67b9efe70795f95760d11a955e0e80e76727e57ead4769e6db499dcdb467fc5b`. Amprenta întregului set de documente folosită de runnerul Lighthouse este un identificator diferit, documentat în raportul de performanță.

QA a repetat independent 332 verificări fără JavaScript, 166 accesări cu WordPress blocat, 253 combinații responsive, 46 verificări axe, fluxurile din cele trei motoare și crawlul integral. Toate au trecut. Backendul a repetat cinci scenarii cu PHP real și Chromium; UI a verificat fotografiile și fallbackul fără JavaScript. Auditul de securitate a rămas read-only, iar frontend a reverificat metadatele și manifestul. Rezultatele Freeze 1 nu au fost șterse.

După închiderea browserelor funcționale a început cohorta finală de 72 de execuții Lighthouse, pe artefactul înghețat, cu același protocol ca baseline-ul. În această fereastră sunt permise numai redactarea rapoartelor și verificări ușoare; nu se modifică aplicația și nu se execută build/teste grele simultan. Închiderea măsurătorilor și recalcularea independentă se consemnează în raportul final de performanță și raportul QA.

Verificarea SHA a celor 20 de rapoarte anterioare și a celor cinci cataloage protejate a trecut. Modificările necomise existente sunt păstrate în snapshot și patchul inițial. Nu s-au efectuat deployment, push, modificări de hosting/DNS sau trimiteri de email reale.

## Remediere separată a arhivei nepublicate — S2-020

La revizuirea rapoartelor, coordonatorul a găsit corecturi certe în afara exemplelor inițiale ale arhivei. Patru specialiști au recitit toate cele 41 de module inactive fără a le modifica. Coordonatorul a aplicat ulterior 774 de propuneri în 925 de apariții, exclusiv în cele 40 de module cu text. Aplicarea a verificat sintaxa TSX și a păstrat href/src; cazurile de rezumate care nu mai repetă cifrele titlului sunt consemnate. QA verifică separat rezultatul în `evidence/editorial/archive-final-verification.json`.

Fișierele din `src`, `public`, backend și `dist` nu au fost modificate în această rundă. Nu a fost necesar un rebuild: arhivele nu sunt importate de aplicație. Artefactul și protocolul Lighthouse au rămas aceleași; în paralel nu au rulat browsere funcționale, builduri sau suite de regresie. Nu se extinde automat succesul aplicației asupra corecturii arhivei: aceasta are propriile registre și verificări.

Verificarea independentă ulterioară a trecut 41/41 module: 1.355 atribute link/media identice, sintaxă TSX validă și ambele entități fragmentate reparate. Cele 28 de editări care elimină numerale duplicate din descrierile cardurilor păstrează cifrele în titlul corespunzător. Homepage-ul public are în continuare aceeași amprentă SHA-256.

## Controlul comparabilității Lighthouse

Prima cohortă finală a încheiat toate cele 72 de probe și verificarea independentă a medianelor. Procesorul gazdei a avut însă mediana 25,7% și maximul 94,5%, față de mediana 20,1% și maximul 36,4% în baseline. Cele 144 de fișiere brute sunt păstrate în `evidence/performance/final-first/`; [verificarea independentă](evidence/qa/first-final-lighthouse-verification.json) confirmă integritatea, nu elimină diferența de încărcare a gazdei.

Înainte de cunoașterea rezultatelor repetării s-a decis înlocuirea întregii cohorte finale, nu selecția celor mai bune rulări. În noua fereastră nu rulează alte verificări, prelucrări AST, builduri sau scrieri de surse. Condiția de pornire este 60 de secunde de repaus măsurat, cu medie CPU cel mult 10% și fiecare interval de 10 secunde cel mult 15%. Criteriul comparativ este mediana CPU finală cel mult Q3 al baseline-ului și minimum 95% dintre probe sub maximul CPU inițial. Aceste limite privesc comparabilitatea gazdei, nu pragurile de performanță ale website-ului, care rămân neschimbate.

Noua cohortă completă este aleasă înainte de rulare drept finală, indiferent de scoruri. Dacă gazda produce din nou încărcare necomparabilă, rezultatele se păstrează și limita se raportează; nu se fac rerulări selective pentru cosmetizarea scorului. Nu s-au oprit procese ale sistemului sau procese neatribuite proiectului.

## Închiderea auditului

Noua cohortă a încheiat 72/72 probe cu exit 0. QA a verificat independent toate perechile JSON/HTML și a recalculat 36 de seturi de mediane/observații: **PASS pentru integritatea măsurătorilor**, **FAIL pentru comparabilitatea CPU**. După o fereastră inițială validă de repaus de 5,6%, CPU a avut mediana 48,9% și maximul 100%; 48/72 probe depășesc maximul inițial de 36,4%. `os.cpus()` și Windows `GetSystemTimes` au confirmat aceeași saturare. Verificarea proceselor nu susține o acumulare de browsere Lighthouse; nu au fost oprite procese neatribuite.

Toate rezultatele cohortei alese sunt păstrate, inclusiv cele lente. Notele C08–C10 sunt observații ale ferestrei, iar diferența lor și diferența generală sunt N/A. Comparațiile dimensiunilor fișierelor rămân valide. QA a reexaminat fiecare ID A01–A41: 34 PASS local, A15 FAIL pentru pragurile rămase, șase BLOCKED pentru verificări/aprobări externe. Ca statusuri de remediere, acestea înseamnă 30 rezolvate, patru rezolvate prin migrare, una parțială și șase externe.

[Dovada Lighthouse](evidence/qa/final-lighthouse-verification.json) · [Comparabilitate](evidence/performance/environment-comparability.json) · [Note și limite](FINAL_AUDIT_SCORES.md) · [Centralizator](INDEX.md).
