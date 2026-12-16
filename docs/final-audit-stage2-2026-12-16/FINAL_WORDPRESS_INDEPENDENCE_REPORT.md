# Independența față de WordPress

Artefactul full-code are **zero dependențe funcționale WordPress** în controalele executate. Conținutul este păstrat local, buildul Vite/SSG nu contactează WordPress, iar cererile de înscriere sunt procesate de API-ul propriu PHP/SQLite.

| Categorie | Rezultat | Dovadă |
|---|---:|---|
| WordPress runtime dependencies | 0 | Scanare sursă și 568 fișiere text din distribuția finală. |
| WordPress build dependencies | 0 | Build local executat; generatorul folosește cataloage locale. Harta de migrare nu este importată de aplicație sau de prebuild. |
| WordPress external requests | 0 în scenariile executate | Verificare în browser a tuturor celor 166 de rute cu accesul extern și infrastructura WP blocate. |
| WordPress API calls | 0 | Niciun endpoint wp-json/admin-ajax/xmlrpc în fluxul public. |
| WordPress form integrations | 0 | Singura action este `/api/registration.php`; fluxuri reale către PHP local și persistență SQLite testate. |
| Resurse locale în HTML | 1.730/1.730 existente | Extracție independentă din src, srcset, imagesrcset, poster, CSS inline și linkuri de resurse pe 166 de rute. |
| Iframe-uri și resurse externe în HTML inițial | 0 | YouTube/Maps sunt opționale, controlate prin consimțământ; nu sunt WordPress. |
| Markeri WP/CF7 în dist și dist-ssr | 0 | Audit independent final; S2-002 elimină și decorul CF7 inert. |

Referințele istorice sunt păstrate intenționat și nu sunt confundate cu dependențe: 772 capturi în `migration/source`, 202 fișiere din vechiul `dist-image-check`, 39 module din arhiva de tabere, un modul inactiv, cinci scripturi opționale de migrare/verificare, o hartă de proveniență neimportată și 11 inventare/rapoarte/documente. Sunt 1.031 fișiere cu markeri în căutarea largă finală, față de 1.057 inițial. Cuvântul „WordPress” din documentație și regulile QA care blochează WordPress nu au fost șterse pentru a cosmetiza numărătoarea.

Instrumentele de migrare pot folosi surse istorice când un autor le rulează explicit. Ele nu sunt necesare pentru dezvoltarea curentă, build, deployment sau funcționarea website-ului. Derivatele media sunt salvate în repository și buildul nu le descarcă din infrastructura veche. Website-ul separat `tabere.proerudio.ro` și redirecturile istorice aprobate au fost păstrate.

Dovezi: [audit independent](evidence/security-independent-audit.json), [QA și scenariile cu rețeaua blocată](FINAL_QA_REGRESSION_REPORT.md), [metadate și rute](FINAL_SEO_REPORT.md), [build final](evidence/build-freeze2.log). Testele locale nu afirmă că hostingul cPanel este deja configurat.
