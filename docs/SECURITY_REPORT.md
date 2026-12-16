# Verificare de securitate

Verificare locală din 16 decembrie 2026. Agentul de securitate a lucrat read-only; remedierea a fost făcută de autorii modulelor. Nu au fost testate sau modificate serviciile de producție.

## Dependențe și dezvoltare

Auditul inițial a raportat 21 de vulnerabilități cunoscute: una critică, trei high și 17 moderate. Lockfile-ul remediat raportează zero, inclusiv dependențele de dezvoltare. Vite este 6.4.6, React Router 7.18.7 și cross-spawn 7.1.2. Lovable și pachetele neutilizate de validare/query au fost eliminate; Lighthouse rulează separat de dependențele aplicației. `docs/dependency-audit.json` păstrează rezultatul npm. Un audit fără alerte nu constituie o garanție împotriva tuturor vulnerabilităților.

Vite ascultă implicit pe loopback. Expunerea în LAN necesită setarea explicită `DEV_LAN=1`. Fișierele cu secrete, bazele SQLite și directoarele private sunt ignorate de Git. Se recomandă Node 22.19 sau mai nou; mediul local existent folosește 22.12 și poate raporta cerința de engine a unui instrument ESLint.

## Formulare

API-ul PHP acceptă doar JSON POST cu origine exactă, maximum 8 KiB și cheie UUID de idempotency. Catalogul, tipul programului, grupa, contactul și confirmările sunt validate pe server. SQL este parametrizat. Limita pe IP folosește HMAC, iar adresa nu este păstrată în clar. Baza de date și workerul sunt instalate în afara document root. Lipsa configurației produce răspuns 503, fără confirmare falsă.

Tranzacția SQLite serializează rezervarea cheii și înregistrarea. Testele locale au verificat inclusiv două procese PHP concurente și răspunsul pierdut după salvare. Numele/adresa copilului, data nașterii, școala și clasa nu sunt colectate la solicitarea inițială. În loguri nu se scrie payload-ul. Workerul șterge datele personale după acceptarea de transport sau la expirarea retenției. Mailul acceptat de MTA nu demonstrează primirea în inbox.

## Consimțământ și resurse externe

Toate cele 166 de documente HTML au fost scanate: zero resurse operaționale WordPress și zero iframe-uri încărcate inițial. Doar `ConsentEmbed` poate crea iframe-uri, după alegerea utilizatorului. SDK-ul Facebook din vechiul flux de diplome a fost eliminat.

Trackingul are implicit acord refuzat. ID-urile sunt neconfigurate, conform deciziei utilizatorului. Testul independent fără rețea confirmă obiectul real `Arguments` pentru gtag, ordinea default-denied înainte de update și niciun script înainte de acord. Implementarea urmează [formatul public Google Consent Mode](https://developers.google.com/tag-platform/security/guides/consent).

Au trecut trei scenarii independente pentru stocare blocată: un acord nou nesalvat nu activează analytics/marketing; retragerea peste un acord vechi lizibil este păstrată prin sessionStorage; dacă acesta este blocat, history.state păstrează refuzul la reîncărcare. Dacă browserul interzice simultan toate aceste mecanisme, preferința poate fi păstrată numai în memoria filei; persistența după o nouă sesiune nu este garantată.

## Verificări rămase pentru hosting

- PHP cu PDO SQLite, acces privat, secret aleatoriu, origine HTTPS, retenție aprobată și cron monitorizat.
- Expediere prin domeniu autentificat și recepție în căsuța de test; SPF/DKIM și politica DMARC.
- Aplicarea efectivă a headerelor Apache, a compresiei și cache-ului, 301/404/410 reale și accesul interzis la date private.
- Politica de retenție a emailurilor și backupurilor și textele juridice aprobate de operator.

Configurația `.htaccess` pregătește headers și restricții de bază; HSTS se activează după verificarea HTTPS. Nu se declară un test de penetrare complet sau conformitate GDPR certificată.
