import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ContentHeading } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon, Video as ContentVideoIcon, Camera as ContentCameraIcon } from 'lucide-react';
import { getPageImage } from "@/lib/page-images";
import ContentPageLayout from '@/components/ContentPageLayout';


export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={"/media/c9eba31193216af21b9f.webp"} srcSet={`${import.meta.env.BASE_URL}media/f4279ec3e25970c15690.webp 640w, ${import.meta.env.BASE_URL}media/c9eba31193216af21b9f.webp 1200w`} sizes="100vw" alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
      <div className={"absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20"}></div>
      <div className={"container relative mx-auto max-w-6xl px-4 py-20 md:py-24"}>
        <a className={"mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80"} href={"/articole-pro-erudio/"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
            <path d={"m12 19-7-7 7-7"}></path>
            <path d={"M19 12H5"}></path>
          </svg>
          {"Toate articolele"}
        </a>
        {" "}<p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Resurse Pro Erudio"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"Cursuri de vară în limba engleză "}<strong>{"Cinematics"}</strong>{" – sesiunea 1"}
        </h1>
        <p className={"mt-6 flex items-center gap-2 text-sm text-background/80"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-calendar-days h-4 w-4"}>
            <path d={"M8 2v4"}></path>
            <path d={"M16 2v4"}></path>
            <rect width={"18"} height={"18"} x={"3"} y={"4"} rx={"2"}></rect>
            <path d={"M3 10h18"}></path>
            <path d={"M8 14h.01"}></path>
            <path d={"M12 14h.01"}></path>
            <path d={"M16 14h.01"}></path>
            <path d={"M8 18h.01"}></path>
            <path d={"M12 18h.01"}></path>
            <path d={"M16 18h.01"}></path>
          </svg>
          <time dateTime={"2016-01-13T15:38:40"}>
            {"13 ianuarie 2016"}
          </time>
        </p>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-purple">
<aside role="note" className="mb-6 rounded-xl border p-4">Arhivă: informațiile de mai jos descriu o ofertă anterioară și nu confirmă disponibilitatea actuală.</aside>
      <section className={"mobile-page-intro"} aria-label={"Cursuri de vară în limba engleză Cinematics – sesiunea 1"}>
        <img loading="lazy" src={"/media/c9eba31193216af21b9f.webp"} alt={"Cursuri de vară în limba engleză Cinematics – sesiunea 1"} decoding={"async"} />
        <h1>
          {"Cursuri de vară în limba engleză "}<strong>{"Cinematics"}</strong>{" – sesiunea 1"}
        </h1>
      </section>
      <div>
        <article id={"post-518"}>
          <header>
            <div>
              <div>
                <div>
                  <div></div>
                  <div></div>
                </div>
              </div>
              <div>
                <div>
                  <div>
                    <div>
                      <img loading="lazy" alt={""} decoding={"async"} srcSet={"/media/c9eba31193216af21b9f.webp 1200w, /media/60868b44748bae195249.webp 300w, /media/024fd9dc2e52f4286e27.webp 768w, /media/86805f12c0a7ee6eca18.webp 1024w, /media/03cfc52e11addc232953.webp 260w, /media/55af72285cfd17d87f01.webp 50w, /media/e718ef5332bf704123ab.webp 150w"} sizes={"(max-width:767px) 480px, (max-width:1200px) 100vw, 1200px"} src={"/media/c9eba31193216af21b9f.webp"} className={"original-intro-image"} />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>
          <div>
            <div data-id={"518"}></div>
            <section>
              <div>
                <div>
                  <div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <div>
                              <div>
                                <ContentHeading as="h2" icon={ContentLanguagesIcon}>
                                  <span>
                                    {"Cursuri de vară în limba engleză "}
                                    <span>
                                      <strong>{"Cinematics"}</strong>
                                    </span>
                                  </span>
                                  <span>
                                    {" – Sesiunea 1"}
                                  </span>
                                </ContentHeading>
                              </div>
                            </div>
                            <div>
                              <div>
                                <div data-href={"/cursuri-de-vara-in-limba-engleza-cinematics-sesiunea-1/"} data-layout={"standard"} data-action={"like"} data-show-faces={"true"} data-share={"true"}></div>
                              </div>
                            </div>
                            <div>
                              <div>
                                <ContentHeading as="p" data-heading-style="h4" icon={ContentVideoIcon}>
                                  {"5, 4, 3, 2, 1 START! Începe incursiunea în lumea filmului."}
                                </ContentHeading>
                              </div>
                            </div>
                            <div>
                              <div>
                                <p>
                                  <span>
                                    {"Ziua 1"}
                                  </span>
                                </p>
                                <p>
                                  <img loading="lazy" decoding={"async"} alt={"film-mut2"} srcSet={"/media/b12f395ba95e9a7390de.webp 100w, /media/6cf77fb88204988e94e8.webp 50w, /media/64583cdb1e5a219bbe35.webp 80w, /media/45d927a2688328461f5d.webp 75w, /media/b8dc0f9096b287fffa4f.webp 85w"} sizes={"(max-width:767px) 100px, 100px"} src={"/media/b12f395ba95e9a7390de.webp"} />
                                  {"Așa cum stă bine unui curs introductiv, prima sesiune a fost dedicată primelor încercări cinematografice. Am învățat despre primul “motion picture”, prima proiecție cu public, primul film original, pentru ca apoi să discutăm despre filmul alb-negru, despre filmul mut și introducerea sunetului (mai întâi muzica live, apoi coloana sonoră), dezvoltarea industriei cinematografice americane și introducerea filmului color ca normă în cinematografia modernă. Am vizionat câteva secvențe de importanță istorică și am discutat despre evoluția tehnicilor și viziunilor. Desigur, pentru a ne cunoaște mai bine, am discutat despre filmul preferat și ne-am pus la încercare cunoștințele despre lumea filmului într-un quiz pe echipe."}
                                </p>
                              </div>
                            </div>
                            <div>
                              <div>
                                <p>
                                  <span>
                                    {"Ziua 2"}
                                  </span>
                                </p>
                                <p>
                                  <img loading="lazy" decoding={"async"} alt={"hansel-si-gretel"} srcSet={"/media/dc3c3cc21c20e32dd890.webp 100w, /media/c14454eac61acc1004eb.webp 50w, /media/dbd8ed93a1aa440ccfa7.webp 80w, /media/911104c51587c0fb410f.webp 75w, /media/d2aa9ab3fa99cdc21703.webp 85w"} sizes={"(max-width:767px) 100px, 100px"} src={"/media/dc3c3cc21c20e32dd890.webp"} />
                                  {"În urma discuțiilor din ziua precedentă, ne-am supus regulilor democrației și am vizionat (acasă) și discutat (la curs) un film propus de copii."}
                                  <br />
                                  {"\nPoate alegerea nu a fost cea mai fericită (“Hansel and Gretel – The Witch Hunters”), dar am învățat că orice peliculă poate stârni discuții aprinse și ne-am bucurat de câteva momente pline de energie."}
                                  <br />
                                  {"\nAm descoperit câteva “greșeli” de regie, am comparat filmul cu povestea clasică, am discutat despre scenele grotești, dar și cele amuzante, am citit recenzii și chiar ne-am erijat în critici și am redactat o recenzie după ce am învățat în prealabil care sunt etapele redactării și ce trebuie să cuprindă un asemenea text funcțional."}
                                </p>
                              </div>
                            </div>
                            <div>
                              <div>
                                <p>
                                  <span>
                                    {"Ziua 3"}
                                  </span>
                                </p>
                                <p>
                                  <img loading="lazy" decoding={"async"} alt={"braveheart"} srcSet={"/media/73e1faa2af6e4fa52cd4.webp 100w, /media/33ff8e68918d1fa73e1a.webp 50w, /media/90097145f36f75c40390.webp 80w, /media/5283fa0982698ad7171f.webp 75w, /media/1018d89fce4e740f4ec8.webp 85w"} sizes={"(max-width:767px) 100px, 100px"} src={"/media/73e1faa2af6e4fa52cd4.webp"} />
                                  {"A fost emoționantă prin prisma filmului ales: “"}
                                  <a href={"https://www.imdb.com/title/tt0112573/"} target={"_blank"}>
                                    {"Braveheart"}
                                  </a>
                                  {"”, regie și rol principal Mel Gibson. Am discutat despre filmul istoric: scene veridice, adevăr istoric și ficțiune în prezentarea eroului William Wallace, despre elemente introduse în scenariu pentru plăcerea publicului, despre jocul actorilor și tehnici cinematografice: zoom in și zoom out, slow motion, gradarea tensiunii dramatice etc. Un alt moment important al cursului a fost discuția despre tipurile de arme prezente în film și strategiile de război folosite de ambele tabere, precum și discursurile de îmbărbătare de la începuturile fiecărei bătălii. Am discutat despre tehnici de oratorie, despre puterea exemplului și tipologia eroului de-al lungul timpului."}
                                </p>
                              </div>
                            </div>
                            <div>
                              <div>
                                <p>
                                  <span>
                                    {"Ziua 4"}
                                  </span>
                                </p>
                                <p>
                                  <img loading="lazy" decoding={"async"} alt={"sound-of-music"} srcSet={"/media/2f49eced8f51f51256fe.webp 100w, /media/e0c9b67de9ac47956fd5.webp 50w, /media/138586e9e9c7e6bcbe1f.webp 80w, /media/01bdb0c45d2a0dd5930b.webp 75w, /media/1145aa14d7f19733b2e8.webp 85w"} sizes={"(max-width:767px) 100px, 100px"} src={"/media/2f49eced8f51f51256fe.webp"} />
                                  {"A fost dedicată filmului musical “The Sound of Music” și am avut plăcuta surpriză (în ciuda faptului că toți participanții la curs au fost băieți între 14 și 16 ani) să nu fie respins ca demodat. Am discutat despre dramatizarea poveștii reale din viața familiei Von Trapp, despre expresivitatea cântecelor și motivele pentru care sunt inserate în poveste, despre ce este încă de actualitate în povestea personajelor, despre jocul actorilor și tehnicile cinematografiei destul de rudimentare, dat fiind că filmul a fost produs în anul 1965. În a doua parte a cursului am discutat despre tipuri de filme și am încercat să exemplificăm fiecare tip aducând motive care să justifice apartenența la tipul respectiv."}
                                </p>
                              </div>
                            </div>
                            <div>
                              <div>
                                <p>
                                  <span>
                                    {"Ziua 5"}
                                  </span>
                                </p>
                                <p>
                                  <img loading="lazy" decoding={"async"} alt={"divergent"} srcSet={"/media/1b0549b5c2336f150eee.webp 100w, /media/947923a919c6df9ebdbb.webp 50w, /media/fbed06ea98e51fc5c366.webp 80w, /media/70eefc9677ba4542f07a.webp 75w, /media/97042ac44ccbf72ebc01.webp 85w"} sizes={"(max-width:767px) 100px, 100px"} src={"/media/1b0549b5c2336f150eee.webp"} />
                                  {"A venit și timpul filmului science fiction. Am ales un film recent “The Divergent” la sugestia copiilor și am fost mulțumiți de alegerea făcută întrucât filmul invită la o mulțime de "}
                                  <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-pentru-dezvoltarea-inteligentei-emotionale-la-copii/"} target={"_blank"}>
                                    {"discuții"}
                                  </a>
                                  {". După ce am trecut în revistă cele mai importante tehnici folosite pentru crearea efectelor speciale de la machete și ecrane verzi și albastre până la animațiile făcute pe calculator și cascadorii spectaculoase, am identificat efectele speciale și elementele de science fiction din film. Apoi am discutat despre diferențele dintre lumea reală și cea prezentată în film, am identificat tipologiile umane din fiecare facțiune și posibilitatea evoluției omenirii în direcția sugerată de film, precum și stadiile inițierii unei adolescente pentru a deveni eroina care restaurează pacea într-o societate aflată în criză."}
                                </p>
                              </div>
                            </div>
                            <div>
                              <div>
                                <p>
                                  <span>
                                    {"Ziua 6"}
                                  </span>
                                </p>
                                <p>
                                  {"A fost dedicată filmului de animație și din nou la sugestia băieților, am discutat "}
                                  <img loading="lazy" decoding={"async"} alt={"Lorax"} srcSet={"/media/b58ba4bd89a17016f641.webp 150w, /media/a11147e5f32172c67012.webp 50w, /media/78708b008adab5bbe490.webp 117w"} sizes={"(max-width:767px) 150px, 150px"} src={"/media/b58ba4bd89a17016f641.webp"} />
                                  {"despre “The Lorax”. Am fost din nou plăcut impresionate de alegerea lor fiindcă este o peliculă cu tente ecologiste și foarte moralizatoare. Fiind o animație bazată pe o carte de Dr Seuss, am discutat despre diferențele și asemănările dintre cele două, despre tipurile de personaje și reprezentarea lor în lumea reală, despre mesajul filmului și simbolurile diferitelor elemente. De asemenea, am folosit cântecul “How bad can I be?” care este plin de înțelesuri pentru o scurtă analiză pe text și am discutat despre trăsăturile personajelor principale și despre felul în care ele evoluează de-a lungul filmului. În plus, am adus în discuție rolul educativ al desenelor animate și gesturi inadecvate ale personajelor ce apar în unele dintre ele: unii fumează, alții se îmbată sau se iau la harță din orice."}
                                </p>
                              </div>
                            </div>
                            <div>
                              <div>
                                <p>
                                  <span>
                                    {"Ziua 7"}
                                  </span>
                                </p>
                                <p>
                                  <img loading="lazy" decoding={"async"} alt={"birds"} srcSet={"/media/24e5d0b3c19d183f0f42.webp 150w, /media/1c9ce5e5bf5db60f45cd.webp 50w, /media/79b2f25cb643efa3c3e9.webp 134w"} sizes={"(max-width:767px) 150px, 150px"} src={"/media/24e5d0b3c19d183f0f42.webp"} />
                                  {"Fiindcă ne apropiem deja de final, credem că este momentul potrivit pentru un alt clasic. Am ales “Păsările” în regia lui Alfred Hitchcock și ne-am temut că reacția copiilor va fi una negativă. Chiar deloc! Ne-au mărturisit chiar (era prima vizionare pentru toți) că au fost impresionați de încărcătura dramatică și scenele atacurilor și chiar au tresărit în câteva momente. Am găsit surprinzătoare reacția lor în sensul că în lumea efectelor speciale uimitor de reale, un film în care în mod vizibil păsările sunt marionete în imagini juxtapuse peste personaje, spectatorul ar putea să nu mai guste intensitatea momentelor de suspans. Am discutat astfel despre trăsăturile primului film considerat thriller, despre elementele de gradare a suspansului (alternarea momentelor de calm cu cele dramatice), despre finalul incert, despre simbolistica celor două “love birds” etc. La final le-am provocat imaginația, cerându-le să modifice o scenă la alegere. Rezultatele au fost cel puțin interesante."}
                                </p>
                              </div>
                            </div>
                            <div>
                              <div>
                                <p>
                                  <span>
                                    {"Ziua 8"}
                                  </span>
                                </p>
                                <p>
                                  {"A fost deosebit de intensă datorită greutății filmului discutat: “Life Is"}
                                  <img loading="lazy" decoding={"async"} alt={"la-vita-e-bella"} srcSet={"/media/2bf4e0d6de4cefda32a3.webp 150w, /media/1348bd5fb1ff009866f1.webp 50w, /media/eb58cd646c31ec5c4b3a.webp 139w"} sizes={"(max-width:767px) 150px, 150px"} src={"/media/2bf4e0d6de4cefda32a3.webp"} />
                                  {" Beautiful” sau în original “La vita e bella”, actor principal și regizor Roberto Benigni. Am considerat că o incursiune în lumea cinematografiei nu poate fi completă fără un film non-Hollywood. Discuțiile au fost diverse: manifestul rasist și contextul istoric general, aluzii la discriminare rasială, realitate și ficțiune în felul în care este prezentat lagărul de concentrare, momente comice și coincidențe spectaculoase, povestea creată de tată în a doua parte a filmului – între veridic și neveridic, personaje eroice, deznodământul Hollywood-ian puțin forțat prin sosirea trupelor americane salvatoare exact la momentul oportun și întâlnirea cu mama etc. Mai apoi, am încercat să devenim noi scenariști și să scriem un alt final filmului."}
                                </p>
                              </div>
                            </div>
                            <div>
                              <div>
                                <p>
                                  <span>
                                    {"Ziua 9"}
                                  </span>
                                </p>
                                <p>
                                  <img loading="lazy" decoding={"async"} alt={"Shanghai-Noon"} srcSet={"/media/fe88497fc6865a13c163.webp 150w, /media/6a86f3de73f00ae1955e.webp 50w, /media/19d78e36e8488ccc1aa9.webp 113w"} sizes={"(max-width:767px) 150px, 150px"} src={"/media/fe88497fc6865a13c163.webp"} />
                                  {"Ne apropiem de sfârșit, deci e momentul pentru un film mai “light”, în special după experiența din ziua precedentă. În urma discuțiilor cu copiii, ne-am oprit la “Shanghai Noon” cu Jackie Chan și Owen Wilson. Și acest film s-a dovedit mai ofertant decât am fi crezut în privința discuțiilor. Am discutat despre diferențele culturale dintre cele trei rase: albă, galbenă și roșie, dar și despre sursele umorului de-a lungul filmului. Am discutat despre cascadorii și efectele specialee din timpul bătăilor, despre prietenia dintre cele două personaje principale, dar și despre cele două povești de dragoste ce se conturează spre finalul filmului. În a doua parte a cursului le-am pregătit o activitate interactivă pentru a înțelege felul în care filmul american poate distorsiona felul în care înțelegem lumea prin explorarea unor clișee tipice."}
                                </p>
                              </div>
                            </div>
                            <div>
                              <div>
                                <p>
                                  <span>
                                    {"Ziua 10"}
                                  </span>
                                </p>
                                <p>
                                  <img loading="lazy" decoding={"async"} alt={"chicago"} srcSet={"/media/d6cb72615d642de67c67.webp 150w, /media/1e86a018621bded95ed1.webp 50w, /media/670e8be4a1f50bb301d0.webp 120w"} sizes={"(max-width:767px) 150px, 150px"} src={"/media/d6cb72615d642de67c67.webp"} />
                                  {"Ultimul curs. Suntem deja triști că ne apropiem de sfârșit… Este momentul bilanțului, așa că am propus fiecărui participant să aleagă o scurtă secvență din filmul preferat și să o discutăm împreună. Cătălin 1 a ales “Fast and Furious”, Andrei “Star Wars”, Cătălin 2 “Jurassic World”, Vlad “Mordecai”, Mihai “American Sniper”, iar Elena “Chicago”. Au fost discuții interesante, puncte de vedere diferite, dar bine argumentate și pertinente de fiecare dată. La final, pentru a închide cercul, am făcut un nou quiz pentru cinefili în care băieții trebuiau să recunoască actorul, filmul și să intuiască perioada în care a fost produs. Răspunsurile de cele mai multe ori exacte ne-au dovedit o dată în plus că cinematografia este un subiect de actualitate, că tinerii din ziua de astăzi sunt foarte interesați de îmbogățirea culturii generale, dar și de dezvoltarea capacității de analiză și interpretare."}
                                </p>
                              </div>
                            </div>
                            <div>
                              <div>
                                <ContentHeading as="p" data-heading-style="h4" icon={ContentVideoIcon}>
                                  {"Așteptăm cu nerăbdare sesiunea următoare!"}
                                </ContentHeading>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <div>
                              <div>
                                <ContentHeading as="h2" icon={ContentCameraIcon}>
                                  <span>
                                    {"Cursuri de vară"}
                                    <span>
                                      <strong>{"Cinematics"}</strong>
                                    </span>
                                  </span>
                                  <span>
                                    {"(Sesiunea 1)"}
                                  </span>
                                  {"– Galerie foto completă"}
                                </ContentHeading>
                                <p></p>

                                  <p className="text-sm text-muted-foreground">Oferta prezentată este arhivată. Pentru programele disponibile, consultă <a href="/contact/">secretariatul</a>.</p>

                                <p></p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <div>
                              <div>
                                <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"true"} data-share={"false"}></div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div>
                        <div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div className={"course-share"}>
                                    <span>
                                      {"Distribuie"}
                                    </span>
                                    <br />
                                    <ul className={"course-share-links"}>
                                      <li>
                                        <a data-site={"facebook"} href={"https://www.facebook.com/sharer.php?t=Cursuri de vară în limba engleză “Cinematics” – sesiunea 1&u=https://www.proerudio.ro/cursuri-de-vara-in-limba-engleza-cinematics-sesiunea-1/"} target={"_blank"} rel={"noopener noreferrer"}>
                                          <span>
                                            <svg xmlns={"http://www.w3.org/2000/svg"} fill={"#fff"} preserveAspectRatio={"xMidYMid meet"} viewBox={"0 0 40 40"}>
                                              <g>
                                                <path d={"m21.7 16.7h5v5h-5v11.6h-5v-11.6h-5v-5h5v-2.1c0-2 0.6-4.5 1.8-5.9 1.3-1.3 2.8-2 4.7-2h3.5v5h-3.5c-0.9 0-1.5 0.6-1.5 1.5v3.5z"}></path>
                                              </g>
                                            </svg>
                                          </span>
                                          <span>
                                            <svg xmlns={"http://www.w3.org/2000/svg"} viewBox={"0 0 16 28"}>
                                              <path fill={"#3B5998"} d={"M10.7,10.7 L15.7,10.7 L15.7,15.7 L10.7,15.7 L10.7,27.3 L5.7,27.3 L5.7,15.7 L0.7,15.7 L0.7,10.7 L5.7,10.7 L5.7,8.6 C5.7,6.6 6.3,4.1 7.5,2.7 C8.8,1.4 10.3,0.7 12.2,0.7 L15.7,0.7 L15.7,5.7 L12.2,5.7 C11.3,5.7 10.7,6.3 10.7,7.2 L10.7,10.7 Z"}></path>
                                            </svg>
                                          </span>
                                          <div title={"Facebook"}>
                                            {"Facebook"}
                                          </div>
                                        </a>
                                      </li>
                                      <li>
                                        <a data-site={"pinterest"} href={"https://pinterest.com/pin/create/button/?description=Cursuri de vară în limba engleză “Cinematics” – sesiunea 1&media=&url=https://www.proerudio.ro/cursuri-de-vara-in-limba-engleza-cinematics-sesiunea-1/"} target={"_blank"} rel={"noopener noreferrer"}>
                                          <span>
                                            <svg xmlns={"http://www.w3.org/2000/svg"} fill={"#fff"} preserveAspectRatio={"xMidYMid meet"} viewBox={"0 0 40 40"}>
                                              <g>
                                                <path d={"m37.3 20q0 4.7-2.3 8.6t-6.3 6.2-8.6 2.3q-2.4 0-4.8-0.7 1.3-2 1.7-3.6 0.2-0.8 1.2-4.7 0.5 0.8 1.7 1.5t2.5 0.6q2.7 0 4.8-1.5t3.3-4.2 1.2-6.1q0-2.5-1.4-4.7t-3.8-3.7-5.7-1.4q-2.4 0-4.4 0.7t-3.4 1.7-2.5 2.4-1.5 2.9-0.4 3q0 2.4 0.8 4.1t2.7 2.5q0.6 0.3 0.8-0.5 0.1-0.1 0.2-0.6t0.2-0.7q0.1-0.5-0.3-1-1.1-1.3-1.1-3.3 0-3.4 2.3-5.8t6.1-2.5q3.4 0 5.3 1.9t1.9 4.7q0 3.8-1.6 6.5t-3.9 2.6q-1.3 0-2.2-0.9t-0.5-2.4q0.2-0.8 0.6-2.1t0.7-2.3 0.2-1.6q0-1.2-0.6-1.9t-1.7-0.7q-1.4 0-2.3 1.2t-1 3.2q0 1.6 0.6 2.7l-2.2 9.4q-0.4 1.5-0.3 3.9-4.6-2-7.5-6.3t-2.8-9.4q0-4.7 2.3-8.6t6.2-6.2 8.6-2.3 8.6 2.3 6.3 6.2 2.3 8.6z"}></path>
                                              </g>
                                            </svg>
                                          </span>
                                          <span>
                                            <svg xmlns={"http://www.w3.org/2000/svg"} viewBox={"0 0 35 36"}>
                                              <path fill={"#CB2027"} d={"M35.3,18 C35.3,21.1333333 34.5333333,24 33,26.6 C31.4666667,29.2 29.3666667,31.2666667 26.7,32.8 C24.0333333,34.3333333 21.1666667,35.1 18.1,35.1 C16.5,35.1 14.9,34.8666667 13.3,34.4 C14.1666667,33.0666667 14.7333333,31.8666667 15,30.8 C15.1333333,30.2666667 15.5333333,28.7 16.2,26.1 C16.5333333,26.6333333 17.1,27.1333333 17.9,27.6 C18.7,28.0666667 19.5333333,28.2666667 20.4,28.2 C22.2,28.2 23.8,27.7 25.2,26.7 C26.6,25.7 27.7,24.3 28.5,22.5 C29.3,20.7 29.7,18.6666667 29.7,16.4 C29.7,14.7333333 29.2333333,13.1666667 28.3,11.7 C27.3666667,10.2333333 26.1,9 24.5,8 C22.9,7 21,6.53333333 18.8,6.6 C17.2,6.6 15.7333333,6.83333333 14.4,7.3 C13.0666667,7.76666667 11.9333333,8.33333333 11,9 C10.0666667,9.66666667 9.23333333,10.4666667 8.5,11.4 C7.76666667,12.3333333 7.26666667,13.3 7,14.3 C6.73333333,15.3 6.6,16.3 6.6,17.3 C6.6,18.9 6.86666667,20.2666667 7.4,21.4 C7.93333333,22.5333333 8.83333333,23.3666667 10.1,23.9 C10.5,24.1 10.7666667,23.9333333 10.9,23.4 C10.9666667,23.3333333 11.0333333,23.1333333 11.1,22.8 C11.1666667,22.4666667 11.2333333,22.2333333 11.3,22.1 C11.3666667,21.7666667 11.2666667,21.4333333 11,21.1 C10.2666667,20.2333333 9.9,19.1333333 9.9,17.8 C9.9,15.5333333 10.6666667,13.6 12.2,12 C13.7333333,10.4 15.7666667,9.56666667 18.3,9.5 C20.5666667,9.5 22.3333333,10.1333333 23.6,11.4 C24.8666667,12.6666667 25.5,14.2333333 25.5,16.1 C25.5,18.6333333 24.9666667,20.8 23.9,22.6 C22.8333333,24.4 21.5333333,25.2666667 20,25.2 C19.1333333,25.2 18.4,24.9 17.8,24.3 C17.2,23.7 17.0333333,22.9 17.3,21.9 C17.4333333,21.3666667 17.6333333,20.6666667 17.9,19.8 C18.1666667,18.9333333 18.4,18.1666667 18.6,17.5 C18.8,16.8333333 18.8666667,16.3 18.8,15.9 C18.8,15.1 18.6,14.4666667 18.2,14 C17.8,13.5333333 17.2333333,13.3 16.5,13.3 C15.5666667,13.3 14.8,13.7 14.2,14.5 C13.6,15.3 13.2666667,16.3666667 13.2,17.7 C13.2,18.7666667 13.4,19.6666667 13.8,20.4 L11.6,29.8 C11.3333333,30.8 11.2333333,32.1 11.3,33.7 C8.23333333,32.3666667 5.73333333,30.2666667 3.8,27.4 C1.86666667,24.5333333 0.933333333,21.4 1,18 C1,14.8666667 1.76666667,12 3.3,9.4 C4.83333333,6.8 6.9,4.73333333 9.5,3.2 C12.1,1.66666667 14.9666667,0.9 18.1,0.9 C21.2333333,0.9 24.1,1.66666667 26.7,3.2 C29.3,4.73333333 31.4,6.8 33,9.4 C34.6,12 35.3666667,14.8666667 35.3,18 Z"} transform={"translate(-1)"}></path>
                                            </svg>
                                          </span>
                                          <div title={"Pinterest"}>
                                            {"Pinterest"}
                                          </div>
                                        </a>
                                      </li>
                                      <li>
                                        <a data-site={"twitter"} href={"https://twitter.com/intent/tweet?text=Cursuri de vară în limba engleză “Cinematics” – sesiunea 1&url=https://www.proerudio.ro/cursuri-de-vara-in-limba-engleza-cinematics-sesiunea-1/&via="} target={"_blank"} rel={"noopener noreferrer"}>
                                          <span>
                                            <svg viewBox={"0 0 25 25"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}>
                                              <path d={"M14.4821 11.6218L21.0389 4H19.4852L13.7919 10.6179L9.24467 4H4L10.8763 14.0074L4 22H5.55385L11.5661 15.0113L16.3683 22H21.613L14.4821 11.6218ZM6.11371 5.16972H8.50031L19.4859 20.8835H17.0993L6.11371 5.16972Z"} fill={"white"}></path>
                                            </svg>
                                          </span>
                                          <span>
                                            <svg viewBox={"0 0 25 25"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}>
                                              <path d={"M14.4821 11.6218L21.0389 4H19.4852L13.7919 10.6179L9.24467 4H4L10.8763 14.0074L4 22H5.55385L11.5661 15.0113L16.3683 22H21.613L14.4821 11.6218ZM6.11371 5.16972H8.50031L19.4859 20.8835H17.0993L6.11371 5.16972Z"} fill={"#000000"}></path>
                                            </svg>
                                          </span>
                                          <div title={"Twitter"}>
                                            {"Twitter"}
                                          </div>
                                        </a>
                                      </li>
                                      <li>
                                        <a data-site={"linkedin"} href={"https://www.linkedin.com/shareArticle?title=Cursuri de vară în limba engleză “Cinematics” – sesiunea 1&url=https://www.proerudio.ro/cursuri-de-vara-in-limba-engleza-cinematics-sesiunea-1/"} target={"_blank"} rel={"noopener noreferrer"}>
                                          <span>
                                            <svg xmlns={"http://www.w3.org/2000/svg"} fill={"#fff"} preserveAspectRatio={"xMidYMid meet"} viewBox={"0 0 40 40"}>
                                              <g>
                                                <path d={"m13.3 31.7h-5v-16.7h5v16.7z m18.4 0h-5v-8.9c0-2.4-0.9-3.5-2.5-3.5-1.3 0-2.1 0.6-2.5 1.9v10.5h-5s0-15 0-16.7h3.9l0.3 3.3h0.1c1-1.6 2.7-2.8 4.9-2.8 1.7 0 3.1 0.5 4.2 1.7 1 1.2 1.6 2.8 1.6 5.1v9.4z m-18.3-20.9c0 1.4-1.1 2.5-2.6 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5 2.6 1.2 2.6 2.5z"}></path>
                                              </g>
                                            </svg>
                                          </span>
                                          <span>
                                            <svg xmlns={"http://www.w3.org/2000/svg"} xmlnsXlink={"http://www.w3.org/1999/xlink"} viewBox={"0 0 50 50"} version={"1.1"}>
                                              <g id={"surface97807"}>
                                                <path d={"M 8 3.007812 C 4.53125 3.007812 2.007812 5.089844 2.007812 7.949219 C 2.007812 10.820312 4.589844 12.988281 8 12.988281 C 11.46875 12.988281 13.988281 10.871094 13.988281 7.890625 C 13.832031 5.019531 11.359375 3.007812 8 3.007812 Z M 3 15 C 2.449219 15 2 15.449219 2 16 L 2 45 C 2 45.550781 2.449219 46 3 46 L 13 46 C 13.550781 46 14 45.550781 14 45 L 14 16 C 14 15.449219 13.550781 15 13 15 Z M 18 15 C 17.449219 15 17 15.449219 17 16 L 17 45 C 17 45.550781 17.449219 46 18 46 L 27 46 C 27.550781 46 28 45.550781 28 45 L 28 29.5 C 28 27.128906 29.820312 25.199219 32.140625 25.019531 C 32.261719 25 32.378906 25 32.5 25 C 32.621094 25 32.738281 25 32.859375 25.019531 C 35.179688 25.199219 37 27.128906 37 29.5 L 37 45 C 37 45.550781 37.449219 46 38 46 L 47 46 C 47.550781 46 48 45.550781 48 45 L 48 28 C 48 21.53125 44.527344 15 36.789062 15 C 33.269531 15 30.609375 16.359375 29 17.488281 L 29 16 C 29 15.449219 28.550781 15 28 15 Z M 18 15 "}></path>
                                              </g>
                                            </svg>
                                          </span>
                                          <div title={"LinkedIn"}>
                                            {"LinkedIn"}
                                          </div>
                                        </a>
                                      </li>
                                    </ul>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </article>
      </div>
    </article>
    <section className={"mt-14 border-t pt-10"}>
      <h2 className={"mb-6 text-2xl font-bold"}>
        {"Alte articole"}
      </h2>
      <div id={":r0:"} className={"related-content-grid"}>
        <a className={"related-content-card"} href={"/storytime-13-24-iulie/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/storytime-13-24-iulie/")} />
            <h3>
              {"Curs de vara de limba engleza "}<strong>{"STORYTIME"}</strong>{" – (8 - 10 ani)"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Articole"}
            </span>
            <p>{"Arhivă Storytime pentru copii de 8–10 ani: povești în engleză, jocuri de vocabular, teatru și o galerie foto."}</p>
            <span className={"related-content-action"}>
              {"Citește articolul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>
        <a className={"related-content-card"} href={"/storytime-6-8-ani-galerie-foto/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/storytime-6-8-ani-galerie-foto/")} />
            <h3>
              {"Curs de vara de limba engleza "}<strong>{"STORYTIME"}</strong>{" (6 - 8 ani)"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Articole"}
            </span>
            <p>{"Descoperă imagini cu copiii de 6–8 ani de la Storytime, unde au citit povești, au interpretat roluri și s-au jucat în engleză."}</p>
            <span className={"related-content-action"}>
              {"Citește articolul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>
        <a className={"related-content-card"} href={"/puppet-theatre-13-24-iulie/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/puppet-theatre-13-24-iulie/")} />
            <h3>
              {"Curs de vară de limba engleză "}<strong>{"PUPPET THEATRE"}</strong>{" (4 - 6 ani)"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Articole"}
            </span>
            <p>{"Arhivă Puppet Theatre: copiii de 4–6 ani au exersat engleza prin jocuri, cântece și reprezentații cu marionete."}</p>
            <span className={"related-content-action"}>
              {"Citește articolul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>

        <a className={"related-content-card"} href={"/atelierele-lui-mos-craciun-9-si-10-decembrie-2017/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/atelierele-lui-mos-craciun-9-si-10-decembrie-2017/")} />
            <h3>
              {"Atelierele lui Moș Crăciun (9 și 10 decembrie 2017)"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Articole"}
            </span>
            <p>{"Galerie foto de la atelierele lui Moș Crăciun din decembrie 2017, cu globuri pictate și activități de sărbători."}</p>
            <span className={"related-content-action"}>
              {"Citește articolul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>
        <a className={"related-content-card"} href={"/petreceri-halloween-2017/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/petreceri-halloween-2017/")} />
            <h3>
              {"Petreceri Halloween 2017"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Articole"}
            </span>
            <p>{"Descoperă imagini și momente de la cele patru petreceri de Halloween organizate de Pro Erudio în 2017."}</p>
            <span className={"related-content-action"}>
              {"Citește articolul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>
      </div>
    </section>
  </ContentPageLayout>;
}
