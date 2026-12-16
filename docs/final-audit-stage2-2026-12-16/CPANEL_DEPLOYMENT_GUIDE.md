# Instalare manuală Pro Erudio pe cPanel

Acest ghid descrie instalarea pe o clonă de staging, urmată de lansarea autorizată. În etapa de audit nu s-au modificat hostingul, DNS-ul, căsuțele poștale sau datele școlii.

## Pregătirea artefactelor

Pe stația de build, din rădăcina repository-ului, folosiți Node 22.19 sau mai nou, conform cerinței locale din README, și executați în ordine:

```sh
npm ci
npm run lint
npm run typecheck
npm run build
node scripts/qa-crawl.cjs
```

Arhivați separat **conținutul complet al `dist/`**, inclusiv fișierele ascunse, și **directorul privat `backend/registration/`** din aceeași revizie. Notați commit-ul, eventualele modificări locale aprobate și SHA-256 ale ambelor arhive. Folosiți buildul pentru domeniu la rădăcină (`VITE_BASE_PATH=/`). Directorul `dist-ssr` este un intermediar al generatorului. Instalați numai fișierele publice prerandate și adaptorul PHP în rădăcina documentelor. Staging trebuie să aibă propriul subdomeniu, certificat, bază SQLite, secrete și email de test.

| Locație pe hosting | Conținut | Acces |
|---|---|---|
| Document root din cPanel → Domains, de exemplu `/home/ACCOUNT/public_html` | `dist/.htaccess`, HTML, fotografii, JS, CSS, sitemap/robots, 404/410, `api/registration.php` | Web public, PHP executat |
| `/home/ACCOUNT/private/registration` | `service.php`, `worker.php`, `course-catalog.json` | Numai contul aplicației și cron |
| `/home/ACCOUNT/private/registration-data` | `registrations.sqlite` și jurnal SQLite | Director 0700, fișiere 0600 pe disc local |
| Director privat distinct | backup datat, cheie și configurație per mediu | Acces limitat operatorului autorizat |

Verificați că directoarele private sunt în afara tuturor rădăcinilor web ale contului, inclusiv domenii suplimentare, aliasuri și symlinkuri. Folosiți permisiuni de citire minime pentru cod și drepturi de scriere doar acolo unde serviciul are nevoie. Pe staging activați autentificarea HTTP sau altă restricție de acces per site pentru a evita indexarea publică.

## Server

Pe Apache 2.4 activați handlerul PHP 8.1+ și permiteți `Options`, `Indexes` și `FileInfo` necesare regulilor de distribuție. Verificați `mod_rewrite` pentru 301/410, `mod_dir` pentru documentul index, `mod_headers`, `mod_filter` și `mod_brotli` sau `mod_deflate` pentru compresie. `AllowOverride` și modulele se configurează prin furnizor când contul client nu poate modifica virtual host-ul. Verificați tipurile MIME pentru JS, CSS, WebP, AVIF, JSON, PDF și WOFF2. [Documentația Apache](https://httpd.apache.org/docs/2.4/howto/htaccess.html)

Selectați aceeași versiune PHP pentru domeniu și pentru cron. PHP necesită PDO cu driver `pdo_sqlite`, JSON, filter, hash și PCRE cu Unicode. SQLite trebuie să suporte UPSERT (3.24+). `mail()` și transportul local trebuie să fie disponibile numai pentru worker la activarea livrării. Confirmați spațiul pe disc, permisiunile contului, conexiunea HTTPS și `display_errors=Off`; păstrați jurnalizarea tehnică privată.

```sh
/CALE/PHP -v
/CALE/PHP -r 'echo implode(", ", PDO::getAvailableDrivers()), PHP_EOL; echo (new PDO("sqlite::memory:"))->query("SELECT sqlite_version()")->fetchColumn(), PHP_EOL;'
```

## Configurație privată

Configurați variabilele mediului PHP și ale procesului cron. Un fișier exemplu este disponibil în repository. Nu se încarcă automat și nu se copiază în document root. Dacă furnizorul folosește PHP-FPM, verificați cu acesta transmiterea variabilelor către pool. Setările CLI și cele web pot diferi.

| Variabilă | Valoare sau sursă |
|---|---|
| `REGISTRATION_ORIGIN` | Origine HTTPS exactă, fără slash final, de exemplu domeniul de staging sau `https://www.proerudio.ro` |
| `REGISTRATION_APP_DIR` | Calea absolută a directorului privat cu workerul și catalogul |
| `REGISTRATION_DOCUMENT_ROOT` | Obligatorie pentru cronul CLI. Calea absolută și existentă a rădăcinii publice a domeniului, de exemplu `/home/ACCOUNT/public_html`. Verificați valoarea în cPanel → Domains. |
| `REGISTRATION_DATA_DIR` | Directorul privat existent 0700 pentru SQLite |
| `REGISTRATION_SECRET` | Secret aleatoriu, minimum 32 caractere, generat și stocat privat; păstrați-l pentru reîncercările existente |
| `REGISTRATION_RETENTION_DAYS` | 1–365, după aprobarea operatorului |
| `REGISTRATION_MAIL_FROM`, `REGISTRATION_MAIL_TO` | Adrese configurate privat ulterior, expeditor autentificat și destinatar de serviciu |

Workerul validează calea privată în raport cu `REGISTRATION_DOCUMENT_ROOT`, indiferent din ce director îl pornește cron. Pentru HTTP, serviciul folosește valoarea `DOCUMENT_ROOT` transmisă de server. Confirmați că ambele indică instalarea așteptată. Datele de producție, inclusiv datele din backup, rămân sub controlul operatorului. Nu trimiteți un secret prin formular, analytics sau consolă publică.

## Cron, livrare și monitorizare

În cPanel → Cron Jobs folosiți o cale absolută și planificați la fiecare 5 minute. Un script privat al contului poate încărca variabilele aprobate și porni PHP. `/CALE/PHP` trebuie înlocuită cu binarul confirmat de hosting. [Documentația cPanel pentru cron](https://docs.cpanel.net/cpanel/advanced/cron-jobs/)

```sh
#!/bin/sh
set -eu
umask 077
set -a
. /home/ACCOUNT/private/registration.env
set +a
exec /CALE/PHP /home/ACCOUNT/private/registration/worker.php
```

Recepția HTTP și livrarea emailului sunt două operații distincte. Un job poate preda cel mult 30 de cereri per rulare. Urmăriți codurile de ieșire, ultima execuție, spațiul liber și vârsta celei mai vechi cereri `queued`. Codul 1 indică o problemă operațională; 2 solicită reconciliere manuală a stării unei predări. Verificați jobul și când nu există înscrieri: același proces aplică retenția. Alerta pentru lipsa jobului trebuie să provină din monitorizarea hostingului.

Până la configurarea emailului și aprobarea retenției, păstrați primirea cererilor închisă în mediul public (originea neconfigurată răspunde 503). Pentru verificarea de livrare numai după autorizarea operatorului, folosiți în staging o căsuță dedicată și date fictive. Confirmați SPF/DKIM, tranzacția MTA și primirea în căsuță înainte de activarea producției. Nu vă bazați numai pe faptul că `mail()` a returnat succes.

## Cutover și verificări

1. Salvați snapshoturile private și arhivele versiunii anterioare conform [ghidului de rollback](ROLLBACK_GUIDE.md). Programați fereastra și responsabilul pentru revenire.
2. Verificați A/AAAA, CNAME și certificatul cu autorizația operatorului. Dacă se schimbă DNS, confirmați adresele reale cu furnizorul și păstrați valorile anterioare. Aplicați HTTPS și redirect la hostname-ul canonic acolo unde certificatul îi acoperă pe amândoi. Activați HSTS numai după confirmarea acoperirii HTTPS.
3. Pregătiți un director nou de release. Instalați codul privat compatibil, apoi fișierele publice complete și `.htaccess`. Comutați document root conform capabilităților furnizorului. Păstrați asseturile versionate anterioare pentru sesiunile deja deschise și excludeți din publicare codul sursă, jurnalele, bazele de date și backupurile.
4. Verificați în browser pagina principală, un curs, un articol și ambele formulare. Testați accesul direct și refresh pe o rută. Verificați 301 cu `Location`, 410 pentru arhivele retrase și 404 pentru un URL inexistent, inclusiv corpul răspunsului. Nicio regulă generală nu trebuie să transforme lipsa unei pagini în 200.
5. Examinați headerele cu o cerere GET: HTML/sitemap revalidabile, asset cu hash `immutable`, compresie pe JS/CSS/HTML, API `no-store`, CSP aplicat, `nosniff`, referrer și permissions policy, protecție la framing. Verificați țintele locale și formularele după aplicarea politicilor.
6. Verificați `GET /api/registration.php`: trebuie să răspundă 405 cu `Allow: POST` și JSON. Un răspuns cu sursa PHP impune oprirea publicării și corectarea handlerului. Verificați pe staging că SQLite, dotenv, workerul și jurnalele nu sunt servite public. Testați două cereri identice numai cu date de test. A doua trebuie să returneze confirmarea cererii existente.
7. După publicarea aprobată, verificați domeniul canonic, robots, sitemap cu numai rute active și metadata pe câteva exemple. Operatorul proprietății trimite sitemap-ul în Search Console și urmărește indexarea, redirecționările, erorile 404/5xx și Core Web Vitals reale.
8. GTM/GA4 sunt amânate până la primirea ID-urilor și aprobarea setărilor. Configurați `VITE_GTM_ID` sau `VITE_GA4_ID` **la build**, verificați acordul/refuzul, contactele și confirmările fără date personale pe staging, apoi publicați revizia aprobată. [Configurarea consimțământului și a evenimentelor](../PRIVACY_AND_ANALYTICS.md)

Testul local a folosit PHP CLI și browser Chromium. Directivele Apache, DNS, certificatul, cron și recepția reală în căsuța de email necesită verificări pe staging/hosting.

