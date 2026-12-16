# Navigație și accesibilitate

| Constatare | Modificare | Verificare |
| --- | --- | --- |
| A21 | Meniurile desktop folosesc linkuri de categorie și butoane dedicate pentru submeniuri. Escape închide submeniul și restabilește focusul pe butonul său când focusul a intrat în meniu. Navigația mobilă folosește un dialog cu focus capturat și revenire la declanșator. | ESLint și TypeScript au trecut pentru implementare. |
| A22 | Galeria folosește Radix Dialog, cu titlu accesibil, buton de închidere în română și revenire la linkul fotografiei. Clickurile cu taste modificatoare rămân disponibile. | ESLint și TypeScript au trecut pentru implementare. |
| A23 | Primul link din antet mută focusul la conținutul principal. Layoutul comun declară destinația prin ID și tabindex. | ESLint și TypeScript au trecut pentru implementare. |
| A26 | Navigația desktop și înscrierea sunt afișate de la 1280 px. Submeniurile ample au lățime limitată la fereastră și înălțime cu derulare. | ESLint și TypeScript au trecut pentru implementare. |
| A31 | Butonul WhatsApp este ascuns pe paginile de înscriere până la 1023 px și dacă un câmp dintr-un formular are focus. Linkurile din antet, subsol și Contact rămân disponibile. | ESLint și TypeScript au trecut pentru implementare. |

Linkurile subsolului folosesc destinațiile canonice. Butonul de preferințe cookie deschide configurarea consimțământului. Cele patru iframe-uri de contact și videoclipurile din TestimonialsSection folosesc ConsentEmbed.

Componentele păstrează fonturile și logo-ul existente, folosesc culorile semantice ale proiectului și oferă contururi vizibile la focus. Radix furnizează comportamentul de dialog conform documentației [Dialog](https://www.radix-ui.com/primitives/docs/components/dialog) și [shadcn Dialog](https://ui.shadcn.com/docs/components/radix/dialog).

Chromium, în previzualizarea build-ului de producție și cu cereri externe interceptate, a validat antetul la 320, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1920 și 2560 px. La fiecare lățime, varianta de navigație a corespuns pragului de 1280 px și antetul nu a avut derulare orizontală. Testele au confirmat că Escape închide submeniul Evenimente chiar dacă pointerul rămâne pe el, că utilizatorul îl poate deschide și parcurge cu tastatura și că dialogul mobil captează și restabilește focusul. Linkul „Sari la conținut” a mutat focusul pe `main`.

Pe Contact, testul Chromium a confirmat lipsa iframe-urilor și a cererilor către Google Maps și YouTube înainte de alegere, respingerea unei date de consimțământ din viitor, revenirea focusului la „Personalizează” cu Escape, randarea celor patru iframe-uri după acceptare și reîncărcarea celeilalte file cu toate iframe-urile blocate după ștergerea opțiunii din stocarea locală.

În previzualizarea de producție, galeria certificatelor Cambridge a permis deschiderea cu Enter, a păstrat focusul în dialog la Tab și Shift+Tab și a revenit la link după Escape. Pe pagina de înscriere, butonul WhatsApp a fost ascuns la 390 px și vizibil la 1280 px. Aceste verificări au folosit Chromium. Raportul QA integrat acoperă verificările mai largi.
