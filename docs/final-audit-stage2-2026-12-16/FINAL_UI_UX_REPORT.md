# Audit UI/UX și design

## Referință și acoperire

Auditul a pornit de la artefactul local disponibil la începutul etapei, cu `dist/.htaccess` datat 16 decembrie 2026 la 12:59:37. SHA-256 pentru `dist/index.html` este `33d1cacc6657f8973fb45503fa4d5c73871d159bdce96b676b277c1ae6ce52ac`. Verificările folosesc Chromium cu serverul local, cererile externe interceptate, mișcarea redusă în browser și refuzul consimțământului pentru capturile de conținut. Nu s-au trimis formulare și nu s-a folosit acces de producție.

Inventarul de referință cuprinde 166 rute active, o rută de eroare și un exemplu de rută retrasă. Pentru verificarea vizuală au fost eșantionate 59 de rute, inclusiv familiile homepage, Contact, echipă, profil, catalog, curs și ofertă, formulare, galerie, editorial, evenimente, calendar, documente juridice, 404 și arhivă retrasă. Rutele cu anomalii semantice au intrat suplimentar în eșantion.

- [Inventarul de rute și eșantioane](evidence/ui/baseline-route-inventory.json)
- [Matricea Chromium de referință](evidence/ui/baseline-browser-matrix.json)
- [Capturile de referință](evidence/ui/baseline/)
- [Capturi detaliate pentru paginile corectate](evidence/ui/baseline-key-details/)
- [Fișa de verificare a mostrelor](evidence/ui/baseline-visual-checklist.json)
- Montaje de referință: [1](evidence/ui/baseline-montage-01.jpg), [2](evidence/ui/baseline-montage-02.jpg), [3](evidence/ui/baseline-montage-03.jpg), [4](evidence/ui/baseline-montage-04.jpg), [5](evidence/ui/baseline-montage-05.jpg), [6](evidence/ui/baseline-montage-06.jpg), [7](evidence/ui/baseline-montage-07.jpg) și [8](evidence/ui/baseline-montage-08.jpg)
- [Raportul de accesibilitate](FINAL_ACCESSIBILITY_REPORT.md)

## Rezultatele de referință

Au fost verificate 59 de eșantioane la toate lățimile cerute: 320, 360, 375, 390, 430, 768, 1024, 1280, 1440, 1920 și 2560 px. Toate cele 649 de verificări au trecut controalele de overflow la nivelul documentului și antetului, H1 unic vizibil, reperul `main` și tipul de navigație afișat. Capturile la 360 și 1440 px oferă 140 de puncte de inspecție, inclusiv 22 de capturi ale modulelor din corpul paginii. Ultimele 22 de eșantioane au folosit o copie înghețată a aceluiași artefact și un server local separat. Aceste măsurători nu detectează orice decupare locală, fiindcă layoutul poate limita overflow-ul cu CSS. QA a verificat separat rutele active la 390 px, scenariile funcționale și o matrice reprezentativă.

Identitatea Pro Erudio este recognoscibilă în familiile inspectate prin logo, fotografie autentică, albastrul de brand, accentele calde și folosirea consecventă a antetului și a subsolului. Homepage și Contact folosesc compoziții de prezentare distincte. Cursurile, articolele, profilurile și evenimentele au aceeași ierarhie de pagină și diferențe de accent utile fiecărui tip. Capturile includ cardurile de curs, introducerile tematice, ofertele și stările de formular în repaus. Nicio deformare evidentă nu a fost observată în fotografiile inspectate. Verificarea contrastului automat este în raportul de accesibilitate.

## Constatări și puncte de verificare

| Punct | Dovadă de referință | Impact |
| --- | --- | --- |
| Context ierarhic în rute adânci | 40 rute cu cel puțin trei segmente și nicio navigație breadcrumb în HTML-ul activ. Linkul de întoarcere din hero duce în general la prima pagină. | Oportunitate de orientare și revenire la catalog. O cale de navigație trebuie bazată pe relații reale între pagini; fragmentele URL nu garantează un părinte valid. |
| Tabele istorice prezentate în coloane | Cinci variante de curs folosesc câte un tabel cu un singur rând pentru a împărți perioadele pe coloane. Unele celule sunt goale; datele sunt citite fragmentat. | Conținutul trebuie să se reașeze ca listă pe mobil, în ordinea de lectură inițială, cu toate datele păstrate. |
| Blocuri de titlu goale | 11 titluri fără conținut în 7 pagini și cinci titluri alcătuite exclusiv din fotografii în 3 pagini. | Adaugă spațiere fără rol și zgomot în navigarea prin titluri. |
| Bannerul de confidențialitate acoperă controale la prima vizită | La 360 × 720, navigarea cu Tab a găsit 16 poziții complet acoperite pe homepage, 23 pe Contact și 20 pe înscrierea anuală. [Dovada secvenței de focus](evidence/ui/baseline-focus-sequence.json). | Utilizatorul poate selecta un control pe care nu îl vede, inclusiv câmpurile telefon și e-mail. |
| Cambridge Day – conținut și fotografie nealiniate | [Montaj 6](evidence/ui/baseline-montage-06.jpg) și [12 blocuri afectate](evidence/ui/baseline-visible-placeholders.json). Pagina arată sintaxă Markdown, marcaje necompletate și fotografia atelierului de dans de Crăciun. | Înlocuirea marcajelor cu informații publicabile și asocierea unei fotografii potrivite reduc confuzia fără a inventa detalii despre eveniment. |
| Titlul intră peste textul imprimat în fotografia de hero la 360 px | [Catalog engleză 4–11 ani, înainte](evidence/ui/baseline/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani-360.jpg). Partea din dreapta a gradientului permite textului și siglei din fotografie să interfereze cu titlul alb. | Gradientul mobil mai uniform separă titlul de textul imaginii, cu imaginea vizibilă sub stratul verde. |
| Repetarea vizuală în paginile de curs | În eșantion, mai multe pagini afișează titlul în hero și în cardul editorial imediat următor, iar unele păstrează o etichetă între acestea. | Conținutul rămâne lizibil; simplificarea ar trebui limitată la repetări certe fără a elimina orientarea sau introducerea. |

## Criterii de notare

Aplicăm criteriile C01–C03 din [metodologia fixată](AUDIT_METHOD.md). Scorurile comparabile se publică după remediere și regresia finală. Eșantionul vizual nu atestă că toate elementele de pe toate paginile au fost inspectate manual.

## Metode aplicate

- `C:/Users/Mihai/.agents/skills/frontend-design/SKILL.md` pentru ierarhia, proporțiile și identitatea vizuală.
- `C:/Users/Mihai/.agents/skills/web-design-guidelines/SKILL.md` și `C:/Users/Mihai/.agents/skills/web-design-guidelines/references/command.md` pentru reguli de navigare, formulare, focus și responsive.
- `C:/Users/Mihai/.agents/skills/shadcn/SKILL.md` pentru folosirea componentelor și a primitivei Radix de dialog existente.
- `C:/Users/Mihai/.agents/skills/playwright/SKILL.md` pentru măsurători la dimensiunile cerute și navigare cu tastatura în Chromium.

## Remedieri comune

- Bannerul de confidențialitate își măsoară spațiul ocupat și rezervă loc pentru navigarea cu tastatura inclusiv în subsol. Când un control focalizat rămâne acoperit, pagina derulează fără să schimbe controlul activ. Butonul flotant WhatsApp este ascuns cât timp este vizibil bannerul, iar linkurile de contact din pagină și antet continuă să funcționeze.
- Stratul peste imaginile de hero este mai uniform sub 768 px. Fotografiile și compoziția desktop se păstrează.
- Cele patru statistici din homepage sunt perechi semantice etichetă–valoare, cu aceeași prezentare vizuală și aceleași valori.

## Verificarea artefactului Freeze 1

Artefactul verificat are SHA-256 `5bd492c019d9b20ba2cf646f0ba0ba969242072f166c10844e2e26334720785f` pentru `dist/index.html`. La aceleași 11 lățimi, suita Chromium a trecut 649/649 controale. Cele 142 capturi după remediere au fost inspectate în opt montaje. Verificarea acoperă ferestrele capturate și controalele măsurate. [Matrice comparabilă](evidence/ui/after-browser-matrix.json) · [Fișa vizuală](evidence/ui/after-visual-checklist.json) · [Capturi](evidence/ui/after/)

| Zonă | Înainte | După |
| --- | --- | --- |
| Cambridge Day | Sintaxă Markdown, marcaje necompletate și fotografie de la atelierul de Crăciun. [Captură](evidence/ui/baseline-key-details/cambridge-day-360.jpg) | Fotografie contextuală, întoarcere către evenimente și introducere fără marcajele raportate. [Hero](evidence/ui/after-key-details/cambridge-day-360.jpg) · [Introducere](evidence/ui/after-key-details/cambridge-day-360-detail.jpg) |
| Cursuri engleză 4–11 ani | Textul alb se suprapune peste zona luminoasă cu text din fotografie. [Captură](evidence/ui/baseline-key-details/engleza-4-11-360.jpg) | Titlul se citește la 360 px datorită stratului mai uniform. Fotografia este încă perceptibilă. [Captură](evidence/ui/after-key-details/engleza-4-11-360.jpg) |
| Articolul despre tabere | Raporturi de contrast 3,76:1 pentru etichetă și 1,27:1 pentru link. [Captură](evidence/ui/baseline-key-details/tabara-8-motive-360-detail.jpg) | 8 secțiuni editoriale și contrast 8,70:1, respectiv 8,85:1, calculat din culorile Chromium la 360 px. [Captură](evidence/ui/after-key-details/tabara-8-motive-360-detail.jpg) |
| Examen Cambridge English | Componenta de opțiuni era prezentă. [Captură](evidence/ui/baseline-key-details/examen-cambridge-360-detail.jpg) | Trei grupe de examene lizibile și două certificate GOLD pentru 2025–2026 și 2026–2027, confirmate în browser. [Captură](evidence/ui/after-key-details/examen-cambridge-360-detail.jpg) |
| Profilul Miguel | Imagine de bibliotecă în corpul profilului. [Captură](evidence/ui/baseline-key-details/miguel-360.jpg) | Portret, rol vizibil, legătură cu echipa în hero. [Captură](evidence/ui/after-key-details/miguel-360.jpg) |
| Indexul Articole Pro Erudio | Două noduri H1 în HTML, cu vizibilitate alternativă la dimensiunile inspectate. [Captură](evidence/ui/baseline-key-details/articole-360.jpg) | Un singur H1 în HTML, vizibil la 360 și 1440 px. [Captură](evidence/ui/after-key-details/articole-360.jpg) |
| Storytime și File de poveste | Fotografiile și compoziția au fost incluse în verificarea de referință. | Fotografiile de hero se încarcă la 360 și 1440 px, iar hero-ul Storytime nu conține CTA sau linkuri. [Storytime](evidence/ui/after-key-details/storytime-360.jpg) · [File de poveste](evidence/ui/after-key-details/file-de-poveste-360.jpg) |

Focusul la prima vizită a fost verificat separat. La 320 × 568 px, rămân 16 opriri în carduri înalte cu acoperire parțială, documentate în raportul de accesibilitate. [Secvența completă](evidence/ui/after-focus-deep.json)

## Retestarea Freeze 2

Artefactul final are SHA-256 `67b9efe70795f95760d11a955e0e80e76727e57ead4769e6db499dcdb467fc5b` pentru `dist/index.html`. Verificarea focalizată a trecut 16/16 combinații la 360 și 1440 px, cu o singură apariție vizibilă a H1, răspuns HTTP 200 și zero overflow în document. Eșantionul acoperă calendarul, profilul Corina, cursul de dezvoltare emoțională, Cambridge Day, înscrierile, articolul despre tabere și oferta de engleză 4–11 ani. Cele 649 măsurători comparative complete sunt din Freeze 1. Pe Freeze 2, matricea independentă QA trece 253/253 combinații a 23 de familii la 11 lățimi, iar verificarea cu JavaScript trece 166/166 rute la 390 px. [Rezultat focalizat](evidence/ui/freeze2-key-details.json) · [Capturi Freeze 2](evidence/ui/freeze2-key-details/) · [QA responsive](evidence/qa/final-responsive.json) · [QA pe rute active](evidence/qa/final-runtime.json)

Pe File de poveste, cu JavaScript dezactivat și text la dimensiune implicită, marginea de sus a hero-ului coincide cu marginea de jos a antetului la toate cele 16 lățimi, inclusiv de o parte și de alta a pragurilor de 375, 640 și 644 px. După hidratare, `ResizeObserver` măsoară înălțimea reală, inclusiv la redimensionare. [Geometrie Chromium fără JavaScript](evidence/ui/freeze2-no-js-header.json)
