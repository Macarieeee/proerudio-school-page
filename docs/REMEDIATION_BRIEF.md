# PRO ERUDIO — FULL WEBSITE REMEDIATION, WORDPRESS MIGRATION & PRODUCTION READINESS

## 1. MISIUNEA PRINCIPALĂ

Acționează ca un Senior Software Architect, Technical Lead și coordonator al unei echipe multidisciplinare de dezvoltare software.

Obiectivul este să transformi website-ul Pro Erudio School of English într-un website premium, performant, securizat, optimizat SEO, accesibil, complet funcțional și pregătit pentru producție.

Trebuie să remediezi toate cele 41 de constatări identificate în auditul din 13 decembrie 2026, efectuat asupra celor 205 pagini ale website-ului.

Acesta este un task de IMPLEMENTARE COMPLETĂ, nu un nou audit descriptiv.

Ai permisiunea să modifici codul, să creezi componente, să refactorizezi arhitectura, să actualizezi dependențele, să creezi teste și să implementezi soluțiile tehnice necesare.

Nu te limita la sugestii. Implementează efectiv soluțiile, testează-le și verifică rezultatele.

## 2. DECIZII STRATEGICE OBLIGATORII

Următoarele decizii sunt deja aprobate și nu trebuie rediscutate.

### 2.1. Eliminarea completă a WordPress

Website-ul final trebuie să fie 100% dezvoltat în cod, fără nicio dependență de WordPress.

Elimină complet, acolo unde există:

- WordPress ca backend.
- WordPress REST API.
- Contact Form 7.
- Endpoint-uri wp-json.
- Endpoint-uri wp-admin.
- admin-ajax.php.
- Formulare procesate de WordPress.
- Dependințe de pluginuri WordPress.
- Scripturi WordPress.
- CSS provenit din teme și pluginuri WordPress care nu mai este necesar.
- Shortcodes WordPress.
- Elementor.
- WPBakery.
- Mecanisme legacy de galerie.
- Resurse încărcate din wp-content ale vechiului website.
- Resurse încărcate din wp-includes.
- Configurații care necesită o instalare WordPress activă.
- Linkuri către pagini WordPress vechi care ar trebui să existe în noul website.
- Cod legacy și workaround-uri introduse exclusiv pentru compatibilitate cu WordPress.

Identifică imaginile, documentele, videoclipurile și celelalte resurse necesare care provin din vechiul WordPress.

Migrează resursele necesare în infrastructura noului website și actualizează referințele.

Păstrează conținutul legitim, imaginile originale, materialele educaționale și valoarea SEO acumulată.

Nu șterge conținut valoros doar pentru că provine din WordPress.

Prin eliminarea WordPress înțelegem eliminarea dependențelor operaționale și tehnice, nu eliminarea nejustificată a conținutului istoric sau a redirecturilor necesare pentru migrarea SEO.

Website-ul trebuie să funcționeze integral chiar dacă vechea instalare WordPress este dezactivată definitiv.

### 2.2. Separarea website-ului de tabere

Website-ul principal:

https://www.proerudio.ro

Website-ul dedicat taberelor:

https://tabere.proerudio.ro

Toate paginile dedicate taberelor vor fi gestionate separat, pe subdomeniul dedicat acestora.

Nu investi timp în optimizarea paginilor de tabere care urmează să fie eliminate din website-ul principal.

Identifică:

- Paginile de prezentare a taberelor.
- Paginile individuale ale taberelor.
- Formularele dedicate taberelor.
- Jurnalele de tabără.
- Galeriile dedicate taberelor.
- Componentele utilizate exclusiv pentru tabere.
- Asseturile utilizate exclusiv pentru tabere.
- Rutele vechi aferente acestora.
- Metadata și sitemap entries aferente taberelor.

Elimină aceste pagini din circuitul activ al website-ului principal și pregătește maparea redirecturilor permanente către destinațiile echivalente de pe subdomeniu.

Păstrează în website-ul principal:

- Linkurile de navigație către website-ul taberelor.
- Eventualele secțiuni scurte de promovare a taberelor.
- Articolele editoriale relevante care au valoare independentă.
- Resursele comune utilizate și de website-ul principal.

Butonul sau secțiunea Tabere din navigație trebuie să conducă direct către:

https://tabere.proerudio.ro

Verifică existența destinațiilor înainte de configurarea redirecturilor individuale.

Nu inventa URL-uri pe website-ul taberelor și nu redirecționa automat toate paginile istorice fără să analizezi relevanța destinației.

Nu modifica repository-ul separat al website-ului de tabere fără autorizare.

Problemele din audit care afectează exclusiv paginile de tabere pot fi închise prin eliminarea controlată din website-ul principal, migrare și redirecturi, în loc de refactorizarea unor pagini care nu vor mai exista aici.

Cursurile de vară nu trebuie confundate cu taberele.

Păstrează funcționalitățile, paginile și formularele aferente cursurilor de vară care aparțin școlii.

### 2.3. Identitate vizuală și branding

Păstrează identitatea vizuală Pro Erudio.

Nu transforma proiectul într-un template generic.

Păstrează:

- Logo-ul original.
- Culorile brandului.
- Imaginile autentice ale școlii.
- Identitatea educațională.
- Conținutul relevant.
- Elementele vizuale care funcționează deja.

Respectă paleta existentă, inclusiv culorile de brand utilizate în proiect, precum #19365c și #d4a843, dacă acestea sunt confirmate în design system.

Îmbunătățește designul acolo unde există probleme, dar evită redesignul complet și nejustificat al componentelor deja reușite.

Website-ul trebuie să transmită încredere, profesionalism, calitate educațională și siguranță pentru părinți, elevi și adolescenți.

## 3. ORCHESTRARE MULTI-AGENT

Identifică și utilizează agenții globali și locali configurați în Codex.

Mobilizează următoarea echipă:

### Agent 1 — Frontend Engineer

Responsabilități:

- React.
- TypeScript.
- Vite.
- Tailwind CSS.
- shadcn/ui.
- Arhitectura componentelor.
- Routing.
- SSG, prerendering și hidratare.
- Technical SEO.
- Refactorizare.
- Calitatea codului.

### Agent 2 — Backend Engineer

Responsabilități:

- Eliminarea dependențelor WordPress.
- API-uri independente.
- Formulare.
- Supabase și PostgreSQL, dacă sunt utilizate sau necesare.
- Integrarea emailurilor.
- Validarea server-side.
- Gestionarea erorilor.
- Persistența și integritatea datelor.

### Agent 3 — UI/UX Designer

Responsabilități:

- Design premium.
- Responsive design.
- Accesibilitate.
- Navigație.
- Design system.
- Conversion Rate Optimization.
- Formulare și parcursul utilizatorului.
- Ierarhia vizuală.

### Agent 4 — Security Engineer

Responsabilități:

- OWASP.
- Securitatea aplicației.
- Vulnerabilități și dependențe.
- Protejarea datelor personale.
- Protejarea datelor minorilor.
- Validarea și autorizarea operațiunilor.
- RLS, dacă există Supabase.
- Cookie consent.
- Security headers.
- API security.
- Managementul secretelor.

### Agent 5 — QA Engineer

Responsabilități:

- Playwright.
- Testare end-to-end.
- Regression testing.
- Testarea formularelor.
- Validarea tuturor rutelor.
- Testarea responsive.
- Verificarea browserelor.
- Testarea navigației.
- Identificarea bugurilor noi introduse în implementare.

### Agent 6 — Performance Engineer

Responsabilități:

- Core Web Vitals.
- Lighthouse.
- Bundle size.
- Optimizarea imaginilor.
- Lazy loading.
- Fonturi.
- Caching.
- Compresie.
- Network waterfall.
- Optimizarea JavaScript și CSS.

Agentul principal va coordona întreaga echipă, va stabili dependențele dintre task-uri, va consolida implementările și va valida rezultatul final.

### Reguli de colaborare

- Paralelizează toate sarcinile independente.
- Utilizează subagenți reali, dacă sunt disponibili.
- Nu permite agenților să editeze simultan aceleași fișiere.
- Distribuie responsabilitățile pe module și directoare.
- Identifică fișierele comune înainte de implementare.
- Integrează modificările controlat.
- După fiecare etapă, execută verificările relevante.
- Folosește agenți diferiți pentru implementare și validare, unde este posibil.
- Un agent nu trebuie să își declare singur implementarea corectă fără verificare.
- Dacă există o limită de agenți concurenți, lucrează în mai multe valuri.

## 4. SKILL-URI OBLIGATORII

Identifică skill-urile instalate global și local.

Citește integral instrucțiunile skill-urilor relevante înainte de implementare.

Utilizează, unde sunt aplicabile:

- vercel-react-best-practices
- vercel-composition-patterns
- frontend-design
- web-design-guidelines
- shadcn
- supabase-postgres-best-practices
- security-best-practices
- security-threat-model
- playwright
- webapp-testing
- vercel-optimize
- find-skills

Dacă există alte skill-uri instalate relevante pentru SEO, debugging, accessibility sau deployment, utilizează-le.

Nu presupune că un skill este instalat dacă nu îl găsești.

Nu instala automat skill-uri comunitare neverificate.

Nu aplica instrucțiuni specifice Vercel dacă website-ul este găzduit pe altă infrastructură și acestea nu sunt relevante.

## 5. CONSUMUL DE TOKENI ȘI RESURSE

Nu există un buget artificial de tokeni impus pentru acest task.

Prioritatea absolută este calitatea implementării și remedierea completă a problemelor.

- Nu reduce profunzimea analizelor pentru economisirea tokenilor.
- Nu testa doar homepage-ul pentru a economisi resurse.
- Nu elimina verificări importante din motive de cost.
- Nu evita utilizarea agenților specializați din motive de consum.
- Nu implementa soluții superficiale pentru a termina mai repede.
- Nu declara o problemă rezolvată doar pentru că build-ul trece.
- Nu limita numărul de fișiere analizate.
- Utilizează reasoning ridicat pentru problemele complexe.
- Utilizează contextul și instrumentele necesare pentru soluții robuste.

Totuși, evită munca redundantă și păstrează o orchestrare eficientă.

Dacă sarcina necesită multiple etape sau sesiuni de context, menține un document de progres care să permită continuarea fără pierderea informațiilor.

Nu abandona problemele restante odată ce primele etape sunt finalizate.

Respectă limitele reale ale platformei și continuă din ultimul checkpoint dacă acestea sunt atinse.

## 6. PREGĂTIREA IMPLEMENTĂRII

Înainte de modificări:

1. Analizează integral structura repository-ului.
2. Identifică stack-ul tehnic real.
3. Citește AGENTS.md și instrucțiunile proiectului.
4. Verifică git status.
5. Identifică modificările necomise ale utilizatorului.
6. Nu suprascrie și nu pierde modificările existente.
7. Inventariază toate rutele și paginile actuale.
8. Inventariază toate dependențele WordPress.
9. Inventariază toate formularele și endpoint-urile.
10. Identifică website-ul de tabere și rutele care vor fi eliminate.
11. Identifică resursele externe și asseturile locale.
12. Măsoară dimensiunea inițială a bundle-ului.
13. Execută verificările inițiale TypeScript, ESLint și build.
14. Identifică testele existente.
15. Creează un plan de implementare cu responsabilități și dependențe.
16. Creează un checklist individual pentru toate problemele A01–A41.

Dacă proiectul s-a modificat după audit, verifică starea actuală a fiecărei probleme.

Nu reimplementa inutil remedieri deja realizate, dacă poți demonstra că acestea funcționează corect.

După planificare, începe implementarea fără să aștepți o aprobare suplimentară pentru fiecare modificare tehnică.

Solicită informații doar atunci când lipsesc decizii comerciale, juridice, credențiale sau informații esențiale care nu pot fi deduse în siguranță.

Continuă celelalte task-uri independente în timp ce anumite informații rămân neconfirmate.

## 7. REMEDIEREA TUTUROR CELOR 41 DE PROBLEME

Următoarele constatări sunt obligatorii și trebuie urmărite individual.

### A01 — Vulnerabilitate Vite și expunerea serverului de dezvoltare

Severitate: Critical.

Auditul a identificat Vite 5.4.21 și configurarea host: "::", cu listener pe portul 8080.

Acțiuni:

- Verifică advisory-urile GHSA-p4f5-76q4-ffq7 și GHSA-fx2h-pf6j-xcff.
- Actualizează Vite la o versiune compatibilă și remediată pentru vulnerabilitățile relevante.
- Actualizează dependențele asociate dacă este necesar.
- Restricționează serverul de dezvoltare implicit la localhost.
- Permite accesul LAN numai prin configurare explicită, dacă este necesar.
- Verifică build-ul și compatibilitatea pluginurilor.
- Verifică dacă există alte vulnerabilități critice sau high în dependențele proiectului.
- Nu aplica upgrade-uri forțate care distrug compatibilitatea.
- Nu executa exploit-uri pentru confirmarea vulnerabilității.

### A02 — 55 de formulare placeholder în 54 de pagini

Severitate: High.

Auditul a identificat linkuri data-original-form care conduc către aceeași pagină și depind de vechiul WordPress.

Acțiuni:

- Identifică toate linkurile și formularele placeholder.
- Înlocuiește-le cu fluxuri reale de înscriere.
- Transmite automat contextul cursului, grupei sau ofertei selectate.
- Elimină CTA-urile de înscriere din arhivele fără ofertă activă, unde este justificat.
- Tratează separat paginile de tabere care vor fi eliminate.
- Verifică toate destinațiile CTA.

Condiție de acceptare: zero formulare placeholder în paginile active.

### A03 — Formulare dependente de WordPress și Contact Form 7

Severitate: High.

Fișiere relevante:

- CourseRegistrationForm.tsx
- SummerRegistrationForm.tsx

Acțiuni:

- Elimină POST-urile către WordPress.
- Elimină integrarea Contact Form 7.
- Creează sau reutilizează un backend independent.
- Verifică dacă există deja Supabase, Edge Functions, API PHP, Resend sau alte integrări potrivite.
- Reutilizează infrastructura existentă dacă este adecvată.
- Nu introduce servicii redundante fără justificare.
- Implementează validare server-side.
- Implementează trimiterea securizată a emailurilor.
- Implementează stări loading, success și error.
- Implementează protecție antispam.
- Nu expune cheile API în frontend.
- Verifică livrarea solicitărilor într-un mediu de test controlat.
- Dacă lipsesc credențialele sau domeniul de email verificat, pregătește integral integrarea și indică exact configurarea rămasă.

Condiție de acceptare: formularele pot funcționa fără WordPress.

### A04 — 14 destinații interne inexistente

Severitate: High.

Verifică și corectează inclusiv:

- /despre/
- /examene-cambridge/
- /blog/
- /intrebari-frecvente/
- /politica-confidentialitate/
- /cookies/
- /declaratie-de-consimtamant/
- /regulament-de-ordine-interioara/
- /author/proerudio/
- /author/mmihai/
- URL-urile vechi pentru taberele Grosvenor, Dublin, Moinești și Poiana Mărului.

Acțiuni:

- Identifică paginile echivalente existente.
- Actualizează linkurile interne.
- Creează pagini lipsă doar atunci când sunt necesare.
- Configurează redirecturi pentru URL-urile istorice.
- Corectează footerul și navigația globală.
- Publică documentele juridice autentice existente.
- Nu inventa documente juridice definitive.
- Dacă documentele nu sunt disponibile, marchează clar necesitatea furnizării lor.
- Nu permite utilizatorilor să accepte documente inexistente.

Condiție de acceptare: zero linkuri interne defecte în paginile publice active.

### A05 — Embeduri externe fără mecanism de consimțământ

Severitate: High.

Fișiere relevante:

- DiplomasFacebookPost.tsx
- ContactDetails.tsx

Acțiuni:

- Implementează un sistem de gestionare a consimțământului.
- Include Acceptă toate, Refuză toate și Personalizează.
- Oferă posibilitatea modificării și retragerii consimțământului.
- Controlează încărcarea Facebook SDK, YouTube, Google Maps și a altor embeduri neesențiale.
- Utilizează preview-uri locale și încărcare după acord, unde este necesar.
- Verifică request-urile efectuate înainte și după consimțământ.
- Nu considera că lazy loading reprezintă un mecanism de consimțământ.

Păstrează separat analiza juridică de implementarea tehnică.

### A06 — Posibila expunere a diplomelor și datelor minorilor

Severitate: High.

Pagină:

/da-valoare-diplomelor-tale/

Acțiuni:

- Elimină solicitarea publicării necontrolate a diplomelor și informațiilor personale în comentarii Facebook.
- Propune și implementează o alternativă care respectă confidențialitatea.
- Utilizează un canal privat și securizat dacă infrastructura și scopul permit.
- Include instrucțiuni de anonimizare.
- Ține cont de implicarea părinților și de protejarea datelor minorilor.
- Nu solicita date suplimentare inutile.

### A07 — Pagini duplicate indexabile

Severitate: Medium.

Perechi identificate:

- Homepage și /pro-erudio-2/
- Englishland și varianta -2.
- /contact/ și /contact-2/
- Moinești 2026 și varianta fără an.
- Poiana Mărului 2026 și 2025.

Acțiuni:

- Stabilește URL-urile principale.
- Consolidează conținutul duplicat unde este justificat.
- Configurează redirecturi permanente către destinații echivalente.
- Actualizează toate linkurile interne.
- Exclude URL-urile duplicate din sitemap.
- Verifică canonical URLs.
- Tratează separat paginile de tabere.

Nu elimina automat pagini istorice distincte dacă acestea au valoare proprie.

### A08 — Metadata lipsă sau duplicate

Severitate: Medium.

Auditul a identificat:

- Meta descriptions lipsă pe Contact.
- 8 grupuri de titluri identice.
- 12 grupuri de descrieri identice.

Acțiuni:

- Analizează metadata tuturor paginilor păstrate.
- Creează titluri SEO relevante și unice.
- Creează meta descriptions relevante și unice.
- Adaptează metadata la intenția paginilor.
- Evită keyword stuffing.
- Păstrează denumirile comerciale corecte.
- Centralizează generarea metadata.

Nu optimiza metadata paginilor care vor fi eliminate.

### A09 — Limba HTML incorectă

Severitate: Medium.

Toate cele 205 pagini aveau lang="en", deși conținutul predominant este în limba română.

Acțiuni:

- Setează lang="ro" pentru paginile în română.
- Utilizează marcaje de limbă locală pentru fragmente în alte limbi atunci când este relevant.
- Asigură consistența între HTML-ul prerandat și aplicația React.

### A10 — Lipsa structured data

Severitate: Medium.

Implementează JSON-LD relevant și valid, folosind numai informații reale.

Analizează utilizarea:

- Organization.
- EducationalOrganization.
- BreadcrumbList.
- LocalBusiness, dacă este justificat.
- Course.
- CourseInstance.
- Event.
- Person.
- WebSite.
- Article sau BlogPosting.

Verifică documentația oficială actuală Google și Schema.org.

Nu inventa recenzii, ratinguri, prețuri, certificări sau alte informații.

Distinge între validitatea Schema.org și eligibilitatea pentru Google rich results.

### A11 — Open Graph și social metadata incomplete

Severitate: Medium.

Auditul a identificat 23 de pagini fără og:image și metadata inconsistente.

Acțiuni:

- Implementează un generator comun de metadata.
- Corectează Open Graph.
- Implementează Twitter Cards.
- Asigură imagini sociale valide.
- Creează un fallback branded utilizând resurse autentice ale brandului, dacă este necesar.
- Verifică URL-urile absolute.
- Actualizează metadata la navigarea între rutele React.
- Asigură prezența metadata în HTML-ul inițial generat.

### A12 — 19 pagini fără linkuri interne de intrare

Severitate: Medium.

Auditul a identificat:

- 12 pagini de profesori.
- 3 calendare.
- Un articol.
- 3 variante experimentale.

Acțiuni:

- Identifică paginile orfane.
- Adaugă linkuri contextuale pentru paginile relevante.
- Leagă profilurile profesorilor de paginile echipei.
- Îmbunătățește internal linking.
- Arhivează sau consolidează paginile experimentale.
- Nu păstra pagini inutile doar pentru a menține numărul inițial de rute.

### A13 — Imagini foarte mari

Severitate: High.

Auditul a identificat 22 de imagini bundled peste 1 MB, inclusiv o imagine de aproximativ 6,1 MB pe Arts & Crafts.

Acțiuni:

- Inventariază imaginile utilizate în website.
- Redimensionează imaginile în funcție de utilizarea lor reală.
- Generează WebP și AVIF unde este potrivit.
- Implementează picture, srcset și sizes.
- Utilizează variante responsive.
- Optimizează separat imaginile hero.
- Evită încărcarea imaginilor desktop foarte mari pe mobil.
- Păstrează calitatea vizuală.
- Nu modifica distructiv imaginile originale fără păstrarea unei copii.
- Previne CLS prin rezervarea dimensiunilor imaginilor.

Compară dimensiunile înainte și după optimizare.

### A14 — Galerii cu sute de imagini încărcate eager

Severitate: High.

Auditul a identificat:

- 357 imagini pe pagina Tabără în Anglia 2018.
- 181 imagini pe pagina Atelierul de Crăciun 2017.

Acțiuni:

- Nu optimiza galeriile de tabere eliminate din website-ul principal.
- Pentru galeriile păstrate, implementează thumbnailuri optimizate.
- Implementează lazy loading.
- Implementează paginare, load more sau încărcare progresivă dacă este necesar.
- Elimină dependențele de galeriile WordPress.
- Utilizează lightbox accesibil.
- Migrează imaginile necesare.
- Păstrează galeriile și resursele editoriale relevante.

### A15 — Bundle JavaScript prea mare

Severitate: Medium.

Referință inițială:

- Entry JavaScript: 633.807 bytes.
- pages.json minificat: 249.989 bytes.

Acțiuni:

- Separă manifestul de routing de conținut și metadata.
- Evită trimiterea întregului catalog editorial la fiecare vizitator.
- Implementează dynamic imports.
- Optimizează code splitting.
- Elimină importurile inutile.
- Analizează dependențele mari.
- Optimizează tree shaking.
- Măsoară dimensiunea raw și gzip înainte și după.

Nu sacrifica SEO sau funcționarea website-ului pentru reducerea artificială a bundle-ului.

### A16 — Utilizarea createRoot peste HTML-ul SSG

Severitate: Medium.

Fișier relevant:

src/main.tsx

Acțiuni:

- Analizează implementarea SSG existentă.
- Corectează mecanismul de hidratare.
- Utilizează o strategie compatibilă cu React și sistemul de prerendering.
- Asigură consistența dintre HTML-ul generat și arborele client.
- Elimină hydration mismatch.
- Verifică toate rutele generate.
- Evită recrearea inutilă a DOM-ului.

Păstrează avantajele SEO ale HTML-ului prerandat.

### A17 — MutationObserver global și rescrierea linkurilor

Severitate: Medium.

Fișier relevant:

SiteRouting.tsx

Acțiuni:

- Elimină scanările globale inutile ale DOM-ului.
- Elimină căutările repetate în catalog.
- Normalizează linkurile la nivelul generării și componentelor.
- Utilizează mapări eficiente ale rutelor.
- Actualizează referințele istorice în sursă.
- Păstrează comportamentul corect al linkurilor externe și interne.

### A18 — Extragerea fragilă a datelor din JSX

Severitate: Medium.

Fișiere relevante:

- CourseDetailsCard.tsx
- ContentPresentation.tsx

Acțiuni:

- Înlocuiește euristicile bazate pe taguri, clase CSS și structură DOM.
- Creează modele de date tipizate.
- Definește explicit datele cursurilor și ofertelor.
- Centralizează datele relevante.
- Utilizează props explicite.
- Refactorizează componentele reutilizabile.
- Păstrează integral informațiile comerciale.
- Previne pierderea datelor în timpul refactorizării.

### A19 — Lipsa Error Boundary pentru rutele lazy

Severitate: Medium.

Fișier relevant:

App.tsx

Acțiuni:

- Implementează Error Boundary.
- Gestionează erorile dynamic import.
- Oferă mesaje utile utilizatorului.
- Implementează retry controlat.
- Gestionează asseturile vechi după deployment.
- Evită buclele infinite de refresh.
- Testează comportamentul în cazul unui chunk indisponibil.

### A20 — TypeScript și ESLint insuficient de stricte

Severitate: Low.

Auditul a identificat:

- 2 erori ESLint.
- 7 warnings.
- Configurații TypeScript stricte dezactivate.

Acțiuni:

- Rezolvă erorile și warningurile existente.
- Elimină tipurile any nejustificate.
- Îmbunătățește type safety.
- Activează gradual regulile stricte compatibile.
- Nu ascunde erorile prin @ts-ignore sau dezactivarea ESLint.
- Refactorizează corect codul problematic.
- Verifică toate utilizările componentelor comune.

### A21 — Probleme de accesibilitate ale navigației

Severitate: Medium.

Fișier relevant:

EnhancedHeader.tsx

Acțiuni:

- Corectează deschiderea și închiderea meniurilor.
- Permite închiderea cu Escape inclusiv când pointerul se află pe trigger.
- Restabilește focusul pe butonul corect după închiderea meniului mobil.
- Verifică Tab și Shift+Tab.
- Utilizează atribute ARIA corecte.
- Verifică comportamentul desktop și mobil.

### A22 — Lightbox fără focus management

Severitate: Medium.

Fișier relevant:

ContentPageLayout.tsx

Acțiuni:

- Utilizează un Dialog accesibil.
- Implementează focus trap.
- Restabilește focusul după închidere.
- Gestionează Escape.
- Previne interacțiunea neintenționată cu fundalul.
- Verifică navigarea integrală prin tastatură.

### A23 — Lipsa skip navigation

Severitate: Medium.

Acțiuni:

- Adaugă un link Skip to content adaptat limbii române.
- Fă-l vizibil la focus.
- Direcționează focusul către conținutul principal.
- Ține cont de headerul fix.
- Testează navigarea exclusiv cu tastatura.

### A24 — Imagini fără atribut alt

Severitate: Low.

Auditul a identificat cinci imagini fără atribut alt.

Acțiuni:

- Verifică toate imaginile din paginile păstrate.
- Adaugă alt descriptiv unde imaginea transmite informații.
- Utilizează alt="" pentru imaginile strict decorative.
- Evită descrierile generice și keyword stuffing.
- Nu inventa identitatea persoanelor din fotografii.

### A25 — Formularul și informațiile importante sunt prea jos

Severitate: High.

Auditul a identificat:

- Formular anual la aproximativ 1.857 px pe mobil.
- Preț Englishland la aproximativ 5.206 px.
- Comparația cursurilor de germană la aproximativ 2.424 px.

Acțiuni:

- Mută formularul anual aproape de începutul paginii.
- Prezintă informațiile esențiale imediat după hero.
- Include, dacă sunt disponibile și confirmate: vârsta, nivelul, programul, frecvența, prețul și locația.
- Mută explicațiile lungi după informațiile necesare deciziei.
- Elimină introducerile repetitive.
- Îmbunătățește parcursul conversiei.
- Păstrează conținutul editorial relevant pentru SEO.

Aplică principii similare tuturor paginilor de curs.

### A26 — Navigația desktop este ascunsă inutil

Severitate: Medium.

Auditul a identificat că la 1440 px sunt afișate doar logo-ul și hamburgerul.

Acțiuni:

- Redesign responsiv al navigației.
- Reorganizează categoriile principale.
- Utilizează dropdown-uri sau mega-menu dacă sunt justificate.
- Afișează navigația desktop la dimensiunile uzuale unde aceasta încape.
- Păstrează CTA-ul principal vizibil.
- Asigură navigarea corectă pe mobil.
- Evită overflow și suprapuneri.

Testează în special 1024, 1280, 1366, 1440 și 1920 px.

### A27 — Pierderea contextului cursului la înscriere

Severitate: Medium.

Acțiuni:

- Creează un catalog unic de cursuri și grupe.
- Transmite identificatorul cursului selectat către formular.
- Transmite grupa sau nivelul selectat.
- Preselectează automat valorile.
- Permite modificarea selecției de către utilizator.
- Completează lista de cursuri disponibile în formular.
- Validează identificatorii și opțiunile server-side.

Aplică soluția pentru toate cursurile eligibile.

### A28 — Validarea insuficientă a formularului anual

Severitate: Medium.

Auditul a demonstrat că formularul acceptă valori evident invalide pentru telefon și data nașterii, precum și selecții obligatorii necompletate.

Acțiuni:

- Implementează validare client-side și server-side.
- Utilizează o schemă comună de validare unde este posibil.
- Validează formatul emailului.
- Validează telefonul fără a exclude nejustificat numere internaționale.
- Validează datele calendaristice.
- Validează selecturile obligatorii.
- Validează consimțămintele necesare.
- Gestionează mesaje de eroare clare.
- Nu permite bypass-ul validării prin modificarea frontendului.

### A29 — Erori incomplete în formularul de vară

Severitate: Medium.

Acțiuni:

- Asociază erorile API tuturor controalelor.
- Include selecturi, checkboxuri și câmpuri complexe.
- Implementează aria-invalid și aria-describedby.
- Adaugă sumarul erorilor dacă este necesar.
- Mută focusul la prima eroare.
- Păstrează valorile valide introduse de utilizator.

### A30 — Lipsa autocomplete în formulare

Severitate: Low.

Acțiuni:

- Configurează autocomplete semantic pentru nume, prenume, telefon, email și adresă, unde aceste câmpuri sunt necesare.
- Utilizează tipurile de input corecte.
- Optimizează tastatura mobilă.
- Simplifică instrucțiunile.
- Distinge datele părintelui de datele copilului.

### A31 — Butonul WhatsApp se suprapune peste formular

Severitate: Low.

Acțiuni:

- Corectează poziționarea butonului floating.
- Evită suprapunerea peste inputuri și CTA-uri.
- Utilizează safe-area-inset unde este necesar.
- Ascunde sau repoziționează contextual butonul în timpul completării formularelor.
- Păstrează accesul facil la WhatsApp în restul website-ului.

Testează toate rezoluțiile mobile.

### A32 — Intervalul de vârstă contradictoriu

Severitate: High.

Auditul a identificat:

- Key/Preliminary: 12–14 ani pe homepage.
- Key/Preliminary: 12–18 ani în pagina detaliată.

Acțiuni:

- Identifică informația comercială corectă din sursele aprobate.
- Centralizează intervalele de vârstă.
- Utilizează aceeași sursă de date în carduri, pagini, metadata și formulare.
- Nu decide arbitrar care interval este corect.
- Dacă informația nu poate fi confirmată, marcheaz-o pentru aprobarea școlii și finalizează infrastructura necesară.

### A33 — Calendare vechi și perioade contradictorii

Severitate: High.

Verifică inclusiv:

- Editor’s Club.
- Cursurile de dans.
- The Earth Is Alive.
- British Games.
- It’s Funny and You Know It.
- Successful Writers.
- Cursurile de dezvoltare personală.
- Calendarele și articolele istorice.
- Ofertele cu date din 2018–2020.
- Ofertele de tabere 2026.

Acțiuni:

- Inventariază toate datele și perioadele comerciale.
- Distinge oferta activă de arhive.
- Elimină CTA-urile active aferente ofertelor expirate.
- Adaugă etichete de arhivă unde este relevant.
- Corectează contradicțiile bazându-te pe informații confirmate.
- Centralizează perioadele și statusul cursurilor.
- Nu șterge articole vechi cu valoare SEO.
- Nu inventa date noi pentru 2027.
- Păstrează separat necesitatea aprobării comerciale.
- Tratează taberele prin separarea pe subdomeniu.

### A34 — Greșeli gramaticale și editoriale

Severitate: Low.

Exemple:

- „nu vom lasă”
- „activițăți”
- „trașă”

Acțiuni:

- Verifică toate textele publice păstrate.
- Corectează ortografia și gramatica.
- Corectează diacriticele.
- Verifică textele în engleză.
- Uniformizează terminologia Cambridge.
- Utilizează denumirile corecte ale examenelor.
- Elimină repetițiile inutile.
- Păstrează sensul și informațiile comerciale.

Nu transforma textele în conținut generic sau artificial.

### A35 — Imagine lipsă în șase pagini de tabere

Severitate: Medium.

Asset identificat:

/assets/online%20test-jrw4WuDm.avif

Acțiuni:

- Verifică dacă assetul este folosit și în website-ul principal.
- Dacă este utilizat exclusiv de paginile de tabere eliminate, închide constatarea prin eliminarea acelor referințe.
- Dacă este utilizat în pagini păstrate, înlocuiește referințele defecte cu asseturi valide.
- Verifică întregul website pentru imagini locale lipsă.
- Implementează verificări automate ale resurselor generate.

### A36 — Lipsa trackingului conversiilor

Severitate: Informational.

Implementează infrastructura tehnică pentru:

- Google Tag Manager.
- Google Analytics 4.
- Google Consent Mode v2.
- Meta Pixel, dacă este aprobat și relevant.
- Evenimente de înscriere.
- Click-to-call.
- Click pe WhatsApp.
- Click pe email.
- Finalizarea formularelor.
- Alte conversii relevante.

Reguli:

- Nu inventa GTM Container IDs, Measurement IDs sau Pixel IDs.
- Utilizează identificatorii reali existenți, dacă sunt configurați.
- Inițializează consimțământul înaintea tagurilor relevante.
- Nu transmite nume, telefoane, emailuri sau informații despre copii în analytics.
- Nu declanșa conversii la formulare eșuate.
- Previne evenimentele duplicate.
- Pregătește un document de configurare pentru echipa de marketing.
- Verifică implementarea pe Accept, Refuz și Personalizare.

### A37 — Security headers neverificate

Severitate: Medium.

Verifică și pregătește configurația necesară pentru infrastructura reală de hosting:

- Content-Security-Policy.
- frame-ancestors.
- X-Content-Type-Options.
- Referrer-Policy.
- Permissions-Policy.
- HSTS, doar când configurația HTTPS este confirmată.
- CORS securizat unde este relevant.
- Protecție împotriva framingului neautorizat.

Nu activa politici care blochează funcționalități legitime fără testare.

Dacă website-ul este destinat găzduirii cPanel/Apache, pregătește o configurație .htaccess adecvată și documentată.

Nu declara header-ele active în producție până când acestea nu sunt verificate efectiv.

### A38 — Cache și compresie neverificate

Severitate: Medium.

Acțiuni:

- Configurează cache pentru asseturi versionate.
- Configurează revalidarea HTML-ului.
- Pregătește Brotli și gzip în funcție de hosting.
- Optimizează cachingul imaginilor, fonturilor, CSS și JavaScript.
- Previne utilizarea unor versiuni incompatibile de chunkuri după deployment.
- Documentează setările necesare pe hosting.
- Verifică headerele reale dacă există un mediu de test disponibil și autorizat.

### A39 — Backendul formularelor și emailurilor neverificat

Severitate: Medium.

Având în vedere eliminarea WordPress, implementează sau verifică integral noul backend.

Acoperă:

- Validarea server-side.
- Rate limiting.
- Antispam.
- Protecția secretelor.
- Gestionarea erorilor.
- Accesul la date.
- Retenția datelor.
- Livrarea emailurilor.
- Logging securizat.
- Protejarea datelor minorilor.
- RLS și Storage policies, dacă este utilizat Supabase.

Nu introduce un backend WordPress alternativ.

Nu trimite emailuri reale către elevi sau părinți în timpul testelor.

### A40 — Colectarea excesivă sau nejustificată a datelor

Severitate: Medium.

Auditul a identificat solicitarea unor informații precum:

- Data nașterii.
- Școala și clasa.
- Adresa stradală.

Acțiuni:

- Inventariază toate câmpurile colectate.
- Identifică scopul fiecărui câmp.
- Distinge solicitarea inițială de înscrierea contractuală.
- Minimizează datele solicitate la primul contact.
- Evită solicitarea datelor sensibile sau inutile.
- Documentează datele care necesită aprobare comercială sau juridică.
- Nu elimina câmpuri necesare contractual fără confirmare.
- Asigură protejarea informațiilor personale despre minori.

### A41 — Posibila duplicare a înscrierilor după timeout

Severitate: Low.

Acțiuni:

- Implementează idempotency pentru operațiunile de înscriere.
- Previne dublarea accidentală a cererilor.
- Dezactivează submit multiplu pe durata procesării.
- Gestionează retry după timeout.
- Asigură deduplicarea server-side.
- Testează scenarii cu request procesat, dar răspuns pierdut.
- Nu considera dezactivarea butonului suficientă pentru deduplicarea backendului.

## 8. SEO TEHNIC SUPLIMENTAR

După remedierea constatărilor individuale, verifică integral SEO tehnic al website-ului rezultat.

Verifică:

- Sitemap.xml.
- Robots.txt.
- Canonical URLs.
- HTTP status codes.
- Pagina 404.
- Indexabilitatea.
- Redirecturile permanente.
- Redirect chains.
- Broken links.
- Duplicate content.
- Internal linking.
- Paginile orfane.
- Meta descriptions.
- Meta titles.
- Heading hierarchy.
- Open Graph.
- Structured data.
- HTML prerandat.
- Accesibilitatea conținutului pentru crawlere.
- Slugs și structura URL-urilor.
- SEO local.
- Informațiile despre sedii.
- Numele, adresa și telefonul școlii.

Creează un inventar al URL-urilor înainte și după migrare.

Pentru paginile eliminate, documentează destinația corectă, unde aceasta există.

Nu pierde inutil valoarea SEO acumulată de vechiul website.

Nu promite poziții Google sau rich results garantate.

## 9. DESIGN ȘI CONVERSION RATE OPTIMIZATION

După implementările tehnice, realizează o analiză vizuală completă.

Corectează problemele privind:

- Spacing.
- Padding și margin.
- Alinieri.
- Tipografie.
- Contrast.
- Ierarhia vizuală.
- Consistența componentelor.
- Layoutul cardurilor.
- Consistența butoanelor.
- Hero sections.
- Header.
- Footer.
- Formulare.
- Calitatea navigației.
- Experiența mobilă.
- Hover și focus states.
- Loading states.
- Empty states.
- Error states.
- Animații excesive.
- Conținut repetitiv.
- CTA-uri slab poziționate.

Păstrează componentele care funcționează corect.

Website-ul trebuie să aibă aspectul unei platforme educaționale premium, nu al unui website generic generat de AI.

Optimizează parcursul:

Vizitator → identificarea cursului potrivit → informații relevante → înscriere → confirmare.

Nu inventa testimoniale, rezultate, certificări, profesori sau statistici.

## 10. RESPONSIVE DESIGN

Testează website-ul la minimum următoarele lățimi:

- 320 px.
- 375 px.
- 390 px.
- 430 px.
- 768 px.
- 1024 px.
- 1280 px.
- 1366 px.
- 1440 px.
- 1920 px.
- 2560 px.

Verifică:

- Overflow orizontal.
- Texte tăiate.
- Elemente suprapuse.
- Imagini deformate.
- Butoane prea mici.
- Meniuri defecte.
- Modale.
- Dropdown-uri.
- Carduri.
- Formulare.
- Sticky elements.
- Butonul WhatsApp.
- Layout shift.

Rulează verificări automate asupra tuturor rutelor păstrate și inspecții vizuale aprofundate asupra tuturor tipurilor distincte de layout și pagină.

Nu declara că ai verificat vizual fiecare pagină dacă ai realizat numai teste automate.

## 11. ACCESIBILITATE

Urmărește criteriile relevante WCAG 2.2 AA.

Verifică:

- Contrast.
- Navigare prin tastatură.
- Focus indicators.
- Focus management.
- Semantic HTML.
- Heading hierarchy.
- ARIA.
- Alt text.
- Form labels.
- Mesaje de eroare.
- Reduced motion.
- Dimensiunile elementelor interactive.
- Zoom 200%.
- Dialoguri.
- Meniuri și dropdown-uri.
- Accesibilitatea formularelor.
- Screen reader compatibility, în limita instrumentelor disponibile.

Utilizează axe-core sau alte instrumente automatizate dacă sunt potrivite.

Completează verificările automate cu teste manuale.

Nu declara conformitate WCAG integrală fără dovezi suficiente.

## 12. PERFORMANȚĂ

Optimizează și măsoară:

- LCP.
- CLS.
- TBT.
- FCP.
- INP, unde există măsurători adecvate.
- TTFB.
- JavaScript bundle.
- CSS bundle.
- Numărul de request-uri.
- Dimensiunea imaginilor.
- Third-party scripts.
- Fonturile.
- Network waterfall.
- Caching.
- Compresie.

Utilizează Lighthouse și Playwright pentru pagini reprezentative, inclusiv:

- Homepage.
- Contact.
- Înscriere anuală.
- Înscriere cursuri de vară.
- Pagină de curs.
- Pagină de examen Cambridge.
- Galerie foto.
- Articol.

Țintește, în condiții de test reproductibile:

- Lighthouse Performance: minimum 90.
- Lighthouse SEO: minimum 95.
- Lighthouse Accessibility: minimum 95.
- Lighthouse Best Practices: minimum 95.
- LCP: maximum 2,5 secunde.
- CLS: maximum 0,1.
- INP: maximum 200 ms, unde poate fi măsurat valid.

Acestea sunt obiective, nu permisiunea de a inventa scoruri sau de a manipula testele.

Nu elimina funcționalități legitime doar pentru a obține un scor mai bun.

Separă datele de laborator de datele reale Core Web Vitals.

Documentează condițiile de măsurare înainte și după optimizare.

## 13. SECURITATE GENERALĂ

După implementare, realizează un nou audit de securitate neintruziv.

Verifică:

- XSS.
- SQL Injection.
- CSRF.
- IDOR.
- Broken Access Control.
- Input validation.
- Output sanitization.
- Rate limiting.
- Protecția formularelor.
- Gestionarea secretelor.
- Variabilele de mediu.
- CORS.
- Open redirects.
- Dependency vulnerabilities.
- Security headers.
- Storage policies.
- Accesul la informațiile personale.
- Logging și error handling.
- Expunerea datelor în răspunsurile API.

Nu executa atacuri active asupra serviciilor de producție.

Nu include chei API sau secrete în raport.

Nu include fișiere .env cu credențiale reale în Git.

Asigură existența unui .env.example fără secrete, dacă proiectul utilizează variabile de mediu.

## 14. TESTARE END-TO-END ȘI REGRESSION TESTING

Nu considera task-ul finalizat până când QA Engineer nu validează implementările.

Utilizează Playwright și instrumentele relevante.

Testează:

- Toate rutele active.
- Toate linkurile interne.
- Navigația desktop.
- Navigația mobilă.
- Dropdown-uri.
- Meta tags.
- Sitemap.
- Redirecturi.
- Refresh pe rute interne.
- Back și Forward.
- Formulare valide.
- Formulare invalide.
- Câmpuri obligatorii.
- Submit multiplu.
- Timeout.
- Erori API.
- Mesajele success și error.
- Preselectarea cursului.
- Cookie consent.
- Blocarea embedurilor înainte de acord.
- Evenimentele de analytics.
- Galerii.
- Lightbox.
- PDF-uri și documente.
- Imagini.
- Videoclipuri.
- Butonul WhatsApp.
- Navigarea cu tastatura.
- Responsive design.
- Console errors.
- Network errors.
- Hydration errors.
- Dynamic import failures.
- Paginile 404.

Verifică browserele disponibile:

- Chromium.
- Firefox.
- WebKit.
- Edge, dacă este disponibil.

Utilizează date fictive de test.

Utilizează medii locale, staging sau mock-uri pentru operațiunile care trimit emailuri ori modifică date.

Nu introduce înscrieri false în baza de date de producție.

## 15. PRODUCTION READINESS

Verifică pregătirea pentru deployment pe domeniul final.

Asigură-te că:

- Build-ul de producție funcționează.
- Toate paginile necesare sunt generate.
- Nu există rute importante lipsă.
- Nu există dependențe operaționale WordPress.
- Nu există secrete în bundle.
- Nu există URL-uri localhost în build.
- Nu există API endpoints invalide.
- Nu există resurse WordPress necesare la runtime.
- Formularele sunt configurabile și independente.
- Sitemap-ul conține numai URL-uri corecte.
- Website-ul de tabere este separat.
- Configurațiile de hosting sunt documentate.
- Redirecturile vechi sunt pregătite.
- Pagina 404 funcționează corect.
- Actualizarea website-ului nu introduce probleme de cache.

Dacă hostingul final este cPanel, verifică suplimentar:

- Compatibilitatea Apache.
- .htaccess.
- Rewrite rules.
- Fallback-ul pentru routing.
- Servirea corectă a HTML-ului prerandat.
- Redirecturile 301.
- Content types.
- Security headers.
- Caching.
- Compresie.
- Compatibilitatea backendului ales.

Nu publica automat website-ul și nu executa deployment în producție fără aprobarea mea.

## 16. ORDINEA IMPLEMENTĂRII

Organizează activitatea în următoarele etape:

### Faza 1 — Inventariere și securitate critică

- Baseline tehnic.
- Tracking A01–A41.
- Actualizarea Vite.
- Auditul dependențelor.
- Planul de eliminare WordPress.
- Inventarul rutelor de tabere.

### Faza 2 — Arhitectură și migrare

- Eliminarea rutelor de tabere din website-ul principal.
- Maparea redirecturilor.
- Migrarea resurselor necesare.
- Eliminarea dependențelor WordPress.
- Implementarea backendului independent.

### Faza 3 — Formulare și conversii

- Formulare funcționale.
- Catalog unic de cursuri.
- Preselectarea ofertelor.
- Validarea client și server.
- Antispam.
- Idempotency.
- Email.
- Documente și consimțăminte.

### Faza 4 — Frontend și arhitectură

- Routing.
- Hidratare.
- Refactorizare.
- Eliminarea euristicilor fragile.
- Tipizare.
- Error boundaries.
- ESLint.

### Faza 5 — SEO și conținut

- Metadata.
- Structured data.
- Duplicate content.
- Internal linking.
- Sitemap.
- Canonical URLs.
- Corectură editorială.
- Arhive.
- Consistența ofertelor.

### Faza 6 — Design, UX și accesibilitate

- Header.
- Footer.
- Formulare.
- Ierarhia informațiilor.
- Responsive design.
- Focus management.
- Galerii.
- Parcursul utilizatorului.

### Faza 7 — Performanță

- Optimizarea imaginilor.
- Bundle splitting.
- Lazy loading.
- Fonturi.
- Third-party scripts.
- Caching.
- Compresie.

### Faza 8 — Tracking și confidențialitate

- Cookie consent.
- Google Consent Mode v2.
- GTM și GA4.
- Evenimente de conversie.
- Embeduri externe.
- Protecția datelor.

### Faza 9 — QA complet

- Regression testing.
- Playwright.
- Lighthouse.
- TypeScript.
- ESLint.
- Build.
- Verificarea tuturor rutelor.
- Security review.

### Faza 10 — Audit final independent

Solicită agenților să verifice implementările realizate de ceilalți agenți.

Identifică eventualele regresii.

Remediază problemele nou descoperite care intră în scopul proiectului.

Execută din nou testele după remediere.

Nu te opri după prima rundă de implementare dacă mai există probleme confirmate.

## 17. DOCUMENTAȚIE ȘI RAPORTARE

Creează un director dedicat documentației tehnice, respectând structura existentă a proiectului.

Include documentele următoare sau echivalentele acestora dacă există deja o convenție:

- AUDIT_REMEDIATION_TRACKER.md
- WORDPRESS_MIGRATION_REPORT.md
- URL_REDIRECT_MAP.md
- SEO_IMPLEMENTATION_REPORT.md
- PERFORMANCE_REPORT.md
- SECURITY_REPORT.md
- QA_TEST_REPORT.md
- DEPLOYMENT_GUIDE.md
- PRODUCTION_READINESS_REPORT.md

### Tracker A01–A41

Pentru fiecare dintre cele 41 de probleme, prezintă:

- ID.
- Descrierea inițială.
- Severitate.
- Agent responsabil.
- Soluția implementată.
- Fișiere modificate.
- Teste executate.
- Dovezi.
- Rezultat.
- Status final.

Statusuri permise:

- RESOLVED.
- ALREADY RESOLVED.
- RESOLVED BY MIGRATION.
- PARTIALLY RESOLVED.
- BLOCKED BY EXTERNAL DEPENDENCY.
- PENDING BUSINESS APPROVAL.
- PENDING LEGAL APPROVAL.
- PENDING PRODUCTION VERIFICATION.

Nu marca o problemă RESOLVED dacă funcționalitatea nu a fost verificată suficient.

## 18. RAPORTUL FINAL

La final, prezintă un raport complet în limba română.

### A. Executive Summary

Include:

- Numărul inițial de probleme: 41.
- Numărul problemelor rezolvate.
- Numărul problemelor rezolvate prin migrare.
- Numărul problemelor deja rezolvate anterior.
- Numărul problemelor parțial rezolvate.
- Numărul problemelor care necesită informații sau aprobări externe.
- Numărul problemelor noi identificate și remediate.
- Numărul paginilor inițiale și finale.
- Numărul paginilor consolidate.
- Numărul rutelor de tabere eliminate.
- Numărul redirecturilor pregătite.
- Numărul testelor executate.
- Numărul testelor trecute și eșuate.

### B. Tabelul complet A01–A41

Prezintă toate cele 41 de probleme individual, fără excepție.

### C. WordPress Migration Report

Demonstrează că website-ul nu mai depinde operațional de WordPress.

Include:

- Endpoint-uri eliminate.
- Formulare migrate.
- Resurse migrate.
- Dependențe eliminate.
- Componente legacy eliminate.
- Referințe rămase și motivul existenței lor.

### D. Scorecard înainte și după

Compară pe baza acelorași criterii:

- UI/UX Design.
- Responsive Design.
- Branding.
- SEO tehnic.
- On-Page SEO.
- Local SEO.
- Marketing și CRO.
- Calitatea conținutului.
- Frontend Code Quality.
- Backend Code Quality.
- Security.
- GDPR și Tracking.
- Performance.
- Accessibility.
- Functional QA.
- Scalability.
- Maintainability.

Utilizează dovezi concrete.

Nu inventa scoruri pentru categorii neverificate.

### E. Performance comparison

Prezintă valorile înainte și după pentru:

- JavaScript bundle.
- CSS bundle.
- Dimensiunea imaginilor.
- Request-uri.
- Lighthouse.
- Core Web Vitals, unde sunt disponibile.

### F. Lista fișierelor modificate

Grupează modificările după module și responsabilități.

### G. Configurări necesare din partea mea

Prezintă concis toate acțiunile externe necesare, precum:

- Variabile de mediu.
- Configurație email.
- Domeniu de trimitere verificat.
- GTM IDs.
- GA4 IDs.
- Meta Pixel IDs.
- Documente juridice.
- Confirmarea programelor și prețurilor.
- Configurații cPanel.
- Configurații DNS.
- Verificarea redirecturilor.
- Deployment.

Nu bloca implementările independente dacă aceste informații lipsesc.

### H. Verdict final

Răspunde explicit:

1. Sunt toate cele 41 de probleme adresate?
2. Este website-ul complet independent de WordPress?
3. Poate funcționa dacă vechiul WordPress este dezactivat?
4. Sunt taberele separate de website-ul principal?
5. Sunt formularele funcționale end-to-end?
6. Este website-ul pregătit pentru producție?
7. Este website-ul optimizat SEO?
8. Este website-ul pregătit pentru promovare prin Google Ads și Meta Ads?
9. Există riscuri sau blocaje rămase?
10. Ce trebuie să configurez personal înainte de lansare?

## 19. REGULI FINALE

- Nu elimina funcționalități legitime existente.
- Nu pierde conținut valoros.
- Nu modifica repository-uri externe fără autorizare.
- Nu face git reset --hard.
- Nu pierde modificările existente ale utilizatorului.
- Nu efectua operațiuni destructive asupra bazelor de date reale.
- Nu modifica datele elevilor sau părinților.
- Nu trimite emailuri reale în timpul testelor.
- Nu publica secrete.
- Nu inventa date comerciale.
- Nu inventa documente juridice aprobate.
- Nu inventa rezultate de test.
- Nu masca erori prin dezactivarea regulilor de verificare.
- Nu suprima warningurile fără să rezolvi cauza.
- Nu păstra cod neutilizat fără justificare.
- Nu adăuga dependențe inutile.
- Nu crea servicii redundante.
- Nu implementa soluții temporare care reintroduc WordPress.
- Nu declara task-ul complet doar pentru că aplicația pornește.
- Nu executa deployment în producție fără aprobare.
- Nu urmări un număr artificial de tokeni.
- Prioritizează calitatea, robustețea și completitudinea.

Condițiile tehnice finale sunt:

- Zero dependențe operaționale WordPress.
- Zero formulare placeholder în paginile active.
- Zero linkuri interne defecte confirmate.
- Zero erori TypeScript.
- Zero erori ESLint.
- Zero erori JavaScript neprevăzute în scenariile QA.
- Zero hydration errors confirmate.
- Build de producție funcțional.
- Toate cele 41 de constatări documentate individual.
- Teste executate și rezultate verificabile.
- Website de tabere separat.
- Website principal pregătit pentru deployment, cu eventualele dependențe externe rămase documentate explicit.

Acționează autonom în limitele deciziilor aprobate.

Nu te opri după planificare.

Nu îmi livra doar un raport cu recomandări.

Implementează efectiv toate soluțiile posibile, coordonează agenții, verifică rezultatele și continuă până când toate problemele sunt adresate corect.

Începe acum.