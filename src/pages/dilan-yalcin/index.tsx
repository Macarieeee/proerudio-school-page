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
        <p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Pro Erudio · School of English"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"Dilan Yalçin"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"12348"}></div>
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
                                <img loading="lazy" decoding={"async"} src={"/media/72faf43d9d60ad705abc.webp"} alt={"Dilan Yalçin"} title={"dilan"} srcSet={"/media/72faf43d9d60ad705abc.webp 2145w, /media/4ebaa62d5e7dde4626ad.webp 300w, /media/e167fc8f83d5cb0e9a7b.webp 1024w, /media/7a1cbb4f1e04c16c6101.webp 768w, /media/eaf0e793d7fcbb9a5887.webp 1536w, /media/cdda4c65d1c54d96c712.webp 2048w, /media/7d56c23194ce6f732c2d.webp 77w, /media/baa38d90f9b4e623adb6.webp 643w, /media/ad16c6d2c32437f0b661.webp 480w"} sizes={"180px"} />
                                <div>
                                  <h2>
                                    {"Dilan Yalçin"}
                                  </h2>
                                  <p data-heading-style="h6">
                                    <span>
                                      {"PROFESOR DE LIMBA ENGLEZĂ"}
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
                                  {"2019 – 2023 Faculty of Education, specializarea "}
                                  <em>
                                    {"Teaching English as a Second and Foreign Language"}
                                  </em>
                                  {", Universitatea "}
                                  <strong>
                                    {"Nevșehir Hacı Bektaș Veli"}
                                  </strong>
                                  {" (NEVU), Turcia"}
                                </li>
                                <li>
                                  {"Oct 2021 – Feb 2022 – studentă în cadrul programului Erasmus+ la Facultatea de limbi și literaturi străine, Universitatea Ovidius din Constanța, România"}
                                </li>
                                <li>
                                  {"februarie 2023 – iunie 2023 – modul psihopedagogic pentru elevii de gimnaziu, Mihriban Emin Günel Secondary School, Nevșehir, Turcia"}
                                </li>
                                <li>
                                  {"Sep 2022 – Jan 2023 – modul psihopedagogic pentru elevii de liceu, Yavuz Sultan Selim Han Secondary School, Nevșehir, Turcia"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Dec 2022 – Sep 2023 – Profesor de limba engleză la Nev-dil English Language Center din Nevșehir, Turcia"}
                                </li>
                                <li>
                                  {"februarie 2021 – iunie 2021 – Profesor de limba engleză la Mayıs Primary School, Nevșehir, Turcia"}
                                </li>
                                <li>
                                  {"Jul 2022 – Sep 2022 – Profesor asistent de limba engleză în cadrul programului Erasmus+ la Pro Erudio School of English, București, România"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Participare la cursuri de dezvoltare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Conferința “Intercultural Dialogues” organizată de Universitatea Ovidius din Constanța, România – certificat de participare și premiul al II-lea (10-11 Dec 2021)"}
                                </li>
                                <li>
                                  {"“An Overview of Assessing Language Use” TESOL Turkey METASIG Forum: (2-3 Dec 2022)"}
                                </li>
                                <li>
                                  {"“Introduction to Family Engagement in Education”, Harvard University, Online Education (14 Dec 2022)"}
                                </li>
                                <li>
                                  {"“The Community Service Project”, Approved Certificate by Education Ministry of"}
                                </li>
                                <li>
                                  {"Turkey for Preparing Teaching Materials "}
                                  {"&"}
                                  {" Designing a New English Classroom in Alaettin Primary School, Avanos, Nevșehir (19 Dec 2022)"}
                                </li>
                                <li>
                                  {"Speaker certificat la "}
                                  <strong>
                                    {"1st International Conference on Intercultural Competence"}
                                  </strong>
                                  {" (ISCIC), organizată de Stainslaw Staszic State University of Applied Sciences in Pila, Poland (11 Jan 2023)"}
                                </li>
                                <li>
                                  <i>
                                    {"Cultivating SEL and Positivity in the Classroom"}
                                  </i>
                                  {", "}
                                  {"Active Learning Center, București (25 Nov 2023)"}
                                </li>
                                <li>
                                  <i>
                                    {"Understanding and Applying CLIL Methodology"}
                                  </i>
                                  {", Active Learning Center, București (24 Feb 2024)"}
                                </li>
                                <li>
                                  {"Certificat TESOL: World Tesol Academy (22 Mar 2024)"}
                                </li>
                                <li>
                                  <i>
                                    {"Storytelling in YLE Classrooms"}
                                  </i>
                                  {", ELI, București (23 Mar 2024)"}
                                </li>
                                <li>
                                  <i>
                                    {"Early Literacy and Building Competences towards YLE Exams"}
                                  </i>
                                  {", European Examinations Centre, București (Mar 2024)"}
                                </li>
                                <li>
                                  {"EdYOUFest, Bucuresti Conference "}
                                  <span lang={"TR"}>
                                    {"(August 2024)"}
                                  </span>
                                </li>
                                <li>
                                  {"Fischer International ELT Conference, București (Sep 2024)"}
                                </li>
                                <li>
                                  {"The 19th Annual Fischer International Conference for English Language Teachers, 4-5 septembrie 2026"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBookOpenIcon}>
                                {"Alte activități"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Participare la taberele English Explorers Camps de la Poiana Mărului, vara 2022"}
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
