import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { GraduationCap as ContentGraduationCapIcon, BriefcaseBusiness as ContentBriefcaseBusinessIcon, BookOpen as ContentBookOpenIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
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
          {"Elena Marin"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"58"}></div>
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
                                <img loading="lazy" decoding={"async"} src={"/media/cc03256c7fd128934087.webp"} alt={"Elena Marin"} srcSet={"/media/cc03256c7fd128934087.webp 226w, /media/0eecb6dded369584108c.webp 110w, /media/c4dac869b5270e9a5681.webp 38w, /media/41019de8edbf8f18ee2e.webp 56w, /media/0d824c40487e606a8f00.jpg 425w"} sizes={"180px"} />
                                <div>
                                  <h2>
                                    {"Elena Marin"}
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
                              <ContentHeading as="h2" icon={ContentGraduationCapIcon}>
                                <span>
                                  {"Formare profesională"}
                                </span>
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Licențiată"}
                                  {" în jurnalism și științele comunicării, Universitatea București, 2010"}
                                </li>
                                <li>
                                  {"Absolventă a Cursului de formator, GS Consulting, 2013"}
                                </li>
                                <li>
                                  {"Studii postuniversitare, Programul de Masterat “Administrarea afacerilor” cu predare bilingvă"}
                                  {" engleză-română, Academia de Studii Economice, Universitatea din București, 2014"}
                                </li>
                                <li>
                                  {"Certificare Teaching Knowledge Test (YLE), 1 aprilie 2019"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBriefcaseBusinessIcon}>
                                {"Experiență profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Profesor colaborator de limba engleză pentru clubul “Britteen”, Consiliul Britanic, București, 2012 – prezent"}
                                </li>
                                <li>
                                  {"Trainer și speaker, limba engleză"}
                                  {" și limba română, “Life After Work”, 2012 – prezent"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Participare la cursuri de dezvoltare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  <em>
                                    {"Preparing Students for PET"}
                                  </em>
                                  {", British Council, București, 22 februarie 2015;"}
                                </li>
                                <li>
                                  <em>
                                    {"Teaching English in the Age of Digital Culture"}
                                  </em>
                                  {", Express Publishing și Uniscan Group Educational, București, 28 mai 2016;"}
                                </li>
                                <li>
                                  <em>
                                    {"Fun and games and language learning"}
                                  </em>
                                  {", Active Learning Training Centre și Express Publishing"}
                                  {", Uniscan Group, București, octombrie 2016;"}
                                </li>
                                <li>
                                  {"Workshop "}
                                  <em>
                                    {"Keeping It Active, "}
                                  </em>
                                  {"Express Publishing, Uniscan Group Educational și EEC, București, 5 noiembrie 2017;"}
                                </li>
                                <li>
                                  {"Conferința Uniscan și EEC "}
                                  <em>
                                    {"Re-Imagining English Language Teaching: Involve, Evolve, Inspire"}
                                  </em>
                                  {", Sinaia, 2018;"}
                                </li>
                                <li>
                                  {"Preparing Students for FCE, British Council, București, ianuarie 2019;"}
                                </li>
                                <li>
                                  {"Preparing Students for YLE, British Council, București, 12 mai 2019."}
                                </li>
                                <li>
                                  {"“Preparing Students for YLE”, British Council, 2013"}
                                </li>
                                <li>
                                  {"“Preparing Students for KET”, British Council, 2013"}
                                </li>
                                <li>
                                  {"“Tehnici de învățare rapidă”, prin The Kingdom Education, cu suportul British Council, 2013"}
                                </li>
                                <li>
                                  {"“Child Protection Awareness”, British Council, 2014"}
                                </li>
                                <li>
                                  {"“Cum îi ajutăm pe copii să-și gestioneze emoțiile”, Parentship – Seminarii pentru părinți, 2014"}
                                </li>
                                <li>
                                  {"“Breaking the routine”,"}
                                  {" British Council, martie 2015"}
                                </li>
                                <li>
                                  {"The 2015 National Conference for English Language Teachers, Fischer International"}
                                </li>
                                <li>
                                  {"“Sooner Barbarity Than Boredom – How to convert chaos into creativity”, Thomas Jones, Qdays Educational, aprilie 2015"}
                                </li>
                                <li>
                                  {"TKT, European Examinations Centre, septembrie 2015"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentBookOpenIcon}>
                                {"Alte activități"}
                              </ContentHeading>
                              <ArticleIntroduction title={"Elena Marin"} label={"Profesorii Pro Erudio"} icon={ContentUsersRoundIcon}><p>
                                {"Coordonator tabere de limba engleză și aventură „English Explorer Camps”, din 2016"}
                              </p></ArticleIntroduction>
                              <p>
                                {"Coordonator grup tabăra educațională de limba engleză"}
                                {" în România Consiliul Britanic, zona Bran, vara 2014"}
                              </p>
                              <p>
                                {"Proiectarea activității în cadrul clubului Britteen pentru copii de 9–14 ani"}
                              </p>
                              <p>
                                {"Organizator evenimente în cadrul programului „Life After Work”"}
                              </p>
                              <p>
                                {"Organizator teambuilding pentru parteneri, atât în limba română, cât și în limba engleză (Vodafone, Erikson, Michelin, The Group, Strauss, Butan Gas etc.)"}
                              </p>
                              <p>
                                {"Participare la concursuri de publicitate, locul 2 la faza europeană cu proiectul de creștere a conștiinței despre poluarea mediului prin utilizarea autoturismelor convenționale, prin prezentarea beneficiilor autoturismelor hibride (“Eco-cars”)"}
                              </p>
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
