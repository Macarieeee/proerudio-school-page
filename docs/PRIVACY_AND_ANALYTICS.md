# Confidențialitate și conversii

Implementarea folosește Basic Consent Mode: nu încarcă taguri Google și nu trimite pinguri înainte de acord. Comenzile de consimțământ sunt inițializate cu toate cele patru opțiuni refuzate înaintea încărcării tagurilor: `analytics_storage`, `ad_storage`, `ad_user_data`, `ad_personalization`.

Sursă tehnică: [Google Consent Mode](https://developers.google.com/tag-platform/security/guides/consent).

Preferințele `externalMedia`, `analytics`, `marketing` se păstrează 6 luni în `proerudio-consent-v1`. Timestampurile nevalide sau viitoare sunt refuzate. Retragerea acordului demontează iframe-urile; pentru taguri deja executate, pagina se reîncarcă o singură dată. Modificările din altă filă sunt preluate.

## Configurare de marketing

`VITE_GTM_ID` și `VITE_GA4_ID` sunt identificatori publici, opționali. Dacă există GTM, nu se încarcă separat GA4. GTM cere atât acord pentru statistici, cât și pentru marketing, deoarece containerul poate conține taguri publicitare. Configurați în GTM verificările suplimentare de consimțământ pentru fiecare tag.

Evenimente: `page_view` fără query/hash, `contact_click` doar cu canalul (`email`, `phone`, `whatsapp`), `registration_success` doar cu tipul formularului. Nu se includ nume, emailuri, numere de telefon, texte libere sau date despre copii. Confirmarea formularului se urmărește numai după acceptarea API; reîncercările nu emit conversii duplicate în același flux.

Meta Pixel nu este activat: nu există identificator sau aprobare a unei configurații reale. GTM/GA4 și Ads necesită validare în staging cu identificatorii școlii. Nu sunt prezentate ca funcționale în producție.

## Documente juridice

Declarația de consimțământ, regulamentul și termenii originali au fost importați. Declarația originală include marketing, iar termenii vechi citează legislație și funcționalități istorice; nu au fost rescriși ca documente juridice noi sau declarați conformi GDPR. Formularul nou cere acord limitat pentru contact, separat de marketing. Școala trebuie să aprobe baza legală, informațiile de confidențialitate, destinatarii, retenția și textele finale înainte de lansare.

Testele locale au verificat refuzul, personalizarea, acordul, retragerea și absența cererilor către servicii de media înainte de acord. Aceste teste tehnice nu reprezintă o certificare juridică.
