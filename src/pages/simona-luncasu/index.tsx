import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { GraduationCap as ContentGraduationCapIcon, BriefcaseBusiness as ContentBriefcaseBusinessIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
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
          {"Simona Luncașu"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"12760"}></div>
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
                                <img loading="lazy" decoding={"async"} alt={"Simona Luncașu"} title={"Imagine1"} srcSet={"/media/681aa29ecc3d6f809810.webp 273w, /media/07c9e3e4f9be6532ee1f.webp 250w, /media/4ed5017071aaffab2c01.webp 62w"} sizes={"180px"} src={"/media/681aa29ecc3d6f809810.webp"} />
                                <div>
                                  <h2>
                                    {"Simona Luncașu"}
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
                                  {"Certificat "}
                                  <em>
                                    {"Cambridge Advanced English"}
                                  </em>
                                  {", nivel C1 – limba engleză, iunie 2010"}
                                </li>
                                <li>
                                  {"Licențiată în filologie, "}
                                  <em>
                                    {"Limba "}
                                  </em>
                                  <em>
                                    {"și Literatura Japoneză-Engleză, "}
                                  </em>
                                  {"Universitatea din București, 2014"}
                                </li>
                                <li>
                                  {"Absolventă a cursului de formare psihopedagogică (Modulul 1), Universitatea din București, 2014"}
                                </li>
                                <li>
                                  {"Studii postuniversitare, Programul de Masterat "}
                                  <em>
                                    {"Studii Americane, "}
                                  </em>
                                  {"Universitatea din București, 2014-2016"}
                                </li>
                                <li>
                                  {"Certificare "}
                                  <em>
                                    {"Teaching Knowledge Test – "}
                                  </em>
                                  <em>
                                    {"Module 1 "}
                                  </em>
                                  {"(Language and background to language learning and teaching), iunie 2017"}
                                </li>
                                <li>
                                  {"Certificare "}
                                  <em>
                                    {"Teaching Knowledge Test – "}
                                  </em>
                                  <em>
                                    {"Module 2 "}
                                  </em>
                                  {"(Lesson planning and use of resources for language teaching), iulie 2018"}
                                </li>
                                <li>
                                  {"Certificare "}
                                  <em>
                                    {"Teaching Knowledge Test – Module 3"}
                                  </em>
                                  {" (Managing the teaching and learning process), iunie 2019"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Practică Psihopedagogică – predare în limba engleză, București 2014"}
                                </li>
                                <li>
                                  {"Internship – language trainer – limba engleză, "}
                                  <em>
                                    {"Britanica Learning Centre"}
                                  </em>
                                  {", București, 2016"}
                                </li>
                                <li>
                                  {"Profesor de limba engleză pentru copii și adulți –"}
                                  <em>
                                    {"FollowMe,"}
                                  </em>
                                  {" București, 2016-2024"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
                                {"Participare la cursuri și conferințe pentru dezvoltarea profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  <em>
                                    {"The 2021 Annual Conference for English Language Teachers"}
                                  </em>
                                  {", Fischer International, September 2021"}
                                </li>
                                <li>
                                  <em>
                                    {"Young Learners A2 Key and B1 Preliminary Exam Updates 2020 "}
                                  </em>
                                  {"workshop, European Examinations Centre, November 2019"}
                                </li>
                                <li>
                                  <em>
                                    {"The 201"}
                                  </em>
                                  <em>
                                    {"9 Annual Conference for English Language Teachers"}
                                  </em>
                                  {", Fischer International, Bucharest, September 2019"}
                                </li>
                                <li>
                                  <em>
                                    {"The National Geographic Learning Day – global perspectives on English language teaching, "}
                                  </em>
                                  {"Bucharest, March 2019"}
                                </li>
                                <li>
                                  <em>
                                    {"YL Motivation Toolbox"}
                                  </em>
                                  {" –"}
                                  <em>
                                    {" engaging students from primary to pre-teens w"}
                                  </em>
                                  {"orkshop, English Kids Academy "}
                                  {"&"}
                                  {" International House Bucharest, February 2019"}
                                </li>
                                <li>
                                  <em>
                                    {"Take the chance – Build your future! – practical activities, methodology and resources for teaching "}
                                  </em>
                                  {"workshop, European Examinations Centre, November 2018"}
                                </li>
                                <li>
                                  <em>
                                    {"Writing, Speaking, Having Fun! w"}
                                  </em>
                                  {"orkshop, European Examinations Centre, November 2018"}
                                </li>
                                <li>
                                  <em>
                                    {"Preparing Young Learners for Exam Success"}
                                  </em>
                                  {" webinar, National Geographic Learning, October 2018"}
                                </li>
                                <li>
                                  <em>
                                    {"Too many to talk! – Oral interaction in large classes "}
                                  </em>
                                  {"webinar, Oxford University Press, September 2018"}
                                </li>
                                <li>
                                  <em>
                                    {"Using Technology to Encourage Face-to-Face Conversation "}
                                  </em>
                                  {"webinar, National Geographic Learning, September 2018"}
                                </li>
                                <li>
                                  <em>
                                    {"The 201"}
                                  </em>
                                  <em>
                                    {"8 Annual Conference for English Language Teacher"}
                                  </em>
                                  {"s, Fischer International, Bucharest, August-September 2018"}
                                </li>
                                <li>
                                  <em>
                                    {"Enabling Students to become autonomous learners of vocabulary"}
                                  </em>
                                  {" webinar, Oxford University Press, August 2018"}
                                </li>
                                <li>
                                  <em>
                                    {"How Communicative Testing helps Learning "}
                                  </em>
                                  {"webinar, Cambridge Assessment English, June 2018"}
                                </li>
                                <li>
                                  <em>
                                    {"Cambridge Day Conference, "}
                                  </em>
                                  {"Cambridge University Press "}
                                  {"&"}
                                  {" Cambridge Assessment English, Bucharest, February 2018"}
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
