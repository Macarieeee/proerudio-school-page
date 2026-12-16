import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon, Sun as ContentSunIcon, BookOpen as ContentBookOpenIcon } from 'lucide-react';
import { getPageImage } from "@/lib/page-images";
import ContentPageLayout from '@/components/ContentPageLayout';
import image0 from "@/assets/about-classroom.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={image0 + ""} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          {"Cursuri de vară în limba engleză"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Cursuri de vară în limba engleză"}>
        <h1>
          {"Cursuri de vară în limba engleză"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"307"}></div>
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
                                {"Cursuri de vară"}
                                <span>
                                  {"în limba engleză"}
                                </span>
                              </ContentHeading>
                            </div>
                          </div>
                          <div>
                            <div>
                              <ArticleIntroduction title={"Cursuri de vară în limba engleză"} label={"Experiențe de vacanță"} icon={ContentSunIcon}><p>
                                {"Cursurile de vară pentru copiii de vârste fragede (4 - 7 ani) sau care se află la început în învățarea limbii engleze (A1 – A2) sunt interactive și jucăușe întrucât obiectivul principal al activităților este "}
                                <em>
                                  {"împrietenirea"}
                                </em>
                                {" copilului cu limba engleză. Dacă acest prim contact este unul pozitiv, învățarea se va face cu ușurință și natural, fără efort susținut la vârste mai mari, când noțiunile de asimilat sunt mult mai complexe."}
                              </p></ArticleIntroduction>
                            </div>
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="h2" icon={ContentBookOpenIcon}>
                                {"Ce facem la cursuri?"}
                              </ContentHeading>
                              <p>
                                {"Începem cu introducerea vocabularului într-un mod cât mai variat și neașteptat: cartonașe, imagini proiectate la tablă, poster, cântecel, obiecte reale, poze personale etc. Continuăm învățarea prin consolidarea vocabularului prin fișe de lucru motivante pentru copii, povești clasice sau inventate, spuse, citite sau vizionate (în funcție de vârstă), jocuri didactice sau activități în perechi sau grupuri mici. Urmează activitățile de producere de mesaje, în care copiii fac jocuri de rol bazate pe povestea studiată sau indicațiile furnizate de profesor pentru a crea noi contexte în care să folosească ghidat vocabularul și structurile nou-învățate."}
                              </p>
                              <p>
                                {"Lecția se încheie cu o mică recapitulare și un moment de feedback, în care profesorul are ocazia să "}
                                <em>
                                  {"ia pulsul"}
                                </em>
                                {" pentru a putea proiecta activități și mai interesante pentru copii la cursul următor."}
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="h3" icon={ContentSunIcon}>
                                <span>
                                  {"Doriți să aflați mai multe informații despre oferta noastră de cursuri?"}
                                </span>
                              </ContentHeading>
                              <p>
                                <span>
                                  {"Selectați titlul care vă pare mai atractiv și descoperiți despre ce este vorba."}
                                </span>
                              </p>
                              <p>Descoperă programul <a href="/summer-fun-with-my-favourite-teacher/">Summer Fun with My Favourite Teacher</a>. Dacă ai mai urmat cursuri la Pro Erudio, poți consulta și condițiile programului <a href="/da-valoare-diplomelor-tale/">Dă valoare diplomelor tale</a>.</p>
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
                            <figure>
                              <div>
                                <img loading="lazy" decoding={"async"} alt={""} title={"puppet-brut"} srcSet={"/media/c303f53e3316c6d684fc.webp 870w, /media/c416a217091556ee0086.webp 300w, /media/e83c4f7765ebc2c52f64.webp 768w, /media/da24550fb92b0a35d70f.webp 260w, /media/2479ce5f5738736f008a.webp 50w, /media/ddb16b70bad3289d1fc7.webp 144w"} sizes={"(max-width:767px) 480px, (max-width:870px) 100vw, 870px"} src={"/media/c303f53e3316c6d684fc.webp"} />
                              </div>
                            </figure>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <div>
                              <ContentHeading as="h3" icon={ContentSunIcon}>
                                <span>
                                  <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/puppet-theatre-copii-4-6-ani/"}>
                                    {"Cursuri de vară "}<strong>{"PUPPET THEATRE"}</strong>
                                  </a>
                                </span>
                              </ContentHeading>
                              <p>{"Pentru copiii de 6–8 ani am pregătit păpușile ce vor juca rolurile principale în poveștile inventate chiar de ei în cursul de vară „Puppet Theatre”, un curs de vară de limba engleză în care cei mici vor inventa povești iar păpușile vor interpreta rolurile. În timp ce se joacă cu marioneta, copilul devine un alt personaj și chiar un copil timid se poate exprima fără inhibiții când vorbește marioneta, nu el însuși. În plus, în lumea păpușilor totul devine posibil, iar folosirea cântecelor, poeziilor și a poveștilor stimulează creativitatea copiilor și puterea de a improviza, de a se descurca în situații neașteptate."}</p>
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
                              <ContentHeading as="h3" icon={ContentSunIcon}>
                                <span>
                                  <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/"}>
                                    {"Cursuri de vară "}<strong>{"STORYTIME"}</strong>
                                  </a>
                                </span>
                              </ContentHeading>
                              <p>
                                <strong>
                                  {"Personajele din poveștile clasice vor prinde viață și ele în noile cursuri de vară."}
                                </strong>
                              </p>
                              <p>
                                <strong>{"Storytime"}</strong>{" pentru copiii de 4 - 7 ani dar și pentru cei de 8 - 11 ani. În aceste cursuri de vară, copiii vor descoperi plăcerea de a asculta"}
                                {" povești și vor putea spune chiar ei povești în limba engleză. La acest curs"}
                                {" vom descoperi plăcerea de a asculta povești în limba engleză, vom putea spune câteva povești în limba engleză, ne vom îmbogăți vocabularul legat de temele abordate, vom putea purta scurte dialoguri ghidate, vor cânta în limba engleză"}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <figure>
                              <div>
                                <img loading="lazy" decoding={"async"} alt={""} title={"story-brut"} srcSet={"/media/c28381fccfe405391ce5.webp 870w, /media/56b21e840fba0e3c4c49.webp 300w, /media/6d0fcd26bcf02536d9b2.webp 768w, /media/658ba5d11b5ade2be8d9.webp 260w, /media/e21674d0fbc443b1d229.webp 50w, /media/758526908c51662a6675.webp 144w"} sizes={"(max-width:767px) 480px, (max-width:870px) 100vw, 870px"} src={"/media/c28381fccfe405391ce5.webp"} />
                              </div>
                            </figure>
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
                              <figure>
                                <span>
                                  <img loading="lazy" decoding={"async"} alt={""} srcSet={"/media/a094e6b20a5a858c2501.webp 870w, /media/9748a222753522085655.webp 300w, /media/8f3754d675511b5e0b8e.webp 768w, /media/4ab46718f14a73bc668e.webp 260w, /media/69c61660e761c98a4803.webp 50w, /media/7e4c7b883042918795f6.webp 144w"} sizes={"(max-width:767px) 480px, (max-width:870px) 100vw, 870px"} src={"/media/a094e6b20a5a858c2501.webp"} />
                                </span>
                              </figure>
                              <ContentHeading as="h4" icon={ContentSunIcon}>
                                <span>
                                  <a href={"https://www.proerudio.ro/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/dig-into-reading-copii-9-13-ani/"}>
                                    {"Cursuri de vară"}
                                    <br />
                                    {"\n"}<strong>{"DIG INTO READING"}</strong>
                                  </a>
                                </span>
                              </ContentHeading>
                              <p>{"E adevărat. Internetul și rețelele sociale, de la Facebook la Twitter, ne-au cucerit pe toți. Dar parcă plăcerea e mai mare când simți fila unei cărți sub degete, o pagină care abia așteaptă să fie întoarsă pentru a descoperi noi aventuri ale eroilor dintre coperți. "}
<a href={"https://www.proerudio.ro/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/dig-into-reading-copii-9-13-ani/"}>
                                  <span>
                                    <em>
                                      {"(citește mai mult)"}
                                    </em>
                                  </span>
                                </a>
</p>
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
                              <figure>
                                <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/"}>
                                  <span>
                                    <img loading="lazy" decoding={"async"} alt={"Be Dramatic"} src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/") || "/media/41bee2efd57c7c5c7299.webp"} />
                                  </span>
                                </a>
                              </figure>
                              <ContentHeading as="h4" icon={ContentSunIcon}>
                                <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/"}>
                                  <span>
                                    {"Cursuri de vară"}
                                    <br />
                                    {"\nBE"}
                                  </span>
                                  <span>
                                    {"DRAMA"}
                                  </span>
                                  <span>
                                    {"TIC"}
                                  </span>
                                </a>
                              </ContentHeading>
                              <p>
                                {"Știați că fără a avea studii de specialitate copiii sunt cei mai buni actori și regizori în același timp? Nu ne credeți? Gândiți-vă la cea mai apropiată situație în care copilul dumneavoastră a jucat un rol într-o ipostază regizată chiar de el pentru a obține ceva de la dumneavoastră… "}
                                <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/"}>
                                  <span>
                                    <em>
                                      {"(citește mai mult)"}
                                    </em>
                                  </span>
                                </a>
                              </p>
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
                              <figure>
                                <span>
                                  <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/"}>
                                    <img loading="lazy" decoding={"async"} alt={"English Through Songs"} src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/") || "/media/9280672c13da6c0351db.webp"} />
                                  </a>
                                </span>
                              </figure>
                              <ContentHeading as="h4" icon={ContentSunIcon}>
                                <span>
                                  <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/"}>
                                    {"Cursuri de vară"}
                                    <br />
                                    {"\n"}<strong>{"ENGLISH THROUGH SONGS"}</strong>
                                  </a>
                                </span>
                              </ContentHeading>
                              <p>
                                {"Copiii de 9 - 12 ani sunt așteptați să creeze cel mai mare festival de muzică în limba engleză… ever…! Le propunem cursuri de vară în limba engleză prin muzică deoarece cântecul în limba engleză are tot ce ne trebuie pentru învățare: vocabular pe teme, gramatică structurată…"}
                                <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/"}>
                                  <span>
                                    <em>
                                      {"(citește mai mult)"}
                                    </em>
                                  </span>
                                </a>
                              </p>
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
                              <ContentHeading as="h2" icon={ContentLanguagesIcon}>
                                {"Cursuri de vară"}
                                <span>
                                  {"în limba engleză"}
                                </span>
                              </ContentHeading>
                            </div>
                          </div>
                          <div>
                            <div className={"related-content-grid"} id={"card-grid-0"}>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/puppet-theatre-copii-4-6-ani/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/puppet-theatre-copii-4-6-ani/")} />
                                  <h3>
                                    <strong>{"Puppet Theatre"}</strong>{" – Copii 6–8 ani"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Copiii inventează dialoguri și interpretează roluri cu marionete, exersând limba engleză prin povești și joc."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/")} />
                                  <h3>
                                    <strong>{"Storytime!"}</strong>{" – Copii 4 - 7 ani"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"La Storytime!, copiii de 4–7 ani descoperă engleza prin povești, dialoguri, cântece și jocuri de rol."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-8-11-ani/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-8-11-ani/")} />
                                  <h3>
                                    <strong>{"Storytime!"}</strong>{" – Copii 8 - 11 ani"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Copiii de 8–11 ani citesc și ascultă povești, interpretează roluri și exersează comunicarea în engleză."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/")} />
                                  <h3>
                                    <strong>{"Be DRAMAtic!"}</strong>{" – Copii 9 - 12 ani"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"La Be DRAMAtic!, copiii adaptează texte pentru scenă, improvizează și exersează pronunția și intonația în engleză."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/")} />
                                  <h3>
                                    <strong>{"English through Songs"}</strong>{" Copii 9 - 12 ani"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"La English through Songs, copiii folosesc cântecele pentru a exersa vocabularul, pronunția și înțelegerea limbii engleze."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-over-a-glass-of-lemonade-copii-13-18-ani/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-over-a-glass-of-lemonade-copii-13-18-ani/")} />
                                  <h3>
                                    <strong>{"Find Your Voice"}</strong>{" – Copii 13 - 18 ani"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Curs de vară în care adolescenții exersează comunicarea spontană, argumentarea și susținerea ideilor în limba engleză."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/cinematics-copii-13-18-ani/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/cinematics-copii-13-18-ani/")} />
                                  <h3>
                                    <strong>{"Cinematics"}</strong>{" – Copii 13 - 18 ani"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Explorează lumea filmului în limba engleză la cursul Cinematics: istoria cinematografiei, genuri de film și discuții despre adaptări."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/british-games-cursuri-intensive-de-vara/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/british-games-cursuri-intensive-de-vara/")} />
                                  <h3>
                                    <strong>{"British Games"}</strong>{" – cursuri intensive de vară"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Învață jocuri populare din Marea Britanie și exersează limba engleză prin activități în echipă și jocuri de mișcare."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/animal-kingdom/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/animal-kingdom/")} />
                                  <h3>
                                    <strong>{"Animal Kingdom"}</strong>
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Animal Kingdom este un curs de engleză pentru copii, cu jocuri, prezentări și provocări despre animale și habitatele lor."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/dig-into-reading/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/dig-into-reading/")} />
                                  <h3>
                                    <strong>{"Dig into Reading"}</strong>
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Descoperă clubul de lectură de vară, cu texte, discuții și activități pentru copiii care vor să citească în limba engleză."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words-2/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words-2/")} />
                                  <h3>
                                    <strong>{"A World Of Words"}</strong>{" 2"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Explorează cursul de vară despre transmiterea mesajelor, exprimarea intențiilor și comunicarea verbală și nonverbală în engleză."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/head-for-exams-copii-13-18-ani/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/head-for-exams-copii-13-18-ani/")} />
                                  <h3>
                                    <strong>{"Head for Exams"}</strong>{" – Copii 13 - 18 ani"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Un curs de vară pentru adolescenți care vor să își consolideze engleza și să se pregătească pentru un examen de limbă."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/be-your-own-kind-of-beautiful/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/be-your-own-kind-of-beautiful/")} />
                                  <h3>
                                    {"Be your own kind of beautiful!"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Pro Erudio"}
                                  </span>
                                  <p>{"Un curs care îi invită pe copii să reflecteze la percepția frumuseții, la felul în care se văd și la încrederea în sine."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi detaliile"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/love-gaming-learn-english/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/love-gaming-learn-english/")} />
                                  <h3>
                                    {"LOVE GAMING? Learn English!"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Un curs de vară pentru copii pasionați de jocuri video, în care experiențele din joc devin subiecte de conversație în engleză."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/english-summer-courses/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/english-summer-courses/")} />
                                  <h3>
                                    {"English Summer Courses"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Află cum cursurile de engleză din vacanță îi ajută pe copii să exerseze limba și să se pregătească pentru anul școlar următor."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/tomorrows-leaders/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/tomorrows-leaders/")} />
                                  <h3>
                                    {"Tomorrow’s Leaders"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Află cum programul Tomorrow’s Leaders îi ajută pe copii să își exerseze inițiativa, comunicarea și lucrul în echipă."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/summer-school-perfect-fit/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/summer-school-perfect-fit/")} />
                                  <h3>
                                    <strong>{"Summer School PERFECT FIT"}</strong>
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Descoperă programul de vară în care copiii își exersează engleza și învață alături de colegi prin activități de grup."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/happy-confident-me/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/happy-confident-me/")} />
                                  <h3>
                                    {"Happy Confident Me"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Un curs de vară în care copiii explorează încrederea în sine, empatia și lucrul în echipă prin activități în limba engleză."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words/")} />
                                  <h3>
                                    <strong>{"A World Of Words"}</strong>
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Un curs de vară în care copiii își dezvoltă exprimarea verbală și învață să comunice mai clar în limba engleză."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-summer-boost/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-summer-boost/")} />
                                  <h3>
                                    {"ENGLISH SUMMER BOOST – Pregătire pentru examenele Cambridge"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Află cum poți folosi vacanța pentru a exersa engleza și a te pregăti pentru examenele Cambridge English."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/calatorie-in-pasi-de-dans/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/calatorie-in-pasi-de-dans/")} />
                                  <h3>
                                    {"Călătorie în jurul lumii în pași de dans!"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Copiii descoperă lumi și tradiții diferite prin dans, muzică și activități de vară la Pro Erudio."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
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
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
          <section>
            <div>
              <div>
                <div></div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </article>
  </ContentPageLayout>;
}
