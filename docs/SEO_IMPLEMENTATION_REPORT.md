# SEO tehnic

Metadatele sunt generate din catalog prin `node scripts/generate-site-manifests.cjs`. Catalogul de navigație conține numai cale, titlu și director. Metadatele SEO și imaginile provin din manifeste separate, fără descrierile brute și fragmentele WordPress din catalogul de migrare. Generatorul înlătură shortcode-urile și adaptează duplicatele cunoscute folosind contextul cursului.

HTML-ul inițial și navigarea din browser folosesc `getPageMetadata()`. Paginile active primesc URL canonic absolut, Open Graph, Twitter Cards și JSON-LD. Imaginile fără o variantă proprie locală folosesc o fotografie autentică a școlii din proiect. Paginile lipsă sau arhivate nu primesc URL canonic și au `noindex`. Sitemap-ul de distribuție conține numai rute active.

Compilarea integrată finală a generat 166 de pagini și 116 redirecturi. Inspecția HTML a confirmat pentru toate cele 166 de rute limba română, prezența conținutului prerandat, parsarea JSON-LD și unicitatea URL-urilor canonice, titlurilor și descrierilor. Documentele 404 și 410 conțin `noindex`. Configurația generată conține 33 de reguli Apache pentru 410. Starea HTTP și antetele de răspuns se verifică separat pe hostingul real.

Am adăugat linkuri contextuale pentru cele 18 rute rămase fără intrări statice. Pagina echipei leagă 12 profiluri istorice într-o secțiune de arhivă. Celelalte rute apar în articolele și categoriile relevante. Scanarea HTML-ului a verificat că toate cele 166 de pagini active, în afara paginii principale, primesc cel puțin un link static dintr-o altă pagină. Chromium a verificat separat vizibilitatea tuturor celor 18 linkuri adăugate în cinci pagini.

Catalogul de încărcare include modulele rutelor active și paginile de stare. Compilarea folosește manifestul Vite pentru a include în document stilurile rutei înainte de pornirea React. Într-un test Chromium pe serverul local, navigarea la un articol a actualizat titlul și butonul Înapoi a revenit la listă. Blocarea intenționată a cererii pentru un modul de pagină a afișat mesajul de recuperare și butonul de reîncărcare.

Pagina principală preîncarcă în antet fotografia principală. Generatorul copiază candidații de 320, 480 și 740 px și regula de dimensiune din imaginea prerandată. Browserele care nu acceptă preîncărcarea adaptivă aleg imaginea din corpul paginii.

În 21 de rulări, Chromium și Firefox la 1440 px și WebKit la 390 px au păstrat elementul `main` prerandat fără erori de hidratare. Cele șapte rute din eșantion au inclus pagina principală, Contact, Articole, File de poveste, Puppet Theatre, Petreceri Halloween 2017 și o pagină de tabără arhivată. Cererile externe au fost blocate pentru acest test local.

Graful JSON-LD folosește tipurile EducationalOrganization, WebSite și WebPage. Articolele primesc și Article. Data publicării este preluată din catalog, iar autorul este omis în lipsa unei asocieri verificate cu o persoană. Sursa nu garantează pentru toate paginile câmpurile necesare pentru Event, CourseInstance, Person sau LocalBusiness. BreadcrumbList se poate adăuga după introducerea unei ierarhii editoriale vizibile care corespunde rutelor și conținutului. Validitatea Schema.org și eligibilitatea pentru rezultate îmbogățite sunt verificări distincte.

- [Documentația Google pentru date structurate](https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data)
- [Date structurate pentru articole](https://developers.google.com/search/docs/appearance/structured-data/article)
- [Date structurate pentru organizații](https://developers.google.com/search/docs/appearance/structured-data/organization)
- [EducationalOrganization în Schema.org](https://schema.org/EducationalOrganization)

Pentru producție se verifică în Search Console URL-urile finale, sitemap-ul și exemplare de pagini prin Rich Results Test după lansare. Prezența datelor structurate nu asigură afișarea rezultatelor îmbogățite.
