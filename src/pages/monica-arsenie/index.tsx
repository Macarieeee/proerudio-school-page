import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon, GraduationCap as ContentGraduationCapIcon, BriefcaseBusiness as ContentBriefcaseBusinessIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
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
          {"Monica Arsenie"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro"} aria-label={"Monica Arsenie"}>
        <img loading="lazy" src={"/media/edd61ddca35e4f58b366.webp"} alt={"Monica Arsenie"} decoding={"async"} />
        <h1>
          {"Monica Arsenie"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"76"}></div>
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
                                <img loading="lazy" decoding={"async"} alt={"monicaarsenie"} srcSet={"/media/297c52feb5496fe3c881.webp 226w, /media/dc8d575a0fb24d9e5f57.webp 110w, /media/b6118472bfd43a0e8aac.webp 38w, /media/b9787b2dad9b29527abb.webp 56w, /media/edd61ddca35e4f58b366.webp 425w"} sizes={"(max-width:767px) 226px, 226px"} src={"/media/297c52feb5496fe3c881.webp"} className={"original-intro-image"} />
                                {"Monica Arsenie"}
                              </h2>
                              <ContentHeading as="p" data-heading-style="h6" icon={ContentLanguagesIcon}>
                                <span>
                                  {"PROFESOR LIMBA ENGLEZĂ"}
                                </span>
                              </ContentHeading>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Formare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Licențiată"}
                                  {" în filologie, specializarea: limba și literatura română – limba și literatura engleză, Universitatea din București, 2012"}
                                </li>
                                <li>
                                  {"Absolventă a modulului psihopedagogic, nivelurile I și II, Facultatea de Psihologie și Științele Educației, Universitatea din București, 2012"}
                                </li>
                                <li>
                                  {"Absolventă a programului de master “Cultura și"}
                                  {" civilizația ebraică”, Universitatea din București, 2014"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență"}
                                {" profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"În calitate de profesor de limba engleză a colaborat cu numeroase grădinițe și fundații din București, dintre care amintim Grădinița Blue Fairy, Grădinița Sfântul Andrei, Clubul copiilor și elevilor sector 5, Fundația Nadia Comăneci etc."}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
                                {"Participare la cursuri și conferințe"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Participare la programul Youth Exchange în Polonia (2011) și Belgia (2014)"}
                                </li>
                                <li>
                                  {"The 2013 National Conference for English Language Teachers, Fischer International"}
                                </li>
                                <li>
                                  {"Teaching Preparatory Grade Students, Uniscan, 2013"}
                                </li>
                                <li>
                                  {"Preparing Students for PET, Consiliul Britanic, 2014"}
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
