# Pro Erudio

Site React + TypeScript + Vite, cu HTML prerandat pentru fiecare rută și backend PHP independent pentru solicitările de înscriere. Producția vizată este cPanel/Apache. Nu necesită WordPress.

## Dezvoltare

Folosește Node.js 22.19 sau mai nou și npm. Rulează `npm ci`, apoi `npm run dev`. Serverul ascultă implicit numai pe `127.0.0.1:8080`. `DEV_LAN=1` permite explicit testarea în rețeaua locală.

`npm run build` generează manifestele compacte, bundle-ul client, rendererul SSR, paginile HTML, sitemap, redirecturile și configurația Apache în `dist`. `npm run preview` servește build-ul la `127.0.0.1:4173`; nu emulează PHP sau statusurile Apache 301/410.

## Conținut și migrare

- `src/pages/*/index.tsx`: pagini editabile, păstrate în cod.
- `src/data/pages.json`: catalogul sursă, fără import în bundle-ul client.
- `src/data/site-*.generated.json`: manifeste compacte generate înainte de dezvoltare/build.
- `src/data/route-aliases.json`: destinații canonice și redirecturi verificate.
- `src/data/retired-routes.json`: arhive retrase fără destinație echivalentă; status 410, fără sitemap.
- `public/media`: imagini și documente migrate local.
- `migration/camp-archive`: surse istorice păstrate în afara site-ului activ pentru migrare controlată. Repository-ul taberelor nu a fost modificat.

## Formulare și confidențialitate

API-ul din `public/api/registration.php` utilizează aplicația privată `backend/registration`, în afara document root. SQLite păstrează solicitările și deduplică reîncercările; un worker CLI gestionează emailurile. Configurația este descrisă în `.env.example` și în raportul formularelor. Datele de test nu se trimit către școală.

Media externă și măsurarea conversiilor sunt blocate înainte de acord. Preferințele se pot schimba din subsolul paginii. GTM/GA4 sunt opționale și inactive fără identificatori configurați. Textele juridice originale sunt păstrate, dar aprobarea lor pentru noul flux trebuie făcută de școală înaintea lansării.

## Verificări

- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `node scripts/qa-crawl.cjs`
- `node scripts/qa-browser.cjs` după pornirea preview-ului
- `node --test backend/tests/registration.test.mjs` cu PHP și PDO SQLite disponibile

Rapoartele, limitele verificărilor și pașii de lansare sunt în `docs/`. Publicarea în producție necesită aprobarea proprietarului.
