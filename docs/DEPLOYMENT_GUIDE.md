# Publicare pe Apache / cPanel

`npm ci` instalează dependențele. `npm run build` regenerează manifestele și scrie pagina principală, HTML-ul pentru rutele active, sitemap-ul, robots.txt, documentele 404 și 410 și configurația Apache în `dist/`. Fișierele ascunse precum `.htaccess` fac parte din distribuție. Pentru rădăcina domeniului folosește valoarea implicită `VITE_BASE_PATH=/`.

Apache 2.4 trebuie să permită directivele folosite în `.htaccess` (Options, FileInfo, Indexes) și să aibă modulul mod_rewrite pentru redirecturi și răspunsurile 410. `ErrorDocument` trimite conținut HTML fără a pierde codul HTTP. Nu adăuga o regulă generală care servește `index.html` cu răspuns 200 pentru orice adresă inexistentă. Platformele statice care ignoră configurația Apache pot folosi documentele de redirect, dar nu pot furniza 301 și 410 fără configurarea echivalentă la nivel de hosting.

Pentru varianta GitHub Pages rulează `npm run build:github`. Această variantă folosește subcalea depozitului. Pentru domeniul public Pro Erudio rămâne necesar buildul la rădăcină.

Cu mod_headers activ, Apache trimite protecția împotriva încadrării, nosniff, Referrer-Policy și Permissions-Policy. CSP restricționează obiectele, baza adreselor și încadrarea. Orice extindere a CSP la scripturi, API, fonturi, media și embeduri se validează cu configurația reală de formulare, consimțământ și analytics. Activează HSTS la nivel de domeniu după ce verifici HTTPS și redirecturile pe toate originile acoperite de politica aleasă.

HTML-ul se revalidează, iar resursele versionate primesc cache durabil. Activează mod_brotli sau mod_deflate și verifică Content-Encoding pe server. La publicare păstrează temporar asseturile versionate ale versiunii anterioare, publică asseturile noi înainte de HTML și revino prin revizuirea fișierelor HTML dacă este necesar. O filă deschisă înainte de actualizare poate folosi butonul de reîncărcare dacă un modul nu mai există.

Pe staging, verifică în browser și cu cereri HTTP o rută activă, un redirect, o rută 410, o adresă inexistentă, compresia și cache-ul. Verifică separat ruta API și testul de trimitere cu date fictive, în configurația backendului descrisă în documentația de formulare.

- [Referința Apache pentru mod_rewrite](https://httpd.apache.org/docs/2.4/mod/mod_rewrite.html)
