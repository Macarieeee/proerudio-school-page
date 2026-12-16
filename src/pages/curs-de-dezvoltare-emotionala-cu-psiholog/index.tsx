import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from '@/assets/optimized/837ab16aef5eb0-640w.webp';
import heroImage1280w from '@/assets/optimized/837ab16aef5eb0-1280w.webp';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { Sprout as ContentSproutIcon, Target as ContentTargetIcon, BookOpen as ContentBookOpenIcon, MessageCircle as ContentMessageCircleIcon, Info as ContentInfoIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/optimized/837ab16aef5eb0-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';
import image0 from "@/assets/about-classroom.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" srcSet={`${heroImage640w} 640w, ${heroImage1280w} 1280w, ${heroImage} 1920w`} sizes="100vw" src={heroImage} alt={""} className={"absolute inset-0 h-full w-full object-cover object-[center_30%]"} />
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
          <strong>Emoțiile contează</strong>
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-background/90 md:text-xl">
          Curs de dezvoltare emoțională cu psiholog pentru copii de la 10 ani.
        </p>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-purple">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Curs de dezvoltare emoțională cu psiholog"}>
        <h1>
          <strong>Emoțiile contează</strong>
        </h1>
        <p>
          Curs de dezvoltare emoțională cu psiholog pentru copii de la 10 ani.
        </p>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"9472"}></div>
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
                              <ContentHeading as="h2" icon={ContentSproutIcon}>
                                {"EMOȚIILE CONTEAZĂ!"}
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
                              <ArticleIntroduction title={"Curs de dezvoltare emoțională cu psiholog"} label={"Dezvoltare și încredere"} icon={ContentSproutIcon}><p>{"Cursul de dezvoltare a inteligenței emoționale la copii le oferă acestora posibilitatea de a se cunoaște mai bine pe sine, de a-și descoperi resursele personale și de a le valorifica în interacțiunea cu ceilalți, astfel încât aceasta să fie productivă pentru fiecare."}</p></ArticleIntroduction>
<p>
                                <span>
                                  {"Pentru micuții care se află la vârsta descoperirilor, un astfel de grup le deschide drumul pentru creionarea unei personalități adaptate cerințelor sistemului social. Succesul este asigurat de interacțiunea la nivel nonverbal, de prezentarea eficientă a propriei persoane, de modelarea interacțiunilor sociale și de luarea în calcul a nevoilor celorlalți și acționarea în consecință. Indiferent de vârstă, personalitatea și talentul copilului, cursul este gândit în așa fel încât copiii să se simtă bine, să se distreze și să plece încântați de la ore și cu un bagaj de informații utile."}
                                </span>
                              </p>
                              <p>
                                <span>
                                  {"Totul va decurge ca un joc (conform particularităților de vârstă). Jocul oferă atât libertate, cât și rigoare, dezvoltând încrederea în sine, creând posibilitatea de a-ți descoperi și folosi cele mai bune abilități, fiind cel mai bun stimulent pentru capacitatea de expresie a copilului. Jocul are scop educativ și chiar terapeutic, asigură o bază de înțelegere cu sine și cu ceilalți, dezvoltând adaptabilitatea la diverse situații sociale, influențează pozitiv procesul de învățare, dezvoltând psihicul și socialul printr-o metodă plăcută și veselă."}
                                </span>
                              </p>
                              <ContentHeading as="h3" icon={ContentTargetIcon}>
                                {"Ce ne propunem:"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"să identificăm și să etichetăm"}
                                  {" corect emoțiile, să deosebim emoțiile funcționale de cele disfuncționale;"}
                                </li>
                                <li>
                                  {"să dezvoltăm capacitatea de a empatiza: să fim conștienți de sentimentele noastre, să înțelegem și să apreciem sentimentele celorlalți;"}
                                </li>
                                <li>
                                  {"să învățăm cum putem face față emoțiilor;"}
                                </li>
                                <li>
                                  {"să ne dezvoltăm stima de sine;"}
                                </li>
                                <li>
                                  {"să dezvoltăm"}
                                  {" abilitatea de a apăra ceea ce este bine și să avem disponibilitatea de a ne exprima gândurile și sentimentele;"}
                                </li>
                                <li>
                                  {"să învățăm să îi respectăm și să îi acceptăm pe ceilalți;"}
                                </li>
                                <li>
                                  {"să ne dezvoltăm"}
                                  {" abilitatea de a realiza propriile capacități potențiale și capacitatea de a ne implica în căutarea unor scopuri;"}
                                </li>
                                <li>
                                  {"să ne de"}
                                  {"zvoltăm"}
                                  {" independența, să ne înțelegem gândurile și să ne gestionăm reacțiile emoționale;"}
                                </li>
                                <li>
                                  {"să ne"}
                                  {" dezvoltăm abilitatea de a stabili și de a menține relații interpersonale;"}
                                </li>
                              </ul>
                              <ContentHeading as="h3" icon={ContentSproutIcon}>
                                {"Tehnici de lucru:"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"desen,"}
                                  {" modelaj, improvizație, jocul cu marionetele"}
                                </li>
                                <li>
                                  {"joc de rol (fiecare sesiune va cuprinde o parte de joc de rol, pentru a-i ajuta pe copii să socializeze, să-și învingă timiditatea)"}
                                </li>
                                <li>
                                  {"fișe de lucru (individuale și de grup)"}
                                </li>
                                <li>
                                  {"jocuri de construcție"}
                                </li>
                                <li>
                                  {"explicația / conversația / problematizare,"}
                                  {" exerciții și jocuri simbolice"}
                                </li>
                                <li>
                                  {"povești terapeutice, construirea de povești"}
                                </li>
                                <li>
                                  {"prezentări și filme motivaționale cu mesaj educativ"}
                                </li>
                              </ul>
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
                            <div>
                              <ContentHeading as="h2" icon={ContentSproutIcon}>
                                <span>
                                  <span>
                                    {"Modulul 1 – Autocunoaștere și dezvoltare emoțională"}
                                  </span>
                                </span>
                                <span>
                                  {" (6 ședințe)"}
                                </span>
                              </ContentHeading>
                              <ContentHeading as="h3" data-heading-style="h4" icon={ContentBookOpenIcon}>
                                {"Activitatea 1 – Cine sunt eu? Cine ești tu?"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"vor descoperi cine sunt și cum să se accepte în acest fel"}
                                </li>
                                <li>
                                  {"vor experimenta ce și-ar dori să devină"}
                                </li>
                                <li>
                                  {"își vor îmbunătăți exprimarea sinelui prin cuvânt și emoție"}
                                </li>
                                <li>
                                  {"își vor perfecționa modalitatea de relaționare și comunicare cu ceilalți"}
                                </li>
                              </ul>
                              <ContentHeading as="h4" icon={ContentSproutIcon}>
                                {"Activitatea 2 – Înțelegerea emoțiilor (evenimentele sunt cele ce cauzează emoții)"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"să exprime emoțiile pe care le experimentează"}
                                </li>
                                <li>
                                  {"să identifice emoțiile după indicatori nonverbali"}
                                </li>
                                <li>
                                  {"să vorbească despre ceea ce simt atunci când trec printr-o situație dificilă"}
                                </li>
                                <li>
                                  {"să identifice emoțiile în funcție de evenimentele ce le cauzează"}
                                </li>
                                <li>
                                  {"să identifice stările sufletești pe care le observă la alții"}
                                </li>
                                <li>
                                  {"să recunoască emoția resimțită de personajul din poveste"}
                                </li>
                                <li>
                                  {"să observe că emoțiile vin și trec"}
                                </li>
                              </ul>
                              <ContentHeading as="h4" icon={ContentBookOpenIcon}>
                                {"Activitatea 3 – Cupa cu neliniști (gestionarea fricii)"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"recunoașterea stării de frică"}
                                </li>
                                <li>
                                  {"să găsească soluții prin care să se liniștească atunci când le este frică"}
                                </li>
                                <li>
                                  {"să abordeze cu mai multă încredere situațiile noi"}
                                </li>
                                <li>
                                  {"să utilizeze abilitățile învățate"}
                                  {" pe situații în care simt"}
                                  {" frică"}
                                </li>
                                <li>
                                  {"găsim"}
                                  {" împreună soluții practice la problemele fiecărui participant"}
                                </li>
                                <li>
                                  {"să se pună în situațiile de care le este frică și să nu fugă de ele"}
                                </li>
                              </ul>
                              <ContentHeading as="h4" icon={ContentSproutIcon}>
                                {"Activitatea 4 – Autoreglare emoțională"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"să identifice comportamente asociate unei emoții specifice (de exemplu furia)"}
                                </li>
                                <li>
                                  {"să își comute atenția de la un joc sau de la o discuție care îi supără la altă activitate"}
                                </li>
                                <li>
                                  {"să privească o situație supărătoare"}
                                  {" într-un mod diferit"}
                                </li>
                                <li>
                                  {"să învețe cum să-și controleze emoțiile puternice"}
                                </li>
                              </ul>
                              <ContentHeading as="h4" icon={ContentBookOpenIcon}>
                                {"Activitatea 5 – Cum mă văd eu, cum mă văd alții"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"să își descopere punctele tari și slabe"}
                                </li>
                                <li>
                                  {"să formuleze gânduri pozitive și negative despre sine"}
                                </li>
                                <li>
                                  {"cum să"}
                                  {" capete încredere în propriile forțe"}
                                </li>
                                <li>
                                  {"să conștientizeze că perseverența este cheia succesului"}
                                </li>
                              </ul>
                              <ContentHeading as="h4" icon={ContentBookOpenIcon}>
                                {"Activitatea 6 – Eu și timpul liber"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"să conștientizeze nevoia de a prioritiza activitățile"}
                                </li>
                                <li>
                                  {"să își dezvolte abilitățile de gestionare a timpului"}
                                </li>
                                <li>
                                  {"să înțeleagă nevoia de timp liber și de relaxare"}
                                </li>
                                <li>
                                  {"să învețe cum să își folosească timpul liber într-un mod productiv"}
                                </li>
                              </ul>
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
                            <div>
                              <ContentHeading as="h2" icon={ContentMessageCircleIcon}>
                                <span>
                                  <span>
                                    {"Modulul 2 – Comunicare și dezvoltare socială"}
                                  </span>
                                </span>
                                <span>
                                  {" (6 ședințe)"}
                                </span>
                              </ContentHeading>
                              <ContentHeading as="h3" data-heading-style="h4" icon={ContentMessageCircleIcon}>
                                {"Activitatea 1 – Inițierea conversației și integrarea în grup"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"primele impresii"}
                                </li>
                                <li>
                                  {"eu –"}
                                  {" în relație cu mine, eu –"}
                                  {" în relație cu ceilalți"}
                                </li>
                                <li>
                                  {"să inițieze și să mențină o interacțiune cu alt copil"}
                                </li>
                                <li>
                                  {"să manifeste comportamente adecvate de integrare în grup și în joc"}
                                </li>
                                <li>
                                  {"ce este"}
                                  {" corect și incorect într-un grup de prietenie"}
                                </li>
                                <li>
                                  {"care sunt dovezile de prietenie"}
                                </li>
                              </ul>
                              <ContentHeading as="h4" icon={ContentSproutIcon}>
                                {"Activitatea 2 – Timiditatea și încrederea în sine"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"ce este timiditatea?"}
                                </li>
                                <li>
                                  {"semne ale unui copil timid"}
                                </li>
                                <li>
                                  {"cum ajutăm un copil timid să învețe să aibă încredere în sine"}
                                </li>
                                <li>
                                  {"Băieții și fetele"}
                                  {" – împreună e bine!"}
                                </li>
                              </ul>
                              <ContentHeading as="h4" icon={ContentBookOpenIcon}>
                                {"Activitatea 3 – Rezolvarea problemelor și identificarea consecințelor"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"să identifice pașii necesari pentru rezolvarea problemelor"}
                                </li>
                                <li>
                                  {"să identifice consecințele propriilor acțiuni"}
                                </li>
                                <li>
                                  {"să identifice cât mai multe modalități de rezolvare a unei probleme"}
                                </li>
                              </ul>
                              <ContentHeading as="h4" icon={ContentBookOpenIcon}>
                                {"Activitatea 4 – Gestionarea conflictelor"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"să gestioneze eficient conflictele apărute"}
                                </li>
                                <li>
                                  {"să găsească și să numească modalități eficiente de soluționare a conflictelor"}
                                </li>
                              </ul>
                              <ContentHeading as="h4" icon={ContentBookOpenIcon}>
                                {"Activitatea 5 – Recunoașterea și gestionarea comportamentelor agresive"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"să învețe modalități adecvate de a face față situațiilor neplăcute cum ar fi tachinarea, ridiculizarea, etichetarea și respingerea, în care subiecții devin victime"}
                                </li>
                                <li>
                                  {"să înțeleagă de ce aceste tipuri de comportamente sunt inacceptabile"}
                                </li>
                              </ul>
                              <ContentHeading as="h4" icon={ContentBookOpenIcon}>
                                {"Activitatea 6 – Al meu, al tău, al nostru…"}
                              </ContentHeading>
                              <ul>
                                <li>
                                  {"să înțeleagă beneficiile acțiunilor de a da, a primi, a cere și a refuza"}
                                </li>
                                <li>
                                  {"să-și construiască un sistem de valori bazat pe generozitate, empatie și înțelegere"}
                                </li>
                                <li>
                                  {"să învețe care sunt limitele fiecărui gest de generozitate"}
                                </li>
                              </ul>
                              <p>
                                <em>
                                  {"*În funcție de specificul și dinamica grupului, anumite teme pot fi modificate pentru a veni mai mult în sprijinul copiilor."}
                                </em>
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <ContentHeading as="h2" icon={ContentInfoIcon}>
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
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <CourseDetailsCard
  heading={<><h2>
                                        {"Curs de dezvoltare emoțională cu psiholog"}
                                      </h2></>}
  category={<><p>
                                        <big>
                                          {"VÂRSTĂ RECOMANDATĂ: minimum 10 ani"}
                                        </big>
                                      </p></>}
  image={{ src: getContentPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-de-dezvoltare-emotionala-cu-psiholog/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image0 + "\")"}}>
                                        <img loading="lazy" decoding={"async"} alt={"Dezvoltarea inteligentei emotionale"} src={"/media/86be823c4b83598bb35e.webp"} />
                                      </div>}
  tariff={{ kind: 'standard', price: {"amount":"420","currency":"Lei","unit":"modul"} }}
  facts={<>
                                      <span>
                                        <p></p>
                                        <ul className="course-facts-list">
                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Durata unui atelier:"}
                                            </strong>
                                            {" 90 de minute"}
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"}></rect>
                                                <path d={"M7 3v4m10-4v4M3 11h18"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Durata unui modul:"}
                                            </strong>
                                            {" 6 ședințe (3 ședințe/săptămână, două săptămâni consecutive)"}
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Grupuri de lucru formate din 5-8 copii"}
                                            </strong>
                                          </li>
                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Vârstă:"}
                                            </strong>
                                            <br />
                                            {" minimum 10 ani"}
                                          </li>
                                        </ul>
                                        <p></p>
                                      </span>
                                    </>}
  action={<>
                                      <a href="/inscriere-cursuri-pentru-copii-si-adolescenti/?course=curs-de-dezvoltare-emotionala-cu-psiholog#vara" title={"Înscrie-te la acest curs"} className={"course-enroll-button"}>
                                        <span>
                                          {"Înscrie-te la acest curs"}
                                        </span>
                                      </a>
                                    </>}
/>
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
                      <div>
                        <div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"true"} data-share={"false"}></div>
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
                                                <a data-site={"facebook"} href={"https://www.facebook.com/sharer.php?t=Curs de dezvoltare emoțională cu psiholog&u=https://www.proerudio.ro/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-de-dezvoltare-emotionala-cu-psiholog/"} target={"_blank"} rel={"noopener noreferrer"}>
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
                                                <a data-site={"pinterest"} href={"https://pinterest.com/pin/create/button/?description=Curs de dezvoltare emoțională cu psiholog&media=&url=https://www.proerudio.ro/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-de-dezvoltare-emotionala-cu-psiholog/"} target={"_blank"} rel={"noopener noreferrer"}>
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
                                                <a data-site={"twitter"} href={"https://twitter.com/intent/tweet?text=Curs de dezvoltare emoțională cu psiholog&url=https://www.proerudio.ro/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-de-dezvoltare-emotionala-cu-psiholog/&via="} target={"_blank"} rel={"noopener noreferrer"}>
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
                                                <a data-site={"linkedin"} href={"https://www.linkedin.com/shareArticle?title=Curs de dezvoltare emoțională cu psiholog&url=https://www.proerudio.ro/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-de-dezvoltare-emotionala-cu-psiholog/"} target={"_blank"} rel={"noopener noreferrer"}>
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
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
                                {"Alte cursuri "}
                                {"pentru copii:"}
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
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/")} />
                                  <h3>
                                    {"Cursuri de limba germană pentru copii și adolescenți"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Cunoaște cursurile de germană la Pro Erudio, unde poveștile, cântecele și exercițiile îi ajută pe copii să descopere limba."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-limba-spaniola-pentru-copii/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-limba-spaniola-pentru-copii/")} />
                                  <h3>
                                    {"Cursuri de limba spaniolă pentru copii"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Descoperă motive pentru a învăța spaniola și află cum sunt organizate cursurile pentru copii la Pro Erudio."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-teatru-pentru-copii/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-teatru-pentru-copii/")} />
                                  <h3>
                                    {"Cursuri de teatru pentru copii – Cursuri actorie Pro Erudio"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Cursuri de teatru pentru copii, cu jocuri de improvizație, dicție, pantomimă și exerciții de expresivitate."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-sah-pentru-copii/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/cursuri-de-sah-pentru-copii/")} />
                                  <h3>
                                    {"Cursuri de șah pentru copii"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Descoperă cursurile de șah și cum jocul îi ajută pe copii să exerseze strategia, anticiparea și autocontrolul."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/creioane-si-culori/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/creioane-si-culori/")} />
                                  <h3>
                                    {"Creioane și culori"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Descoperă cursul de desen și pictură în care copiii învață tehnici de lucru și își exprimă ideile și emoțiile prin imagini."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/planeta-animalelor/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/planeta-animalelor/")} />
                                  <h3>
                                    {"Planeta animalelor"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Copiii explorează lumea animalelor și își dezvoltă curiozitatea și abilitățile de colaborare prin activități de grup."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/clubul-iubeste-arta/")} />
                                  <h3>
                                    {"Clubul Iubeste ARTA"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Citește despre clubul în care copiii descoperă arta, experimentează tehnici de lucru și își prezintă proiectele proprii."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/")} />
                                  <h3>
                                    {"Proiectul ARTA"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Descoperă activitățile Proiectului ARTA, unde copiii lucrează cu materiale și tehnici creative și învață să colaboreze."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/cutiuta-magica/")} />
                                  <h3>
                                    {"Cutiuța magică"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Un curs în care copiii își folosesc imaginația și creează obiecte din hârtie, lipici, sfoară și alte materiale."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/alte-cursuri-pentru-copii/proiectul-arta/pictaaam/")} />
                                  <h3>
                                    {"Pictăăăm"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Află cum cursul Pictăăăm îi invită pe copii să exploreze pictura, să folosească materiale diferite și să își exprime ideile artistic."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/parler-francais-cest-cool/"} className={"related-content-card"} hidden={true}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/parler-francais-cest-cool/")} />
                                  <h3>
                                    {"Parler français, c’est cool!"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Pro Erudio"}
                                  </span>
                                  <p>{"Descoperă cursul de franceză pentru copii, cu activități pentru comunicare și explorarea culturii francofone."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi detaliile"}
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
