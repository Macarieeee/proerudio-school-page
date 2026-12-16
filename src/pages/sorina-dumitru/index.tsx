import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { GraduationCap as ContentGraduationCapIcon, BookOpen as ContentBookOpenIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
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
          {"Sorina Dumitru"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"10090"}></div>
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
                                <img loading="lazy" decoding={"async"} src={"/media/48b773f716d8a6eadf21.webp"} alt={"Sorina Dumitru"} srcSet={"/media/48b773f716d8a6eadf21.webp 226w, /media/6beb92027dbcbe1b89df.jpg 110w, /media/29017c49154d90c72bda.webp 38w, /media/45841f62b83ad769e7e8.webp 57w"} sizes={"180px"} />
                                <div>
                                  <h2>
                                    {"Sorina Dumitru"}
                                  </h2>
                                  <p data-heading-style="h6">
                                    <span>
                                      {"PROFESOR DE LIMBA ENGLEZĂ/FRANCEZĂ/SPANIOLĂ"}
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
                                    {"Licențiată în filologie și absolventă a modulului pedagogic, Facultatea de Limbi și Literaturi Străine, București, specializarea franceză-spaniolă, 2003"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Absolventă a modulului pedagogic, Facultatea de Limbi și Literaturi Străine, București, specializarea franceză-spaniolă, 2003"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Masterat în Comunicare și Relații Publice, lucrarea “Analiza de conținut în mass-media – o sursă prețioasă de informații”, prof. coordonator Conf. Univ. Dr. Dumitru Borțun, 2011"}
                                  </span>
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBookOpenIcon}>
                                {"Activitate profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  <span>
                                    {"Traducător limba franceză: realizarea de buletine zilnice de monitorizare media în limba franceză, destinate unor importanți investitori francezi, 2003 – 2018"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Analist media: realizarea de analize de conținut cantitative și calitative în urma evaluării imaginii în mass-media, studii destinate unor companii multinaționale și instituții internaționale și care se bazează pe analizarea materialelor de presă scrise în limba franceză, spaniolă și engleză, 2009 – 2018"}
                                  </span>
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Participare la cursuri de dezvoltare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  <span>
                                    <em>
                                      {"Promoting self-study for success in IELTS: Making the most of additional materials and flipping the classroom"}
                                    </em>
                                    {", Cambridge University Press, 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    <em>
                                      {"How to get students remembering all the English you’ve taught"}
                                    </em>
                                    {", Genki English, 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    <em>
                                      {"The value of gamification for language learning"}
                                    </em>
                                    {", Cambridge Assessment English, 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    <em>
                                      {"Do you speak 2019? Aspects of Contemporary English"}
                                    </em>
                                    {", Oxford University Press, 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    <em>
                                      {"An innovative way to teach ESL children phonics"}
                                    </em>
                                    {", British Council, 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    <em>
                                      {"Why do we need EAP word lists and what can we do with them?"}
                                    </em>
                                    {", Oxford University Press, 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    <em>
                                      {"Bring Stories Alive – The Role of Storytelling in the ELT Classroom"}
                                    </em>
                                    {", Oxford University Press, 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    <em>
                                      {"Immersive games and English language learning"}
                                    </em>
                                    {", Cambridge Assessment English, 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    <em>
                                      {"Understanding if learners are ready for their Cambridge English Qualification,"}
                                    </em>
                                    {" Cambridge Assessment English, 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    <em>
                                      {"Giving Students a Voice: Critical Thinking in the ELT Classroom"}
                                    </em>
                                    {", National Geographic Learning, 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    <em>
                                      {"The 11th Fischer International Conference for ELT"}
                                    </em>
                                    {", 2018"}
                                  </span>
                                </li>
                              </ul>
                              <ArticleIntroduction title={"Sorina Dumitru"} label={"Profesorii Pro Erudio"} icon={ContentUsersRoundIcon}><p>
                                <span>
                                  {"Pasionată de limbi și literaturi străine și de activitatea de predare, a pregătit, de-a lungul timpului, numeroși elevi și studenți în vederea promovării unor examene importante. Îi plac, de asemenea, muzica, pictura/desenul, călătoriile montane, lucrul manual, participând chiar la diferite ateliere de arte plastice."}
                                </span>
                              </p></ArticleIntroduction>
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
