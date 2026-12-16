# Înscrieri și livrarea solicitărilor

Formularele anual și de vară trimit o solicitare inițială către secretariat. Confirmarea din interfață înseamnă că înregistrarea a fost salvată. Secretariatul stabilește grupa, disponibilitatea și înscrierea contractuală ulterior.

## Instalare pe cPanel / Apache

1. Activați PHP 8.1+ cu PDO SQLite pentru domeniu și CLI. Publicați conținutul build-ului în document root, inclusiv `api/registration.php`. Copiați separat `backend/registration/` într-un director privat, de exemplu `/home/ACCOUNT/private/registration`. Încărcați catalogul și aplicația din aceeași versiune.
2. Creați un director privat de date pe discul local, accesibil numai contului PHP și cron (permisiuni 0700, fișiere 0600). Nu îl partajați între servere și nu îl publicați prin alias, symlink sau alt domeniu. PHP creează tabelele locale la prima cerere.
3. Configurați în mediul PHP și al jobului cron variabilele din `.env.example`. Acest fișier este un exemplu de nume și nu este citit automat. Originea trebuie să coincidă exact cu originea HTTPS a formularului. Generați o cheie aleatorie cu `php -r "echo bin2hex(random_bytes(32));"` și păstrați-o privat. O schimbare a cheii invalidează posibilitatea de verificare a cererilor în fereastra de reîncercare.
4. Școala stabilește perioada de păstrare (`REGISTRATION_RETENTION_DAYS`, între 1 și 365). Configurați adresa de expediere de pe domeniul autentificat și căsuța de serviciu a secretariatului, SPF/DKIM și transportul local de email în cPanel. Nicio adresă furnizată de vizitator nu este utilizată în antetele mailului.
5. Programați la fiecare 5 minute `/cale/absoluta/php /home/ACCOUNT/private/registration/worker.php`. Cron trebuie să primească aceleași setări private. Monitorizați execuțiile lipsă, codurile de ieșire nenule și vechimea celei mai vechi cereri în așteptare. Nu activați formularele pe site până când instalarea cron, monitorizarea, ștergerea și livrarea către o căsuță controlată au fost verificate pe hosting.
6. Verificați în staging atât o cerere anuală cât și una de vară cu date fictive, apoi verificați primirea mailurilor în căsuța de test. Testele automate nu trimit e-mailuri reale. Un rezultat pozitiv al funcției PHP mail confirmă acceptarea de către transport, nu recepția în inbox.
7. GitHub Pages și serverul static Vite nu execută PHP. Pentru test manual local, după build folosiți `php -S 127.0.0.1:8081 -t dist`, cu `REGISTRATION_ORIGIN=http://127.0.0.1:8081`, căi absolute private și o bază temporară. Nu porniți workerul de producție în acest test.

## Date și autorizare

| Câmp | Utilizare inițială |
|---|---|
| Curs, tip, grupă/variantă | Identificarea cererii, selecție modificabilă din catalog |
| Sediu și orar preferat, disponibilitate opțională | Potrivirea cu o grupă la confirmarea telefonică |
| Numele adultului, telefon, e-mail | Contact direct cu solicitantul |
| Confirmări și momentul înregistrării | Contact în legătură cu cererea și confirmarea citirii regulamentului |

Data nașterii copilului, numele copilului, școala, clasa, strada și informația de marketing din formularele istorice nu mai sunt solicitate la acest prim contact. Operatorul trebuie să confirme separat cerințele contractuale, informarea juridică și durata de retenție a emailurilor, copiilor de siguranță și datelor secretariatului. Declarația originală poate fi consultată separat. Confirmarea contactului pentru o solicitare nu generează o subscriere la marketing.

## API și procesare

POST JSON la `api/registration.php`, cu antet `Idempotency-Key` UUID v4 și origine identică cu cea configurată. Serverul validează tipul programului, apartenența cursului și grupei la program, sediul, datele de contact și confirmările. Catalogul comun se află în `backend/registration/course-catalog.json`. Pentru preselectare folosiți `?course=ID&group=ID#inscriere` sau `#vara`; ID-urile sunt independente de etichetele traduse. Detaliile cursurilor reprezintă opțiuni pentru o solicitare și nu garantează disponibilitatea locurilor.

Corpul este limitat la 8 KiB. Serverul nu acceptă cereri de la alte origini. Sunt folosite un câmp antispam, limită de zece încercări pe oră per adresă de client pseudonimizată cu HMAC, SQL parametrizat și un fișier SQLite privat. Se utilizează adresa de pe conexiune, fără a avea încredere în anteturi trimise de client. Dacă există reverse proxy, configurați la nivel Apache IP-ul real de la proxy-uri de încredere. Aplicarea limitelor la marginea rețelei rămâne utilă pentru trafic distribuit.

Confirmarea HTTP 201 urmează tranzacției persistente. O reîncercare identică primește 200, iar reutilizarea cheii cu alte date primește 409. Datele invalide primesc 422 cu erori asociate câmpurilor. În interfață, focusul se mută pe primul câmp invalid. În timpul trimiterii este permisă o singură cerere. După timeout, repetarea datelor neschimbate în același formular păstrează cheia. Reîncărcarea paginii începe un formular nou. Nu sunt scrise date personale în localStorage ori în logurile aplicației.

Workerul rezervă o solicitare în tranzacție, o trimite la transport și șterge datele personale din outbox după acceptarea de către transport. Un refuz explicit este reîncercat după cel puțin zece minute, de maximum cinci ori. Dacă procesul se oprește în timpul predării, starea `sending` păstrează rezultatul incert pentru reconciliere. Comparați identificatorul cererii cu jurnalul MTA și căsuța secretariatului înainte de orice reluare manuală. Starea `failed` sau `sending` produce codul 2 la finalul workerului. Accesul operatorului se face în contul privat de hosting. Endpointul public nu returnează date despre cereri existente. Workerul șterge la fiecare rulare cererile expirate în perioada configurată și limitele de trafic expirate. Verificați cron și spațiul pe disc ca operațiuni recurente.

## Dovezi

`node --test backend/tests/registration.test.mjs` pornește două instanțe PHP pe loopback și o bază SQLite temporară. A fost rulat cu PHP 8.4.28 și extensia PDO SQLite. Au trecut șapte scenarii independente raportate în cadrul suitei (opt rezultate TAP incluzând suita). Au fost verificate originea, identificatorii, validarea ambelor formulare, cererile concurente, reîncercarea după pierderea răspunsului, asocierea unei chei cu payload-ul, rate limit și ștergerea payload-ului după livrare printr-un transport simulat. Pe Windows se pot furniza `PHP_BINARY` și `PHP_EXTENSION_DIR`; pe hosting Linux se pot utiliza binarul și configurația PHP instalate.

Validarea livrării reale, a permisiunilor pe hosting, a HTTPS, a jobului cron și a politicii comerciale/juridice rămâne pentru staging și producție. Nu a fost aplicată vreo migrare într-o bază de date de producție.

