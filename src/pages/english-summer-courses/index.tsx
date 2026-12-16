import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from '@/assets/optimized/289a99662ee079-640w.webp';
import heroImage1280w from '@/assets/optimized/289a99662ee079-1280w.webp';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { MapPin as ContentMapPinIcon, Sun as ContentSunIcon, Info as ContentInfoIcon, CalendarDays as ContentCalendarDaysIcon, Wallet as ContentWalletIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
import CourseComparison from '@/components/CourseComparison';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/optimized/289a99662ee079-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';
import image0 from "@/assets/about-classroom.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" srcSet={`${heroImage640w} 640w, ${heroImage1280w} 1280w, ${heroImage} 1920w`} sizes="100vw" src={heroImage} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          <strong>English Summer Courses</strong>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-background/90 md:text-xl">
          Cursuri de vară de limba engleză pentru copii de 5–13 ani.
          <br />
          Disponibil la sediu și online.
        </p>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"English Summer Courses"}>
        <h1>
          <strong>English Summer Courses</strong>
        </h1>
        <p>
          Cursuri de vară de limba engleză pentru copii de 5–13 ani.
          <br />
          Disponibil la sediu și online.
        </p>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"10542"}></div>
          <section>
            <div>
              <div>
                <div>
                  <div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <figure className={"original-intro-image"}>
                              <div>

                              </div>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="h2" className="content-section-heading-standard" icon={ContentMapPinIcon}>
                                <span>
                                  {"Disponibil "}
                                </span>
                                {"la sediu și"}
                                <span>
                                  {" online!"}
                                </span>
                              </ContentHeading>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"false"} data-share={"false"}></div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <ArticleIntroduction title={"English Summer Courses"} label={"Experiențe de vacanță"} icon={ContentSunIcon}><p>
                                <span>
                                  {"Doriți să vă înscrieți copilul la un curs de engleză în anul școlar următor?"}
                                </span>
                              </p></ArticleIntroduction>
                              <p>
                                <span>
                                  {"Copilul dumneavoastră a început deja cursuri de engleză și doriți să continue să exerseze pe timpul verii?"}
                                </span>
                              </p>
                              <p>
                                <span>
                                  {"Rămâneți în București în vacanța de vară și doriți o activitate educativă pentru copilul dumneavoastră?"}
                                </span>
                              </p>
                              <p>
                                <span>
                                  <strong>
                                    {"Noi avem cursul pe care-l căutați!"}
                                  </strong>
                                </span>
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="h2" icon={ContentSunIcon}>
                                <span>
                                  {"English Summer Courses"}
                                </span>
                              </ContentHeading>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                {"Curs de vară pentru copii (engleză generală)"}
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <p>
                                <span>
                                  {"Vara aceasta vă propunem un curs de vară ce se desfășoară pe aproape tot parcursul verii (28 iunie – 6 august) și este gândit după formatul cursurilor din timpul anului școlar, adică două ședințe pe săptămână, cu durate diferite, în funcție de vârstele copiilor și nivelul lor de cunoaștere a limbii engleze (vedeți detaliile organizatorice)."}
                                </span>
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <p>
                                        <span>
                                          {"Tematicile abordate vor fi lejere și jucăușe: de la animale, la rutina zilnică, de la starea vremii la activități de timp liber, de la camerele casei la descrieri de persoane."}
                                        </span>
                                      </p>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <p>
                                        <span>
                                          {"Obiectivul principal este de a exersa engleza la nivel conversațional și de a îmbunătăți vocabularul tematic, dar nu vom neglija nici prezentarea noțiunilor principale de gramatică și nici exersarea abilităților de citit și redactare simplă (desigur pentru grupele de vârstă care permit aceste tipuri de activități)."}
                                        </span>
                                      </p>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <p>
                                        <span>
                                          {"Jocurile vor avea un rol important în desfășurarea cursurilor pentru a încuraja copiii să privească învățarea limbii engleze ca pe o activitate plăcută, de vară, nu ca pe o activitate impusă de părinți, știut fiind că motivația internă este mobilul cel mai valoros în învățare."}
                                        </span>
                                      </p>
                                    </div>
                                  </div>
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
                                      <p>
                                        <span>
                                          {"Grupele se vor forma în urma înscrierilor, ținând cont de nivelul de limba engleză al fiecărui copil, dar și de vârsta acestora. Înscrierile se fac pentru întreaga perioadă, însă se acceptă o învoire pe modul. Prețul modulului a fost calculat fără această ședință, dar ne dorim copiii să participe la toate ședințele, în măsura în care acest lucru este posibil."}
                                        </span>
                                      </p>
                                      <p>
                                        <strong>
                                          {"Vă mulțumim pentru sprijin!"}
                                        </strong>
                                      </p>
                                    </div>
                                  </div>
                                  <div>
                                    <div>
                                      <ContentHeading as="h3" icon={ContentInfoIcon}>
                                        {"Detalii organizatorice:"}
                                      </ContentHeading>
                                    </div>
                                  </div>
                                  <div>
                                    <span>
                                      <span></span>
                                    </span>
                                    <span>
                                      <span></span>
                                    </span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div>
                                <div>
                                  <CourseComparison labels={["5-7 ani","8-10 ani","11-13 ani"]}
  image={getContentPageImage("/english-summer-courses/")}
  offers={[
    { name: "English Summer Courses - varianta 1", category: "CURS DE VARĂ DE LIMBA ENGLEZĂ", price: {"amount":"640","currency":"Lei","unit":"12 ședințe/18 ore"},
      facts: [
        { key: "durata unui curs", label: <>
                                              {"Durata unui curs:"}
                                            </>, value: <>{" 90 de minute"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </> },
        { key: "frecventa", label: <>
                                              {"Frecvență: "}
                                            </>, value: <>{" 2 ședințe pe săptămână"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"}></rect>
                                                <path d={"M7 3v4m10-4v4M3 11h18"}></path>
                                              </svg>
                                            </> },
        { key: "nivel engleza", label: <>
                                              {"Nivel engleză: "}
                                            </>, value: <>{"începător"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </> },
        { key: "perioada orientativa", label: <>
                                              {"Perioadă orientativă: "}
                                            </>, value: <>{"22 iunie – 31 iulie"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </> },
        { key: "varsta recomandata", label: <>
                                              {"Vârsta recomandată: "}
                                            </>, value: <>{" 5 - 7 ani"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </> }
      ], action: <>
                                      <a href="/inscriere-cursuri-pentru-copii-si-adolescenti/?course=english-summer-courses#vara" title={"Înscrie-te la acest curs"} className={"course-enroll-button"}>
                                        <span>
                                          {"Înscrie-te la acest curs"}
                                        </span>
                                      </a>
                                    </> },
    { name: "English Summer Courses - varianta 2", category: "CURS DE VARĂ DE LIMBA ENGLEZĂ", price: {"amount":"840","currency":"Lei","unit":"12 ședințe/24 ore"},
      facts: [
        { key: "durata unui curs", label: <>
                                              {"Durata unui curs:"}
                                            </>, value: <>{" 2 ore"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </> },
        { key: "frecventa", label: <>
                                              {"Frecvență: "}
                                            </>, value: <>{" 2 ședințe pe săptămână"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"}></rect>
                                                <path d={"M7 3v4m10-4v4M3 11h18"}></path>
                                              </svg>
                                            </> },
        { key: "nivel engleza", label: <>
                                              {"Nivel engleză: "}
                                            </>, value: <>{"începător A1"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </> },
        { key: "perioada orientativa", label: <>
                                              {"Perioadă orientativă: "}
                                            </>, value: <>{"22 iunie – 31 iulie"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </> },
        { key: "varsta recomandata", label: <>
                                              {"Vârsta recomandată: "}
                                            </>, value: <>{" 8 - 10 ani"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </> }
      ], action: <>
                                      <a href="/inscriere-cursuri-pentru-copii-si-adolescenti/?course=english-summer-courses#vara" title={"Înscrie-te la acest curs"} className={"course-enroll-button"}>
                                        <span>
                                          {"Înscrie-te la acest curs"}
                                        </span>
                                      </a>
                                    </> },
    { name: "English Summer Courses - varianta 3", category: "CURS DE VARĂ DE LIMBA ENGLEZĂ", price: {"amount":"880","currency":"Lei","unit":"12 ședințe/24 ore"},
      facts: [
        { key: "durata unui curs", label: <>
                                              {"Durata unui curs:"}
                                            </>, value: <>{" 2 ore"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </> },
        { key: "frecventa", label: <>
                                              {"Frecvență: "}
                                            </>, value: <>{" 2 ședințe pe săptămână"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"}></rect>
                                                <path d={"M7 3v4m10-4v4M3 11h18"}></path>
                                              </svg>
                                            </> },
        { key: "nivel engleza", label: <>
                                              {"Nivel engleză: "}
                                            </>, value: <>{"începător sau A1+"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </> },
        { key: "perioada orientativa", label: <>
                                              {"Perioadă orientativă: "}
                                            </>, value: <>{"22 iunie – 31 iulie"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </> },
        { key: "varsta recomandata", label: <>
                                              {"Vârsta recomandată: "}
                                            </>, value: <>{" 11 - 13 ani"}</>, icon: <>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </> }
      ], action: <>
                                      <a href="/inscriere-cursuri-pentru-copii-si-adolescenti/?course=english-summer-courses#vara" title={"Înscrie-te la acest curs"} className={"course-enroll-button"}>
                                        <span>
                                          {"Înscrie-te la acest curs"}
                                        </span>
                                      </a>
                                    </>, notes: <><p><strong>
                                              {"*În funcție de decizia grupei, putem face 2 sau 3 ședințe pe săptămână. Plata modulului se poate face integral la primul curs sau în două rate: una la înscriere și a doua la jumătatea cursului."}
                                            </strong></p>

                                    </> }
  ]}
/>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div>
                                <div>

                                </div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>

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
                                      <ContentHeading as="h4" icon={ContentCalendarDaysIcon}>
                                        <span>
                                          {"*Orarul exact se va stabili în urma formării grupelor."}
                                        </span>
                                      </ContentHeading>
                                      <ContentHeading as="h4" icon={ContentWalletIcon}>
                                        <span>
                                          {"*În funcție de decizia grupei, putem face 2 sau 3 ședințe pe săptămână. Plata modulului se poate face integral la primul curs sau în două rate: una la înscriere și a doua la jumătatea cursului."}
                                        </span>
                                        <br />
                                        <span>
                                          {"Notă! Nu garantăm că același profesor va ține cursul în toate cele 6 săptămâni."}
                                          <br />
                                          {"\nVă mulțumim pentru înțelegere!"}
                                        </span>
                                      </ContentHeading>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"true"} data-share={"false"}>
                                        <div>
                                          <div className={"course-share"}>
                                            <span>
                                              {"Distribuie"}
                                            </span>
                                            <br />
                                            <ul className={"course-share-links"}>
                                              <li>
                                                <a data-site={"facebook"} href={"https://www.facebook.com/sharer.php?t=English Summer Courses&u=https://www.proerudio.ro/english-summer-courses/"} target={"_blank"} rel={"noopener noreferrer"}>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"#fff"} preserveAspectRatio={"xMidYMid meet"} viewBox={"0 0 40 40"}>
                                                      <g>
                                                        <path d={"m21.7 16.7h5v5h-5v11.6h-5v-11.6h-5v-5h5v-2.1c0-2 0.6-4.5 1.8-5.9 1.3-1.3 2.8-2 4.7-2h3.5v5h-3.5c-0.9 0-1.5 0.6-1.5 1.5v3.5z"}></path>
                                                      </g>
                                                    </svg>
                                                  </span>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} viewBox={"0 0 16 28"}>
                                                      <path fill={"#3B5998"} d={"M10.7,10.7 L15.7,10.7 L15.7,15.7 L10.7,15.7 L10.7,27.3 L5.7,27.3 L5.7,15.7 L0.7,15.7 L0.7,10.7 L5.7,10.7 L5.7,8.6 C5.7,6.6 6.3,4.1 7.5,2.7 C8.8,1.4 10.3,0.7 12.2,0.7 L15.7,0.7 L15.7,5.7 L12.2,5.7 C11.3,5.7 10.7,6.3 10.7,7.2 L10.7,10.7 Z"}></path>
                                                    </svg>
                                                  </span>
                                                  <div title={"Facebook"}>
                                                    {"Facebook"}
                                                  </div>
                                                </a>
                                              </li>
                                              <li>
                                                <a data-site={"pinterest"} href={"https://pinterest.com/pin/create/button/?description=English Summer Courses&media=&url=https://www.proerudio.ro/english-summer-courses/"} target={"_blank"} rel={"noopener noreferrer"}>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"#fff"} preserveAspectRatio={"xMidYMid meet"} viewBox={"0 0 40 40"}>
                                                      <g>
                                                        <path d={"m37.3 20q0 4.7-2.3 8.6t-6.3 6.2-8.6 2.3q-2.4 0-4.8-0.7 1.3-2 1.7-3.6 0.2-0.8 1.2-4.7 0.5 0.8 1.7 1.5t2.5 0.6q2.7 0 4.8-1.5t3.3-4.2 1.2-6.1q0-2.5-1.4-4.7t-3.8-3.7-5.7-1.4q-2.4 0-4.4 0.7t-3.4 1.7-2.5 2.4-1.5 2.9-0.4 3q0 2.4 0.8 4.1t2.7 2.5q0.6 0.3 0.8-0.5 0.1-0.1 0.2-0.6t0.2-0.7q0.1-0.5-0.3-1-1.1-1.3-1.1-3.3 0-3.4 2.3-5.8t6.1-2.5q3.4 0 5.3 1.9t1.9 4.7q0 3.8-1.6 6.5t-3.9 2.6q-1.3 0-2.2-0.9t-0.5-2.4q0.2-0.8 0.6-2.1t0.7-2.3 0.2-1.6q0-1.2-0.6-1.9t-1.7-0.7q-1.4 0-2.3 1.2t-1 3.2q0 1.6 0.6 2.7l-2.2 9.4q-0.4 1.5-0.3 3.9-4.6-2-7.5-6.3t-2.8-9.4q0-4.7 2.3-8.6t6.2-6.2 8.6-2.3 8.6 2.3 6.3 6.2 2.3 8.6z"}></path>
                                                      </g>
                                                    </svg>
                                                  </span>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} viewBox={"0 0 35 36"}>
                                                      <path fill={"#CB2027"} d={"M35.3,18 C35.3,21.1333333 34.5333333,24 33,26.6 C31.4666667,29.2 29.3666667,31.2666667 26.7,32.8 C24.0333333,34.3333333 21.1666667,35.1 18.1,35.1 C16.5,35.1 14.9,34.8666667 13.3,34.4 C14.1666667,33.0666667 14.7333333,31.8666667 15,30.8 C15.1333333,30.2666667 15.5333333,28.7 16.2,26.1 C16.5333333,26.6333333 17.1,27.1333333 17.9,27.6 C18.7,28.0666667 19.5333333,28.2666667 20.4,28.2 C22.2,28.2 23.8,27.7 25.2,26.7 C26.6,25.7 27.7,24.3 28.5,22.5 C29.3,20.7 29.7,18.6666667 29.7,16.4 C29.7,14.7333333 29.2333333,13.1666667 28.3,11.7 C27.3666667,10.2333333 26.1,9 24.5,8 C22.9,7 21,6.53333333 18.8,6.6 C17.2,6.6 15.7333333,6.83333333 14.4,7.3 C13.0666667,7.76666667 11.9333333,8.33333333 11,9 C10.0666667,9.66666667 9.23333333,10.4666667 8.5,11.4 C7.76666667,12.3333333 7.26666667,13.3 7,14.3 C6.73333333,15.3 6.6,16.3 6.6,17.3 C6.6,18.9 6.86666667,20.2666667 7.4,21.4 C7.93333333,22.5333333 8.83333333,23.3666667 10.1,23.9 C10.5,24.1 10.7666667,23.9333333 10.9,23.4 C10.9666667,23.3333333 11.0333333,23.1333333 11.1,22.8 C11.1666667,22.4666667 11.2333333,22.2333333 11.3,22.1 C11.3666667,21.7666667 11.2666667,21.4333333 11,21.1 C10.2666667,20.2333333 9.9,19.1333333 9.9,17.8 C9.9,15.5333333 10.6666667,13.6 12.2,12 C13.7333333,10.4 15.7666667,9.56666667 18.3,9.5 C20.5666667,9.5 22.3333333,10.1333333 23.6,11.4 C24.8666667,12.6666667 25.5,14.2333333 25.5,16.1 C25.5,18.6333333 24.9666667,20.8 23.9,22.6 C22.8333333,24.4 21.5333333,25.2666667 20,25.2 C19.1333333,25.2 18.4,24.9 17.8,24.3 C17.2,23.7 17.0333333,22.9 17.3,21.9 C17.4333333,21.3666667 17.6333333,20.6666667 17.9,19.8 C18.1666667,18.9333333 18.4,18.1666667 18.6,17.5 C18.8,16.8333333 18.8666667,16.3 18.8,15.9 C18.8,15.1 18.6,14.4666667 18.2,14 C17.8,13.5333333 17.2333333,13.3 16.5,13.3 C15.5666667,13.3 14.8,13.7 14.2,14.5 C13.6,15.3 13.2666667,16.3666667 13.2,17.7 C13.2,18.7666667 13.4,19.6666667 13.8,20.4 L11.6,29.8 C11.3333333,30.8 11.2333333,32.1 11.3,33.7 C8.23333333,32.3666667 5.73333333,30.2666667 3.8,27.4 C1.86666667,24.5333333 0.933333333,21.4 1,18 C1,14.8666667 1.76666667,12 3.3,9.4 C4.83333333,6.8 6.9,4.73333333 9.5,3.2 C12.1,1.66666667 14.9666667,0.9 18.1,0.9 C21.2333333,0.9 24.1,1.66666667 26.7,3.2 C29.3,4.73333333 31.4,6.8 33,9.4 C34.6,12 35.3666667,14.8666667 35.3,18 Z"} transform={"translate(-1)"}></path>
                                                    </svg>
                                                  </span>
                                                  <div title={"Pinterest"}>
                                                    {"Pinterest"}
                                                  </div>
                                                </a>
                                              </li>
                                              <li>
                                                <a data-site={"twitter"} href={"https://twitter.com/intent/tweet?text=English Summer Courses&url=https://www.proerudio.ro/english-summer-courses/&via="} target={"_blank"} rel={"noopener noreferrer"}>
                                                  <span>
                                                    <svg viewBox={"0 0 25 25"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}>
                                                      <path d={"M14.4821 11.6218L21.0389 4H19.4852L13.7919 10.6179L9.24467 4H4L10.8763 14.0074L4 22H5.55385L11.5661 15.0113L16.3683 22H21.613L14.4821 11.6218ZM6.11371 5.16972H8.50031L19.4859 20.8835H17.0993L6.11371 5.16972Z"} fill={"white"}></path>
                                                    </svg>
                                                  </span>
                                                  <span>
                                                    <svg viewBox={"0 0 25 25"} fill={"none"} xmlns={"http://www.w3.org/2000/svg"}>
                                                      <path d={"M14.4821 11.6218L21.0389 4H19.4852L13.7919 10.6179L9.24467 4H4L10.8763 14.0074L4 22H5.55385L11.5661 15.0113L16.3683 22H21.613L14.4821 11.6218ZM6.11371 5.16972H8.50031L19.4859 20.8835H17.0993L6.11371 5.16972Z"} fill={"#000000"}></path>
                                                    </svg>
                                                  </span>
                                                  <div title={"Twitter"}>
                                                    {"Twitter"}
                                                  </div>
                                                </a>
                                              </li>
                                              <li>
                                                <a data-site={"linkedin"} href={"https://www.linkedin.com/shareArticle?title=English Summer Courses&url=https://www.proerudio.ro/english-summer-courses/"} target={"_blank"} rel={"noopener noreferrer"}>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} fill={"#fff"} preserveAspectRatio={"xMidYMid meet"} viewBox={"0 0 40 40"}>
                                                      <g>
                                                        <path d={"m13.3 31.7h-5v-16.7h5v16.7z m18.4 0h-5v-8.9c0-2.4-0.9-3.5-2.5-3.5-1.3 0-2.1 0.6-2.5 1.9v10.5h-5s0-15 0-16.7h3.9l0.3 3.3h0.1c1-1.6 2.7-2.8 4.9-2.8 1.7 0 3.1 0.5 4.2 1.7 1 1.2 1.6 2.8 1.6 5.1v9.4z m-18.3-20.9c0 1.4-1.1 2.5-2.6 2.5s-2.5-1.1-2.5-2.5 1.1-2.5 2.5-2.5 2.6 1.2 2.6 2.5z"}></path>
                                                      </g>
                                                    </svg>
                                                  </span>
                                                  <span>
                                                    <svg xmlns={"http://www.w3.org/2000/svg"} xmlnsXlink={"http://www.w3.org/1999/xlink"} viewBox={"0 0 50 50"} version={"1.1"}>
                                                      <g id={"surface97807"}>
                                                        <path d={"M 8 3.007812 C 4.53125 3.007812 2.007812 5.089844 2.007812 7.949219 C 2.007812 10.820312 4.589844 12.988281 8 12.988281 C 11.46875 12.988281 13.988281 10.871094 13.988281 7.890625 C 13.832031 5.019531 11.359375 3.007812 8 3.007812 Z M 3 15 C 2.449219 15 2 15.449219 2 16 L 2 45 C 2 45.550781 2.449219 46 3 46 L 13 46 C 13.550781 46 14 45.550781 14 45 L 14 16 C 14 15.449219 13.550781 15 13 15 Z M 18 15 C 17.449219 15 17 15.449219 17 16 L 17 45 C 17 45.550781 17.449219 46 18 46 L 27 46 C 27.550781 46 28 45.550781 28 45 L 28 29.5 C 28 27.128906 29.820312 25.199219 32.140625 25.019531 C 32.261719 25 32.378906 25 32.5 25 C 32.621094 25 32.738281 25 32.859375 25.019531 C 35.179688 25.199219 37 27.128906 37 29.5 L 37 45 C 37 45.550781 37.449219 46 38 46 L 47 46 C 47.550781 46 48 45.550781 48 45 L 48 28 C 48 21.53125 44.527344 15 36.789062 15 C 33.269531 15 30.609375 16.359375 29 17.488281 L 29 16 C 29 15.449219 28.550781 15 28 15 Z M 18 15 "}></path>
                                                      </g>
                                                    </svg>
                                                  </span>
                                                  <div title={"LinkedIn"}>
                                                    {"LinkedIn"}
                                                  </div>
                                                </a>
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
                            <div>
                              <div>
                                <div></div>
                              </div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
                                        {"Alte cursuri de vară pentru copii:"}
                                      </ContentHeading>
                                    </div>
                                  </div>
                                  <div>
                                    <span>
                                      <span></span>
                                    </span>
                                    <span>
                                      <span></span>
                                    </span>
                                  </div>
                                  <div>
                                    <div className={"related-content-grid"} id={"card-grid-0"}>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/puppet-theatre-copii-4-6-ani/"} className={"related-content-card"}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/puppet-theatre-copii-4-6-ani/")} />
                                          <h3>
                                            <strong>{"Puppet Theatre"}</strong>{" – Copii 6 - 8 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Copiii inventează dialoguri și interpretează roluri cu marionete, exersând limba engleză prin povești și joc."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/"} className={"related-content-card"}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/")} />
                                          <h3>
                                            <strong>{"Storytime!"}</strong>{" – Copii 4 - 7 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"La Storytime!, copiii de 4–7 ani descoperă engleza prin povești, dialoguri, cântece și jocuri de rol."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-8-11-ani/"} className={"related-content-card"}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-8-11-ani/")} />
                                          <h3>
                                            <strong>{"Storytime!"}</strong>{" – Copii 8 - 11 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Copiii de 8–11 ani citesc și ascultă povești, interpretează roluri și exersează comunicarea în engleză."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/"} className={"related-content-card"}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/be-dramatic-copii-9-12-ani/")} />
                                          <h3>
                                            <strong>{"Be DRAMAtic!"}</strong>{" – Copii 9 - 12 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"La Be DRAMAtic!, copiii adaptează texte pentru scenă, improvizează și exersează pronunția și intonația în engleză."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/"} className={"related-content-card"}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-through-songs-copii-9-12-ani/")} />
                                          <h3>
                                            <strong>{"English through Songs"}</strong>{" Copii 9 - 12 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"La English through Songs, copiii folosesc cântecele pentru a exersa vocabularul, pronunția și înțelegerea limbii engleze."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-over-a-glass-of-lemonade-copii-13-18-ani/"} className={"related-content-card"}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-over-a-glass-of-lemonade-copii-13-18-ani/")} />
                                          <h3>
                                            <strong>{"Find Your Voice"}</strong>{" – Copii 13 - 18 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Curs de vară în care adolescenții exersează comunicarea spontană, argumentarea și susținerea ideilor în limba engleză."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/cinematics-copii-13-18-ani/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/cinematics-copii-13-18-ani/")} />
                                          <h3>
                                            <strong>{"Cinematics"}</strong>{" – Copii 13 - 18 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Explorează lumea filmului în limba engleză la cursul Cinematics: istoria cinematografiei, genuri de film și discuții despre adaptări."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-germana/deutsch-durch-geschichten-1-copii-8-11-ani/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-germana/deutsch-durch-geschichten-1-copii-8-11-ani/")} />
                                          <h3>
                                            <strong>{"Deutsch durch Geschichten"}</strong>{" – Copii 6 - 9 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Curs de vară de limba germană prin povești, cântece, jocuri și interpretare pe roluri, pentru înțelegerea textelor și exersarea vocabularului."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-germana/deutsch-durch-geschichten-2-copii-8-11-ani/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-germana/deutsch-durch-geschichten-2-copii-8-11-ani/")} />
                                          <h3>
                                            <strong>{"Deutsch durch Geschichten"}</strong>{" – Copii 9 - 11 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Curs de vară pentru copii care au deja cunoștințe de germană și vor să își dezvolte vocabularul și înțelegerea prin povești."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-germana/sprechen-sie-deutsch-copii-5-8-ani/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-germana/sprechen-sie-deutsch-copii-5-8-ani/")} />
                                          <h3>
                                            <strong>{"Sprechen Sie Deutsch?"}</strong>{" – Copii 5 - 8 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Copiii descoperă limba germană prin cântece, jocuri, desen și alte activități adaptate celor aflați la început."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-germana/sprechen-sie-deutsch-copii-9-13-ani/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-germana/sprechen-sie-deutsch-copii-9-13-ani/")} />
                                          <h3>
                                            <strong>{"Sprechen und Schreiben Sie Deutsch?"}</strong>{" – Copii 9 - 13 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Exersează expresii de zi cu zi, vorbirea și scrierea în limba germană în cadrul unui curs intensiv de vară."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-romana-si-engleza/the-earth-is-alive-copii-6-10-ani/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-romana-si-engleza/the-earth-is-alive-copii-6-10-ani/")} />
                                          <h3>
                                            <strong>{"The Earth Is Alive"}</strong>{" – Copii 6 - 10 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Explorează istoria Pământului și apariția vieții într-un curs pentru copii, cu activități despre natură în română și engleză."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/british-games-cursuri-intensive-de-vara/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/british-games-cursuri-intensive-de-vara/")} />
                                          <h3>
                                            <strong>{"British Games"}</strong>{" – cursuri intensive de vară"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Învață jocuri populare din Marea Britanie și exersează limba engleză prin activități în echipă și jocuri de mișcare."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/dig-into-reading/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/dig-into-reading/")} />
                                          <h3>
                                            <strong>{"Dig into Reading"}</strong>
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Descoperă clubul de lectură de vară, cu texte, discuții și activități pentru copiii care vor să citească în limba engleză."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words-2/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words-2/")} />
                                          <h3>
                                            <strong>{"A World Of Words"}</strong>{" 2"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Explorează cursul de vară despre transmiterea mesajelor, exprimarea intențiilor și comunicarea verbală și nonverbală în engleză."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/head-for-exams-copii-13-18-ani/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/head-for-exams-copii-13-18-ani/")} />
                                          <h3>
                                            <strong>{"Head for Exams"}</strong>{" – Copii 13 - 18 ani"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Un curs de vară pentru adolescenți care vor să își consolideze engleza și să se pregătească pentru un examen de limbă."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/summer-school-perfect-fit/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/summer-school-perfect-fit/")} />
                                          <h3>
                                            <strong>{"Summer School PERFECT FIT"}</strong>
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri Pro Erudio"}
                                          </span>
                                          <p>{"Descoperă programul de vară în care copiii își exersează engleza și învață alături de colegi prin activități de grup."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/arts-and-crafts/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/arts-and-crafts/")} />
                                          <h3>
                                            {"Arts and Crafts"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Copiii pasionați de lucrul manual încearcă materiale și tehnici noi și își dezvoltă creativitatea prin proiecte practice."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/love-gaming-learn-english/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/love-gaming-learn-english/")} />
                                          <h3>
                                            {"LOVE GAMING? Learn English!"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri Pro Erudio"}
                                          </span>
                                          <p>{"Un curs de vară pentru copii pasionați de jocuri video, în care experiențele din joc devin subiecte de conversație în engleză."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/apprendre-en-samusant/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/apprendre-en-samusant/")} />
                                          <h3>
                                            {"Apprendre en s’amusant"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Pro Erudio"}
                                          </span>
                                          <p>{"Descoperă cursul intensiv de vară care îi ajută pe copii să învețe și să exerseze limba franceză într-un cadru prietenos."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi detaliile"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/happy-confident-me/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/happy-confident-me/")} />
                                          <h3>
                                            {"Happy Confident Me"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Un curs de vară în care copiii explorează încrederea în sine, empatia și lucrul în echipă prin activități în limba engleză."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/a-world-of-words/")} />
                                          <h3>
                                            <strong>{"A World Of Words"}</strong>
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Un curs de vară în care copiii își dezvoltă exprimarea verbală și învață să comunice mai clar în limba engleză."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-summer-boost/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/english-summer-boost/")} />
                                          <h3>
                                            {"ENGLISH SUMMER BOOST – Pregătire pentru examenele Cambridge"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Află cum poți folosi vacanța pentru a exersa engleza și a te pregăti pentru examenele Cambridge English."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/editors-club/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/editors-club/")} />
                                          <h3>
                                            {"Editors’ Club"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Descoperă Editors’ Club, cursul în care copiii explorează fotografia, compoziția vizuală și realizarea de materiale video."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                      <a href={"/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/calatorie-in-pasi-de-dans/"} className={"related-content-card"} hidden={true}>
                                        <div className="related-content-media isolate">
                                          <CardBackgroundPhoto src={getPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/calatorie-in-pasi-de-dans/")} />
                                          <h3>
                                            {"Călătorie în jurul lumii în pași de dans!"}
                                          </h3>
                                        </div>
                                        <div className={"related-content-body"}>
                                          <span className={"related-content-badge"}>
                                            {"Cursuri de vară"}
                                          </span>
                                          <p>{"Copiii descoperă lumi și tradiții diferite prin dans, muzică și activități de vară la Pro Erudio."}</p>
                                          <span className={"related-content-action"}>
                                            {"Vezi cursul"}
                                            <span aria-hidden={"true"}>
                                              {"→"}
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                    </div>
                                    <div className={"card-grid-more"}>
                                      <button type={"button"} className={"grid-more-button"} aria-controls={"card-grid-0"} aria-expanded={"false"} data-expand-card-grid={"true"}>
                                        {"Vezi mai mult"}
                                      </button>
                                    </div>
                                  </div>
                                </div>
                              </div>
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
