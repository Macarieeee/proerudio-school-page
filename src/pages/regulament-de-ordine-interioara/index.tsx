import { ArticleIntroduction, ContentHeading } from '@/components/ContentPresentation';
import { BookOpen as ContentBookOpenIcon, MessageCircle as ContentMessageCircleIcon, Wallet as ContentWalletIcon } from 'lucide-react';
import ContentPageLayout from '@/components/ContentPageLayout';

// Content imported from https://www.proerudio.ro/regulament-de-ordine-interioara/ on 2026-12-16.
export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className="desktop-page-hero page-hero relative overflow-hidden bg-foreground text-background">
      <div className="container relative mx-auto max-w-6xl px-4 py-16 md:py-20">
        <h1 className="max-w-4xl text-4xl font-bold md:text-5xl">{"REGULAMENT DE FUNCȚIONARE"}</h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-blue">
      <section className="mobile-page-intro mobile-page-intro-no-image"><h1>{"REGULAMENT DE FUNCȚIONARE"}</h1></section>

<ArticleIntroduction title={"REGULAMENT DE FUNCȚIONARE"} icon={ContentBookOpenIcon}><p><strong>{"Regulamentul centrului cuprinde un set de normative elaborate cu scopul implementării unei activități educaționale de calitate."}</strong>
</p></ArticleIntroduction>
<p>{"Regulamentul se adresează copiilor și părinților în relație cu PRO ERUDIO SCHOOL OF ENGLISH, având aplicabilitate deplină în interiorul centrului."}<br />{"\nRegulamentul trebuie respectat de către toți părinții și copiii acestora, participanți la activitățile centrului și în cadrul cursurilor online."}</p>

<ContentHeading as="h2" icon={ContentBookOpenIcon}>{"1. "}{"PUNCTUALITATE"}</ContentHeading>
<ul><li>{"Părinții și copiii sunt rugați să respecte ora la care încep și se finalizează cursurile, indiferent dacă ele se desfășoară online sau la sediul centrului."}</li>
<li>{"PRO ERUDIO SCHOOL OF ENGLISH nu își asumă răspunderea pentru siguranța copiilor în afara orelor de curs."}</li>
</ul>

<ContentHeading as="h2" icon={ContentBookOpenIcon}>{"2. "}{"PREZENȚA"}</ContentHeading>
<ul><li>{"Atât pentru cursurile la sediu, cât și pentru cele online, prezența copiilor va fi atent monitorizată în foaia de prezență a grupei. Întârzierile și absențele repetate pot duce la un"}{" nivel scăzut de performanță"}{", pe care PRO ERUDIO SCHOOL OF ENGLISH nu și-l asumă."}</li>
<li>{"Este așteptată o frecvență din partea copiilor conform programului asumat de către părți, aceasta fiind un factor esențial în dezvoltarea educațională de succes."}</li>
<li>{"În cazul absenței de la orele de curs din motive întemeiate (îmbolnăviri sau activități programate cu școala în cadrul săptămânilor "}<strong>{"Școala Verde"}</strong>
{" sau "}<strong>{"Școala Altfel"}</strong>
{"), vă rugăm să optați pentru una dintre cele două variante de fiecare dată când absentează:\n"}<ul><li><strong>{"Participarea online la curs"}</strong>
{" (camera video pornită și îndreptată spre copil)."}</li>
<li><strong>{"Recuperarea cursului cu o altă grupă de același nivel "}</strong>
{"(nu garantăm recuperarea materiei predate când a absentat întrucât grupele pot să aibă un ritm diferit de lucru)."}</li>
</ul>
</li>
</ul>
<p>{"Pentru a putea participa la curs online sau recupera cursul cu o grupă paralelă este necesară trimiterea unui mesaj la numărul  "}{"0771.753.323"}{"  în care să vă anunțați opțiunea. Anunțarea absenței se efectuează doar de către părinte, indiferent de vârsta copilului."}</p>
<ul><li>{"În cazul neanunțării la timp a absenței,"}{" cursurile se consideră efectuate"}{". Participarea online la curs se anunță cu minimum trei ore înainte de curs, iar absența pentru recuperare cu o zi înainte de curs."}</li>
<li>{"În cazul absențelor repetate (de exemplu, două sau trei consecutive), fără ca părintele să ne anunțe în prealabil motivul la 0771 753 323, copilul este pasibil de a pierde locul în grupă. Nu se acceptă învoiri efectuate de elevi, indiferent de vârsta acestora."}</li>
<li>{"În cazul în care copilul este spitalizat sau suferă de o problemă medicală care să nu îi permită participarea online la curs și nici recuperarea cursului în grupe paralele, părintele va trimite o poză cu scutirea medicală pe WhatsApp la "}{"0771.753.323"}{" și se vor găsi soluții de compensare a plăților, adică reportarea ședințelor ratate la următoarea tranșă de plată."}</li>
<li>{"În situația absentării, profesorul grupei vă va trimite tema prin e-mail întrucât învățarea sistematică este necesară menținerii unui progres constant. Dacă nu primiți acest e-mail (vă rugăm să verificați spam-ul și să marcați e-mailurile de la profesor ca fiind necesare), vă rugăm să trimiteți un e-mail direct profesorului sau la secretariat ("}<a href={"mailto:proerudio@gmail.com"}>{"proerudio@gmail.com"}</a>{")."}</li>
<li>{"În situația în care vreunul dintre profesorii Pro Erudio este diagnosticat cu o boală contagioasă, toate cursurile se trec în mediul online până la trecerea pericolului de infectare (minimum două săptămâni)."}</li>
<li>{"Pro Erudio School of English își rezervă dreptul de a schimba numărul de cursanți dintr-o grupă în acord cu reglementările locale sau regionale, precum și dreptul de a schimba orele și zilele cursurilor în caz de forță majoră. Dacă situația va impune trecerea de la predare față în față la predare virtuală, ne rezervăm dreptul de a schimba componența, durata, orarul cursului, profesorul etc., dar vom face tot ce este posibil să asigurăm continuarea cursurilor fără modificări."}</li>
</ul>

<ContentHeading as="h2" icon={ContentBookOpenIcon}>{"3. "}{"CONDUITĂ"}</ContentHeading>
<ul><li>{"Copiii mai mici de clasa a II-a sunt "}{"preluați din sala de așteptare sau din curte și însoțiți la sala de curs de către cadrele didactice"}{" ale centrului. Pe toată durata cursurilor copiii se află sub directa supraveghere a cadrelor didactice ale centrului."}</li>
<li>{"Copiii cu vârste peste 8 ani sunt "}{"invitați să meargă singuri în sala de curs "}{"cu maximum 5 minute înainte de ora prevăzută pentru începerea cursului."}</li>
<li>{"În timpul petrecut în sala de așteptare înainte de începerea cursurilor, le este interzis elevilor să folosească telefonul pentru jocuri. Această activitate poate fi înlocuită cu o lectură ușoară (vor găsi acolo cărticele de răsfoit pe toate gusturile) sau discuții cu colegii."}</li>
<li>{"Părinții și copiii au obligația de a respecta indicatoarele cu privire la accesul în zonele restricționate. Până la începerea cursurilor și după finalizarea acestora, "}{"întreaga răspundere asupra siguranței copilului aparține adultului însoțitor."}</li>
<li>{"În sala de curs este interzis accesul cu alimente sau pahare ce conțin lichide. Pe perioada desfășurării cursului este permisă utilizarea recipientelor speciale prevăzute cu capac de protecție (sticle sau bidoane de apă)."}</li>
<li>{"Pe perioada desfășurării activităților în cadrul centrului, părinții/adulții însoțitori ai copiilor sunt rugați să utilizeze sala de așteptare și terasa. Pentru buna desfășurare a activităților în cadrul centrului este "}{"interzisă staționarea pe culoarele și scările de acces"}{" ale centrului."}</li>
<li>{"Fumatul este interzis în incinta centrului."}</li>
<li>{"Este interzis accesul copiilor neînsoțiți pe terasa din curtea interioară."}</li>
<li>{"Orice  "}{"degradare a bunurilor  "}{"centrului atrage după sine recuperarea integrală a costului obiectului deteriorat."}</li>
<li>{"Vă rugăm să "}{"păstrați curățenia"}{"  în spațiile comune: sala de așteptare, terasă, curte interioară, toalete etc."}</li>
<li>{"În cazul în care copiii mici au nevoie la toaletă, vă rugăm să îi însoțiți pentru a vă asigura că spațiul a rămas curat în urma utilizării și că se respectă regulile de igienă."}</li>
<li>{"În cazul în care părinții îi trimit pe copii cu obiecte de valoare asupra lor, PRO ERUDIO SCHOOL OF ENGLISH nu își asumă responsabilitatea pentru pierderea acestor obiecte."}</li>
</ul>

<ContentHeading as="h2" icon={ContentMessageCircleIcon}>{"4. "}{"COMUNICAREA CU PĂRINȚII"}</ContentHeading>
<p><strong>{"Evaluare și feedback"}</strong>
</p>
<p>{"Pe lângă scurtele verificări punctuale (la sfârșit de modul sau atunci când simțim că trebuie să verificăm înțelegerea unei probleme mai complexe de gramatică), în "}<strong>{"a doua jumătate a lunilor ianuarie și sfârșitul lunii mai"}</strong>
{", facem o evaluare a tuturor abilităților (scris, vorbit, înțelegerea mesajului scris și ascultat), iar rezultatele se descarcă într-un "}<strong>{"Raport de evaluare a progresului"}</strong>
{". Aceste documente sunt modalitatea principală prin care dorim să vă informăm asupra progresului fiului/fiicei dvs. în învățarea limbii engleze, motiv pentru care vă rugăm să le semnați de primire. Rapoartele pot rămâne în Portofoliile copiilor pentru a le da și lor măsura propriului progres. Vă mulțumim pentru sprijin!"}</p>
<p>{"Pe lângă aceste rapoarte, păstrăm canalele de comunicare deschise permanent prin următoarele modalități:"}</p>
<h3>{"Comunicare prin intermediul panourilor informative sau al paginilor noastre de social media (Facebook, Instagram, TikTok)."}</h3>
<p>{"Pentru o bună informare asupra activității centrului, vă recomandăm să citiți anunțurile afișate periodic."}</p>
<h3>{"Corespondența prin e-mail."}</h3>
<p>{"Avem rugămintea ca părinții să comunice adresele de e-mail corecte, iar în cazul modificării acestora să ne informeze pentru a putea reactualiza baza de date. Adresele de e-mail sunt folosite doar de către personalul centrului pentru a coresponda și trimite informații părinților. "}<strong>{"Adresa de e-mail a profesorului este "}</strong>
<a href={"mailto:proerudio.prenumeprofesor@gmail.com"}><strong>{"proerudio."}<em>{"prenumeprofesor"}</em>
{"@gmail.com"}</strong>
</a>{" ("}<a href="mailto:proerudio.elena@gmail.com">proerudio.elena@gmail.com</a>{")."}</p>
<h3>{"Corespondența telefonică"}</h3>
<p>{"(folosind numărul unic "}<strong>{"0771 753 323 "}</strong>
{"conform orarului afișat în sala de așteptare la CONSULTAȚII CU PROFESORII)."}</p>
<h3>{"Discuție telefonică sau față în față cu profesorul grupei."}</h3>
<p>{"Telefonic, la numărul unic "}<strong>{"0771 753 323, "}</strong>
{"conform orarului afișat în sala de așteptare la CONSULTAȚII CU PROFESORII și trimis prin e-mail."}<br />{"\nPentru consultații față în față este necesar să faceți o programare fie folosind numărul unic, fie contactând direct profesorul prin e-mail."}</p>
<p>Centrul Pro Erudio își dorește o bună colaborare și comunicare cu părinții. Vă rugăm să ne transmiteți orice problemă sesizată folosind numerele de pe <a href="/contact/">pagina de contact</a> sau prin e-mail la <a href="mailto:office@proerudio.ro">office@proerudio.ro</a>.</p>

<ContentHeading as="h2" icon={ContentBookOpenIcon}>{"5. "}{"POLITICA FINANCIARĂ"}</ContentHeading>
<ContentHeading as="h3" icon={ContentWalletIcon}>{"Începând din anul școlar 2026-2027 există trei modalități de plată a cursurilor:"}</ContentHeading>
<ul><li><strong>{"Plata lunară"}</strong>
{" se efectuează în "}{"prima săptămână"}{" din lună pentru luna în curs prin înmulțirea numărului maxim de ședințe cu prețul unei ședințe."}</li>
<li><strong>{"Plata în cinci tranșe egale (5% reducere)"}</strong>
{", conform informațiilor primite în fișa de reînscriere (pentru copiii care au frecventat și anul trecut cursurile noastre) sau pe site (pentru copiii înscriși anul acesta școlar)."}</li>
<li><strong>{"Cele cinci tranșe egale"}</strong>
{" se achită în jurul datei de "}<strong>{"15 septembrie"}</strong>
{" și la începutul lunilor "}<strong>{"noiembrie"}</strong>
{", "}<strong>{"ianuarie"}</strong>
{", "}<strong>{"martie"}</strong>
{" și "}<strong>{"mai"}</strong>
{"."}</li>
<li>{"Lunile "}<strong>{"mai"}</strong>
{" și "}<strong>{"iunie"}</strong>
{" se plătesc cumulat în "}<strong>{"prima jumătate a lunii mai"}</strong>
{"."}</li>
<li><strong>{"Plata integrală (10% reducere) efectuabilă până pe 28 septembrie."}</strong>
</li>
</ul>
<p><strong>{"Plata cursurilor se poate face "}</strong>
<strong>{"în cont sau la casierie (cash sau card)."}</strong>
</p>
<ul><li>{"Întârzierile la plată pot conduce la perceperea de penalități, o majorare a taxei de curs sau pierderea locului în grupă."}</li>
<li>{"Toate reducerile (mai puțin pentru plățile integrale) se aplică la ultima tranșă de plată din anul școlar 2026-2027 și sunt următoarele:\n"}<ul><li>{"10% reducere pentru al doilea curs"}</li>
<li>{"10% reducere pentru al doilea frate înscris la cursuri"}</li>
<li>{"10% reducere pentru copiii de cadre didactice"}</li>
</ul>
</li>
</ul>
<p>{"Reducerile nu se cumulează!"}</p>
<ul><li>{"În cazul nefericit în care doriți să retrageți copilul de la cursurile noastre, vă rugăm să ne anunțați această intenție cu cel puțin o săptămână, preferabil o lună, înainte. Retragerea se operează și se calculează diferența de plată sau de restituit (caz în care se rețin 10% taxa de administrare) doar după săptămâna de “preaviz”, săptămână în care copiii sunt așteptați în continuare la cursuri."}</li>
<li>{"Toate vacanțele sunt în conformitate cu calendarul nostru școlar, așa cum este el anunțat aici "}<a href={"/structura-anului-scolar-2026-2027/"}>{"(STRUCTURA ANULUI ȘCOLAR)"}</a>{" și nu se supun taxei de curs."}</li>
<li>{"În săptămâna Școala Altfel și Școala Verde se desfășoară cursuri conform programului obișnuit."}</li>
</ul>

<ContentHeading as="h2" icon={ContentBookOpenIcon}>{"6. "}{"EVENIMENTE ȘI MODULE SPECIALE"}</ContentHeading>
<p>{"Ocazional, Pro Erudio organizează evenimente (Petrecere Halloween, Simulare examene Cambridge English, ateliere de dezvoltare emoțională etc.) sau module speciale (conversație, pregătire pentru examene, cursuri de vară etc.), care vin în completarea activității curente. Participarea la aceste module (adesea gratuite sau la prețuri preferențiale pentru cursanții Pro Erudio) este opțională, dar înscrierea este obligatorie prin e-mail/SMS și ocuparea locurilor se face în ordinea rezervării."}</p>
<p><strong>{"IMPORTANT!"}</strong>
</p>
<p>{"Prin participarea la cursurile și evenimentele noastre vă exprimați acordul cu privire la folosirea imaginilor surprinse în timpul desfășurării activităților în scopul promovării activităților noastre. Vă informăm că utilizarea imaginilor surprinse într-un spațiu public (sala de clasă) nu încalcă legea dacă nu aduce atingere reputației ori demnității persoanei fotografiate/filmate, acesta fiind și cazul de față. Cu toate acestea, dacă doriți ca fiul/fiica dvs. să nu fie sub nicio formă fotografiat(ă)/filmat(ă), vă rugăm să ne anunțați la înscriere/reînscriere și vom respecta solicitarea dvs."}</p>
<p>Vă mulțumim pentru colaborare!</p>
<p><strong>Pro Erudio School of English</strong></p>

    </article>
  </ContentPageLayout>;
}
