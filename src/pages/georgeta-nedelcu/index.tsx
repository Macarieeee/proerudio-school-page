import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { GraduationCap as ContentGraduationCapIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
import teacherBanner from '@/assets/optimized/de65556dc03f9a-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" srcSet={`${teacherBanner640w} 640w, ${teacherBanner1280w} 1280w, ${teacherBanner} 1920w`} sizes="100vw" src={teacherBanner} alt={""} className={"absolute inset-0 h-full w-full object-cover object-top"} />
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
          {"Georgeta Nedelcu"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Georgeta Nedelcu"}>
        <h1>
          {"Georgeta Nedelcu"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"8645"}></div>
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
                              <h2>
                                <img loading="lazy" decoding={"async"} alt={"Georgeta Nedelcu"} srcSet={"/media/59d75b78328dbe7f889a.webp 200w, /media/15858c56eb6a8cef30c3.webp 97w, /media/7e19b809d811a6caa880.webp 33w, /media/edfd8aa5f5e43952d908.webp 107w, /media/ae6870be19803f612951.webp 344w"} sizes={"(max-width:767px) 200px, 200px"} src={"/media/59d75b78328dbe7f889a.webp"} />
                                {"Georgeta Nedelcu"}
                              </h2>
                              <ContentHeading as="p" data-heading-style="h6" icon={ContentGraduationCapIcon}>
                                <span>
                                  {"PROFESOR ACTORIE"}
                                </span>
                              </ContentHeading>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Formare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"2010-2013, Universitatea „Dunărea de Jos”, specializarea actorie"}
                                </li>
                                <li>
                                  {"2013-2015, Universitatea „Dunărea de Jos”, masterat teatru muzical"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
                                {"Experiență artistică"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"„Hairspray”, muzica de Marc Shaiman, libretul de Scott Wittman – regia artistică și coregrafia Liliana Iorgulescu – personaj: Penny Pingleton – 2016"}
                                </li>
                                <li>
                                  {"„I love you, you’re perfect, now change” de Joe Di Pietro, muzica scrisă de Jimmy Roberts – regia Zhao Yong Bin – roluri: Jullie, Mireasa, Marie, Connie – 2015"}
                                </li>
                                <li>
                                  {"„Oklahoma”, muzical de Richard Rodgers și Oscar Hammerstein – regia Vladimir Bouchler – rol: Gertie Cummings – 2015"}
                                </li>
                                <li>
                                  {"„The Fantasticks” de Tom Jones, muzica scrisă de Harvey Schmidt – regia Daniela Lemnaru – rol: Henry – 2015"}
                                </li>
                                <li>
                                  {"„Povestea anotimpurilor” – teatru pentru copii – multiple roluri – regia: Elena Panaite – 2015"}
                                </li>
                                <li>
                                  {"„Little Shop of Horrors”, muzical de Howard Ashman și Alan Menken – regia Sterre Maier – Rol: Chiffon – 2014"}
                                </li>
                                <li>
                                  {"„A douăsprezecea noapte” de W. Shakespeare – regia Bogdan Ulmu – rol: Viola – 2014"}
                                </li>
                                <li>
                                  {" „Stele pe cerul dimineții” de Aleksandr Galin – regia Maria Ganeva (spectacol de licență) – rol: Maria – 2013"}
                                </li>
                                <li>
                                  {"„Pescărușul” de A. P. Cehov – regia Anca-Maria Colteanu – rol: Polina Andreevna – 2011"}
                                </li>
                                <li>
                                  {"„Bădăranii” de Carlo Goldoni – regia Doru Zaharia – rol: Lucieta – 2010"}
                                </li>
                              </ul>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"true"} data-share={"false"}></div>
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
