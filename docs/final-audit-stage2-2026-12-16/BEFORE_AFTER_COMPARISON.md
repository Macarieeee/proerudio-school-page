# Comparația înainte și după etapa 2

Notele auditului original sunt N/A: documentul inițial enumeră 17 categorii, fără note sau ponderi acordate. [Maparea istorică](HISTORICAL_AUDIT_MAPPING.md) păstrează toate categoriile, fără inventarea unui scor. Baseline-ul etapei 2 a fost înregistrat înainte de implementare și este comparat cu același protocol.

| Categorie | Inițial /100 | Înainte /100 | Final /100 | Final /10 | Δ /100 | Acoperire |
|---|---:|---:|---:|---:|---:|---:|
| Design vizual și branding | N/A | 99.15 | 100.00 | 10.00 | 0.85 | 100% |
| UI/UX | N/A | 95.00 | 100.00 | 10.00 | 5.00 | 100% |
| Responsive design | N/A | 75.00 | 100.00 | 10.00 | 25.00 | 100% |
| Accesibilitate | N/A | 57.80 | 100.00 | 10.00 | 42.20 | 100% |
| SEO tehnic | N/A | 75.00 | 100.00 | 10.00 | 25.00 | 100% |
| SEO on-page | N/A | 69.28 | 100.00 | 10.00 | 30.72 | 100% |
| Calitatea conținutului | N/A | 34.89 | 100.00 | 10.00 | 65.11 | 100% |
| Performanță mobile | N/A | 69.44 | 88.89 | 8.89 | N/A | 100% |
| Performanță desktop | N/A | 97.22 | 100.00 | 10.00 | N/A | 100% |
| Core Web Vitals | N/A | 77.78 | 91.67 | 9.17 | N/A | 50% |
| Calitatea codului frontend | N/A | 75.00 | 100.00 | 10.00 | 25.00 | 100% |
| Arhitectura aplicației | N/A | 100.00 | 100.00 | 10.00 | 0.00 | 100% |
| Calitatea backendului | N/A | 87.50 | 100.00 | 10.00 | 12.50 | 100% |
| Securitate | N/A | 100.00 | 100.00 | 10.00 | 0.00 | 100% |
| Formulare și conversii | N/A | 100.00 | 100.00 | 10.00 | 0.00 | 100% |
| Confidențialitate și protecția datelor | N/A | 83.33 | 100.00 | 10.00 | 16.67 | 75% |
| Compatibilitate cPanel | N/A | 50.00 | 100.00 | 10.00 | 50.00 | 50% |
| Mentenabilitate și scalabilitate | N/A | 100.00 | 100.00 | 10.00 | 0.00 | 100% |
| Independență față de WordPress | N/A | 100.00 | 100.00 | 10.00 | 0.00 | 100% |
| Pregătire pentru producție | N/A | 75.00 | 100.00 | 10.00 | 25.00 | 25% |

Scor local observat înainte: 82.25/100; după: 99.15/100. Diferența generală: N/A din cauza încărcării CPU necomparabile. Acoperire: 90.00%. Scor conservator: 89.24/100. [Metoda și toate cele 80 de fracții](FINAL_AUDIT_SCORES.md). Nota locală exclude controalele blocate și nu certifică producția.

## JavaScript și CSS

| Resursă | Inițial istoric | Înainte etapa 2 | Final | Δ etapa 2 |
|---|---:|---:|---:|---:|
| JavaScript inițial raw | 636.150 B | 400.893 B | 328.972 B | -17.94% |
| JavaScript inițial gzip | 156.774 B | 119.744 B | 101.088 B | -15.58% |
| Toate chunkurile JS raw | 5.664.483 B | 4.332.927 B | 4.239.169 B | -2.16% |
| Toate chunkurile JS gzip | N/A | 1.189.843 B | 1.152.989 B | -3.10% |
| Toate fișierele CSS raw | 221.459 B | 220.689 B | 223.099 B | 1.09% |
| Toate fișierele CSS gzip | N/A | 45.929 B | 46.376 B | 0.97% |

Valorile istorice raw/gzip provin din raportul precedent de performanță. Comparația etapei 2 folosește aceeași compresie. Totalul chunkurilor nu este transferul unei singure pagini. Variantele responsive cresc spațiul ocupat pe disc, în schimb browserul descarcă varianta potrivită ecranului. Creșterea CSS reflectă geometria headerului, contrastul și compatibilitatea semantică; nu este ascunsă.

## Lighthouse

**Comparabilitatea CPU este FAIL.** Cele 72 de rapoarte finale sunt valide și medianele sunt recalculate independent, însă CPU median a fost 48,9%, cu 48/72 probe peste maximul baseline de 36,4%. Diferențele C08–C10 și diferența generală sunt N/A. Notele de performanță sunt observații ale ferestrei, cu încredere redusă pentru viteza intrinsecă. Fișierele raw/gzip rămân direct comparabile. [Dovezi](evidence/performance/environment-comparability.json).

| Rută principală | Mobil P înainte → final | Mobil LCP s înainte → final | Desktop P înainte → final | Desktop LCP s înainte → final |
|---|---:|---:|---:|---:|
| Homepage | 96 → 94 | 2.281 → 2.289 | 100 → 100 | 0.782 → 0.758 |
| Contact | 93 → 98 | 2.825 → 1.821 | 98 → 100 | 1.178 → 0.638 |
| Înscriere anuală | 91 → 95 | 3.298 → 2.363 | 96 → 100 | 1.452 → 0.753 |
| Înscriere de vară | 80 → 94 | 4.814 → 2.902 | 98 → 100 | 1.134 → 0.820 |
| Englishland | 92 → 93 | 3.121 → 2.195 | 94 → 99 | 1.597 → 0.869 |
| Cambridge Mock Tests | 93 → 96 | 2.901 → 1.986 | 100 → 100 | 0.724 → 0.654 |
| File de poveste | 80 → 93 | 5.112 → 3.021 | 99 → 100 | 0.951 → 0.753 |
| Articol examen Cambridge | 83 → 94 | 4.404 → 1.975 | 96 → 100 | 1.433 → 0.622 |
| Director cursuri de vară | 90 → 95 | 3.389 → 2.605 | 99 → 100 | 0.910 → 0.769 |

Minimum trei navigări la rece pentru fiecare dintre cele nouă rute principale și fiecare dispozitiv. Cele nouă familii suplimentare au câte o probă per dispozitiv. Sunt 72 înainte și 72 după; [raportul complet](FINAL_PERFORMANCE_REPORT.md) include toate cele 36 de combinații, CLS, TBT, cereri și transfer. QA a recalculat independent medianele din fișierele brute. TBT nu este INP.

Praguri finale neatinse:

| Rută | Profil | Probe | Praguri neatinse | Performance | LCP s | CLS | TBT ms |
|---|---|---|---:|---:|---:|---:|
| Înscriere de vară | mobile | 3 | largest-contentful-paint | 94 | 2.902 | 0.0000 | 71 |
| File de poveste | mobile | 3 | largest-contentful-paint | 93 | 3.021 | 0.0000 | 84 |
| Articol examen Cambridge | mobile | 3 | total-blocking-time | 94 | 1.975 | 0.0000 | 225 |
| Director cursuri de vară | mobile | 3 | largest-contentful-paint | 95 | 2.605 | 0.0000 | 75 |
| Profil Roxana | mobile | 1 | largest-contentful-paint | 93 | 2.875 | 0.0000 | 102 |
| Calendar 2026–2027 | mobile | 1 | largest-contentful-paint | 93 | 3.014 | 0.0000 | 61 |
| Regulament | mobile | 1 | total-blocking-time | 94 | 1.936 | 0.0000 | 231 |
| Moș Crăciun | mobile | 1 | largest-contentful-paint | 93 | 3.008 | 0.0000 | 107 |
| Album Crăciun 2017 | mobile | 1 | largest-contentful-paint | 93 | 2.975 | 0.0000 | 114 |
| Cine suntem | mobile | 1 | total-blocking-time | 90 | 2.483 | 0.0000 | 290 |

## Conținut și verificări

- 166/166 titluri și descrieri editoriale revizuite; 160 module active și 40 arhivate au modificări de corp.
- Corectură integrală: 166 pagini active și 41 module arhivate; zero fragmente certe reziduale în ledgerul verificat.
- Structură: zero linkuri interne defecte și zero rute orfane; 116 aliasuri și 33 retrageri păstrate.
- 332 verificări fără JavaScript; 166 rute cu WordPress blocat; 253 combinații responsive și 46 axe finale trecute.
- Build, lint și TypeScript: PASS; nu s-a executat o instalare npm ci nouă în etapa 2.

Poarta finală cuprinde 934 de execuții contabilizate: 776 combinații unice browser/rută/lățime/stare JavaScript, 57 scenarii funcționale, un album verificat separat, nouă teste Node, 13 cazuri leaf backend, cinci scenarii PHP/browser, o reluare independentă a cronului și 72 de probe Lighthouse. Fără reluarea aceluiași test cron sunt 933 de execuții; totalul include replicile Lighthouse la rece, nu reprezintă numărul aserțiunilor elementare. Cele 46 de scanări axe sunt incluse în matricea browser, nu adăugate din nou. Baseline-ul, Freeze 1, cele 649 de verificări vizuale și experimentele de diagnostic sunt documentate separat și nu umflă acest total. O execuție Lighthouse reușită nu înseamnă că toate pragurile ei au trecut. Prima cohortă finală de 72 de probe, afectată de încărcarea mare a gazdei, este păstrată separat în final-first și nu este folosită la scoruri; împreună cu această repetare sunt 1.006 execuții pentru închiderea etapei, în afara baseline-ului și diagnosticelor anterioare.

Producția nu a fost verificată. Nu au fost executate deployment, git push, modificări de hosting/DNS ori emailuri reale. Datele field INP/LCP/CLS, Search Console și răspunsurile Apache reale sunt indisponibile pentru acest release local.
