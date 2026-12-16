import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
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
        <p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Pro Erudio · School of English"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"Hunter Wilson"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Hunter Wilson"}>
        <h1>
          {"Hunter Wilson"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"11115"}></div>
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
                                <img loading="lazy" decoding={"async"} alt={"roxanapopescu"} src={"/media/23cae14e055c55fbf35b.webp"} />
                              </p>

                              <ContentHeading as="p" data-heading-style="h6" icon={ContentLanguagesIcon}>
                                <span>
                                  {"TRAINER DE LIMBA ENGLEZĂ (vorbitor nativ)"}
                                </span>
                              </ContentHeading>
                              <ContentHeading as="h2" data-heading-style="h3" icon={ContentGraduationCapIcon}>
                                {"Formare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  <span>
                                    {"Absolvent al Facultății de Lingvistică, Co-major REES (Russian and East European Studies, Studii ale limbilor rusă și est-europene), Universitatea din Kansas, Statele Unite ale Americii, 2009-2011"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Programul de schimburi de studii dintre Universitatea de Kansas și Universitatea Al. I. Cuza, Facultatea de Litere, Iași, 2011-2012"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Certificat TOEFL de limba engleză, nivel C2, 2012"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Absolvent al Anului Pregătitor în cadrul Universității Al. I. Cuza, Iași cu nota 10 și cursul Traducere din româna în engleză cu nota 10, sub îndrumarea Prof. Macari"}
                                  </span>
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență"}
                                {" profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  <span>
                                    {"Instructor de limbă engleză în Cluj-Napoca, România la Centru Meditații Unirea, 2016 – 2018"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Instructor de limbă engleză la Școala Germană „Insam” și la Centrul Pedagogic Inovațional „Ion Groza”, Chișinău, Republica Moldova, 2014 – 2016"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Instructor de limbă engleză la F.E.G (Fundația Ecologică Green), 2013 – 2014"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Instructor de limbă engleză la Twinkle Star, Iași, 2013"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Voluntar în cadrul Grădiniței cu Program Prelungit Nr. 4, Iași, 2012"}
                                  </span>
                                </li>
                              </ul>
                              <ArticleIntroduction title={"Hunter Wilson"} label={"Profesorii Pro Erudio"} icon={ContentUsersRoundIcon}><p>
                                <span>
                                  {"Hunter Wilson are experiență de 6 ani în predarea limbii engleze la toate grupele de vârstă, începând cu preșcolari, inclusiv pregătire pentru examenele Cambridge (YLE, KET, PET), engleză generală pentru adulți și engleză medicală."}
                                </span>
                              </p></ArticleIntroduction>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Participare la cursuri de dezvoltare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Workshop TKT (Teaching Knowledge Test) organizat de British Council pentru predare de examen TKT în Iași, România. 2013"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBookOpenIcon}>
                                {"Alte activități"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  <span>
                                    {"Traducerea din română în engleză a cărții “O Inima de Broscuță” împreună cu Angheluța Florina – Adenium Publishing, 2012"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Certificat de excelență în limba ucraineană oferit de către Profesorul Iaroslava Țiovh (Yaroslava Tsiovkh), 2011"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Vorbitor de limbă română (nivel C1)"}
                                  </span>
                                </li>
                              </ul>
                              <p>
                                <em>
                                  {"“Am plecat din SUA pentru a studia într-o altă țară cu speranța de a iniția o experiență de învățare diferită de cea nativă.” Hunter Wilson"}
                                </em>
                              </p>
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
