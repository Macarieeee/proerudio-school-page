# Audit de accesibilitate

## Dovezi

- [Inventarul HTML activ și eșantioanele](evidence/ui/baseline-route-inventory.json)
- [Constatări semantice cu fișier și linie](evidence/ui/baseline-semantic-findings.json)
- [Verificarea HTML a tuturor rutelor](evidence/ui/baseline-static-semantics.json)
- [Ierarhia titlurilor vizibile](evidence/qa/baseline-heading-audit.json)
- [Verificarea axe la 360 px](evidence/qa/baseline-width-360.json)
- [Regresia Chromium de referință](evidence/qa/baseline-chromium.json)
- [Regresia Firefox de referință](evidence/qa/baseline-firefox.json)
- [Regresia WebKit de referință](evidence/qa/baseline-webkit.json)

Scanarea HTML a acoperit toate cele 166 de rute active. Fiecare are destinația `main#continut-principal` pentru linkul de salt. Nicio imagine nu a fost găsită fără atribut `alt`. Această verificare confirmă existența alternativei tehnice, iar adecvarea textului alternativ se verifică în context.

## Constatări de referință

| Control | Status | Dovadă |
| --- | --- | --- |
| Axa semantică a titlurilor | FAIL | 11 noduri de titlu goale pe 7 rute. Alte 5 titluri pe 3 rute includ numai imagini și folosesc stilul/rolul de titlu pentru un conținut vizual. |
| Nivelurile titlurilor vizibile | FAIL | Chromium a detectat 162 de salturi de nivel pe 106 din 166 de rute. Controalele structurale consideră și blocurile ascunse în funcție de lățime, iar numărătoarea salturilor consideră numai titlurile vizibile. |
| Semantica programelor istorice | FAIL | 5 tabele cu un singur rând și fără antete structurează doar perioade de curs pe coloane. Recomandarea este o listă semantică fără schimbarea datelor istorice. |
| Destinație pentru skip navigation și atribut `alt` | PASS | 166/166 pagini cu destinația `main`; zero imagini fără atribut `alt` în HTML. |
| Contrast axe la 360 px | FAIL | 22/23 familii trec. În articolul despre cele opt motive pentru tabără apar două raportări de contrast în secțiunea finală, pentru etichetă și linkul către programe. |
| Ordinea de focus la intrarea în pagină | FAIL | `src/components/AppShell.tsx` plasează linkul flotant WhatsApp înaintea antetului în DOM. HTML-ul homepage, Contact și articolului Cambridge confirmă ordinea WhatsApp → „Sari la conținut” → navigație. Utilizarea linkului de salt funcționează, dar acesta nu este prima oprire de Tab când WhatsApp este vizibil. |
| Focus vizibil în prezența bannerului de confidențialitate, WCAG 2.4.11 | FAIL | La 360 × 720, bannerul acoperă integral 16 opriri în homepage, 23 în Contact și 20 în formularul anual, în primele 100 de apăsări Tab pe fiecare rută. Verificarea folosește poziția dreptunghiurilor și elementul real din punctul central. [Rezultat Chromium](evidence/ui/baseline-focus-sequence.json). |
| Verificări Chromium, Firefox și WebKit | PASS | Suitele generale de referință au trecut 297/297, 35/35 și 35/35 verificări. Acoperă inclusiv tastatura, focusul, meniul mobil, galerii și formulare. Scenariile suplimentare de mai sus au rezultate proprii. |
| Semnificația integrală a textelor alternative / subtitrărilor | NOT RUN | Validarea prezenței atributului nu validează descrierea tuturor fotografiilor. Conținutul multimedia extern rămâne controlat de consimțământ și nu a fost verificat integral. |
| Cititoare de ecran și toate nivelurile de zoom | NOT RUN | Controalele DOM/axe și navigarea cu tastatura nu înlocuiesc testarea cu tehnologii asistive. |

Criteriile C04 provin din [metodologia fixată](AUDIT_METHOD.md). Verificarea urmărește WCAG 2.2 AA și documentează separat ce poate fi automatizat. Rezultatul local nu constituie certificare de conformitate.

## Retestare finală

Pe artefactul Freeze 1 `5bd492c019d9b20ba2cf646f0ba0ba969242072f166c10844e2e26334720785f`, verificarea HTML trece 166/166 rute active pentru limba documentului, destinația linkului de salt și prezența alternativelor tehnice la imagini. Au dispărut cele 11 titluri goale, cele 5 titluri destinate doar fotografiilor și cele 5 tabele folosite pentru aranjarea perioadelor istorice. QA confirmă zero salturi de nivel sau titluri goale vizibile în 332 verificări la 390 și 1440 px, fără JavaScript. [Rezultat static](evidence/ui/after-static-semantics.json) · [Rezultate QA](evidence/qa/freeze1-no-js.json)

La 360 × 720, cele trei secvențe de la prima vizită încep cu „Sari la conținut”. Au fost măsurate 57, 46 și 52 de opriri pe Homepage, Contact și Înscriere anuală, cu zero controale acoperite integral și zero opriri unde centrul controlului este acoperit parțial. La 1440 × 900 trec aceleași trei scenarii. [Rezultate focus](evidence/ui/after-focus-deep.json) · [Homepage](evidence/ui/after-focus-home-360.jpg) · [Contact](evidence/ui/after-focus-contact-360.jpg) · [Înscriere](evidence/ui/after-focus-registration-360.jpg)

La 320 × 568, niciun control nu este acoperit complet. Centrul a zece carduri din homepage și al șase linkuri din cardurile de curs de lângă înscriere intră parțial sub banner. În aceste cazuri, cardul depășește spațiul dintre antet și banner, iar partea lui superioară rămâne vizibilă în timpul focalizării. Trecerea criteriului WCAG 2.4.11 în eșantionul local se referă la vizibilitatea minimă a controlului.

Remedierea de contrast verificată în articolul despre tabere are raport calculat de la 3,76:1 la 8,70:1 pentru etichetă și de la 1,27:1 la 8,85:1 pentru textul linkului. Axe trece cele 46 de combinații la 360 și 1440 px pe Freeze 1. [Culorile raportate de Chromium](evidence/ui/after-key-details.json) · [Rezultate axe și responsive](evidence/qa/freeze1-responsive.json)

Freeze 2 confirmă din nou 166/166 rute active prin verificarea semantică statică. Verificarea fără JavaScript trece 332/332 combinații pentru 166 de rute la 390 și 1440 px, fără salturi de titluri vizibile. Axe verifică 46/46 combinații la 360 și 1440 px fără încălcări în aria testată. [Rezultat static](evidence/ui/freeze2-static-semantics.json) · [Rezultate fără JavaScript](evidence/qa/final-no-js.json) · [QA responsive și axe](evidence/qa/final-responsive.json)

Linkul „Sari la conținut” a primit `tabIndex={0}` în Freeze 2, după ce QA a observat o diferență de focus în WebKit. Pe artefactul final, primul Tab și navigarea cu tastatura în formular cu bannerul activ trec în Chromium, Firefox și WebKit. [Chromium](evidence/qa/final-stage2-flows-chromium.json) · [Firefox](evidence/qa/final-stage2-flows-firefox.json) · [WebKit](evidence/qa/final-stage2-flows-webkit.json)
