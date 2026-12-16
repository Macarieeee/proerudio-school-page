import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { GraduationCap as ContentGraduationCapIcon, BriefcaseBusiness as ContentBriefcaseBusinessIcon, UsersRound as ContentUsersRoundIcon, BookOpen as ContentBookOpenIcon } from 'lucide-react';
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
          {"Corina Guguluș"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"13115"}></div>
          <section>
            <div>
              <div>
                <div>
                  <p>
                    {""}
                    <br />
                  </p>
                  <div>
                    <br />
                    <div>
                      <div>
                        <div>
                          <br />
                          <div>
                            <div>
                              <section className={"team-profile-header"}>
                                <img loading="lazy" decoding={"async"} src={"/media/a239658766f2c1cb73aa.webp"} alt={"Corina Guguluș"} title={"corina-g"} srcSet={"/media/a239658766f2c1cb73aa.webp 913w, /media/6734c55dad9b88ad3eee.webp 247w, /media/4215b38f8bd0fbbe0d2a.webp 842w, /media/6a7f692e70b3e8f1686f.webp 768w, /media/9f59d74b5b935df6701c.webp 62w, /media/7a724e65f61d7c6d4ecb.webp 517w, /media/65b4104132ca1263bfde.webp 480w"} sizes={"180px"} />
                                <div>
                                  <h2>
                                    {"Corina Guguluș"}
                                  </h2>
                                  <p data-heading-style="h6">
                                    <span>
                                      {" PROFESOR DE LIMBA ENGLEZĂ"}
                                    </span>
                                  </p>
                                  <a href={"/echipa-pro-erudio/"}>
                                    {"← Înapoi la echipă"}
                                  </a>
                                </div>
                              </section>
                            </div>
                          </div>
                          <br />
                        </div>
                      </div>
                    </div>
                    <div>
                      <div>
                        <div>
                          <br />
                          <div></div>
                          <br />
                        </div>
                      </div>
                    </div>
                    <br />
                  </div>
                  <div>
                    <br />
                    <div>
                      <div>
                        <div>
                          <br />
                          <div>
                            <div>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Formare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Bursă de creație de la Consiliul Canadian al Artelor, 2024"}
                                </li>
                                <li>
                                  {"Licențiată în filologie, specializarea literatura engleză, Universitatea York, Toronto, 2011"}
                                </li>
                                <li>
                                  {"Studii postuniversitare, Programul de Masterat „Managementul Resurselor Umane”, Universitatea din București, 2006"}
                                </li>
                                <li>
                                  {"Bursă Erasmus, Universitatea Umea, Suedia, 2005"}
                                </li>
                                <li>
                                  {"Licențiată în sociologie, Universitatea București, 2004"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"După ce am predat inițial limba engleză și utilizarea calculatorului la grădiniță în timpul facultății și după 15 ani de experiență în mediul corporatist, atât în București, cât și în Toronto, în care am activat și ca trainer, fac trecerea în domeniul predării limbii engleze, punând în practică experiența acumulată în instruire și comunicare, revenind astfel la prima mea pasiune."}
                                </li>
                              </ul>
                              <ArticleIntroduction title={"Corina Guguluș"} label={"Profesorii Pro Erudio"} icon={ContentUsersRoundIcon}><p>
                                <strong>
                                  {"Participare la cursuri de dezvoltare profesională"}
                                </strong>
                              </p></ArticleIntroduction>
                              <ul>
                                <li>
                                  <em>
                                    {"The 19th Annual Fischer International Conference for English Language Teachers"}
                                  </em>
                                  {", 4-5 septembrie 2026"}
                                </li>
                                <li>
                                  <em>
                                    {"Little Hands, Big Writers"}
                                  </em>
                                  {", Jolly Star Learning Centre și Cărturești, mai 2026"}
                                </li>
                                <li>
                                  <em>
                                    {"National Geographic Learning Day"}
                                  </em>
                                  {", martie 2026"}
                                </li>
                                <li>
                                  <em>
                                    {"World Teachers’ Day 2025"}
                                  </em>
                                  {", British Council, octombrie 2025"}
                                </li>
                                <li>
                                  <em>
                                    {"The 18th Annual Fischer International Conference for English Language Teachers"}
                                  </em>
                                  {", 5-6 septembrie 2025"}
                                </li>
                                <li>
                                  <em>
                                    {"Teaching English: Motivating activities for primary"}
                                  </em>
                                  {", British Council, iunie 2025"}
                                </li>
                                <li>
                                  <em>
                                    {"Leadership Training"}
                                  </em>
                                  {", YMCA, Toronto, ON"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBookOpenIcon}>
                                {"Alte activități"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  <strong>
                                    {"Fundația Familia și Protecția Copilului, ONG"}
                                  </strong>
                                  {" – Am lucrat în cadrul programului „Prevenirea și controlul delincvenței juvenile și promovarea voluntariatului în comunitate” în școli și licee, unde am desfășurat activități de informare și implicare comunitară prin prezentări și prin construirea de relații cu poliția și liceele din București, utilizând tehnici precum brainstorming, joc de rol, simulări și discuții la masa rotundă.\n    "}
                                </li>
                                <li>
                                  {"Activitate de creație – Volum de versuri "}
                                  <em>
                                    {"Iluzii optice"}
                                  </em>
                                  {", publicat la Editura Timpul, 2016"}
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
                    <br />
                  </div>
                  <br />
                  {"\n“`"}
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
