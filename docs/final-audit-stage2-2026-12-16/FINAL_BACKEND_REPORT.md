# Backend, formulare și operare cPanel

Audit local din 16 decembrie 2026. Am verificat backendul privat PHP/SQLite, adaptorul HTTP, catalogul comun și formularele React. Am folosit Node 22.12.0, PHP CLI 8.4.28 cu PDO SQLite, Chromium și directoare temporare separate de document root. Traficul testelor de formular a rămas pe loopback. Adresele de probă aparțin domeniului rezervat `example.invalid`.

## Rezultate inițiale

| Verificare | Status | Trecute/executate | Observație |
|---|---|---:|---|
| Integrare PHP real prin HTTP | PASS | 7/7 | Validarea contactului și a cursului, origine, cheie, două procese concurente, replay/conflict, predare simulată cu reîncercare, curs de vară și limită de frecvență. TAP include și un al optulea rezultat pentru containerul suitei. [Jurnal](evidence/backend/baseline-php.tap) |
| Recepție prin UI anual + vară | PASS | 2/2 | Formularul prerandat s-a hidratat, a preselectat cursul și a primit 201 de la PHP. Baza privată conținea exact două cereri. [Jurnal](evidence/backend/browser-baseline.tap) |
| Disponibilitate și răspuns în caz de eroare | PASS | 4/4 | Metodă, tip, corp invalid sau prea mare: 405/415/400/413. Retenția neconfigurată și directorul inexistent produc 503 fără confirmare de primire și fără date personale sau căi private în JSON. Un al patrulea caz pe snapshot verifică respingerea stocării sub rădăcina HTTP atunci când setarea CLI diferă. [Jurnal comparabil complet](evidence/backend/availability-baseline-complete.tap) |
| S2-001 — cron din directorul uzual al contului | FAIL | 0/1 | Workerul interpreta directorul curent drept document root. În configurația cu `public_html` și stocare privată alăturate, a respins datele private și a ieșit cu cod 1. [Reproducere](evidence/backend/cron-baseline.json) · [Test de regresie](evidence/backend/cron-baseline.tap) |
| Snapshot și revenire cu păstrarea înscrierilor ulterioare | PASS | 1/1 | Snapshot consistent, integritate SQLite, reconectare la baza curentă și repetarea cererii noi cu răspuns 200. Două înregistrări păstrate, inclusiv una predată prin transportul simulat. [Jurnal](evidence/backend/rollback-baseline.tap) |
| Pachet public/privat și catalog | PASS | 1/1 | HTML principal, erori 404/410, .htaccess, robots, sitemap și adaptor PHP prezente. Adaptorul este identic cu sursa. Catalogul conține 36 de ID-uri unice; în `dist` nu s-au găsit baze SQLite, .env, worker, serviciu PHP privat, backup sau loguri după tiparele inspectate. [Amprente și inventar](evidence/backend/artifact-baseline.json) |
| Execuție .htaccess sub Apache | BLOCKED | — | Pe această stație nu există Apache instalat, Docker sau distribuție WSL funcțională. Interpretarea serverului PHP local diferă de Apache. [Inventar mediu](evidence/backend/environment.json) |
| Hosting real, DNS, certificat, permisiuni POSIX, cron cPanel și primire email în inbox | BLOCKED | — | Necesită un mediu autorizat. Transportul de producție și durata retenției se configurează de operator. |

### S2-001

**Severitate High**, conform registrului consolidat și auditului independent de securitate. Un worker cPanel pornit din directorul contului putea opri livrarea solicitărilor și curățarea înregistrărilor expirate. HTTP putea continua să persiste cereri. Nu s-au observat cereri reale afectate. Testul reproduce structura directorului contului și pornește workerul CLI într-un proces separat, cu funcția `mail` dezactivată.

**Remediere locală — PASS, 1/1.** Workerul folosește `REGISTRATION_DOCUMENT_ROOT`, iar adaptorul HTTP verifică rădăcina furnizată de server. Testul confirmă că workerul rulează din directorul contului, șterge cererile și limitele expirate, păstrează cererile recente și respinge o bază în interiorul `public_html`. Omiterea rădăcinii la rularea CLI închide serviciul cu eroare. Nu s-au modificat schema sau indexurile. Operatorul trebuie să seteze noua variabilă înainte de activarea workerului. [Jurnal final](evidence/backend/cron-final.tap) · [Test](../../backend/tests/registration-cron.test.cjs)

## Dovezi pe criteriile grilei

| Criteriu | Status local | Trecute/executate | Dovadă și limită |
|---|---|---:|---|
| C13.1 — validare/contract | PASS | 1/1 | Testul HTTP confirmă 422 cu erori pe câmpuri, răspunsul 201 la date corecte și originea exactă. [Jurnal](evidence/backend/final-php.tap) |
| C13.2 — persistență/idempotency | PASS | 1/1 | Două procese PHP cu aceeași cheie au produs 201 și 200, cu un singur rând; modificarea datelor sub acea cheie produce 409. [Jurnal](evidence/backend/final-php.tap) |
| C13.3 — outbox/retry/cron/retention | PASS | 2/2 | Predare simulată cu reîncercare și curățarea payload-ului; cron efectiv din directorul părinte, cu retenție testată. Inițial, 1/2. [Outbox](evidence/backend/final-php.tap) · [Cron](evidence/backend/cron-final.tap) |
| C13.4 — indisponibilitate fără confirmare falsă | PASS | 4/4 | Contracte 405/415/400/413, retenție neconfigurată, director de date inexistent și respingerea stocării în document root real al serverului HTTP, chiar când setarea CLI indică altă cale. [Jurnal](evidence/backend/availability-final.tap) |
| C15.1/C15.2 — flux anual/vară | PASS | 1/1 + 1/1 | Pe snapshot și în al doilea build integrat, fiecare flux a trecut prin eroare client, 422 de la PHP, corectare și 201, cu exact două cereri persistate. [Baseline complet](evidence/backend/browser-baseline-complete.tap) · [Jurnal final](evidence/backend/browser-freeze2.tap) |
| C15.3/C15.4 — retry în browser/conversii | PASS | 3/3 + 3/3 | Testele independente verifică fluxurile controlate anual/vară, timerul, evenimentul local unic cu tipul cererii și absența urmăririi înainte de acord. Configurarea GTM/GA4 reală rămâne amânată. [Raport QA](FINAL_QA_REGRESSION_REPORT.md) · [Dovezi pe criterii](evidence/backend/score-criteria.json) |
| C16.1 — minimizarea datelor | PASS | 2/2 | Formularele anual și vară folosesc același model limitat la adultul de contact și la solicitarea de curs. Confirmarea este specifică răspunsului la cerere. Am revizuit codul și textele ambelor formulare. |
| C16.2 — refuz/retragere/cross-tab/stocare blocată | PASS | 4/4 | Refuzul și retragerea au probă QA. În Chromium, consimțământul s-a sincronizat real între două file, iar după blocarea scrierii în localStorage trackingul a rămas dezactivat inclusiv la reîncărcare. [Probe Chromium](evidence/backend/browser-freeze2.tap) · [Raport QA](FINAL_QA_REGRESSION_REPORT.md) |
| C16.3 — retenție și stocare privată | PASS | 2/2 | Workerul curăță înregistrările vechi și respinge directorul public; după predarea simulată, payload-ul dispare. [Cron](evidence/backend/cron-final.tap) · [Outbox](evidence/backend/final-php.tap) |
| C16.4 — aprobare legală și retenție | BLOCKED | — | Textele istorice, temeiul prelucrării și durata efectivă necesită aprobarea operatorului. |
| C17.1 — pachet și cerințe de hosting | PASS | 1/1 | Au fost verificate ambele distribuții. Buildul final conține adaptorul identic cu sursa și niciun fișier privat detectat. [Inventar final](evidence/backend/artifact-final.json) · [Ghid](CPANEL_DEPLOYMENT_GUIDE.md) |
| C17.2 — execuție Apache | BLOCKED | — | Lipsesc serverul Apache și un mediu Linux local. [Inventar](evidence/backend/environment.json) |
| C17.3 — PHP/SQLite/cron realist | PASS | 1/1 | PHP CLI, PDO SQLite, cont cu directoare alăturate și cron real fără transport extern. [Test](evidence/backend/cron-final.tap) |
| C17.4 — hosting, HTTPS și livrare | BLOCKED | — | Lipsesc accesul autorizat la staging și parametrii reali ai emailului. |
| C18.1 — build/teste reproductibile | PASS | 1/1 | Ghidul include comenzi, separarea artefactelor, prerechizite și verificările pre/post-publicare. [Build final](evidence/build-freeze2.log) · [Verificare TypeScript](evidence/typecheck-freeze2.log) · [Lint](evidence/lint-freeze2.log) |
| C18.2 — contracte/cataloage | PASS | 1/1 | Catalog cu 36 ID-uri unice, utilizat atât la randarea selecției, cât și la validarea server. [Inventar final](evidence/backend/artifact-final.json) |
| C18.3 — backup/rollback | PASS | 1/1 | Snapshot consistent, restaurare în fișier separat și reconcilierea cu cererea nouă. S-au păstrat ambele înregistrări și starea `sent` fără date personale. [Jurnal](evidence/backend/rollback-final.tap) |
| C18.4 — capacitate și monitorizare | PASS | 1/1 | Sunt documentate serializarea scrierilor, cota, lotul cron, semnalele operaționale și reconcilierea predărilor incerte. [Ghid](CPANEL_DEPLOYMENT_GUIDE.md) |

## Contract și protecția solicitărilor

### S2-017 — trimitere nativă înaintea hidratării

În prima versiune integrată, butonul activ din HTML permitea trimiterea nativă a formularului în format URL-encoded. Adaptorul acceptă JSON și întorcea 415. Această situație era posibilă cu JavaScript dezactivat sau în timp ce bundle-ul se încărca. Testul nou verifică separat starea prerandată, păstrarea câmpurilor completate înaintea hidratării și răspunsul real după activarea formularului. [Contractul din primul build](evidence/backend/forms-freeze1.json)

Remedierea păstrează butonul dezactivat până la montare și oferă în `noscript` o legătură directă spre pagina de contact. Cursul ales înaintea hidratării are prioritate asupra selecției din URL, iar datele adultului rămân în câmpurile completate de vizitator.

**Verificare finală — PASS.** HTML-ul ambelor formulare conține butonul inițial dezactivat și linkul către secretariat. În Chromium, am suspendat încărcarea scripturilor, am schimbat cursul și sediul, am completat toate câmpurile și am bifat confirmările. Apăsarea Enter a generat zero POST-uri. După hidratare, toate valorile s-au păstrat și exact o solicitare JSON a primit 201 de la server. Numărul din SQLite a crescut cu o singură înregistrare. [HTML comparat](evidence/backend/forms-freeze2.json) · [Probă browser/HTTP](evidence/backend/browser-freeze2.tap)

Separat, QA a deschis cele două formulare cu JavaScript dezactivat, pe mobil și desktop. În toate cele patru cazuri, linkul către secretariat era vizibil și butonul de trimitere era dezactivat. [Matricea QA cu JavaScript dezactivat](evidence/qa/final-no-js.json)

### Cereri HTTP, persistență și livrare

- `POST /api/registration.php` cere JSON, origine exactă și antet `Idempotency-Key` cu UUID v4. Cheia provine din browser și este reutilizată la reîncercarea acelorași date din sesiunea curentă a formularului. Limita corpului este 8 KiB.
- `201` confirmă inserarea. `200` confirmă repetarea unei cereri deja acceptate cu aceleași valori normalizate. `409` indică date diferite la aceeași cheie. `422` poate conține erori asociate câmpurilor. `429` include `Retry-After`. Lipsa configurației sau indisponibilitatea bazei produce `503`; UI păstrează posibilitatea de reîncercare.
- SQLite serializează rezervarea cheii, actualizarea cotei și inserarea în coada privată într-o tranzacție `BEGIN IMMEDIATE`. Coloana cheii este unică. Identificatorul pentru limitarea clientului și amprenta conținutului folosesc HMAC cu secretul serverului. Separarea este efectuată pe contul local/permisiuni de fișiere. Catalogul distribuie doar etichete și identificatori publici.
- Se colectează numele adultului, datele sale de contact și preferințele de curs. Formularul nu solicită numele, adresa sau data nașterii copilului. Textul confirmă contactul pentru solicitarea curentă. Marketingul și activarea analytics au flux separat. Mesajele tehnice din catch-urile aplicației nu conțin contactul sau textul cererii.
- Workerul revendică o înregistrare înainte de predare. O predare confirmată marchează `sent` și golește payload-ul. Un refuz explicit permite o nouă încercare după minimum 10 minute, până la cinci încercări. Întreruperea în timpul predării lasă `sending` pentru reconciliere manuală. Codul 2 al cronului semnalează `failed` sau `sending`. Retenția elimină înregistrările vechi la rularea cronului.
- Folosiți disc local și o singură bază per mediu. Driverul SQLite serializează scrierile. Limita este 10 încercări/oră/client la completarea validării de bază. O rețea NAT poate partaja aceeași cotă. Workerul procesează maximum 30 de cereri per execuție. Monitorizați `503`, blocările de scriere, vechimea cozii, spațiul liber și stările de reconciliere înaintea oricărei scalări.

## Reproducerea verificărilor

Comenzile pornesc din rădăcina repository-ului. Instalați dependențele cu lockfile-ul și construiți `dist` pentru testul de browser. Setați `PHP_BINARY` către PHP CLI sau puneți-l în PATH. Pe Windows se poate seta `PHP_EXTENSION_DIR` către directorul extensiilor distribuției. Scenariile creează și elimină date fictive în directoare temporare private.

```sh
node --test backend/tests/registration.test.mjs
node --test docs/final-audit-stage2-2026-12-16/evidence/backend/availability.test.cjs
node --test docs/final-audit-stage2-2026-12-16/evidence/backend/browser-php.cjs
node --test docs/final-audit-stage2-2026-12-16/evidence/backend/cron.test.cjs
node --test docs/final-audit-stage2-2026-12-16/evidence/backend/rollback.test.cjs
node docs/final-audit-stage2-2026-12-16/evidence/backend/inspect-artifact.cjs
node docs/final-audit-stage2-2026-12-16/evidence/backend/inspect-forms.cjs
```

Setați `REGISTRATION_QA_HYDRATION=1` pentru proba suplimentară de tastare înainte de hidratare și `REGISTRATION_QA_RELEASE` pentru a selecta un snapshot în locul checkoutului curent. Suita pornește serverul PHP cu document root și serviciul privat din același release.

[Instalare pe cPanel](CPANEL_DEPLOYMENT_GUIDE.md) · [Revenire și recuperare](ROLLBACK_GUIDE.md)

