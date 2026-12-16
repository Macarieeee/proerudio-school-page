import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { UsersRound as ContentUsersRoundIcon, GraduationCap as ContentGraduationCapIcon, BriefcaseBusiness as ContentBriefcaseBusinessIcon } from 'lucide-react';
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
          {"Anamaria Mihai"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Anamaria Mihai"}>
        <h1>
          {"Anamaria Mihai"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"9243"}></div>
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
                              <p>
                                <img alt="" loading="lazy" decoding={"async"} srcSet={"/media/39e5f8b86ba0fd8e68bc.webp 226w, /media/3577e18e1293749b627a.webp 110w, /media/beb301478b16a557edd7.webp 38w, /media/c3aef072c531ba9c70c3.webp 120w, /media/6d546d93a2832cd863a2.webp 425w"} sizes={"(max-width:767px) 226px, 226px"} src={"/media/39e5f8b86ba0fd8e68bc.webp"} />
                              </p>

                              <ContentHeading as="p" data-heading-style="h6" icon={ContentUsersRoundIcon}>
                                <span>
                                  {"PSIHOLOG"}
                                </span>
                              </ContentHeading>
                              <ContentHeading as="h2" data-heading-style="h3" icon={ContentGraduationCapIcon}>
                                {"Formare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"2015 – prezent – "}
                                  {"specializare în curs: "}
                                  <strong>
                                    {"PSIHOTERAPIE COPIL, CUPLU, FAMILIE"}
                                  </strong>
                                  {","}
                                </li>
                                <li>
                                  {"Centrul de Formare și Terapie pentru Copil, Cuplu și Familie"}
                                </li>
                                <li>
                                  {"2009 – absolventă a Programului de Master ” Managementul Organizațional și Resurse Umane”"}
                                </li>
                                <li>
                                  {"2003"}
                                  {" – absolventă a programului CONSILIEREA PSIHOTERAPEUTICĂ – Centrul de Perfecționare al Medicilor și Farmaciștilor"}
                                </li>
                                <li>
                                  {"1999 – "}
                                  {"Licențiată"}
                                  {" în psihologie, Universitatea București, Facultatea de Psihologie-Sociologie"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență"}
                                {" profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"2014 – prezent – "}
                                  {"psiholog Cabinet Individual Psihologic, București"}
                                </li>
                                <li>
                                  {"2006 – 2015 – "}
                                  {"SC Nicole CDTM "}
                                  {"SRL, București"}
                                </li>
                                <li>
                                  {"2001 – 2006 – psiholog CMI Psihiatrie, București"}
                                </li>
                              </ul>
                              <ArticleIntroduction title={"Anamaria Mihai"} label={"Profesorii Pro Erudio"} icon={ContentUsersRoundIcon}><p>
                                {"Psihologul Anamaria Mihai este"}
                                {" acreditat de Colegiul Psihologilor din România ca psiholog specialist clinician cu drept de liberă practică din "}
                                {"2006. "}
                                {"În prezent este"}
                                {" în formare pentru psihoterapia copilului, a cuplului și a familiei."}
                              </p></ArticleIntroduction>
                              <p>
                                {"În cadrul Cabinetului Individual de Psihologie lucrează cu copii de la 2 la 18 ani și adulți de toate vârstele, dar și cu familiile acestora, pe probleme patologice și nepatologice."}
                              </p>
                              <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
                                {"Participare la cursuri și conferințe (ultimii 4 ani)"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Cursul “Manager Resurse Umane – Tehnici de recrutare și selecție”"}
                                </li>
                                <li>
                                  {"Conferința Națională a Psihologilor Școlari"}
                                </li>
                                <li>
                                  {"Workshop – Cerințe educaționale speciale (CES)"}
                                </li>
                                <li>
                                  {"Workshop – “Îmi doresc! – Strategii de identificare a nevoilor esențiale ale preadolescenților”"}
                                </li>
                                <li>
                                  {"Workshop –“ Erorile percepției în relațiile interpersonale”"}
                                </li>
                                <li>
                                  {"Conferința “Aplicații practice în dezvoltarea psihologiei”"}
                                </li>
                                <li>
                                  {"Workshop “Aplicații practice în construirea și validarea întrebărilor pentru interviul de selecție în organizații și resurse umane “"}
                                </li>
                                <li>
                                  {"Workshop “Specificul consilierii"}
                                  {" în domeniile aplicative ale psihologiei”"}
                                </li>
                                <li>
                                  {"Workshop internațional “Noutăți Științifice în Psihometrie Resurse Umane și E-Testing”"}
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
