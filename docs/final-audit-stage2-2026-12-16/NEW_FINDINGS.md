# Registrul constatărilor noi — etapa 2

Acest registru păstrează descoperirea, remedierea și verificarea separată. Starea de implementare nu reprezintă un rezultat PASS; verdictul este acordat numai după verificarea artefactului final.

| ID | Severitate | Constatare și dovadă inițială | Remediere / verificare |
|---|---|---|---|
| S2-001 | High | Workerul CLI folosea CWD ca document root; cron pornit din home respingea baza privată și împiedica outbox/retenția. `evidence/backend/cron-baseline.tap` | Rădăcină CLI explicită `REGISTRATION_DOCUMENT_ROOT`, HTTP păstrează rădăcina serverului. Test cron, retenție și respingere public/private; audit independent de securitate: patru verificări read-only PASS. |
| S2-002 | Low | Nouă pagini păstrau atribute decorative CF7, zece trimiteau vizitatorul la formularul „original”. Nu erau endpointuri funcționale WP. | Curățare editorială și semantică, verificare exhaustivă a surselor și buildului final. |
| S2-003 | Medium | 96/166 descrieri cu trunchiere, fallback sau text insuficient. | Catalog explicit cu 166 descrieri complete, fără modificarea rutelor; verificare generator și crawl. |
| S2-004 | Medium | 11 headings goale, cinci headings doar cu fotografie, cinci tabele folosite pentru liste de date, în 15 rute. | Curățare semantică păstrând fotografiile și toate datele; verificare HTML și axe. |
| S2-005 | Medium | Bannerul de consimțământ acoperea focusul la 360×720: 16 elemente pe home, 23 pe Contact, 20 pe formularul anual. WhatsApp preceda skip-link în DOM. | Spațiu calculat după banner, reveal la focus, WhatsApp după conținut și ascuns înainte de alegere; verificare independentă tastatură. |
| S2-006 | Low | `/410.html` prerandat ca arhivă se hidrata ca 404. | Clasificare comună a rutei; test direct cu și fără JavaScript. |
| S2-007 | Medium | Cambridge Day avea Markdown literal, câmpuri DE COMPLETAT, coadă `type=3)`, fotografie de dans/Crăciun și întoarcere spre articole. | Text curat, contact pentru programul neconfirmat, imagine educațională relevantă și întoarcere spre evenimente. Fără inventarea unei date. |
| S2-008 | Medium | Erori certe de gramatică/diacritice, introduceri duplicate, cuvinte lipite la limite JSX și fragmente de carduri tăiate. | Lectură manuală a 166 rute și 41 module arhivate, corecturi cu ledger exact; incertitudinile comerciale/factuale inventariate separat. |
| S2-009 | Medium | Catalogul de metadate de aproximativ 76 KB era importat pe calea critică, deși HTML SSG avea metadatele. | Import lazy pentru navigare, păstrarea metadatelor SSR și protecție la curse între navigări. |
| S2-010 | Medium | Text alb imprimat în fotografia hero a cursurilor 4–11 ani se suprapunea vizual peste titlul alb pe mobil. | Contrast local îmbunătățit prin overlay mobil; verificare vizuală before/after. |
| S2-011 | Medium | Profilul Miguel conținea o copie a paginii generale a școlii și fotografia echipei. | Biografia autentică recuperată din sursa locală ID10828 și portretul autentic descărcat ca resursă locală. Nu s-au inventat calificări sau experiență. |
| S2-012 | Medium | Fotografia LCP de Contact era lazy; alte hero-uri fără prioritate și carduri CSS încărcate prematur. Baseline mobil: 8/9 mediane LCP peste 2,5 s. | Imagini responsive, dimensiuni rezervate, preload hero și lazy pentru carduri; rezultatul se stabilește prin protocolul Lighthouse before/after neschimbat. |
| S2-013 | Medium | Calendarul 2026–2027: CLS mobil 0,1331 în proba suplimentară baseline, cu afiș fără dimensiuni. | Remediere separată după Freeze 1: dimensiunile reale 1115×628, apoi repetarea măsurătorii. |
| S2-014 | Medium | Regresie editorială detectată independent: transformarea diacriticelor a atins trei atribute href din cursul de inteligență emoțională și a produs URL-uri inexistente. | Restaurarea rutelor ASCII exacte; restrângerea instrumentului editorial la text, apoi crawl exhaustiv. Eșecul Freeze 1 este păstrat. |
| S2-015 | Low | Profilul Corina a rămas fără intrare contextuală după eliminarea copiei greșite din profilul Miguel. | Legătură în lista profilurilor arhivate ale echipei; fără a afirma un rol profesional actual. |
| S2-016 | Low | Fotografia contextuală Cambridge Day repetată în două containere introductive ascunse; testul de structură existent a detectat duplicarea. | Eliminarea copiei introductive redundante, păstrând fotografia hero și conținutul evenimentului. |
| S2-017 | Medium | Cele două formulare permit submit nativ înaintea hidratării / fără JS, dar API-ul acceptă JSON: HTTP 415. | Dezactivare până la montare și alternativă de contact fără JavaScript; verificare reală PHP și test no-JS separat. |
| S2-018 | Medium | WebKit sare peste linkul skip la primul Tab în configurația implicită; controlul HTML minimal reproduce problema fără tabindex. | `tabIndex={0}` explicit, fără valori pozitive; verificare în Chromium, Firefox și WebKit. |
| S2-019 | Low | Headerul SSR pornește cu fallback 88px și își stabilește dimensiunea reală după hidratare, producând CLS repetat de aproximativ 0,044 mobil. | Măsurarea geometriei și pregătirea unui fallback CSS potrivit layoutului; validarea vizuală și Lighthouse rămân obligatorii. |
| S2-020 | Low | Verificarea finală a arhivei nepublicate a găsit entități HTML fragmentate și corecturi de limbă dincolo de exemplele consemnate în primul ledger. Absența exemplelor greșite nu demonstra lipsa tuturor erorilor certe. | A doua lectură a tuturor celor 41 de module, împărțită în patru loturi, cu corecturi exacte. Fază separată pentru arhivă: `dist`, `src`, `public` și backendul măsurat rămân înghețate. Dovezi în `evidence/editorial/archive-final-*-review.json`; verificarea ulterioară se consemnează separat. |

Incertitudinile comerciale, istorice și juridice sunt păstrate în ledger-ele editoriale. Ele nu devin erori certe remediabile prin inventarea de informații. Verificarea producției, livrarea emailului real și datele Core Web Vitals din teren rămân distincte de testele locale.

<!-- final-closure:start -->

## Închiderea verificării finale

Statusurile de mai jos privesc probele, nu aprobarea lansării.

| ID | Status | Dovadă / limită |
|---|---|---|
| S2-001 | PASS | Cron PHP local și repetare independentă QA; raportul backend. |
| S2-002 | PASS | Zero markeri WP/CF7 în artefactul final; audit independent de securitate. |
| S2-003 | PASS | 166 descrieri editoriale complete; static-final.json. |
| S2-004 | PASS | 166 rute statice și 332 verificări fără JavaScript; zero headinguri goale/salturi vizibile. |
| S2-005 | PASS | Focus și skip verificate în cele trei motoare; limita cardurilor înalte la 320×568 este documentată. |
| S2-006 | PASS | Acces direct 410 și hidratare, toate cele trei motoare. |
| S2-007 | PASS | Cambridge Day verificat vizual și în fluxurile finale; data evenimentului nu este inventată. |
| S2-008 | PASS | 166 pagini active și arhive revizuite; registrul inițial completat ulterior de S2-020. |
| S2-009 | PASS | Catalog SEO separat de entry, metadata SPA și navigare rapidă în trei motoare. |
| S2-010 | PASS | Contrast hero și CTA verificate în capturi și axe. |
| S2-011 | PASS | Biografie și portret autentice locale, inventar SEO și media. |
| S2-012 | FAIL | Implementarea media este verificată, dar pragurile de performanță nu trec pe întreaga cohortă; A15 rămâne parțial. |
| S2-013 | PASS | Afiș cu dimensiuni; probele calendarului din cohorta finală. |
| S2-014 | PASS | Crawl final fără linkuri defecte; transformatorul exclude atributele tehnice. |
| S2-015 | PASS | Zero pagini orfane; intrarea spre Corina confirmată. |
| S2-016 | PASS | 9/9 Node și verificarea imaginii Cambridge Day. |
| S2-017 | PASS | 5 scenarii PHP/browser și 4 verificări no-JS ale formularelor. |
| S2-018 | PASS | Primul Tab real și Enter funcționează în Chromium, Firefox și WebKit. |
| S2-019 | PASS | Fallback header verificat fără JavaScript; CLS final raportat separat. |
| S2-020 | PASS | 41 module recitite, 774 propuneri aplicate, verificare independentă a arhivei; artefact public neschimbat. |

[QA final](FINAL_QA_REGRESSION_REPORT.md) · [Performanță](FINAL_PERFORMANCE_REPORT.md) · [Arhivă independentă](evidence/editorial/archive-final-verification.json)
<!-- final-closure:end -->
