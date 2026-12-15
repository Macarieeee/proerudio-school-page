import ImportantNotice from '@/components/ImportantNotice';
import GermanCourseOptions from '@/components/GermanCourseOptions';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/course-banner-1.jpg';
import ContentPageLayout from '@/components/ContentPageLayout';
import image0 from "@/assets/about-classroom.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <img src={heroImage} style={{ objectPosition: '50% 38%' }} alt={""} className={"absolute inset-0 h-full w-full object-cover object-top"} />
      <div className={"absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20"}></div>
      <div className={"container relative mx-auto max-w-6xl px-4 py-20 md:py-24"}>
        <a className={"mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80"} href={"/"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
            <path d={"m12 19-7-7 7-7"}></path>
            <path d={"M19 12H5"}></path>
          </svg>
          {"Pagina principală"}
        </a>
        <p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Pro Erudio · School of English"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          <strong>Wieso nicht?</strong>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-background/90 md:text-xl">
          Curs de limba germană pentru copii și adolescenți.
          <br />
          Disponibil la sediu și online.
        </p>
      </div>
    </section>
  }>
    <article className={"page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10"}>
      <section className={"mobile-page-intro"} aria-label={"Cursuri de limba germană pentru copii și adolescenți"}>
        <img src={heroImage} style={{ objectPosition: '50% 38%' }} alt={"Cursuri de limba germană pentru copii și adolescenți"} decoding={"async"} />
        <h1>
          <strong>Wieso nicht?</strong>
        </h1>
        <p>
          Curs de limba germană pentru copii și adolescenți.
          <br />
          Disponibil la sediu și online.
        </p>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <h3>
            {"Cursuri de limba germană pentru copii (niveluri de la Pre-A1 la B1)"}
          </h3>
          <p>
            {"Învățarea unei limbi străine de la o vârstă fragedă reprezintă un avantaj nu doar întrucât copilul mic are o deschidere deosebită către a învăța, lucru care nu se va repetă în niciun alt moment al vieții lui la aceleași cote, dar îi și oferă perspective noi de înțelegere a celor din jur, de socializare într-un mediu educațional plăcut și sigur. Prin joc și verbalizarea jocului, copilul își dezvoltă imaginația și cunoștințele despre lumea înconjurătoare, învață să se exprime, să își concentreze atenția, să respecte reguli și să își educe răbdarea."}
          </p>
          <p>
            {"Cursul de limba germană "}<strong>Wieso nicht?</strong>{" vine ca o provocare atât pentru copii, cât și pentru părinții care cred că limba germană este o limba inabordabil de grea. Prin învățare interactivă, cu jocuri și materiale didactice adaptate vârstei (de exemplu marionete, cântece cu mișcare, povești în imagini, cartonașe tematice, suport audio și video etc), limba germană devine o descoperire plină de bucurie, încă de la vârste mici. Fiecare întâlnire le trezește copiilor curiozitatea, îi încurajează să se exprime și le oferă noi motive să aștepte cu nerăbdare următorul curs."}
          </p>
          <p>
            {"Un motiv în plus pentru învățarea limbii germane în contextul educațional românesc este faptul că, începând din anul scolar 2029-2030, competențele lingvistice la examenul de Bacalaureat se susțin la două limbi străine, iar învățarea limbii germane este destul de lent, probabil din cauza expunerii reduse la această limbă în contexte informale."}
          </p>
          <GermanCourseOptions />
          <h3>
            {"Prin cursurile noastre, urmărim ca fiecare cursant:"}
          </h3>
          <ul>
            <li>
              {"să dobândească și să își îmbogățească progresiv vocabularul, în funcție de vârstă și nivelul de studiu, utilizându-l în diverse contexte de comunicare;"}
            </li>
            <li>
              {"să își dezvolte capacitatea de a înțelege mesaje orale în limba germană;"}
            </li>
            <li>
              {"să capete încredere în exprimarea orală și să comunice cu naturalețe în situații cotidiene;"}
            </li>
            <li>
              {"să își însușească treptat structurile gramaticale și să le utilizeze corect în comunicare;"}
            </li>
            <li>
              {"să își dezvolte abilitățile de citire, înțelegere a textelor și exprimare în scris, în funcție de vârstă și nivelul de cunoaștere a limbii;"}
            </li>
            <li>
              {"să descopere elemente de cultură și civilizație ale țărilor vorbitoare de limba germană;"}
            </li>
            <li>
              {"să asocieze învățarea limbii germane cu participarea activă, curiozitatea și bucuria de a descoperi lucruri noi."}
            </li>
          </ul>
          <h2>
            {"Despre ce învățăm să vorbim în germană?"}
          </h2>
          <p>
            {"Explorăm teme apropiate de universul copiilor și adolescenților: propria persoană, casa, familia, corpul omenesc, îmbrăcămintea, jucăriile, școala, animalele, sărbătorile, mediul înconjurător, rutina zilnică și activitățile din timpul liber. Astfel, cuvintele și expresiile noi capătă sens și pot fi folosite în situații din viața de zi cu zi."}
          </p>
          <p>
            {"Activitățile de grup le oferă totodată copiilor ocazia să exerseze cooperarea, atenția și respectarea regulilor."}
          </p>
          <ImportantNotice title="Abonament și modalități de plată">
          <ul>
            <li>
              {"Abonamentul lunar se calculează înmulțind numărul maxim de ședințe din luna respectivă cu tariful unui curs."}
            </li>
            <li>
              {"Plata se efectuează în prima săptămână lucrătoare a lunii în curs, la secretariatul școlii (etajul 2, sediul Pro Erudio Coșbuc) sau prin virament bancar."}
            </li>
            <li>
              {"Materialele folosite în timpul cursului sunt incluse în tarif, cu excepția manualelor, care se achită separate sau se achiziționează în regim propriu, la înscriere."}
            </li>
          </ul>
          </ImportantNotice>
          <h2>
            {"O limbă nouă. Un început plin de posibilități."}
          </h2>
          <p>
            {"La "}<strong>Wieso nicht?</strong>{", îi încurajăm pe copii și adolescenți să întrebe, să încerce și să învețe din fiecare experiență."}
          </p>
          <p>
            {"Alege grupa potrivită și fă primul pas spre descoperirea limbii germane."}
          </p>
          <p>
            <a className={"course-enroll-button"} href={"/inscriere-cursuri-pro-erudio/"}>
              {"Înscrie-te la curs"}
            </a>
          </p>
          <section>
            <h3>
              {"Alte cursuri pentru copii:"}
            </h3>
            <div className={"related-content-grid"} id={"card-grid-0"}>
              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/"} className={"related-content-card"}>
                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/")}")`}}>
                  <h3>
                    {"Clubul Iubeste ARTA"}
                  </h3>
                </div>
                <div className={"related-content-body"}>
                  <span className={"related-content-badge"}>
                    {"Cursuri Pro Erudio"}
                  </span>
                  <p>
                    {"De ce arta? Arta are o multitudine de forme și toate ajută la dezvoltarea copiilor: dansul, muzica, teatrul și nu în ultimul rând, artele plastice."}
                  </p>
                  <span className={"related-content-action"}>
                    {"Vezi cursul"}
                    <span aria-hidden={"true"}>
                      {"→"}
                    </span>
                  </span>
                </div>
              </a>
              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/"} className={"related-content-card"}>
                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/")}")`}}>
                  <h3>
                    {"Cutiuța magică"}
                  </h3>
                </div>
                <div className={"related-content-body"}>
                  <span className={"related-content-badge"}>
                    {"Cursuri Pro Erudio"}
                  </span>
                  <p>
                    {"Este un curs proiectat să încurajeze imaginația copiilor. Ce poți crea din hârtie, lipici, sfoară și câteva culori? O câmpie cu flori, desigur! Sau niște fluturași!"}
                  </p>
                  <span className={"related-content-action"}>
                    {"Vezi cursul"}
                    <span aria-hidden={"true"}>
                      {"→"}
                    </span>
                  </span>
                </div>
              </a>
              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/"} className={"related-content-card"}>
                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/")}")`}}>
                  <h3>
                    {"Pictăăăm"}
                  </h3>
                </div>
                <div className={"related-content-body"}>
                  <span className={"related-content-badge"}>
                    {"Cursuri Pro Erudio"}
                  </span>
                  <p>
                    {"Când ne gândim la pictură ne gândim la marii artiști ai trecutului și prezentului, la tablouri care se vând cu milioane de dolari, la picturi murale și mulți ani de exercițiu pentru a dobândi abilitățile și cunoștințele necesare pentru a stăpâni această formă de artă… sau nu?"}
                  </p>
                  <span className={"related-content-action"}>
                    {"Vezi cursul"}
                    <span aria-hidden={"true"}>
                      {"→"}
                    </span>
                  </span>
                </div>
              </a>
              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-teatru-pentru-copii/"} className={"related-content-card"}>
                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-teatru-pentru-copii/")}")`}}>
                  <h3>
                    {"Cursuri de teatru pentru copii – Cursuri actorie Pro Erudio"}
                  </h3>
                </div>
                <div className={"related-content-body"}>
                  <span className={"related-content-badge"}>
                    {"Cursuri Pro Erudio"}
                  </span>
                  <p>
                    {"Teatru pentru copii - Cursuri in care dezvoltam expresivitatea copiilor prin exercitii de respiratie, mimica, controlarea expresiilor de mirare, fericire"}
                  </p>
                  <span className={"related-content-action"}>
                    {"Vezi cursul"}
                    <span aria-hidden={"true"}>
                      {"→"}
                    </span>
                  </span>
                </div>
              </a>
              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-sah-pentru-copii/"} className={"related-content-card"}>
                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-sah-pentru-copii/")}")`}}>
                  <h3>
                    {"Cursuri de șah pentru copii"}
                  </h3>
                </div>
                <div className={"related-content-body"}>
                  <span className={"related-content-badge"}>
                    {"Cursuri Pro Erudio"}
                  </span>
                  <p>
                    {"Cursuri de șah pentru copii. Practicand jocul de sah, copilul dezvolta notiuni de strategie, planificare, competitie, anticipare, amenintare, autocontrol."}
                  </p>
                  <span className={"related-content-action"}>
                    {"Vezi cursul"}
                    <span aria-hidden={"true"}>
                      {"→"}
                    </span>
                  </span>
                </div>
              </a>
              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/creioane-si-culori/"} className={"related-content-card"}>
                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/creioane-si-culori/")}")`}}>
                  <h3>
                    {"Creioane și culori"}
                  </h3>
                </div>
                <div className={"related-content-body"}>
                  <span className={"related-content-badge"}>
                    {"Cursuri Pro Erudio"}
                  </span>
                  <p>
                    {"Creioane și culori (pentru copii de 5-7 si 8 - 10 ani) Prezentare generală Desenul este"}
                  </p>
                  <span className={"related-content-action"}>
                    {"Vezi cursul"}
                    <span aria-hidden={"true"}>
                      {"→"}
                    </span>
                  </span>
                </div>
              </a>
              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/planeta-animalelor/"} className={"related-content-card"} hidden={true}>
                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/planeta-animalelor/")}")`}}>
                  <h3>
                    {"Planeta animalelor"}
                  </h3>
                </div>
                <div className={"related-content-body"}>
                  <span className={"related-content-badge"}>
                    {"Cursuri Pro Erudio"}
                  </span>
                  <p>
                    {"Planeta animalelor (pentru copii de 5-7 și 8 - 10 ani) Prezentare generală Lumea animalelor"}
                  </p>
                  <span className={"related-content-action"}>
                    {"Vezi cursul"}
                    <span aria-hidden={"true"}>
                      {"→"}
                    </span>
                  </span>
                </div>
              </a>
              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/"} className={"related-content-card"} hidden={true}>
                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/")}")`}}>
                  <h3>
                    {"Proiectul ARTA"}
                  </h3>
                </div>
                <div className={"related-content-body"}>
                  <span className={"related-content-badge"}>
                    {"Cursuri Pro Erudio"}
                  </span>
                  <p>
                    {"Proiectul ARTA COLABORARE De această dată, nu arta în sine este cea care dezvoltă abilitățile"}
                  </p>
                  <span className={"related-content-action"}>
                    {"Vezi cursul"}
                    <span aria-hidden={"true"}>
                      {"→"}
                    </span>
                  </span>
                </div>
              </a>
              <a href={"/alte-cursuri-pentru-copii/cursuri-de-limba-spaniola-pentru-copii/"} className={"related-content-card"} hidden={true}>
                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/alte-cursuri-pentru-copii/cursuri-de-limba-spaniola-pentru-copii/")}")`}}>
                  <h3>
                    {"Cursuri de limba spaniolă pentru copii"}
                  </h3>
                </div>
                <div className={"related-content-body"}>
                  <span className={"related-content-badge"}>
                    {"Cursuri Pro Erudio"}
                  </span>
                  <p>
                    {"Cursuri de limba spaniolă pentru copii cu profesori nativi spanioli. Spaniola nu este numai limba telenovelelor, dar și a exprimarii pasiunii, limba iubirii"}
                  </p>
                  <span className={"related-content-action"}>
                    {"Vezi cursul"}
                    <span aria-hidden={"true"}>
                      {"→"}
                    </span>
                  </span>
                </div>
              </a>
              <a href={"/parler-francais-cest-cool/"} className={"related-content-card"} hidden={true}>
                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/parler-francais-cest-cool/")}")`}}>
                  <h3>
                    {"Parler français, c\\’est cool!"}
                  </h3>
                </div>
                <div className={"related-content-body"}>
                  <span className={"related-content-badge"}>
                    {"Pro Erudio"}
                  </span>
                  <p>
                    {"Parler français, c’est cool! Cursuri pentru copii de peste 10 ani “Limba lui Molière”"}
                  </p>
                  <span className={"related-content-action"}>
                    {"Vezi detaliile"}
                    <span aria-hidden={"true"}>
                      {"→"}
                    </span>
                  </span>
                </div>
              </a>
            </div>
            <div className={"card-grid-more"}>
              <button type={"button"} className={"grid-more-button"} aria-controls={"card-grid-0"} aria-expanded={"false"} data-expand-card-grid={"true"}>
                {"Vezi mai mult"}
              </button>
            </div>
          </section>
        </div>
      </div>
    </article>
  </ContentPageLayout>;
}
