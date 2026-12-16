# Revenire la versiunea precedentă

Operatorul decide revenirea în cazul unui răspuns 5xx repetat, formă indisponibilă, răspunsuri 301/410 greșite, resurse de pagină lipsă sau diferențe între cererile confirmate și coada SQLite. Verificați întâi starea serviciului, ora și release-ul. Notați identificatorii tehnici și numărul cererilor afectate într-un jurnal privat.

## Înaintea publicării

Păstrați arhiva publică anterioară cu `.htaccess`, întregul backend privat, catalogul folosit de acel release, o copie privată a variabilelor și configurația cron. Înregistrați document root anterior, setările DNS/SSL, versiunile PHP și amprentele fișierelor. Datele operaționale rămân într-un director separat de release-uri.

Creați un snapshot SQLite **consistent** cu unealta `sqlite3` folosind `.backup`, sau cu `VACUUM INTO` pe SQLite ≥3.27. Folosiți un nume nou cu dată/oră într-un director privat 0700, fișier 0600. Verificați `PRAGMA integrity_check` pe copie și numărul de cereri pe stare. Nu copiați un fișier SQLite activ fără a ține cont de jurnal sau WAL. Aplicați retenție și criptare conform politicii operatorului. [SQLite Online Backup](https://www.sqlite.org/backup.html)

Exemplu pentru o bază deja existentă, cu căile înlocuite explicit de operator:

```sh
umask 077
sqlite3 -readonly /home/ACCOUNT/private/registration-data/registrations.sqlite ".backup '/home/ACCOUNT/private/backups/pre-release-YYYYMMDD-HHMM.sqlite'"
sqlite3 -readonly /home/ACCOUNT/private/backups/pre-release-YYYYMMDD-HHMM.sqlite 'PRAGMA integrity_check; SELECT state, count(*) FROM requests GROUP BY state;'
```

## Revenirea aplicației

1. Dacă sunt afectate înscrierile, opriți temporar primirea cererilor prin răspuns 503 la API și suspendați workerul. Așteptați încheierea proceselor active. Păstrați toate datele scrise până în acel moment și faceți un al doilea snapshot privat etichetat post-incident.
2. Reactivați document root anterior și backendul privat compatibil, inclusiv catalogul și configurația mediului asociate. Păstrați asseturile cu hash ale ambelor release-uri. Verificați compatibilitatea schemei înainte de redeschiderea înscrierilor. Pentru un defect de prezentare sau JS, revenirea se face păstrând baza curentă și cheile cererilor deja acceptate.
3. Verificați pagina de pornire, un articol, un curs, 301/404/410, API GET 405, accesul privat, cache și headere. Pe staging, confirmați cu date fictive că o reîncercare nu creează două cereri și că inboxul de test funcționează dacă este configurat.
4. Reactivați workerul și recepția numai după reconciliere. Monitorizați erorile și numărul de cereri pe stare. DNS se restabilește doar dacă a fost schimbat și vechea destinație este validă, cu certificat funcțional; propagarea urmează TTL.

## Dacă baza de date este coruptă

Lucrați pe copii într-un director privat și păstrați ambele snapshoturi intacte. Verificați integritatea și schema. Recuperați cererile primite după primul snapshot din copia post-incident, pe baza `request_key`, `digest` și a celei mai recente stări confirmate. Un conflict de digest pentru aceeași cheie sau o predare incertă necesită verificarea jurnalului MTA și a căsuței secretariatului.

Un backup vechi poate marca `queued` o cerere între timp expediată. Reconcilierea păstrează starea confirmată de predare și evită retrimiterea. Cererile în `sending` se verifică individual înainte de reintroducerea în coadă. Nu suprascrieți direct baza curentă cu un snapshot care precede depuneri valide. Dacă date mai recente nu pot fi recuperate, escaladați diferența operatorului înainte de reluare; un backup nu poate reconstrui automat cereri care nu fuseseră înregistrate în el.

Verificați separat cererile absente din copia mai nouă și payload-urile golite după livrare. Respectați ștergerile confirmate și expirarea perioadei aprobate de retenție inclusiv la restaurare, înainte de pornirea workerului. Cererile retrase, expirate sau deja expediate nu se reintroduc automat în coadă dintr-o copie veche.

Păstrați snapshotul restaurat sub un nume separat până când verificările trec. La comutare, opriți conexiunile active și confirmați că fișierele de jurnal aparțin aceleiași imagini a bazei. Păstrați secretul de idempotency asociat cererilor în fereastra de retenție. Verificați permisiunile, integritatea, numărul pe stări și cea mai veche cerere restantă. Operatorul documentează diferențele și șterge copiile numai conform retenției aprobate.

Exercițiul local a folosit două solicitări fictive și transport simulat. A verificat revenirea aplicației la baza curentă și o restaurare distinctă într-un al treilea fișier. După reconcilierea cu snapshotul post-incident, verificarea integrității a trecut, cererea nouă a fost păstrată, iar solicitarea deja predată și-a păstrat starea. [Scenariu reproductibil](evidence/backend/rollback.php) · [Rezultatul inițial](evidence/backend/rollback-baseline.tap)

