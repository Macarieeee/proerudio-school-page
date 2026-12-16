# Remediere A01–A41

Evaluare locală din 16 decembrie 2026. Toate cele 41 de constatări au fost adresate individual. Statusurile separă implementarea verificată de dependențele comerciale, juridice și de hosting. Nu s-a făcut deployment.

- RESOLVED: 29
- RESOLVED BY MIGRATION: 4
- PARTIALLY RESOLVED: 2
- PENDING BUSINESS APPROVAL: 1
- BLOCKED BY EXTERNAL DEPENDENCY: 1
- PENDING PRODUCTION VERIFICATION: 3
- PENDING LEGAL APPROVAL: 1

| ID | Constatare | Severitate | Responsabil | Status | Dovezi / rezultat |
|---|---|---|---|---|---|
| A01 | Vulnerabilitate Vite și expunerea serverului de dezvoltare | Critical | Securitate / coordonator | RESOLVED | Vite 6.4.6, loopback implicit, npm audit complet: zero vulnerabilități cunoscute. |
| A02 | 55 de formulare placeholder în 54 de pagini | High | Backend / coordonator | RESOLVED BY MIGRATION | Zero placeholder în cele 166 de pagini; solicitări active către formularele proprii, arhive marcate separat. |
| A03 | Formulare dependente de WordPress și Contact Form 7 | High | Backend | RESOLVED BY MIGRATION | API PHP și outbox SQLite proprii; fără endpoint WordPress/CF7. Livrarea reală este acoperită separat la A39. |
| A04 | 14 destinații interne inexistente | High | Frontend / QA | RESOLVED | Crawl local: zero destinații interne defecte; aliasuri canonice și fragmentul formularului verificate. |
| A05 | Embeduri externe fără mecanism de consimțământ | High | UI / securitate | RESOLVED | Zero iframe în HTML inițial; acord explicit, refuz și retragere, persistență testată și stocare blocată. |
| A06 | Posibila expunere a diplomelor și datelor minorilor | High | Coordonator / securitate | RESOLVED | SDK Facebook și publicarea diplomei eliminate; flux privat prin adult, fără încărcare de document la primul contact. |
| A07 | Pagini duplicate indexabile | Medium | Frontend / coordonator | RESOLVED BY MIGRATION | Patru duplicate consolidate; sitemap numai pentru rute canonice; 301 pregătite. |
| A08 | Metadata lipsă sau duplicate | Medium | Frontend | RESOLVED | 166 titluri, descrieri și canonice distincte în HTML prerandat. |
| A09 | Limba HTML incorectă | Medium | Frontend | RESOLVED | lang=ro în toate documentele generate. |
| A10 | Lipsa structured data | Medium | Frontend | RESOLVED | JSON-LD parseabil, tipuri potrivite paginii, fără ratinguri sau oferte inventate. |
| A11 | Open Graph și social metadata incomplete | Medium | Frontend | RESOLVED | Metadata Open Graph/Twitter și imagini locale; verificate în HTML. |
| A12 | 19 pagini fără linkuri interne de intrare | Medium | Frontend / QA | RESOLVED | Legături contextuale adăugate pentru profiluri, test de plasare și cursuri; verificare statică finală în raportul SEO. |
| A13 | Imagini foarte mari | High | Performanță | RESOLVED | Imaginile importate în bundle au scăzut de la 64,58 MB la 12,68 MB; zero imagini peste 1 MB. |
| A14 | Galerii cu sute de imagini încărcate eager | High | Performanță / UI | RESOLVED | Galerie 2017: 18 apoi 36 și toate cele 171 fotografii; lazy, focus și lightbox testate. |
| A15 | Bundle JavaScript prea mare | Medium | Performanță / frontend | PARTIALLY RESOLVED | Entry JS redus, catalog compact și lazy real; homepage gzip atinge 92 / LCP 2,22 s. Țintele nu sunt confirmate pe toate rutele sau pe hosting. |
| A16 | Utilizarea createRoot peste HTML-ul SSG | Medium | Frontend / QA | RESOLVED | hydrateRoot cu aceeași structură SSR; reutilizarea main și lipsa erorilor verificate în browsere. |
| A17 | MutationObserver global și rescrierea linkurilor | Medium | Frontend | RESOLVED | MutationObserver global eliminat; navigație internă delegată și aliasuri explicite. |
| A18 | Extragerea fragilă a datelor din JSX | Medium | Model conținut | RESOLVED | Date explicite tipate pentru 84 oferte, păstrate față de baseline; extragerea din JSX eliminată. |
| A19 | Lipsa Error Boundary pentru rutele lazy | Medium | Frontend / QA | RESOLVED | Error Boundary cu reîncărcare manuală; scenariu de modul indisponibil testat. |
| A20 | TypeScript și ESLint insuficient de stricte | Low | Coordonator / backend | RESOLVED | Strict TypeScript în aplicație; erorile și warningurile ESLint remediate, verificări finale în raport QA. |
| A21 | Probleme de accesibilitate ale navigației | Medium | UI / QA | RESOLVED | Tastatură, Escape, focus și dialog mobil; verificări responsive și axe pe eșantion. |
| A22 | Lightbox fără focus management | Medium | UI / QA | RESOLVED | Dialog Radix, focus păstrat și întors la imagine, închidere Escape. |
| A23 | Lipsa skip navigation | Medium | UI / QA | RESOLVED | Link de salt și main focalizabil, verificate în browser. |
| A24 | Imagini fără atribut alt | Low | Coordonator / QA | RESOLVED | Zero imagini fără atribut alt în scanarea HTML; imaginile decorative au alt gol. |
| A25 | Formularul și informațiile importante sunt prea jos | High | Coordonator / UI | RESOLVED | Ofertele și înscrierea aduse sus pe paginile vizate; fotografii mobile duplicate eliminate. |
| A26 | Navigația desktop este ascunsă inutil | Medium | UI / QA | RESOLVED | Meniu desktop vizibil la lățimi uzuale; verificat la 11 lățimi, fără overflow. |
| A27 | Pierderea contextului cursului la înscriere | Medium | Backend / QA | RESOLVED | Curs și grupă preselectate prin identificatori comuni, modificabile și validate. |
| A28 | Validarea insuficientă a formularului anual | Medium | Backend / QA | RESOLVED | Validare client și server, focus la primul câmp invalid, erori pe câmp. |
| A29 | Erori incomplete în formularul de vară | Medium | Backend / QA | RESOLVED | Erori explicite, retry, confirmare numai după salvarea cererii. |
| A30 | Lipsa autocomplete în formulare | Low | Backend / QA | RESOLVED | Autocomplete adecvat numelui și datelor de contact. |
| A31 | Butonul WhatsApp se suprapune peste formular | Low | UI / QA | RESOLVED | Butonul flotant ascuns pe mobil la formulare; verificare la 390 și 1280 px. |
| A32 | Intervalul de vârstă contradictoriu | High | Coordonator / utilizator | RESOLVED | Head for Key/Preliminary: 12–14 ani, confirmat explicit de utilizator și aplicat. |
| A33 | Calendare vechi și perioade contradictorii | High | Operator / coordonator | PENDING BUSINESS APPROVAL | Arhivele sunt marcate; nu s-au inventat ediții, date sau tarife. Calendarul și ofertele actuale necesită confirmare. |
| A34 | Greșeli gramaticale și editoriale | Low | Coordonator / model conținut | PARTIALLY RESOLVED | Greșelile identificate și nomenclatura Cambridge corectate; nu este atestată o corectură editorială integrală a arhivei. |
| A35 | Imagine lipsă în șase pagini de tabere | Medium | Coordonator / performanță | RESOLVED BY MIGRATION | Taberele separate; șase destinații externe echivalente verificate și 33 arhive păstrate în migrare. |
| A36 | Lipsa trackingului conversiilor | Informational | Operator / coordonator | BLOCKED BY EXTERNAL DEPENDENCY | Evenimente și Consent Mode implementate și testate local; ID-urile și configurarea serviciilor sunt amânate explicit de utilizator. |
| A37 | Security headers neverificate | Medium | Frontend / securitate | PENDING PRODUCTION VERIFICATION | Headere Apache pregătite; nu au fost aplicate sau testate pe găzduirea finală. |
| A38 | Cache și compresie neverificate | Medium | Frontend / performanță | PENDING PRODUCTION VERIFICATION | Cache și compresie configurate în artefact; eficiența pe cPanel necesită măsurare după instalare. |
| A39 | Backendul formularelor și emailurilor neverificat | Medium | Backend / operator | PENDING PRODUCTION VERIFICATION | PHP/SQLite și transport simulat testate local; secret, cron, domeniu și recepție email rămân pentru hosting. |
| A40 | Colectarea excesivă sau nejustificată a datelor | Medium | Operator / backend | PENDING LEGAL APPROVAL | Date reduse la contactul adultului; retenția și informarea juridică necesită aprobarea operatorului. |
| A41 | Posibila duplicare a înscrierilor după timeout | Low | Backend / QA | RESOLVED | Idempotency tranzacțional, cereri concurente și răspuns pierdut testate; retry identic nu dublează înregistrarea. |

Dovezi detaliate: [QA](QA_TEST_REPORT.md), [SEO](SEO_IMPLEMENTATION_REPORT.md), [performanță](PERFORMANCE_REPORT.md), [securitate](SECURITY_REPORT.md), [formulare](FORMS_IMPLEMENTATION_REPORT.md), [model de conținut](CONTENT_MODEL_REPORT.md), [UI](UI_IMPLEMENTATION_REPORT.md).
