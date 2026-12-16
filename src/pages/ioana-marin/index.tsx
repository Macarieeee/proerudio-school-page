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
        {" "}<p className={"mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
          <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-book-open h-4 w-4"}>
            <path d={"M12 7v14"}></path>
            <path d={"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"}></path>
          </svg>
          {"Pro Erudio · School of English"}
        </p>
        <h1 className={"max-w-5xl text-4xl font-bold leading-tight md:text-6xl"}>
          {"Ioana Marin"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"10712"}></div>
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
                                <img loading="lazy" decoding={"async"} src={"/media/4f0a03c7896712831950.jpg"} alt={"Ioana Marin"} srcSet={"/media/4f0a03c7896712831950.jpg 425w, /media/672eb6a92df3cba865f1.jpg 226w, /media/d9d28c527f9419bdd92e.webp 110w, /media/d65f6508021f36a579b5.webp 38w, /media/75288f68c6659a0c9187.webp 56w"} sizes={"180px"} />
                                <div>
                                  <h2>
                                    {"Ioana Marin"}
                                  </h2>
                                  <p data-heading-style="h6">
                                    <span>
                                      {"TRAINER LIMBA ENGLEZĂ"}
                                    </span>
                                  </p>
                                  <a href={"/echipa-pro-erudio/"}>
                                    {"← Înapoi la echipă"}
                                  </a>
                                </div>
                              </section>
                              <p></p>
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
                                    {"A absolvit Liceul Teoretic Callatis, intensiv engleză, 2006 "}
                                  </span>
                                  <br />
                                  <span>
                                    {"A urmat cursurile Facultății de Arhitectură și Urbanism “Ion Mincu”, secția design de produs, 2007-2010 "}
                                  </span>
                                  <br />
                                  <span>
                                    {"Certificat Cambridge Advanced English, nivel C1 limba engleză, 2018"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Certificare Teaching Knowledge Test (YLE), 1 aprilie 2019"}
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
                                    {"Conferința National Geographic Learning Day – "}
                                    {"“Metode moderne și perspective globale în predarea limbii engleze”, martie 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Preparing Students for YLE, British Council, București, 12 mai 2019"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Trainer și speaker limba engleză și română, “Life After Work”, 2015-2017"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Însoțitor tabere de limba engleză British Camps, 2017"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Colaborator petrecere de Crăciun “Atelierul lui Moș Crăciun”, 2017"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Coordonator de curs și formator, Pui de Om, 2017 – prezent"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"Coordonator atelier de creație “Căsuța lui Urechilă”, 2018"}
                                  </span>
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Participare la cursuri de dezvoltare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  <span>
                                    {"“Early childhood education”, organizat de Open to Study, Gowire Victoria, 2017"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"“Keeping it active”, organizat de Active Learning Center, 2017"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"“Structuring for Success at Primary Level”, organizat de Active Learning Center, 2017"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"“Re-imagining English Language Teaching: Involve, Evolve, Inspire”, Conferința Unioscan 2018"}
                                  </span>
                                </li>
                                <li>
                                  <span>
                                    {"The 11th Fischer International Conference for ELT, 2018"}
                                  </span>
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
