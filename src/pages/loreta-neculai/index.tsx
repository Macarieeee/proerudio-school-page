import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import { ContentHeading } from '@/components/ContentPresentation';
import { UsersRound as ContentUsersRoundIcon, GraduationCap as ContentGraduationCapIcon, Theater as ContentTheaterIcon } from 'lucide-react';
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
          {"Loreta Neculai"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro"} aria-label={"Loreta Neculai"}>
        <img loading="lazy" src={"/media/6443ba0d2eddd355f407.webp"} alt={"Loreta Neculai"} decoding={"async"} />
        <h1>
          {"Loreta Neculai"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"93"}></div>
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
                              <figure>
                                <img loading="lazy" decoding={"async"} alt={"Loreta Neculai"} srcSet={"/media/fa5db6acaaff29927a04.webp 226w, /media/a15c4a642ffdee2f6e76.webp 110w, /media/db0c3a64b27dd7908857.webp 38w, /media/fe0ed08ec5581bebd806.webp 56w, /media/6443ba0d2eddd355f407.webp 425w"} sizes={"(max-width:767px) 226px, 226px"} src={"/media/fa5db6acaaff29927a04.webp"} className={"original-intro-image"} />
                              </figure>
                              <ContentHeading as="h2" icon={ContentUsersRoundIcon}>
                                {"Loreta Neculai"}
                              </ContentHeading>
                              <p className="font-semibold">{"Profesor de teatru"}</p>
                              <ContentHeading as="h3" icon={ContentGraduationCapIcon}>
                                {"Formare profesională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"2014 – Master în Psihologie, Specializarea – Consilierea și educația familiei"}
                                </li>
                                <li>
                                  {"2005 – Doctorat în Teatrologie, UNATC, București"}
                                </li>
                                <li>
                                  {"1996-2000 – Universitatea de Arte “G. Enescu”, Iași, Facultatea: Compoziție, Muzicologie și Teatru, Specializarea – actorie, profesor – D. Vitcu"}
                                </li>
                                <li>
                                  {"1990-1995 – școala de Arte Populare “V. Poleacov”, Chișinău"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
                                {"Experiență"}
                                {" artistică"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"2011 – prezent – trupa Passe-Partout Dan Puric și trupa “Zurli”, București"}
                                </li>
                                <li>
                                  {"2010 – actor trupa “Libelula”, București"}
                                </li>
                                <li>
                                  {"2006 – workshop de film cu Nikita Mihalkov"}
                                </li>
                                <li>
                                  {"2004 – 2005 – Profesoară de Arta Actorului, școlile Centerstage și Pygmalion, București"}
                                </li>
                                <li>
                                  {"2004 – curs de dicție și poezie, Ipotești, cu Iosif Hertea și Ion Caramitru"}
                                </li>
                                <li>
                                  {"2003 – 2009 – actriță"}
                                  {" la Teatrul Municipal „Gh. Pastia”, Focșani"}
                                </li>
                                <li>
                                  {"2002 – workshop de dans și improvizație cu Gigi Căciuleanu"}
                                </li>
                                <li>
                                  {"2001 – Fundația Ghelu Destelnicu, Bacău"}
                                </li>
                                <li>
                                  {"2000 – actriță"}
                                  {" la Teatrul “Urmuz”, Tulcea"}
                                </li>
                                <li>
                                  {"1999 – Cursuri de vară"}
                                  {"– canto și actorie, Belgrad, Iugoslavia"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
                                {"Participare la festivaluri"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"2011- STD RF, Moscova"}
                                </li>
                                <li>
                                  {"2002 – Bari, Italia; Chișinău, Republica Moldova, “Bucur-Esti-Vest”, România"}
                                </li>
                                <li>
                                  {"1999 – “Gala tânărului actor”, București, “Eurodans”, “Cătălina”, “Performance” – Iași, “Non Profesional”, “Vrsac” – Iugoslavia"}
                                </li>
                                <li>
                                  {"1995 – “Eminesciana” – Chișinău – loc I, “E.Ionesco”, laureată"}
                                </li>
                                <li>
                                  {"1993 – “Top – adolescenta” – Iași – loc I"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentTheaterIcon}>
                                {"Repertoriu: Teatru, Film și Radio"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"Ofelia în “Hamlet”, Shakespeare"}
                                </li>
                                <li>
                                  {"Sonia în “Unchiul Vanea”, Cehov"}
                                </li>
                                <li>
                                  {"Vera în “Cei din urmă”, Gorki"}
                                </li>
                                <li>
                                  {"Spiridon și Zita, “O noapte furtunoasă”"}
                                </li>
                                <li>
                                  {"Vica – “Chitimia”, Băieșu"}
                                </li>
                                <li>
                                  {"Alice – “Henric II”, Shakespeare"}
                                </li>
                                <li>
                                  {"Ioana D’Arc – “Henric IV” – Shakespeare"}
                                </li>
                                <li>
                                  {"Lucietta – “Bădăranii” – Goldoni"}
                                </li>
                                <li>
                                  {"Efimița – “Conul Leonida față"}
                                  {" cu reacțiunea”"}
                                </li>
                                <li>
                                  {"Colombina – Commedia dell’arte"}
                                </li>
                                <li>
                                  {"Didina – “D’ale carnavalului” – I.L. Caragiale"}
                                </li>
                                <li>
                                  {"Marghiolița în “Piatra din casă” de V. Alecsandri"}
                                </li>
                                <li>
                                  {"Servitoarea – “Trei farse” – Cehov – regia Ion Dore"}
                                </li>
                                <li>
                                  {"Soția lui Păcală, cumnata lui Dănila Prepeleac în “Povești pentru pitici”"}
                                </li>
                                <li>
                                  {"actriță în piese pentru copii în diverse companii particulare, București"}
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
