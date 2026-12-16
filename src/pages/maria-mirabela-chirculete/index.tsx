import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { GraduationCap as ContentGraduationCapIcon, BriefcaseBusiness as ContentBriefcaseBusinessIcon, BookOpen as ContentBookOpenIcon } from 'lucide-react';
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
          {"Maria-Mirabela Chirculete"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"13112"}></div>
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
                              <section className={"team-profile-header"}>
                                <img loading="lazy" decoding={"async"} src={"/media/e4413707060f70487a61.webp"} alt={"Maria-Mirabela Chirculete"} title={"maria"} srcSet={"/media/e4413707060f70487a61.webp 1962w, /media/ba7b9826c41020289579.webp 230w, /media/97e744d6e5b78a5e1601.webp 785w, /media/11b764a4fdd94e458ca4.webp 768w, /media/e2ba9c024d785bc1f2c8.webp 1177w, /media/cfa12a2fa903ccfff794.webp 1569w, /media/9ded9899fd3ae6cd9e60.webp 57w, /media/a6e1b8a63569c598af0f.webp 481w, /media/0b0077c1e09a3701efba.webp 480w"} sizes={"180px"} />
                                <div>
                                  <h2>
                                    {"Maria-Mirabela Chirculete"}
                                  </h2>
                                  <p data-heading-style="h6">
                                    <span>
                                      {"PROFESOR DE LIMBA ENGLEZĂ ȘI LIMBA JAPONEZĂ"}
                                    </span>
                                  </p>
                                  <a href={"/echipa-pro-erudio/"}>
                                    {"← Înapoi la echipă"}
                                  </a>
                                </div>
                              </section>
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
                    </div>
                  </div>
                  <div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <div>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Formare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Facultatea de Limbi și Literaturi Străine, Universitatea din București – Școala Doctorală de Limbi și Identități Culturale (Prezent)"}
                                </li>
                                <li>
                                  {"Facultatea de Limbi și Literaturi Străine, Universitatea din București – Master Studii Est-Asiatice (2022-2024)"}
                                </li>
                                <li>
                                  {"Modulul Psihopedagogic Nivelul II, Universitatea din București, Departamentul de Formare a Profesorilor (2022-2024)"}
                                </li>
                                <li>
                                  {"Facultatea de Limbi și Literaturi Străine, Universitatea din București – specializarea Filologie Japoneză-Engleză (2019-2022)"}
                                </li>
                                <li>
                                  {"Modulul Psihopedagogic Nivelul I, Universitatea din București, Departamentul de Formare a Profesorilor (2019-2022)"}
                                </li>
                                <li>
                                  {"Certificat "}
                                  <em>
                                    {"Japanese-Language Proficiency Test (JLPT) "}
                                  </em>
                                  {"– nivel N2 (2024)"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Profesor de limba japoneză – workshop UniCO Intensiv (2024)"}
                                </li>
                                <li>
                                  {"Practică Psihopedagogică – predare în limba engleză, Colegiul Național „Gheorghe Șincai” (2022; 2024)"}
                                </li>
                                <li>
                                  {"Practică Psihopedagogică – predare în limba japoneză, Universitatea din București, 2022"}
                                </li>
                                <li>
                                  {"Interpretariat engleză-română, japoneză-engleză (în Japonia și România) (2023)"}
                                </li>
                                <li>
                                  {"Traducere audiovizuală (filme de lung/scurt metraj) (2023)"}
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
                                  <em>
                                    {"One Classroom, Many Learners: The Art of Mixed-Ability Teaching; "}
                                  </em>
                                  {"Bucharest English Teachers’ Association (2025)"}
                                </li>
                                <li>
                                  <em>
                                    {"I’m Special! Can YOU Handle me? – "}
                                  </em>
                                  {"Bucharest English Teachers’ Association (2025)"}
                                </li>
                                <li>
                                  <em>
                                    {"Break the Mold – Bridge the Gap: Bring Together Gens X, Y, and Z for Collaborative Growth – "}
                                  </em>
                                  {"Bucharest English Teachers’ Association (2025)"}
                                </li>
                                <li>
                                  <em>
                                    {"Tales That Teach: Harnessing Storytelling in ESL Education – "}
                                  </em>
                                  {"Bucharest English Teachers’ Association (2025)"}
                                </li>
                                <li>
                                  <em>
                                    {"Scaffolding and Support Strategies for Mixed-Ability Classes – "}
                                  </em>
                                  {"Bucharest English Teachers’ Association (2025)"}
                                </li>
                                <li>
                                  <em>
                                    {"Project-based Method for Designing Kanji Materials through Learners’ Eyes (5th Seminar for Japanese teachers) "}
                                  </em>
                                  {"– Association of Japanese Language Teachers in Europe (AJE) (2023)"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBookOpenIcon}>
                                {"Alte activități"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Voluntar – "}
                                  <em>
                                    {"BETA Teachers’ Conference"}
                                  </em>
                                  {" –"}
                                  <em>
                                    {" Bucharest English Teachers’ Association (2025; 2023)"}
                                  </em>
                                </li>
                                <li>
                                  {"Voluntar – proiect extracurricular de realizare a materialelor didactice pentru studenți și elevi (japoneză și engleză) – Universitatea din București (2020-2024)"}
                                </li>
                                <li>
                                  {"Asistent de ghid în Japonia (2023)."}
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
