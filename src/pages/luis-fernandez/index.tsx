import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon, GraduationCap as ContentGraduationCapIcon, BriefcaseBusiness as ContentBriefcaseBusinessIcon } from 'lucide-react';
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
          {"Luis Fernandez"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Luis Fernandez"}>
        <h1>
          {"Luis Fernandez"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"88"}></div>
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
                                <img loading="lazy" decoding={"async"} alt={"Luis Fernandez"} srcSet={"/media/0014cb41f3d9f45590fd.webp 226w, /media/bccb3b1d3318163d75e2.webp 110w, /media/68b88b866b4f525066ea.webp 38w, /media/97b95e93a9e7c3ecabe3.webp 56w, /media/110817bd4b327b4bb7c3.webp 425w"} sizes={"(max-width:767px) 226px, 226px"} src={"/media/0014cb41f3d9f45590fd.webp"} />
                                {"Luis Fernandez"}
                              </h2>
                              <ContentHeading as="p" data-heading-style="h6" icon={ContentLanguagesIcon}>
                                <span>
                                  {"PROFESOR LIMBA SPANIOLĂ"}
                                </span>
                              </ContentHeading>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Formare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Facultatea de filosofie și litere, Universitatea Alcala de Henares, Madrid, 1995"}
                                </li>
                                <li>
                                  {"Master cu specializarea „Profesor de limba spaniolă"}
                                  {" pentru străini”, Universidad Nacional De Educacion a Distancia, Madrid, 2011"}
                                </li>
                                <li>
                                  {"Doctorat (în curs), Facultatea de Științe Politice și Sociologie, Computense Madrid"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență"}
                                {" profesională"}
                                {" în Spania"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Profesor de istorie și limba spaniolă, Școala Populară “San Agustin” 1994-2003"}
                                </li>
                                <li>
                                  {"Profesor de spaniolă colaborator cu Institutul Cervantes în diferite filiale din Spania 2005-2008"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență"}
                                {" profesională"}
                                {" în România"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Colaborator Trustul de presă Maxim, 2009-prezent"}
                                </li>
                                <li>
                                  {"Profesor de limba spaniolă, Dancufer SRL (Hola Spaniola), 2010 – prezent"}
                                </li>
                                <li>
                                  {"Administrator al blogului de promovare a limbii spaniole Hola Spaniola (www.holaspaniola.blogspot.com)"}
                                </li>
                                <li>
                                  {"Centrul de meditații UNIREA, 2010-prezent"}
                                </li>
                                <li>
                                  {"Trainer de limba spaniolă, Centrul de meditații IBSEN, 2011-prezent"}
                                </li>
                                <li>
                                  {"Trainer de limba spaniolă, Centrul de limbi moderne și training EuCom, 2011-prezent"}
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
