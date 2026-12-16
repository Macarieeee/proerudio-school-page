import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { GraduationCap as ContentGraduationCapIcon, BriefcaseBusiness as ContentBriefcaseBusinessIcon } from 'lucide-react';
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
          {"Paula Văsii"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"11137"}></div>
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
                                <img loading="lazy" decoding={"async"} src={"/media/563f1eb445e81d36e788.webp"} alt={"Paula Văsii"} title={"Paula Vasii"} srcSet={"/media/563f1eb445e81d36e788.webp 2048w, /media/d0e856f066610ec54b50.webp 300w, /media/890245be89b5a878f901.webp 1024w, /media/e181e79b643a77143bd6.webp 768w, /media/008c03b4044798025c72.webp 1536w, /media/92800194d769931f9cb9.webp 83w, /media/b4c7a62b6a1ce91fe75f.webp 693w, /media/469b5c5294501dadd84e.webp 480w"} sizes={"180px"} />
                                <div>
                                  <h2>
                                    {"Paula Văsii"}
                                  </h2>
                                  <p data-heading-style="h6">
                                    <span>
                                      {"PROFESOR DE LIMBA ENGLEZĂ/GERMANĂ"}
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
                                  <span>
                                    {"Absolventă a Colegiului Național Gheorghe Lazăr, București, Filologie, 2001-2005;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Licențiată în Filologie, Facultatea de Limbi și Literaturi Străine, București, specializarea engleză-germană, 2005-2008;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Absolventă a modulului psihopedagogic, Facultatea de Psihologie, București, specializarea engleză-germană, 2005-2008;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Studii postuniversitare, Program de Master „Bancas”, Academia de Studii Economice, București, 2008-2010."}
                                  </span>
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  <span>
                                    {"Profesor de limba engleză și germană, 2019-prezent;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Profesor de limba engleză în cadrul programului de voluntariat „Ajungem Mari”, Asociația Lindenfeld;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Experiență în analiză de business și proiecte de implementare a sistemelor informatice, Alpha Bank România, 2008-2018."}
                                  </span>
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Participare la cursuri de dezvoltare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  <span>
                                    {"„Gemeinsam Sprache erleben, Motiviert Sprache erlernen” – Hueber Verlag Tag, Educational Center, 24 mai 2025;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"„Early Literacy and Building Competences towards YLE Exams”, European Examinations Centre, București, 17 martie 2024;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"„Exam Practice, Exam Training and Exam Awareness Raising”, 17 martie 2024;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Seminar Hueber Verlag, Educational Center, 24 august 2023;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"National Geographic Learning Day, 26 septembrie 2022;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"The 2021 Annual Conference for English Language Teachers – Fischer International, 2-3 septembrie 2021;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"„Make Your Online Lessons More Student Focused” – Express Publishing, august-septembrie 2020;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"„Preparing Students for YLE” – British Council, 2019;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"„Bring Stories Alive – The Role of Storytelling in the ELT Classroom”, Oxford University Press, 2019;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"„Immersive Games and English Language Learning”, Cambridge Assessment English, 2019;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Macmillan Seminar – „Bilingual Language Teaching”, noiembrie 2019;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Workshop educațional „Educația 0 - 6 ani. Cine și ce contează?”, Oana Moraru – consilier educațional, fondatoare și manager Helikon;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Curs „Presentation Skills”, 2016;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Curs „Time Management”, 2016;"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Curs „Analiza și managementul cerințelor în proiecte”, Trilex, 2017."}
                                  </span>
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
