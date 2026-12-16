# Metodologie fixată pentru etapa 2

Metodologia este definită înainte de acordarea notelor etapei 2. Nu se modifică ponderile după aflarea rezultatelor. Brief-ul original enumeră 17 categorii, dar nu stabilește ponderi și nu conține note efectiv acordate. Rapoartele anterioare conțin măsurători Lighthouse și comparații descriptive, nu un scorecard numeric reproductibil. Scorurile originale și scorul general comparabil cu o metodologie originală absentă sunt **N/A**. Valorile Lighthouse istorice rămân măsurători distincte.

## Calcul

Cele 20 de categorii solicitate au ponderi egale de 5% în scorul extins; utilizatorul nu a stabilit priorități relative. Fiecare categorie are patru criterii egale de 25%. Sunt criterii operaționale, nu note estetice acordate după impresie. Pentru verificările pe seturi de rute, dispozitive sau teste, valoarea criteriului este proporția verificărilor trecute din cele executate; pentru un control indivizibil este 1 sau 0. Un criteriu parțial trecut are status FAIL și păstrează proporția în calcul.

Statusuri de dovezi: PASS, FAIL, BLOCKED, NOT RUN. BLOCKED/NOT RUN nu sunt PASS. Nota implementării locale este 100 × suma ponderată a proporțiilor verificate / ponderea verificată. Dacă nu există dovezi executate, nota este N/A. Acoperirea este ponderea verificată din ponderea totală. Nota pe scara 0–10 este nota 0–100 împărțită la zece. Diferența se calculează numai între scoruri obținute cu aceleași criterii, ponderi și acoperire; altfel se marchează N/A și se explică.

Scorul conservator de pregătire pentru producție este suma ponderată a rezultatelor confirmate din toate criteriile, fără redistribuirea ponderii BLOCKED/NOT RUN. Astfel, verificările externe lipsă nu sunt transformate în succes. Acest scor nu constituie autorizare de lansare. Un Critical nerezolvat blochează READY FOR PRODUCTION indiferent de medie. Lipsa verificării găzduirii, emailului real sau aprobării juridice este afișată explicit.

Scorurile implementării, acoperirii și pregătirii pentru producție sunt raportate separat. Sunt scoruri ale acestei grile limitate, nu probabilități de securitate sau certificări WCAG/GDPR. Încredere: ridicată pentru verificări automate exhaustive/repetate și funcții locale testate; medie pentru eșantioane vizuale/editoriale documentate; scăzută pentru acoperire redusă. Nu se atribuie note din impresii fără o fișă de verificare.

## Criterii stabile

| Categorie (pondere 5%) | Criteriu 1 | Criteriu 2 | Criteriu 3 | Criteriu 4 |
|---|---|---|---|---|
| C01 Design vizual și branding | Identitate/logo autentice în familiile inspectate | Tipografie și ierarhie consecvente în fișele vizuale | Imagini proporționate și lizibilitate text peste imagini | Spațieri/aliniere fără defecte confirmate în eșantion |
| C02 UI/UX | Navigație desktop/mobil și înapoi/înainte | CTA/context de curs și acces la contact | Stări de încărcare, eroare, retry și confirmare | Galerii/dialoguri și păstrarea contextului/focusului |
| C03 Responsive | Fără overflow la matricea cerută | Fără suprapuneri sau texte tăiate în eșantion | Meniu, formulare și CTA utilizabile la toate lățimile | Imagini/carduri proporționate pe desktop și mobil |
| C04 Accesibilitate | Axe: proporția paginilor verificate fără încălcări | Tastatură, focus și skip navigation | Nume accesibile, formulare/erori și dialoguri | Structură semantică, headings, limbă și alternative media |
| C05 SEO tehnic | Canonical, indexabilitate, sitemap și robots corecte pe rute | Unicitate/prezență titluri și descrieri | Linkuri interne, pagini orfane, aliasuri și documente 404/410 locale | HTML fără JS și metadata/JSON-LD corecte după navigare |
| C06 SEO on-page | Titluri relevante, neîntrerupte și fără duplicate accidentale | Descrieri editoriale complete fără marcaje de trunchiere | Headinguri semantice relevante pe conținut vizibil | Alt și linking contextual verificate |
| C07 Calitatea conținutului | Proporția paginilor revizuite fără erori certe rămase | Gramatică/diacritice/punctuație în corpusul revizuit | Terminologie/nomenclatură și texte UI consecvente | Fapte comerciale/istorice păstrate și incertitudini inventariate |
| C08 Performanță mobile | Proporția medianelor Performance ≥90 | Proporția medianelor LCP ≤2,5 s | Proporția medianelor CLS ≤0,1 | Proporția medianelor TBT ≤200 ms |
| C09 Performanță desktop | Proporția medianelor Performance ≥95 | Proporția medianelor LCP ≤2,5 s | Proporția medianelor CLS ≤0,1 | Proporția medianelor TBT ≤200 ms |
| C10 Core Web Vitals | LCP de laborator, marcat explicit proxy local | CLS de laborator, marcat explicit proxy local | INP din date field suficiente | LCP/CLS field și populație/timp de colectare documentate |
| C11 Calitatea codului frontend | TypeScript strict fără erori | ESLint fără erori/avertismente nejustificate | Lipsa erorilor JS/hidratare în matrice | Defecte certe de stare/date/componente rezolvate și retestate |
| C12 Arhitectura aplicației | SSG și hidratare reutilizează HTML corect | Rutare/code splitting și recuperare lazy funcționale | Date explicite și contracte între frontend/backend | Build reproductibil fără sisteme externe necesare |
| C13 Calitatea backendului | Validare și contract API cu teste reale locale | Persistență privată/idempotency/concurență | Outbox, retry, retenție și cron din cwd realist | Cazuri de eroare fără pierdere/confirmare falsă |
| C14 Securitate | Audit de dependențe fără alerte confirmate rămase | API: injection/origine/limite/idempotency | Secrete, directoare private și loguri protejate local | Headers/redirecturi/consimțământ fără defecte confirmate în control local |
| C15 Formulare și conversii | Flux anual valid/invalid cu API real local | Flux vară valid/invalid cu API real local | Timeout/retry/double submit/context și erori | Conversii locale unice fără PII și fără tracking înainte de acord |
| C16 Confidențialitate și date | Minimizare a datelor și separarea marketingului | Refuz/retragere/cross-tab/stocare blocată | Retenție/outbox/private storage testate local | Documente/bază legală/retention policy aprobate de operator |
| C17 Compatibilitate cPanel | Artefact complet PHP/SSG/asseturi și cerințe documentate | Apache local echivalent: redirecturi/404/410/MIME/headers | PHP SQLite/cron în configurație locală realistă | Hosting real, HTTPS și livrare inbox verificate |
| C18 Mentenabilitate și scalabilitate | Instalare/build/teste reproductibile documentate | Contracte/cataloage și module fără parsare fragilă | Backup/rollback cu cereri noi păstrate și test local | Limitele SQLite/cron, monitorizare și proceduri operaționale documentate |
| C19 Independență WordPress | Zero dependențe runtime/API/formulare | Zero dependențe obligatorii build/dezvoltare | Toate rutele funcționează cu infrastructura WP blocată | Resurse locale și referințe istorice clasificate exhaustiv |
| C20 Pregătire pentru producție | Build și regresie locală finală trecute | Instalare/backup/rollback în mediu local echivalent | Hosting/HTTPS/headers/cache/email real validate | Aprobări comerciale/juridice și tracking de producție configurate/verificate |

## Comparația cu cele 17 categorii inițiale

Categoriile originale se păstrează în tabelul final: UI/UX Design, Responsive Design, Branding, SEO tehnic, On-Page SEO, Local SEO, Marketing/CRO, Calitatea conținutului, Frontend Code Quality, Backend Code Quality, Security, GDPR/Tracking, Performance, Accessibility, Functional QA, Scalability, Maintainability. Nu se inventează ponderi istorice și nu se calculează retrospectiv un scor comparabil. Tabelul indică N/A pentru notele inexistente și arată corespondentul din grila extinsă; Local SEO și Functional QA au dovezi separate, fără a pretinde metodologie istorică identică.

## Protocol de măsurare

Înainte/după folosesc același runner, versiune Lighthouse/browser, profil mobil/desktop oficial, gzip local, throttling și rute. Paginile principale au minimum trei rulări la rece și mediana fiecărei metrici. Familiile suplimentare se identifică explicit, cu numărul de rulări. Rapoartele JSON/HTML complete sunt păstrate, inclusiv eșecuri. Testele funcționale nu rulează simultan cu măsurătorile Lighthouse. INP nu este substituit cu TBT. Resursele raw și gzip folosesc aceeași metodă de compresie înainte/după.
