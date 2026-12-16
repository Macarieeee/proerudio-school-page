import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { GraduationCap as ContentGraduationCapIcon, UsersRound as ContentUsersRoundIcon, BriefcaseBusiness as ContentBriefcaseBusinessIcon } from 'lucide-react';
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
          {"Cristina Raluca Oprea"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"13104"}></div>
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
                                <img loading="lazy" decoding={"async"} alt={"Cristina Raluca Oprea"} srcSet={"/media/e03aab5d164e96beda62.webp 913w, /media/7d5cb83deb58fd1c22dc.webp 247w, /media/a398e146e87a98ccc6cd.webp 842w, /media/3d07a870b9567edc1777.webp 768w, /media/4cbb737b831845184025.webp 62w, /media/d9bc9dbc7bcd0bac9969.webp 517w, /media/e7504dc37f15bc03bf68.webp 480w"} sizes={"180px"} src={"/media/e03aab5d164e96beda62.webp"} />
                                <div>
                                  <h2>
                                    {"Cristina Raluca Oprea"}
                                  </h2>
                                  <p data-heading-style="h6">
                                    <span>
                                      {" TRAINER DE LIMBA GERMANĂ/ENGLEZĂ"}
                                    </span>
                                    <br />
                                    <span>
                                      {" ANTRENOR DE DANS"}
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
                              <ArticleIntroduction title={"Cristina Raluca Oprea"} label={"Profesorii Pro Erudio"} icon={ContentUsersRoundIcon}><p>
                                {"Absolventă a Școlii Naționale de Antrenori București, Specializarea "}
                                <strong>
                                  {"Dans Sportiv"}
                                </strong>
                              </p></ArticleIntroduction>
                              <p>
                                {"Licențiată în Economia Întreprinderii (program în limba germană), Academia de Studii Economice din București (SELS)"}
                              </p>
                              <p>
                                {"Absolventă a modulului psihopedagogic (nivel I), Academia de Studii Economice din București (DPPD)"}
                              </p>
                              <p>
                                {"Atestat de limba germană, DSD II"}
                              </p>
                              <p>
                                {"Atestat profesional de limbă germană, recunoscut de MedC"}
                              </p>
                              <p>
                                {"Absolventă a Colegiului Național "}
                                <em>
                                  {"I. L. Caragiale"}
                                </em>
                                {", București, profil real/matematică-informatică, bilingv germană"}
                              </p>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Colaborare ca antrenor de dans (dans sportiv și social, latino și standard, dans modern și tradițional) pentru cursuri extracurriculare (opționale) la grădinițe și școli de stat din București prin Fundația "}
                                  <em>
                                    {"Art Allegria"}
                                  </em>
                                  {" și "}
                                  <em>
                                    {"Kristin Dance "}
                                  </em>
                                </li>
                                <li>
                                  {"Profesor de limba germană și engleză pentru copii de nivel preșcolar și primar, cu experiență în sistemul de stat și privat."}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Cursuri de dezvoltare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Conferința National Geographic Learning Day –"}
                                  {"“Metode moderne și perspective globale în predarea limbii engleze”, martie 2019;"}
                                </li>
                                <li>
                                  <em>
                                    {"Cultivating SEL and Positivity in the Classroom – Empowering Educators for Students’ Success"}
                                  </em>
                                  {", 25 noiembrie 2023, organizat de Unsican, Express Publishing și Active Learning"}
                                </li>
                                <li>
                                  <em>
                                    {"Cambridge Day"}
                                  </em>
                                  {", 3 februarie 2024, eveniment organizat de Cambridge University Press and Assessment în colaborare cu Sitka"}
                                </li>
                                <li>
                                  <em>
                                    {"A healthy mind in a healthy body – The importance of social emotional learning"}
                                  </em>
                                  {", 23 mai 2024, organizat de Fischer Educational și National Geographic Learning"}
                                </li>
                                <li>
                                  {"Programul "}
                                  <em>
                                    {"All about Parenting"}
                                  </em>
                                  {", susținut de Urania Cremene, 2023"}
                                </li>
                                <li>
                                  {"Curs de "}
                                  <em>
                                    {"American Smooth și American Rhythm"}
                                  </em>
                                  {", Fred Astaire Dance Studios București, 2024"}
                                </li>
                                <li>
                                  {"Curs de "}
                                  <em>
                                    {"Tango Argentinian și Flamenco"}
                                  </em>
                                  {", Dance Loft Victoriei, 2024"}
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
