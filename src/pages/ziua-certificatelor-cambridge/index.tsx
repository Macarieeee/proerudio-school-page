import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ArticleIntroduction } from '@/components/ContentPresentation';
import { Award as ContentAwardIcon } from 'lucide-react';
import { getPageImage } from "@/lib/page-images";
import ContentPageLayout from '@/components/ContentPageLayout';


export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={"/media/cabddd656cc1725b9fe3.webp"} srcSet={`${import.meta.env.BASE_URL}media/adc0b24581a8557c3209.webp 640w, ${import.meta.env.BASE_URL}media/cabddd656cc1725b9fe3.webp 1200w`} sizes="100vw" alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
      <div className={"absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20"}></div>
      <div className={"container relative mx-auto max-w-6xl px-4 py-20 md:py-24"}>
        <a className={"mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80"} href={"/file-de-poveste/"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
            <path d={"m12 19-7-7 7-7"}></path>
            <path d={"M19 12H5"}></path>
          </svg>
          {"File de poveste"}
        </a>
        <p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Pro Erudio · School of English"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"ZIUA CERTIFICATELOR CAMBRIDGE!"}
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
          <time dateTime={"2026-09-08T14:00:18"}>
            {"8 septembrie 2026"}
          </time>
        </p>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-green">
      <section className={"mobile-page-intro"} aria-label={"ZIUA CERTIFICATELOR CAMBRIDGE!"}>
        <img loading="lazy" src={"/media/cabddd656cc1725b9fe3.webp"} alt={"Copii care susțin un examen de limba engleză"} decoding={"async"} />
        <h1>
          {"ZIUA CERTIFICATELOR CAMBRIDGE!"}
        </h1>
      </section>
      <div>
        <article id={"post-13602"}>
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
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </header>
          <div>
            <div data-id={"13602"}></div>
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
                                <ArticleIntroduction title={"ZIUA CERTIFICATELOR CAMBRIDGE!"} label={"Reușite Pro Erudio"} icon={ContentAwardIcon}><p>
                                  {"Fiecare examen Cambridge reprezintă mult mai mult decât un rezultat. În spatele fiecărui certificat se află luni de învățare, exercițiu, perseverență, emoții și dorința de a deveni mai bun."}
                                </p></ArticleIntroduction>
                                <p>
                                  {"De aceea, în fiecare an ne bucurăm să organizăm festivitatea de decernare a certificatelor Cambridge – un moment special dedicat elevilor noștri și familiilor lor."}
                                </p>
                                <p>
                                  {"Indiferent de nivelul susținut, de la Young Learners până la C2 Proficiency, fiecare elev merită să fie sărbătorit pentru parcursul său. Credem că adevărata reușită nu constă doar în certificatul primit, ci și în curajul de a accepta o provocare, în efortul depus de-a lungul întregului an și în încrederea câștigată pas cu pas."}
                                </p>
                                <p>
                                  {"Într-o atmosferă caldă și prietenoasă, îi întâmpinăm pe elevi alături de părinți, bunici, frați și prieteni pentru a împărtăși împreună bucuria acestui moment."}
                                </p>
                                <p>
                                  {"Festivitatea include înmânarea certificatelor Cambridge, fotografii care să păstreze amintirea acestei realizări, un mic răsfăț dulce și timp petrecut împreună cu profesorii și colegii."}
                                </p>
                                <p>
                                  {"Pentru cei mici, este o ocazie de a trăi emoția primului certificat internațional și de a simți cât de mândri suntem de ei. Pentru elevii mai mari, este un moment de recunoaștere a muncii și dedicării lor, dar și un prilej de a privi cu încredere către următoarele obiective."}
                                </p>
                                <p>
                                  {"Ne dorim ca fiecare elev să plece acasă nu doar cu un certificat, ci și cu sentimentul că munca, perseverența și progresul său au fost apreciate."}
                                </p>
                                <p>
                                  {"Vă așteptăm cu drag să transformăm împreună această reușită într-o amintire frumoasă pentru întreaga familie!"}
                                </p>
                                <h3>
                                  {"Locul festivității"}
                                </h3>
                                <p>
                                  {"Festivitatea va avea loc la Pro Erudio – sediul Orizont, Drumul Taberei."}
                                </p>
                                <p>
                                  <a href="https://www.google.com/maps/place/Pro+Erudio+-+Sediul+Orizont+Drumul+Taberei/@44.4256361,26.0576685,19z/data=!4m6!3m5!1s0x40b1ff74f1000a4f:0x40147a3fc643e732!8m2!3d44.4257771!4d26.0589508!16s%2Fg%2F11cj174vvs?entry=ttu">Vezi locația pe Google Maps</a>
                                </p>
                                <h3>
                                  {"Data și ora"}
                                </h3>
                                <p>
                                  {"Pentru data și ora festivității, contactează secretariatul."}
                                </p>
                                <p>
                                  {"Pentru informații suplimentare privind participarea, consultă "}<a href="/contact/">pagina de contact</a>{"."}
                                </p>
                                <h3>
                                  {"Fotografii"}
                                </h3>
                                <p>
                                  <a href="https://www.facebook.com/media/set/?set=a.13899957259111122">Vezi albumul foto pe Facebook</a>
                                </p>
                                <p>
                                  {"Te așteptăm cu drag!"}
                                </p>
                                <p>
                                  {"Echipa Pro Erudio"}
                                </p>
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
        <a className={"related-content-card"} href={"/examen-cambridge-english-de-ce-sa-il-sustii/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/examen-cambridge-english-de-ce-sa-il-sustii/")} />
            <h3>
              {"Examen Cambridge English – De ce să îl susții?"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Articole"}
            </span>
            <p>{"Află ce evaluează examenele Cambridge English, cum alegi nivelul potrivit și la ce poate fi util un certificat."}</p>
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
