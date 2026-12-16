# Corespondența cu auditul inițial

Brief-ul inițial cerea o evaluare pe o scară de la 0 la 100 pentru cele 17 categorii de mai jos. Secțiunea B, la liniile 524–546 din atașamentul original, enumeră categoriile și cere motivarea notelor. Ea conține cerințele evaluării. Notele individuale, ponderile și o notă generală acordată lipsesc din materialul disponibil. [Brief-ul original](<C:/Users/Mihai/.codex/attachments/0aec7533-9053-4f0c-9afb-1b0e0827a974/Pasted%20text.txt>)

Rapoartele anterioare păstrează verificări și măsurători ale implementării. Inventarul de referință consemnează fișierele și hash-urile lor. Grila etapei 2 are 20 de categorii și ponderi fixate înainte de notare. [Inventarul de referință](evidence/baseline/snapshot.json), [metodologia etapei 2](AUDIT_METHOD.md)

| Categoria din brief-ul inițial | Nota originală | Diferența față de nota originală | Corespondență în etapa 2 |
|---|---|---|---|
| UI/UX Design | N/A | N/A | C01 și C02 |
| Responsive Design | N/A | N/A | C03 |
| Branding | N/A | N/A | C01.1, C01.2 |
| SEO tehnic | N/A | N/A | C05 |
| On-Page SEO | N/A | N/A | C06 |
| Local SEO | N/A | N/A | Verificare separată a datelor de contact, adreselor, linkurilor de hartă și structurii entității locale. C05 și C06 acoperă partea tehnică |
| Marketing și CRO | N/A | N/A | C02.2, C15 |
| Calitatea conținutului | N/A | N/A | C07 |
| Frontend Code Quality | N/A | N/A | C11 |
| Backend Code Quality | N/A | N/A | C13 |
| Security | N/A | N/A | C14 |
| GDPR și Tracking | N/A | N/A | C16, C15.4 |
| Performance | N/A | N/A | C08, C09, C10 |
| Accessibility | N/A | N/A | C04 |
| Functional QA | N/A | N/A | Dovezile funcționale pentru C02, C03, C11.3, C12.1, C12.2, C13 și C15 |
| Scalability | N/A | N/A | C12 și C18.4 |
| Maintainability | N/A | N/A | C18 |
| **Scor general original** | **N/A** | **N/A** | Scorul etapei 2 are propria grilă, bazată pe controale și acoperire raportată |

Pentru categoriile cu mai multe corespondențe, raportul extins prezintă fiecare criteriu cu dovada lui. Diferențele numerice se calculează numai între referința locală anterioară modificărilor și verificarea locală finală, unde criteriile și acoperirea coincid. Măsurătorile Lighthouse istorice se compară separat, când protocolul permite. [Metodologia etapei 2](AUDIT_METHOD.md)

## Dovezi pentru Local SEO

Pagina de contact afișează cele două sedii din București, fiecare cu adresă și hartă. Fluxul local Chromium a verificat că numerele afișate duc la WhatsApp, iar adresa de email se deschide prin `mailto:`. Datele structurate conțin entitatea `EducationalOrganization` la nivelul site-ului, fără adrese structurate pe sedii. Profilurile Google Business și pozițiile în rezultatele locale rămân neverificate. [Pagina de contact](../../src/components/ContactDetails.tsx), [datele structurate](../../src/lib/site-metadata.ts), [fluxul local Chromium](evidence/qa/final-stage2-flows-chromium.json)
