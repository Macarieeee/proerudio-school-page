import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon, GraduationCap as ContentGraduationCapIcon, BriefcaseBusiness as ContentBriefcaseBusinessIcon, UsersRound as ContentUsersRoundIcon, BookOpen as ContentBookOpenIcon } from 'lucide-react';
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
          {"Adelinda Șelaru"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro"} aria-label={"Adelinda Șelaru"}>
        <img loading="lazy" src={"/media/650d545df400653c3ff3.webp"} alt={"Adelinda Șelaru"} decoding={"async"} />
        <h1>
          {"Adelinda Șelaru"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"61"}></div>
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
                                <img loading="lazy" decoding={"async"} alt={"adelindaselaru1"} srcSet={"/media/9a0480534ff8a9741b0c.webp 226w, /media/bdf1a7cca87296701f08.webp 110w, /media/661a2e665bb4e63d7288.webp 38w, /media/c070289acbde2c290ca9.webp 56w, /media/650d545df400653c3ff3.webp 425w"} sizes={"(max-width:767px) 226px, 226px"} src={"/media/9a0480534ff8a9741b0c.webp"} className={"original-intro-image"} />
                                {"Adelinda Șelaru"}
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
                                  {" în filologie – Facultatea de Litere, Universitatea din Craiova, Specializare: limba și literatura engleză – limba și literatura română, 2005"}
                                </li>
                                <li>
                                  {"Studii postuniversitare, Programul de Masterat “Unitate și diversitate culturală"}
                                  {" în studierea limbii și literaturii engleze”, Universitatea din Craiova, 2008"}
                                </li>
                                <li>
                                  {"Studii postuniversitare, Programul de Masterat “Sociologia Comunicării și Jurnalism” din cadrul Facultății de Istorie-Filosofie-Geografie, Universitatea din Craiova, 2007"}
                                </li>
                                <li>
                                  {"Gradul didactic II (2011) obținut cu media 9,12."}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență"}
                                {" profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Profesor titular de limba engleză la Școala Gimnazială “Avram Iancu”, București, 2011 – prezent"}
                                </li>
                                <li>
                                  {"Școala Gimnazială nr. 194, București, 2007-2011"}
                                </li>
                                <li>
                                  {"Profesor de limba engleză la Liceul de Muzică"}
                                  {" și Arte Plastice din Tg-Jiu, 2006-2007"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
                                {"Participare la cursuri și conferințe (ultimii 4 ani)"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Absolventă a programului de formare privind utilizarea de tehnici inovative de predare cu tema ” Theories, Methods and Applications in English As a Second Language Acquisition” ( October 17- December 19, 2013 )"}
                                </li>
                                <li>
                                  {"Absolventă a programului de formare continuă “Abilitare pe Curriculum” din cadrul proiectului POSDRU ID 62536 “Formarea continuă a profesorilor de limba română, engleză"}
                                  {" și franceză"}
                                  {" în societatea cunoașterii” – 2012"}
                                </li>
                                <li>
                                  {"Absolventă a programului de formare continuă “Dezvoltarea profesională continuă pe componenta instruirii diferențiate a elevilor” din cadrul proiectului POSDRU ID 62536 – 2012"}
                                </li>
                                <li>
                                  {"Participare la proiectul internațional “Global English” 2010-2011"}
                                </li>
                                <li>
                                  {"Participare la Seminarul organizat de Fischer International cu titlul ” Effective Reading and Vocabulary Strategies Using Video” – 2010"}
                                </li>
                                <li>
                                  {"Participare în comitetul tehnic la Simpozionul Internațional “Educația Ecologică"}
                                  {" în Context European ” desfășurat în cadrul proiectului Comenius ” Action: Save The Planet”"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBookOpenIcon}>
                                {"Alte activități"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Coordonator grup de tabără educațională de limbă engleză"}
                                  {" în România British Camps (Cheile Grădiștei), iulie 2014"}
                                </li>
                                <li>
                                  {"Organizator și evaluator al Olimpiadei Creativității pe sector ” Story Writing Competition”"}
                                </li>
                                <li>
                                  {"Evaluator și organizator principal al Concursului Național de Evaluare în Educație la Limba Engleză"}
                                </li>
                                <li>
                                  {"Voluntar în cadrul proiectului ” Învață"}
                                  {" să"}
                                  {" schimbi lumea” în parteneriat cu Direcția Generală"}
                                  {" și Asistență"}
                                  {" Socială a Protecției Copilului"}
                                </li>
                                <li>
                                  {"Organizator și profesor evaluator la concursul “Citizens in Europe”"}
                                </li>
                                <li>
                                  {"Organizator al concursului Cangurul Lingvist 2011-2012"}
                                </li>
                                <li>
                                  {"Organizator al Concursului Național Olimpiadele Cunoașterii, ediția a VI-a 2010-2011"}
                                </li>
                                <li>
                                  {"Organizator al concursului “Facts of The World” coordonat de ISMB"}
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
