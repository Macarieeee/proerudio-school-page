import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { Sprout as ContentSproutIcon } from 'lucide-react';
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
          {"Cursuri de vară de dezvoltare personală"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-purple">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Cursuri de vara de dezvoltare personala"}>
        <h1>
          {"Cursuri de vară de dezvoltare personală"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"311"}></div>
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
                              <ContentHeading as="h2" icon={ContentSproutIcon}>
                                {"Cursuri de vară"}
                                <span>
                                  {"de dezvoltare personală"}
                                </span>
                              </ContentHeading>
                            </div>
                          </div>
                          <div>
                            <div>
                              <ArticleIntroduction title={"Cursuri de vara de dezvoltare personala"} label={"Dezvoltare și încredere"} icon={ContentSproutIcon}><p>Cursurile de vară le oferă copiilor ocazia să se cunoască mai bine și să lucreze împreună prin joc și activități creative.</p></ArticleIntroduction>
<p>
                                <span>
                                  {"Cursurile de dezvoltare personală oferă copiilor posibilitatea de a se cunoaște mai bine pe sine, de a-și descoperi resursele personale și de a le valorifica în interacțiunea cu ceilalți, astfel încât această interacțiune să fie productivă pentru fiecare. Pentru micuții care se află la vârsta descoperirilor, astfel de cursuri le deschid drumul pentru creionarea unei personalități adaptate cerințelor sistemului social și dezvoltarea unei personalități sigure în interacțiunea cu cei din jur."}
                                </span>
                              </p>
                              <p>
                                <span>
                                  {"Succesul este asigurat de interacțiunea la nivel non-verbal, de prezentarea eficientă a propriei persoane, de modelarea interacțiunilor sociale, de luarea în calcul a nevoilor celorlalți/a mediului înconjurător și acționarea în consecință în urma prioritizării conform planificării personale. În plus, atât îmbogățirea culturii generale, cât și educarea în spirit artistic conferă copilului o viziune amplă, complexă asupra universului înconjurător și îi asigură un loc privilegiat, de lider informal în grupul de prieteni."}
                                </span>
                              </p>
                              <p>
                                <span>
                                  {"Toate noțiunile vor fi prezentate într-un mod dinamic, interactiv și jucăuș, toate abilitățile vor fi exersate prin joc (conform particularităților de vârstă). Jocul oferă simultan și libertate și rigoare, dezvoltând încrederea în sine, creând posibilitatea de a-și descoperi și folosi cele mai bune abilități, fiind cel mai bun stimulent pentru capacitatea de expresie a copilului. Jocul are scop educativ și asigură o bază de înțelegere cu sine și cu ceilalți, dezvoltând adaptabilitatea la diverse situații sociale, influențează pozitiv procesul de învățare, dezvoltă psihicul și socialul printr-o metodă plăcută și veselă."}
                                </span>
                              </p>
                              <p>
                                <span>
                                  <strong>
                                    {"Indiferent de vârsta, personalitatea și talentul copilului, cursurile sunt gândite în așa fel încât copiii să se simtă bine, să se distreze și să plece încântați de la ore și cu un bagaj de informații utile."}
                                  </strong>
                                </span>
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
                        <div></div>
                      </div>
                    </div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <div className={"related-content-grid"}>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-de-dezvoltare-personala/planeta-animalelor/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-de-dezvoltare-personala/planeta-animalelor/")} />
                                  <h3>
                                    {"Planeta animalelor"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Descoperă ediția de vară a cursului Planeta animalelor, cu joacă și activități prin care copiii explorează lumea viețuitoarelor."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-de-dezvoltare-personala/creioane-si-culori/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-de-dezvoltare-personala/creioane-si-culori/")} />
                                  <h3>
                                    {"Creioane și culori"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Ediția de vară a cursului Creioane și culori le oferă copiilor ocazia să exerseze desenul și să experimenteze cu materiale și culori."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-de-dezvoltare-personala/curs-de-dezvoltare-personala-cu-psiholog-3/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-de-dezvoltare-personala/curs-de-dezvoltare-personala-cu-psiholog-3/")} />
                                  <h3>
                                    {"Curs de dezvoltare personală cu psiholog"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Descoperă cursul de vară despre inteligența socială, relațiile dintre copii și gestionarea situațiilor din viața de zi cu zi."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-de-dezvoltare-personala/curs-de-dezvoltare-personala-cu-psiholog-2/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-de-dezvoltare-personala/curs-de-dezvoltare-personala-cu-psiholog-2/")} />
                                  <h3>
                                    {"Curs de dezvoltare personală cu psiholog"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Curs de dezvoltare emoțională pentru copii de 7–11 ani, cu jocuri de rol, activități creative și exerciții de gestionare a emoțiilor."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-vara/cursuri-de-vara-de-dezvoltare-personala/curs-de-dezvoltare-personala-cu-psiholog/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-de-dezvoltare-personala/curs-de-dezvoltare-personala-cu-psiholog/")} />
                                  <h3>
                                    {"Curs de dezvoltare personală cu psiholog"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri de vară"}
                                  </span>
                                  <p>{"Activități de vară care îi ajută pe copiii de 4–7 ani să își recunoască și să își exprime sentimentele prin joacă."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <div>
                        <div></div>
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
