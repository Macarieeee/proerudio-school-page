# Checklist de lansare pentru cPanel

Domeniul țintă este `https://www.proerudio.ro`. Etapa 2 s-a executat local, fără modificări de DNS, cPanel, certificate sau căsuțe poștale. Lista de mai jos este pentru operatorul care are acces la staging și la hosting. Documentați pentru fiecare verificare data, persoana responsabilă și dovada fără date personale. Utilizați PASS, FAIL, BLOCKED sau NOT RUN.

## Pachetul și revenirea

- [ ] **Coordonator tehnic.** Identifică exact revizia și amprentele release-ului. Confirmă că testele finale de build, tipuri, lint, pagini și formulare corespund acelorași fișiere. Consultă [raportul QA](FINAL_QA_REGRESSION_REPORT.md).
- [ ] **Administrator hosting.** Verifică document root în cPanel → Domains. Pregătește separat o clonă de staging cu acces restrâns, alte secrete și o bază proprie. Păstrează în afara tuturor rădăcinilor web configurația, baza și jurnalele.
- [ ] **Administrator hosting.** Salvează release-ul anterior, codul privat, catalogul, configurația cron și setările existente de DNS/SSL. Creează un snapshot SQLite consistent. Verifică integritatea, stările cererilor și procedura de păstrare a înscrierilor ulterioare snapshotului. [Rollback](ROLLBACK_GUIDE.md)
- [ ] **Administrator hosting.** Instalează în rădăcina publică întregul `dist/`, inclusiv `.htaccess`. Instalează separat `backend/registration/`. Păstrează asseturile cu hash ale release-ului anterior pentru sesiunile deja deschise.

## Apache, PHP și date private

- [ ] **Administrator hosting.** Verifică Apache 2.4, `mod_rewrite`, `mod_dir`, `mod_headers`, `mod_filter` și Brotli sau Deflate. Confirmă categoriile AllowOverride folosite de `.htaccess`, inclusiv Options, FileInfo și Indexes. Verifică MIME pentru JS, CSS, imagini, fonturi, JSON și PDF. [Instrucțiuni cPanel](CPANEL_DEPLOYMENT_GUIDE.md)
- [ ] **Administrator hosting.** Verifică PHP 8.1+ pentru domeniu și CLI, PDO cu `pdo_sqlite`, JSON, filter, hash și PCRE cu Unicode. SQLite are nevoie de UPSERT (versiunea 3.24 sau mai nouă). Verifică handlerul PHP și `display_errors=Off`; adaptorul trebuie executat ca PHP.
- [ ] **Administrator hosting.** Setează `REGISTRATION_APP_DIR`, directorul privat existent `REGISTRATION_DATA_DIR`, originea HTTPS exactă `REGISTRATION_ORIGIN` și secretul privat `REGISTRATION_SECRET` de minimum 32 caractere. Setează pentru cron `REGISTRATION_DOCUMENT_ROOT` la rădăcina publică reală a domeniului. Verifică 0700 pentru directorul bazei, 0600 pentru fișiere și accesul privat pe disc local.
- [ ] **Administrator hosting.** Testează pe staging că baza SQLite, jurnalele, configurația, arhivele și workerul nu sunt servite prin web. Păstrează accesul la copiile de siguranță doar pentru persoanele autorizate.
- [ ] **Operator Pro Erudio.** Aprobă textele juridice pentru noul flux, temeiul utilizării datelor, durata de retenție a solicitărilor și politica pentru coada de email, căsuța de serviciu și backupuri. Abia apoi setează `REGISTRATION_RETENTION_DAYS` la valoarea aprobată. [Raport backend](FINAL_BACKEND_REPORT.md)

## Probe pe staging

- [ ] **QA și administrator.** Verifică GET pe pagina principală, un curs anual, curs de vară, articol, Contact și cele două formulare. Testează încărcarea directă, refresh și navigarea înapoi/înainte, pe mobil și desktop. Verifică limba, titlul, descrierea, canonical, sitemap și robots.
- [ ] **QA și administrator.** Verifică răspunsul real Apache pentru un alias 301 cu `Location`, o arhivă retrasă 410 și un URL inexistent 404. Confirmă corpul potrivit fiecărui status. Verifică HTML revalidabil, asseturi cu hash cache-uite pe termen lung, compresie și `Cache-Control: no-store` la API.
- [ ] **QA și administrator.** Verifică CSP, politica de referrer, restricțiile de acces la cameră/microfon/geolocație, `nosniff` și protecția împotriva încadrării. Testează formularul, navigarea, imaginile și media opționale sub aceste politici.
- [ ] **QA și administrator.** Pe staging, cu date fictive, verifică ambele formulare: erori pe câmpuri, confirmare numai după persistență, reluare fără duplicare și contact de rezervă. Verifică răspunsul 405/Allow: POST pentru GET pe API și imposibilitatea expunerii codului PHP.
- [ ] **Administrator hosting.** Configurează cronul cu binarul PHP selectat și mediul privat. Verifică ultima execuție, retenția pe date fictive, coada, blocările, spațiul pe disc, vechimea celei mai vechi cereri și codurile de ieșire. Un cod 2 necesită reconcilierea unei predări incerte/eșuate.
- [ ] **Operator de email.** Transportul este amânat. După furnizarea și aprobarea expeditorului/destinatarului setează `REGISTRATION_MAIL_FROM` și `REGISTRATION_MAIL_TO`, verifică transportul MTA și autentificarea domeniului. Numai cu autorizare, trimite din staging o cerere fictivă către o căsuță dedicată și confirmă primirea. Până atunci, păstrează API-ul public în starea de indisponibilitate prin configurație, conform [ghidului](CPANEL_DEPLOYMENT_GUIDE.md).

## Domeniu, publicare și urmărire

- [ ] **QA și responsabil performanță.** Repetă cohorta pe o gazdă izolată sau pe staging, fără procesări externe concurente. Raportul local final are 72 de probe valide, dar comparabilitatea CPU este FAIL; A15 rămâne parțial. Confirmă pragurile LCP/TBT și decide optimizările suplimentare pe măsurători neafectate de această încărcare.

- [ ] **Proprietar domeniu.** Confirmă destinația DNS și un certificat valid pentru hosturile utilizate. Verifică HTTPS, redirectul canonic și reînnoirea certificatului. Aplică HSTS numai după verificarea acoperirii HTTPS. Schimbarea DNS se face numai dacă este necesară pentru lansarea autorizată.
- [ ] **Operator Pro Erudio.** Confirmă informațiile comerciale active, locurile, perioadele și tarifele marcate pentru validare. Păstrează arhivele istorice clar identificabile.
- [ ] **Responsabil marketing.** GTM/GA4 rămân dezactivate până la primirea ID-urilor și aprobarea configurației. Când se activează, configurează ID-urile la build și verifică pe staging refuzul, retragerea, acordul și evenimentele fără date personale. Acest pas privește activarea trackingului; un site poate funcționa cu măsurarea dezactivată.
- [ ] **Operator și administrator.** Autorizează comutarea numai după verificările de hosting și serviciile necesare fluxului public. Înregistrează release-ul activ și posibilitatea de revenire. Repetă testele de smoke după publicare și monitorizează 404/410, erorile 5xx și coada de solicitări.
- [ ] **Proprietar SEO.** În proprietatea Search Console autorizată verifică domeniul, transmite sitemap-ul și urmărește indexarea, redirecturile și datele Core Web Vitals din teren, când există volum suficient. [Raport SEO](FINAL_SEO_REPORT.md)

În acest audit, execuția reală pe Apache/cPanel, accesul HTTPS al noului release și livrarea în inbox sunt **BLOCKED**. Configurația trackingului este **BLOCKED** până la furnizarea parametrilor. Probele locale simulate și inventarul artefactelor sunt în [raportul backend](FINAL_BACKEND_REPORT.md).
