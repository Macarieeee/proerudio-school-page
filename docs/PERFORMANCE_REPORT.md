# Performanță și migrarea fișierelor media

## Metodă

Măsurarea inițială folosește copia buildului local anterior remedierii, salvată înainte de schimbările de routing. `scripts/performance-lab.mjs` servește buildul static pe loopback și lansează un profil Edge nou pentru fiecare rută. Lighthouse 12.8.2 folosește profilul mobil implicit, throttling simulat și conexiune HTTP locală fără compresie. Au fost selectate opt tipuri de pagini: homepage, contact, ambele formulare, un curs anual, Cambridge Mock Tests, galerie și articol. Pentru repetare, setați `CHROME_PATH` către Chromium sau Edge și rulați `node scripts/performance-lab.mjs dist raport.json`. Scorurile și timpii sunt măsurători de laborator. INP și Core Web Vitals din trafic real necesită măsurători pe site-ul public.

## Build inițial

Testele folosesc un singur eșantion cu cache rece pe rută și profil de compresie. Configurația de referință a mașinii este Windows, Intel Core i7-9750H, 12 procesoare logice și Microsoft Edge. În timpul unei părți din suita fără compresie au rulat și verificările QA, cu utilizarea procesorului la 100% observată la 12:50. Rezultatele reflectă acele condiții. Coloana „Răspuns server” reprezintă auditul Lighthouse pentru răspunsul documentului local. TBT oferă un indicator de blocare a firului principal și se raportează separat de INP, care necesită interacțiuni reale.

| Măsură | Înainte |
|---|---:|
| JavaScript entry, necomprimat | 636.150 bytes |
| JavaScript entry, gzip implicit Node | 156.774 bytes |
| JavaScript total în dist/assets | 5.664.483 bytes |
| CSS total în dist/assets | 221.459 bytes |
| JPEG, PNG, AVIF și WebP în dist/assets | 64.576.808 bytes |
| Imagini din dist/assets de cel puțin 1 MB | 22 |
| Cea mai mare imagine distribuită | Arts & Crafts, 6.105.654 bytes |

În buildul final din 16 decembrie, ora locală 12:59, cele 116 imagini din `dist/assets` au ajuns la 12.684.760 bytes. Cea mai mare are 547.642 bytes. Comparația acoperă imaginile incluse de Vite. Fotografiile și documentele migrate de pe alte servere, împreună cu variantele lor pentru diferite ecrane, însumează separat 1.343 de fișiere și 61.603.806 bytes în `dist/media`. Browserul le descarcă selectiv la vizitarea paginilor.

## Fotografii, documente și galerii

`scripts/migrate-assets.py` inventariază paginile din catalog, componentele comune și datele. Pentru miniaturile istorice Flickr vizate de scriptul de galerie, generează local variante din original. Pentru o variantă de dimensiune dispărută pe server, încearcă redimensionarea aceleiași fotografii sursă. Fișierele distribuite au nume bazate pe hashul conținutului. PDF-urile sunt păstrate byte cu byte. Imaginile sunt redimensionate proporțional și păstrează orientarea EXIF. Originalele descărcate rămân în cache-ul local de migrare `%TEMP%/proerudio-migration-media-v1`. Git conține rezultatele de servit, astfel încât buildul de producție nu descarcă aceste materiale. Pillow este o dependență de autor pentru reproducerea migrării.

Manifestul `src/data/migrated-assets.json` mapează 1.269 adrese vechi către 1.261 fișiere unice în `public/media`, în total 58.298.154 bytes. Auditorul de integritate a deschis și verificat fiecare imagine, precum și semnătura celor trei documente PDF. Există 1.239 WebP și 19 JPEG. `docs/media-migration-failures.json` înregistrează eventualele surse nerecuperate; raportul rundei finale conține zero erori. Un snapshot ulterior, după separarea taberelor, a găsit 1.265 adrese active, toate prezente în manifest.

`scripts/performance-images.py` pregătește derivate WebP pentru imaginile locale importate static care depășesc 250.000 bytes. Aplicarea cu `--apply` schimbă importurile și adaugă `srcSet` și `sizes` pe imaginile de hero identificabile. Originalele din `src/assets` sunt păstrate. Au fost identificate 34 referințe mari cu 66.620.791 bytes în total; setul de derivate de 640, 1.280 și 1.920 px are 9.924.340 bytes. Aceste cantități măsoară fișierele de lucru și variantele generate; dimensiunea transferată într-o vizită depinde de rută, viewport și cache.

Instrumentele Lighthouse și chrome-launcher sunt instalate separat de aplicație. Pentru reluarea măsurătorilor, setați `LIGHTHOUSE_TOOLS_DIR` către directorul care conține aceste două pachete în `node_modules`.

Șablonul Apache din `scripts/apache-production.htaccess` stabilește revalidarea HTML, XML și robots.txt. Pentru fișierele publice cu hash de conținut stabilește cache în browser și intermediari pentru un an. O modificare a conținutului schimbă URL-ul fișierului. Regula vizează fișiere statice și nu include date din formulare. Pentru HTML, JavaScript, CSS, SVG și alte texte, șablonul alege Brotli când modulul există și permite gzip prin mod_deflate în absența Brotli. Antetele efective depind de modulele și configurația gazdei finale.

## Validarea galeriei păstrate

Scanarea tuturor fișierelor HTML, JS și CSS din buildul de la ora 12:37 a găsit zero referințe la `wp-content/`, `wp-includes/`, `wp-json/`, `contact-form-7` și `data-original-form`. Toate căile detectate de forma `/media/<hash>.ext` există în acel build. Imaginea principală de pe homepage folosește un WebP generat din același AVIF original, cu dimensiunile 740 × 492; testul de decodare în WebKit a întors aceste dimensiuni.

Galeria din 2017 conține 171 de fotografii distincte. Un test Playwright pe Microsoft Edge, viewport 390 × 844, a confirmat afișarea primelor 18 miniaturi, extinderea la 36 cu focus pe prima fotografie nouă, deschiderea dialogului, revenirea focusului după Escape și accesul la toate cele 171 de imagini. Fotografiile mari se încarcă la deschiderea lor.

## Ce întârzia fotografia principală

Pe buildul de la ora 12:37, Lighthouse a identificat fotografia din `.friendly-photo-frame img` ca element LCP. Browserul a descoperit imaginea din HTML cu prioritate ridicată. Timpul LCP simulat s-a împărțit în 459 ms până la primul byte, 2.119 ms înainte de cererea imaginii, 412 ms pentru transfer și 5.962 ms până la afișare. Foaia de stil principală de 131.379 bytes a avut un cost de blocare estimat la 1.809 ms. Foaia de stil a homepage-ului a adăugat aproximativ 459 ms. În același timp se descărcau fotografii afișate mai jos, inclusiv imaginea secțiunii de tabere, de 557 KB.

Fotografia principală are acum variante de 320, 480 și 740 px. HTML-ul final conține o singură directivă de preîncărcare, cu aceleași variante și dimensiuni ca imaginea din pagină. Nouă imagini din secțiunile de sub primul ecran folosesc încărcare întârziată. Fotografia promoțională pentru tabere este servită local ca WebP de 168 KB. Browserul poate reutiliza aceeași adresă și în paginile de detaliu.

## Comparația homepage-ului cu gzip

Aceleași condiții Lighthouse mobile, cu `PERFORMANCE_LAB_GZIP=1` pe ambele builduri, au dat următoarele rezultate.

| Homepage | Performance | SEO | Accesibilitate | Best Practices | LCP | CLS | TBT | FCP | Cereri | Transfer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Inițial, gzip | 67 | 100 | 98 | 100 | 10,72 s | 0,000 | 304 ms | 1,95 s | 25 | 2.796 KB |
| Final, gzip | 92 | 100 | 98 | 100 | 2,22 s | 0,044 | 260 ms | 1,92 s | 29 | 237 KB |

În măsurarea finală cu gzip, homepage-ul a atins obiectivele Performance ≥90, LCP ≤2,5 s și CLS ≤0,1. Browserul a descărcat o singură variantă a fotografiei, cea de 480 px și 29 KB. Toate cererile au fost locale. În defalcarea Lighthouse, timpul simulat până la primul byte a fost 537 ms, întârzierea până la cererea imaginii a fost zero, transferul a durat 117 ms, iar afișarea încă 1.563 ms. Aceste valori provin din laboratorul local. Timpii pentru vizitatori reali și latența hostingului de producție se măsoară după publicare.

## Profilul de livrare cu gzip

În acest scenariu, serverul local comprimă documentele HTML, CSS și JavaScript. Asseturile media folosesc formatul lor de livrare. Găzduirea finală poate avea altă latență sau poate folosi Brotli.

| Pagină | Performance | SEO | Accesibilitate | Best Practices | LCP (s) | CLS | TBT (ms) | FCP (s) | Răspuns server (ms) | Cereri | Transfer (KB) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Pagina principală | 92 | 100 | 98 | 100 | 2.22 | 0.044 | 260 | 1.92 | 15.5 | 29 | 237 |
| Contact | 98 | 100 | 98 | 100 | 2.01 | 0.044 | 58 | 1.89 | 12.2 | 25 | 229 |
| Înscriere anuală | 91 | 100 | 98 | 100 | 3.35 | 0.044 | 60 | 1.74 | 4.8 | 22 | 450 |
| Înscriere de vară | 83 | 100 | 98 | 100 | 4.57 | 0.000 | 38 | 1.77 | 46.6 | 24 | 1299 |
| Curs Englishland | 94 | 100 | 98 | 100 | 2.87 | 0.044 | 46 | 1.90 | 7.2 | 33 | 556 |
| Cambridge Mock Tests | 96 | 100 | 98 | 100 | 2.61 | 0.044 | 18 | 1.74 | 4.3 | 18 | 379 |
| Galerie | 80 | 100 | 98 | 100 | 5.01 | 0.000 | 82 | 1.94 | 13.5 | 28 | 1598 |
| Articol Cambridge | 88 | 100 | 98 | 100 | 3.71 | 0.044 | 26 | 1.87 | 3.4 | 23 | 1390 |

Pe aceste opt rute, 5 ating Performance ≥90, 2 ating LCP ≤2,5 s și 8 ating CLS ≤0,1. Toate ating pragurile solicitate pentru SEO, accesibilitate și Best Practices. INP din trafic real rămâne de măsurat.

În buildul intermediar, pagina „File de poveste” declara fotografii CSS de fundal pentru 18 carduri, de 2.197.918 bytes în total. În vizita mobilă gzip, pagina transfera 1.940 KB, cu LCP de 5,72 s. În versiunea finală, cardurile folosesc fotografii cu dimensiuni explicite și încărcare întârziată. 17 dintre cele 18 carduri au variante responsive locale. Comparația HTML a confirmat toate cele 18 destinații, texte și fotografii inițiale. QA a verificat gradientul și titlul pe mobil și desktop. După schimbare, scenariul gzip a transferat 1.598 KB, iar LCP a scăzut la 5,01 s. În waterfall rămân fotografia anuală comună a cardului de arhivă și a barei laterale (585 KB) și imaginea hero (178 KB). Chromium, Firefox, WebKit și Edge au confirmat că fotografia unui card ascuns se descarcă după extindere și scroll.

În formularul de vară, un trace separat a atribuit 0,118 puncte CLS afișului fără dimensiuni. Acesta deplasa secțiunea introductivă de sub el. Pe același HTML, comparația controlată cu dimensiunile reale de 1.024 × 576 a redus CLS de la 0,163 la 0,044. Rândul pentru această rută include măsurarea din buildul ulterior care livrează corecția. Rândul galeriei folosește buildul verificat după optimizarea cardurilor. Celelalte șase rânduri provin din snapshotul de la ora 12:47.

## Rezultate Lighthouse fără compresie

### Înainte

| Pagină | Performance | SEO | Accesibilitate | Best Practices | LCP (s) | CLS | TBT (ms) | FCP (s) | Răspuns server (ms) | Cereri | Transfer (KB) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Pagina principală | 55 | 100 | 98 | 100 | 12.42 | 0.000 | 268 | 5.35 | 10.4 | 25 | 3634 |
| Contact | 61 | 92 | 99 | 96 | 7.29 | 0.000 | 175 | 5.05 | 43.0 | 90 | 5776 |
| Înscriere anuală | 61 | 100 | 98 | 100 | 7.94 | 0.040 | 146 | 5.21 | 41.6 | 31 | 4981 |
| Înscriere de vară | 50 | 100 | 98 | 100 | 29.18 | 0.118 | 328 | 5.54 | 42.4 | 19 | 6619 |
| Curs Englishland | 60 | 100 | 98 | 100 | 8.46 | 0.000 | 194 | 5.06 | 45.9 | 28 | 4058 |
| Cambridge Mock Tests | 54 | 100 | 98 | 100 | 19.61 | 0.000 | 341 | 5.04 | 43.3 | 18 | 5771 |
| Galerie | 60 | 100 | 98 | 100 | 10.09 | 0.000 | 161 | 5.19 | 1.6 | 27 | 6052 |
| Articol Cambridge | 61 | 100 | 98 | 100 | 9.16 | 0.000 | 149 | 5.04 | 2.7 | 23 | 5405 |

Entry JS: 636150 bytes (156774 gzip). JS total: 5664483 bytes. CSS total: 221459 bytes.

### După

| Pagină | Performance | SEO | Accesibilitate | Best Practices | LCP (s) | CLS | TBT (ms) | FCP (s) | Răspuns server (ms) | Cereri | Transfer (KB) |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Pagina principală | 62 | 100 | 98 | 100 | 5.07 | 0.000 | 360 | 4.32 | 9.1 | 29 | 850 |
| Contact | 64 | 100 | 98 | 100 | 5.72 | 0.000 | 222 | 4.33 | 92.3 | 25 | 819 |
| Înscriere anuală | 66 | 100 | 98 | 100 | 6.58 | 0.000 | 64 | 4.41 | 99.2 | 22 | 1027 |
| Înscriere de vară | 66 | 100 | 98 | 100 | 8.52 | 0.044 | 56 | 3.96 | 8.8 | 24 | 1859 |
| Curs Englishland | 66 | 100 | 98 | 100 | 6.48 | 0.044 | 51 | 4.53 | 44.6 | 33 | 1138 |
| Cambridge Mock Tests | 68 | 100 | 98 | 100 | 5.87 | 0.044 | 28 | 4.30 | 62.2 | 18 | 936 |
| Galerie | 64 | 100 | 98 | 100 | 8.98 | 0.000 | 84 | 4.29 | 7.4 | 28 | 2194 |
| Articol Cambridge | 65 | 100 | 98 | 100 | 7.81 | 0.044 | 32 | 4.28 | 57.1 | 23 | 1977 |

Entry JS: 400893 bytes (119744 gzip). JS total: 4332927 bytes. CSS total: 220689 bytes.

Măsurătorile locale sunt sensibile la încărcarea procesorului și a discului. Solicitările externe din buildul inițial depind de conexiunea rețelei. Timpul de răspuns în localhost nu măsoară latența hostingului final.
