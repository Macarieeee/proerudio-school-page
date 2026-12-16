# Eliminarea dependențelor WordPress

## Implementare

- Formularele anual și de vară nu mai trimit către WordPress sau Contact Form 7. API-ul PHP validează și stochează solicitările într-o coadă SQLite privată.
- 1.269 URL-uri de resurse au fost migrate în 1.261 fișiere locale. Manifestul `src/data/migrated-assets.json` păstrează proveniența; nu se importă în aplicația client.
- Imaginile din galerie, fotografiile profesorilor, documentele PDF și imaginile originale necesare sunt locale. Au fost generate și variante WebP responsive.
- Linkurile `data-original-form` au fost înlocuite prin solicitări cu contextul cursului sau marcaje de arhivă.
- Conținutul și ofertele sunt JSX explicit, nu shortcodes, pluginuri sau parsare de HTML de la WordPress la runtime.
- Galeria de Crăciun 2017 păstrează toate cele 171 fotografii și încarcă progresiv câte 18 miniaturi.
- Modulul Facebook pentru diplome a fost înlocuit cu instrucțiuni de contact privat și anonimizare.

## Tabere și duplicate

39 de rute dedicate taberelor au fost retrase din catalogul activ. Șase destinații echivalente au fost verificate pe subdomeniul taberelor. Pentru 33 de arhive fără echivalent verificat se pregătește statusul 410, fără redirect artificial către homepage. Sursele rămân în `migration/camp-archive` și nu se distribuie în build.

Patru rute duplicate au fost consolidate prin redirecturi: variantele homepage, Contact, Englishland și articolul „8 motive”. Modulele de implementare homepage și Contact se păstrează ca dependențe ale rutelor canonice.

## Referințe istorice legitime

URL-urile WordPress rămân numai în documentație, manifestul de proveniență și sursele arhivate care nu se distribuie. URL-urile publice `www.proerudio.ro` rămân în canonical și metadate: ele reprezintă domeniul final, nu o dependență de WordPress.

## Verificare și limitări

Auditul static al primului build integrat a verificat toate cele 166 de rute active: zero resurse WordPress, formulare placeholder sau fișiere locale lipsă în HTML. Scanarea bundle-urilor a identificat ulterior fotografiile din catalogul profesorilor; și acestea au fost migrate înaintea buildului final. Verificarea finală a bundle-ului și browserelor este documentată în raportul QA.

Instalația WordPress poate fi oprită din perspectiva resurselor și formularelor noului cod. Înainte de lansare sunt obligatorii configurarea API-ului privat, a emailului, a retenției și validarea Apache. Nu s-a oprit sau modificat site-ul de producție.
