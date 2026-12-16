# Corectura editorială integrală

Au fost citite **166 de pagini active** și **41 de module arhivate relevante**: 40 cu text și un modul alias. Lectura a acoperit 8.124 de blocuri din paginile active și 2.153 din arhive, dintre care 951 distincte. Blocurile comune identice au fost deduplicate numai pentru lectură. Nu s-a prezentat o simplă căutare de cuvinte drept lectură editorială.

Distribuția a fost de 34 de pagini la coordonator și câte 33 la frontend, backend, UI și performanță. QA a citit independent arhivele fără să le modifice. [Inventarul și repartizarea](evidence/editorial/inventory.json), corpusurile extrase și jurnalele individuale sunt păstrate în [directorul de dovezi](evidence/editorial/).

## Modificări

Toate cele **166 de pagini au titluri și descrieri editoriale revizuite**. Compararea textului JSX cu snapshotul inițial arată modificări de corp în **160 de module aferente rutelor active** și în **40 de module arhivate**. Textele din componente comune, inclusiv homepage și Contact, sunt corectate separat și nu sunt adăugate artificial la numărul modulelor. Atributele de imagine, schimbările de format și optimizarea media nu sunt numărate ca modificări editoriale de corp. [Calculul reproductibil](evidence/editorial/editorial-change-counts.json).

Lectura a produs 1.237 de propuneri certe în paginile active, cu repetiții între pagini și carduri; acesta nu este un număr de greșeli unice. Au fost aplicate și 335 de propuneri exacte în arhive; cele șase potriviri rămase din ledgerul de 341 de exemple sunt acoperite de înlocuiri mai ample ale acelorași fragmente. Corecturile suplimentare de context, de diacritice și de structură sunt consemnate în jurnalele de aplicare, fără însumarea lor ca și cum ar fi cazuri independente.

Verificarea finală a fragmentelor certe din toate cele cinci grupuri a găsit **zero fragmente greșite reziduale din lista verificată**. Aceasta completează lectura manuală și nu constituie o garanție automată că orice formulare posibilă este perfectă. [Verificarea exactă](evidence/editorial/confirmed-residuals.json).

Controlul ulterior al arhivei a identificat S2-020: unele paragrafe și entități HTML fragmentate nu erau acoperite de exemplele primului registru. Au fost recitite **toate cele 41 de module**, în patru loturi, pe sursele deja corectate. Au fost aplicate încă **774 de propuneri în 925 de apariții**, în 40 de module. Aceste cifre nu se adună cu cele inițiale ca număr de greșeli unice. Au fost reparate și entitățile `&` + `nbsp;centrului` / `nbsp;care`, fără schimbarea relatării. [Aplicare exactă](evidence/editorial/archive-final-applied.json) · [Verificare independentă](evidence/editorial/archive-final-verification.json).

Aplicatorul permite doar text JSX și atributele editoriale `alt`, `title`, `aria-label`. Linkurile și sursele imaginilor au rămas identice. Cifrele din corp sunt păstrate; unele rezumate de carduri nu mai repetă anul și numărul zilei deja prezente în titlu, iar aceste cazuri sunt consemnate explicit. Datele comerciale și titlurile arhivelor nu au fost actualizate. Această rundă modifică exclusiv arhiva nepublicată și nu schimbă artefactul public folosit de Lighthouse.

Au fost corectate diacritice, acorduri, punctuație, infinitive și participii, denumiri proprii, texte de butoane, LinkedIn, nomenclatura Pre A1 și fragmente unite la limite JSX. Introducerile duplicate au fost consolidate păstrând textul complet și destinațiile. Descrierile de carduri se încheie în propoziții complete. Adresele de email afișate sunt legături `mailto:`; contactele telefonice ale paginii Contact păstrează destinația WhatsApp cerută.

| Înainte | După |
|---|---|
| „joacă roluri esențial în dezvoltarea copiilor” | „joacă roluri esențiale în dezvoltarea copiilor” |
| „vom învață” | „vom învăța” |
| „încâteste” | „încât este” |
| „materialor didactice” | „materialelor didactice” |
| „teste plasare” | „teste de plasare” |
| „Pentru copii de 5 - 9 ani completează oferta…” | „Cursurile pentru copii de 5–9 ani completează oferta…” |
| „Conferinta Copilul tau, campion la viata…” | „Conferința «Copilul tău, campion la viață»…” |
| „[DE COMPLETAT]” la Cambridge Day | Trimitere către secretariat pentru data și ora neconfirmate |
| Profil Miguel cu prezentarea generală a școlii | Biografia autentică recuperată din sursa locală ID10828 și portretul autentic local |

Două greșeli factuale certe au fost corectate cu surse: NATO nu folosește spaniola ca limbă oficială, iar acțiunea romanului David Copperfield privește secolul al XIX-lea, nu al IX-lea. Dovezile și URL-urile sunt în [factual-corrections.json](evidence/editorial/factual-corrections.json), pe baza [NATO](https://www.nato.int/en/work-with-us/careers/how-to-apply) și [Library of Congress](https://www.loc.gov/resource/gdcmassbookdig.davidcopperfield00jack/?sp=90&st=text).

## Informații care nu au fost inventate sau actualizate

Observații pentru confirmare există în 104 pagini active și 18 module arhivate. Numărul include mai multe categorii de observații, nu 122 de blocaje tehnice. [Inventarul complet pentru operator](CLIENT_CONFIRMATIONS.md) și [datele structurate](evidence/editorial/editorial-confirmations.json) păstrează contextul fiecărei rute.

Prioritățile sunt perioadele și tarifele cursurilor, contradicțiile de vârstă în afara Head for Key/Preliminary, edițiile evenimentelor, rolurile profesionale declarate „prezent”, sursele afirmațiilor statistice și medicale și textele juridice istorice. În arhive, relatările duplicate ale zilelor de tabără și contradicțiile de localizare rămân marcate pentru confruntare cu sursa, fără reconstruirea unor evenimente imaginare.

Observațiile suplimentare de la a doua lectură sunt păstrate în cele patru fișiere `archive-final-frontend-review.json`, `archive-final-backend-review.json`, `archive-final-ui-review.json` și `archive-final-qa-review.json` din directorul de dovezi. Cazurile istorice ambigue nu sunt tratate drept erori care pot fi corectate prin ghicire. Fracția comparabilă C07.2 folosește primul registru fix de blocuri; S2-020 are o dovadă separată, fără schimbarea retroactivă a numitorului.

**Head for Key/Preliminary rămâne 12–14 ani**, conform aprobării existente. Nu s-au modificat prin presupunere tarife, calendare, rezultate, acreditări, calificări ori testimoniale. Corectura de limbă din documentele juridice nu este o validare juridică: referințele istorice, funcțiile inexistente de cont/forum, temeiurile prelucrării și politica de retenție trebuie aprobate de operator înainte de lansare. Raw captures din `migration/source` sunt proveniență istorică, nu pagini publicate și nu au fost rescrise editorial.

## Trasabilitate

- [Rezumatul lecturii](evidence/editorial/review-summary.json)
- [Catalogul editorial înainte/după](evidence/editorial/catalog-applied.json)
- [Corecturile din arhive](evidence/editorial/archive-applied.json)
- [Descrieri comune și linkuri email](evidence/editorial/shared-copy-applied.json)
- [Diacritice și verificarea contextuală suplimentară](evidence/editorial/remaining-ro-applied.json)
- [A01–A41 și limitele finale](A01_A41_FINAL_STATUS.md)

A34 privește lectura și remedierea editorială locală. A33 și A40 rămân separate pentru aprobările comerciale și juridice; nu au fost închise prin schimbarea formulării textelor.
