import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { CalendarDays as ContentCalendarDaysIcon, Palette as ContentPaletteIcon, Target as ContentTargetIcon } from 'lucide-react';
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
        {" "}<p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Pro Erudio · School of English"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"Proiectul ARTA"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-purple">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Proiectul ARTA"}>
        <h1>
          {"Proiectul ARTA"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"10756"}></div>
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

                            </div>
                          </div>
                          <div>
                            <div>
                              <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"false"} data-share={"false"}></div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div data-wow-delay={"0ms"} data-wow-iteration={"1"}>
                                        <ContentHeading as="h2" icon={ContentCalendarDaysIcon}>
                                          <span>
                                            {"COLABORARE"}
                                          </span>
                                        </ContentHeading>
                                        <ArticleIntroduction title={"Proiectul ARTA"} label={"Ateliere creative"} icon={ContentPaletteIcon}><p>
                                          {"De această dată, nu arta în sine este cea care dezvoltă abilitățile de colaborare, ci mediul în care se desfășoară activitățile. Copiii trebuie să învețe să împartă, să se ajute unii pe alții, să ia decizii împreună și să dea feedback pozitiv colegilor. Astfel, nu doar proiectele de grup sunt cele care promovează colaborarea, ci și cele individuale."}
                                        </p></ArticleIntroduction>
                                      </div>
                                    </div>
                                  </div>
                                  <div>
                                    <div></div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div data-wow-delay={"0ms"} data-wow-iteration={"1"}>
                                        <ContentHeading as="h2" icon={ContentTargetIcon}>
                                          <span>
                                            {"RESPONSABILITATE / RĂSPUNDERE"}
                                          </span>
                                        </ContentHeading>
                                        <p>
                                          {"Posibilitatea de a lua singuri decizii cu privire la proiectul lor este primul pas în a învăța să-și asume responsabilitatea. Dacă nu ne place cum se potrivesc două culori, nu trebuie decât să recunoaștem că am ales o combinație nepotrivită, să schimbăm una dintre ele și gata! Fără consecințe grave, copiii se vor simți în siguranță și vor învăța că pentru orice greșeală există o rezolvare."}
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
                    </div>
                  </div>
                  <div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <figure>
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/"} target={"_self"}>
                                <img loading="lazy" decoding={"async"} alt={""} title={"clubul-iubeste-arta-b"} src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/") || "/media/3ae834aaf85198f4af7b.webp"} />
                              </a>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <p>
                                <strong>
                                  <span>
                                    <a href={"/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/"} target={"_blank"} rel={"noopener noreferrer"}>
                                      <span>
                                        {"CLUBUL IUBEȘTE ARTA"}
                                      </span>
                                      <br />
                                    </a>
                                  </span>
                                </strong>
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                <span>
                                  <span>
                                    {"pentru copii de 4 - 9 ani"}
                                  </span>
                                </span>
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                <span>
                                  {"Arta are o multitudine de forme și toate ajută la dezvoltarea copiilor: dansul, muzica, teatrul și nu în ultimul rând, artele plastice."}
                                </span>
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
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/creioane-si-culori/"} target={"_self"}>
                                <img loading="lazy" decoding={"async"} alt={""} title={"Creioane-si-culori-brut"} src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/creioane-si-culori/") || "/media/b2d91cd27b4ccabc7fc0.webp"} />
                              </a>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <p>
                                <strong>
                                  <span>
                                    <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/creioane-si-culori/"} target={"_blank"} rel={"noopener noreferrer"}>
                                      <span>
                                        {"CREIOANE ȘI CULORI"}
                                      </span>
                                      <br />
                                    </a>
                                  </span>
                                </strong>
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                <span>
                                  <span>
                                    {"pentru copii de 5-7 și 8 - 10 ani"}
                                  </span>
                                </span>
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                <span>
                                  {"Desenul este o activitate îndrăgită de majoritatea copiilor fiind un important canal de exprimare a trăirilor lor afective."}
                                </span>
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
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/"} target={"_self"}>
                                <img loading="lazy" decoding={"async"} alt={""} title={"cutiuta-magica-b"} src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/") || "/media/075104b9141208082f31.webp"} />
                              </a>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <p>
                                <strong>
                                  <span>
                                    <a href={"/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/"} target={"_blank"} rel={"noopener noreferrer"}>
                                      <span>
                                        {"CUTIUȚA MAGICĂ"}
                                      </span>
                                      <br />
                                    </a>
                                  </span>
                                </strong>
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                <span>
                                  <span>
                                    {"pentru copii de 5-7 și 8 - 10 ani"}
                                  </span>
                                </span>
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                <span>
                                  {"Ce poți crea din hârtie, lipici, sfoară și câteva culori? O câmpie cu flori, desigur!"}
                                  <br />
                                  {"\nSau niște fluturași! "}
                                </span>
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
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/"} target={"_self"}>
                                <img loading="lazy" decoding={"async"} alt={""} title={"pictam-b"} src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/") || "/media/29fe79d986c2b13ec248.webp"} />
                              </a>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <p>
                                <strong>
                                  <span>
                                    <a href={"/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/"} target={"_blank"} rel={"noopener noreferrer"}>
                                      <span>
                                        {"PICTĂĂĂM!"}
                                      </span>
                                      <br />
                                    </a>
                                  </span>
                                </strong>
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                <span>
                                  <span>
                                    {"pentru copii de 5-7 și 8 - 10 ani"}
                                  </span>
                                </span>
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                <span>
                                  {"Dorim să creștem interesul copiilor pentru acuarele și să le dezvoltăm simțul artistic prin folosirea culorilor "}
                                </span>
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
    <section className={"mt-14 border-t pt-10"}>
      <h2 className={"mb-6 text-2xl font-bold"}>
        {"Descoperă mai multe"}
      </h2>
      <div id={":r0:"} className={"related-content-grid"}>
        <a className={"related-content-card"} href={"/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/")} />
            <h3>
              {"Pictăăăm"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Cursuri Pro Erudio"}
            </span>
            <p>{"Află cum cursul Pictăăăm îi invită pe copii să exploreze pictura, să folosească materiale diferite și să își exprime ideile artistic."}</p>
            <span className={"related-content-action"}>
              {"Vezi cursul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>
        <a className={"related-content-card"} href={"/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/")} />
            <h3>
              {"Cutiuța magică"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Cursuri Pro Erudio"}
            </span>
            <p>{"Un curs în care copiii își folosesc imaginația și creează obiecte din hârtie, lipici, sfoară și alte materiale."}</p>
            <span className={"related-content-action"}>
              {"Vezi cursul"}
              <span aria-hidden={"true"}>
                {"→"}
              </span>
            </span>
          </div>
        </a>
        <a className={"related-content-card"} href={"/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/"}>
          <div className="related-content-media isolate">
            <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/")} />
            <h3>
              {"Clubul Iubeste ARTA"}
            </h3>
          </div>
          <div className={"related-content-body"}>
            <span className={"related-content-badge"}>
              {"Cursuri Pro Erudio"}
            </span>
            <p>{"Citește despre clubul în care copiii descoperă arta, experimentează tehnici de lucru și își prezintă proiectele proprii."}</p>
            <span className={"related-content-action"}>
              {"Vezi cursul"}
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
