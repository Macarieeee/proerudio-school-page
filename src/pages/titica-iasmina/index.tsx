import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { UsersRound as ContentUsersRoundIcon, Languages as ContentLanguagesIcon, GraduationCap as ContentGraduationCapIcon, BriefcaseBusiness as ContentBriefcaseBusinessIcon } from 'lucide-react';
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
        {" "}<p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Pro Erudio · School of English"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"Iasmina-Valeria Titică"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro"} aria-label={"Iasmina-Valeria Titică"}>
        <img loading="lazy" src={"/media/fef15d7b1b8e37e0cf39.webp"} alt={"Iasmina-Valeria Titică"} decoding={"async"} />
        <h1>
          {"Iasmina-Valeria Titică"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"13595"}></div>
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
                              <ContentHeading as="h2" icon={ContentUsersRoundIcon}>
                                <strong>
                                  {"Iasmina-Valeria Titică"}
                                </strong>
                              </ContentHeading>
                              <ContentHeading as="p" data-heading-style="h6" icon={ContentLanguagesIcon}>
                                <span>
                                  {"Profesor de limba engleză/franceză"}
                                </span>
                              </ContentHeading>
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
                                <img loading="lazy" decoding={"async"} src={"/media/84ffbef7903423aa1992.webp"} alt={""} title={"Titică Iasmina-Valeria - poza descriere"} srcSet={"/media/84ffbef7903423aa1992.webp 201w, /media/bbee2c8b73738ed593c5.webp 687w, /media/22b6ad177623812cfd12.webp 768w, /media/6a86fe926d75ec443e07.webp 1030w, /media/8cd5f4e7672fb496f65c.webp 1374w, /media/000a014f956ed6e1e0ec.webp 50w, /media/e0684f66c4b4ae5c48f8.webp 421w, /media/2a42d49c1ce32ee8b583.webp 480w, /media/fef15d7b1b8e37e0cf39.webp 1717w"} sizes={"(max-width:767px) 201px, 201px"} />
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
                              <ContentHeading as="h2" icon={ContentGraduationCapIcon}>
                                <span>
                                  {"Formare profesională"}
                                </span>
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Școala doctorală “Limbi și Identități Culturale”, Facultatea de Limbi și Literaturi Străine, Universitatea din București (2025 – prezent)"}
                                </li>
                                <li>
                                  {"Masteratul de Lingvistică a Limbii Engleze. Metode și Aplicații, Facultatea de Limbi și Literaturi Străine, Universitatea din București, 2023-2025"}
                                </li>
                                <li>
                                  {"Studii de licență, Facultatea de Limbi și Literaturi Străine, Specializarea Limbă și Literatură Engleză – Limbă și Literatură Franceză, 2020-2023"}
                                </li>
                                <li>
                                  {"Modulul Psihopedagogic Nivel I – dublă specializare: Engleză–Franceză – 2023"}
                                </li>
                                <li>
                                  {"Modulul Psihopedagogic Nivel II – Engleză – 2025"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Practică Psihopedagogică – predare în limba engleză – Colegiul Național „Gheorghe Șincai” și Colegiul Național Bilingv “George Coșbuc”"}
                                </li>
                                <li>
                                  {"Practică Psihopedagogică – predare în limba franceză, Colegiul Național „Cantemir Vodă”"}
                                </li>
                                <li>
                                  {"Redactor și corector în cadrul revistei internaționale POV21"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Participare la cursuri de dezvoltare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"The 19th Annual Fischer International Conference for English Language Teachers, 4-5 septembrie 2026"}
                                </li>
                                <li>
                                  {"Conferința “Synergies in Communication”, Facultatea de Relații Economice Internaționale, Academia de Studii Economice din București, 2025"}
                                </li>
                                <li>
                                  {"Conferința Internațională Anuală a Facultății de Limbi și Literaturi Străine, 2025"}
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
