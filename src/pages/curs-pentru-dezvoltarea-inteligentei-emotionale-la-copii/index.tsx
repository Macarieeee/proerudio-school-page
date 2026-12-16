import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { Sprout as ContentSproutIcon, UsersRound as ContentUsersRoundIcon, Info as ContentInfoIcon } from 'lucide-react';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import ContentPageLayout from '@/components/ContentPageLayout';
import image0 from "@/assets/about-classroom.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={"/media/0331433f2de481ad0580.webp"} srcSet={`${import.meta.env.BASE_URL}media/dfde3224393575f41a85.webp 640w, ${import.meta.env.BASE_URL}media/0331433f2de481ad0580.webp 870w`} sizes="100vw" alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          {"Curs pentru dezvoltarea INTELIGENȚEI EMOȚIONALE la copii"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-purple">
<aside role="note" className="mb-6 rounded-xl border p-4">Arhivă: informațiile de mai jos descriu o ofertă anterioară și nu confirmă disponibilitatea actuală.</aside>
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Curs pentru dezvoltarea INTELIGENȚEI EMOȚIONALE la copii"}>
        <h1>
          {"Curs pentru dezvoltarea INTELIGENȚEI EMOȚIONALE la copii"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"296"}></div>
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
                                <img loading="lazy" decoding={"async"} alt={"Dezvoltarea inteligenței emoționale"} title={"Cursuri-de-dezvoltare-personala-copii-Curs-pentru-dezvoltarea-INTELIGENȚEI-EMOȚIONALE-la-copii"} srcSet={"/media/0331433f2de481ad0580.webp 870w, /media/adadf92fb6b0c7a7d0f8.webp 300w, /media/71358ad18b6a07f03ae1.webp 768w, /media/a05bcb534c87ae1aec69.webp 260w, /media/14d7d6fba1487047fe87.webp 50w, /media/93ec8366d4cc333d05cd.webp 144w"} sizes={"(max-width:767px) 480px, (max-width:870px) 100vw, 870px"} src={"/media/0331433f2de481ad0580.webp"} />
                              </div>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="h2" icon={ContentSproutIcon}>
                                {"Dezvoltarea inteligenței emoționale"}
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
                              <ContentHeading as="p" data-heading-style="h5" icon={ContentUsersRoundIcon}>
                                <span>
                                  {"Cursuri pentru copii de 4"}
                                  {"– 9 ani."}
                                </span>
                              </ContentHeading>
                              <ArticleIntroduction title={"Curs pentru dezvoltarea INTELIGENȚEI EMOȚIONALE la copii"} label={"Dezvoltare și încredere"} icon={ContentSproutIcon}><p>{"„Cei care au conștiință de sine dau dovadă de o anumită subtilitate în viața afectivă… Sunt oameni independenți, cu o minte sănătoasă, care au simțul măsurii și o concepție pozitivă despre viața. Atunci când sunt într-o dispoziție proastă, ei nu se frământă prea mult și sunt capabili să scape repede de ea. Cunoașterea emoțiilor înseamnă să poți să le identifici. Stăpânirea lor este capacitatea de a le adapta în funcție de fiecare situație, de a putea amâna satisfacerea dorințelor, de a reprima impulsurile. Ei au capacitatea de a organiza grupuri, de a negocia soluții și de a percepe sentimentele, motivațiile și preocuparile celorlalți. Această înțelegere permite o mai mare intimitate și apariția unui sentiment de simpatie. Această aptitudine o întâlnim la consilierii buni sau la psihoterapeuți, la marii romancieri, la liderii înnăscuți, la actorii buni și la vânzătorii eficienți”, spunea Daniel Goleman, în cartea sa „Inteligența emoțională”."}</p></ArticleIntroduction>

                              <p>
                                {"Cu alte cuvinte, inteligența emoțională și continuarea ei – inteligența socială – sunt acea abilitate a omului de a se adapta cu succes mediului, de a influența viața celor din jur, de a se integra cu ușurință în grupul de prieteni și acasă, deoarece cu toții suntem interconectați… și fiecare interacțiune umană este un fel de dans emoțional al sentimentelor. Vestea bună este, așa cum foarte bine observă și Daniel Goleman în studiile sale, că "}
                                <strong>
                                  {"inteligența emoțională se poate dezvolta începând de la orice vârstă"}
                                </strong>
                                {", chiar și de la una foarte fragedă. În plus, s-a dovedit că potențialul nostru de a face față situațiilor de viață, de a ne controla impulsurile și emoțiile negative este "}
                                <strong>
                                  {"de patru ori mai important decât coeficientul de inteligență"}
                                </strong>
                                {" atunci când trebuie să facem față cu succes momentelor dificile pe care le întâlnim în calea noastră: despărțiri, examene, mutări, schimbări majore în general etc."}
                              </p>
                              <p>{"Cursul de dezvoltare a inteligenței emoționale la copii le oferă acestora posibilitatea de a se cunoaște mai bine, de a-și descoperi resursele personale și de a le valorifica în interacțiunea cu ceilalți, astfel încât aceasta să fie productivă pentru fiecare. Pentru micuții care se află la vârsta descoperirilor, un astfel de grup le deschide drumul pentru creionarea unei personalități adaptate cerințelor sistemului social. Succesul este asigurat de interacțiunea la nivel nonverbal, de prezentarea eficientă a propriei persoane, de modelarea interacțiunilor sociale și de luarea în calcul a nevoilor celorlalți și acționarea în consecință. Indiferent de vârsta, personalitatea și talentul copilului, cursul este gândit în așa fel încât copiii să se simtă bine, să se distreze și să plece încântați de la ore și cu un bagaj de informații utile."}</p>
                              <p>
                                {"Totul va decurge ca un "}
                                <strong>
                                  {"joc"}
                                </strong>
                                {" (conform particularităților de vârstă). Jocul oferă simultan libertate și rigoare, dezvoltând încrederea în sine, creând posibilitatea de a-ți descoperi și folosi cele mai bune abilități, fiind cel mai bun stimulent pentru capacitatea de expresie a copilului. Jocul are "}
                                <strong>
                                  {"scop educativ"}
                                </strong>
                                {" și chiar terapeutic, asigură o bază de înțelegere cu sine și cu ceilalți, dezvoltând adaptabilitatea la diverse situații sociale, influențează pozitiv procesul de învățare, dezvoltând psihicul și socialul printr-o metodă plăcută și veselă."}
                              </p>
                              <p>
                                <strong>
                                  {"Metode de intervenție:"}
                                </strong>
                                {" poveștile, colajul, jocuri structurate, interacțiuni specifice, experimentarea unor situații posibile, dialogul tematic, jocul de rol, activități pentru dezvoltarea motricității, expunerea, autoanaliza, brainstormingul, lucrul cu metafora etc."}
                              </p>
                              <p>
                                {"Inteligența emoțională înseamnă faptul de "}
                                <strong>
                                  {"a fi conștient"}
                                </strong>
                                {" de senzații corporale (tensiune, destindere, prospețime, căldură, culoare, zgomote, contactul pielii etc.) și sentimente (frică, bucurie, furie, tristețe), de a le exprima, de a le identifica, de a le comunica, de a controla și de a amâna impulsurile pentru un beneficiu, de a recunoaște ce depinde de sine și ce aparține celuilalt, de a integra nevoile sale în comportamente coerente, adaptându-le realității exterioare, și, în sfârșit, de a observa și a ghici sentimentele și nevoile celorlalți (intuiție) pentru a dezvolta relații mai armonioase în recunoașterea reciprocă."}
                              </p>
                              <p>
                                {"Pentru a putea dezvolta această inteligență, sunt importante două etape: simpatia și empatia. Prima etapă, "}
                                <strong>
                                  {"simpatia"}
                                </strong>
                                {", este capacitatea de a ne identifica atât cu experiența, cât și cu emoția pe care le trăiește persoana din fața noastră, ca și cum am fi acea persoană: a plânge, a râde, a-i simți frica. Dar niciodată nu trebuie să uităm acest „ca și cum”. A doua etapă este "}
                                <strong>
                                  {"empatia"}
                                </strong>
                                {" propriu-zisă, care este capacitatea de a ne detașa de celălalt, de a nu ne identifica pentru a evita amestecul emoției noastre cu a celuilalt sau a problemei noastre cu a celuilalt și pentru a fi astfel și mai capabili de a-l ghici, a-l înțelege și de a-l ajuta pe celălalt."}
                              </p>
                              <p>
                                <strong>
                                  {"Obiectivele cursului"}
                                </strong>
                                {":"}
                                <br />
                                {"\n– dobândirea de abilități de interpretare corectă a limbajului verbal și nonverbal în relația cu celălalt"}
                                <br />
                                {"\n– cunoașterea și controlul propriului corp, al propriilor emoții și stări de spirit etc."}
                                <br />
                                {"\n– îmbunătățirea spiritului de observație, a ascultării active și a capacității de concentrare"}
                                <br />
                                {"\n– dezvoltarea creativității și a spontaneității, a vitezei de reacție, fără blocaje, cu dezinvoltură"}
                                <br />
                                {"\n– dezvoltarea interesului față de tot ceea ce ne înconjoară – arta de a fi flexibili și empatici"}
                                <br />
                                {"\n– dezvoltarea capacității de a-și exprima punctul de vedere în fața altora"}
                              </p>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div>
                                <div>
                                  <div>
                                    <div>
                                      <ContentHeading as="h3" data-heading-style="h4" icon={ContentInfoIcon}>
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
                                  <CourseDetailsCard
  heading={<><h2>
                                        {"Curs dezvoltare emoțională"}
                                      </h2></>}
  category={<><p>
                                        <big>
                                          {"CURS DE DEZVOLTARE PERSONALĂ"}
                                        </big>
                                      </p></>}
  image={{ src: getContentPageImage("/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-pentru-dezvoltarea-inteligentei-emotionale-la-copii/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image0 + "\")"}}>
                                        <img loading="lazy" decoding={"async"} alt={"Dezvoltarea inteligenței emoționale"} src={"/media/86be823c4b83598bb35e.webp"} />
                                      </div>}
  tariff={{ kind: 'standard', price: {"amount":"250","currency":"Lei","unit":"modul"} }}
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
                                              {"Durata unei ședințe:"}
                                            </strong>
                                            {"60 de minute"}
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"}></rect>
                                                <path d={"M7 3v4m10-4v4M3 11h18"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Durata: "}
                                            </strong>
                                            {"12 ședințe de curs/modul"}
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Participanți pe grupă: "}
                                            </strong>
                                            {"5–10 copii"}
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Vârsta: "}
                                            </strong>
                                            {"4–9 ani"}
                                          </li>
                                        </ul>
                                        <p></p>
                                      </span>
                                    </>}
  action={<>
                                      <a href={"/inscriere-cursuri-pentru-copii-si-adolescenti/"} title={"Înscrie-te la acest curs"} className={"course-enroll-button"}>
                                        <span>
                                          {"Înscrie-te la acest curs"}
                                        </span>
                                      </a>
                                    </>}
/>
                                  <div>
                                    <div>
                                      <p>
                                        <strong>
                                          {"Cursul va fi susținut de doamna Loreta Negruta-Neculai"}
                                        </strong>
                                      </p>
                                      <p>
                                        {"Este bine să conștientizăm importanța pe care o alocăm inteligenței emoționale și sociale și modului în care ne putem antrena pentru a o dezvolta cât mai repede și eficient. Investind în inteligența emoțională, putem crește calitatea vieții la cote pe care nici măcar nu am îndrăznit să le imaginăm."}
                                      </p>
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
                                      <p role={"status"} aria-live={"polite"} aria-atomic={"true"}></p>
                                      <ul></ul>
                                    </div>
                                    <div>
                                      <p>
                                        {"Pentru informații despre înscriere, contactează secretariatul Pro Erudio."}
                                      </p>
                                      <p className="text-sm text-muted-foreground">Oferta prezentată este arhivată. Pentru programele disponibile, consultă <a href="/contact/">secretariatul</a>.</p>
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
                                                <a data-site={"facebook"} href={"https://www.facebook.com/sharer.php?t=Curs pentru dezvoltarea INTELIGENȚEI EMOȚIONALE la copii&u=https://www.proerudio.ro/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-pentru-dezvoltarea-inteligenței-emoționale-la-copii/"} target={"_blank"} rel={"noopener noreferrer"}>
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
                                                <a data-site={"pinterest"} href={"https://pinterest.com/pin/create/button/?description=Curs pentru dezvoltarea INTELIGENȚEI EMOȚIONALE la copii&media=&url=https://www.proerudio.ro/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-pentru-dezvoltarea-inteligenței-emoționale-la-copii/"} target={"_blank"} rel={"noopener noreferrer"}>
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
                                                <a data-site={"twitter"} href={"https://twitter.com/intent/tweet?text=Curs pentru dezvoltarea INTELIGENȚEI EMOȚIONALE la copii&url=https://www.proerudio.ro/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-pentru-dezvoltarea-inteligenței-emoționale-la-copii/&via="} target={"_blank"} rel={"noopener noreferrer"}>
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
                                                <a data-site={"linkedin"} href={"https://www.linkedin.com/shareArticle?title=Curs pentru dezvoltarea INTELIGENȚEI EMOȚIONALE la copii&url=https://www.proerudio.ro/alte-cursuri-pentru-copii/cursuri-de-dezvoltare-personala-copii/curs-pentru-dezvoltarea-inteligenței-emoționale-la-copii/"} target={"_blank"} rel={"noopener noreferrer"}>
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
                              <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
                                {"Alte cursuri"}
                                {" pentru copii:"}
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
                                  <p>
                                    {"Cursuri de limba germană Wieso nicht? pentru copii și adolescenți de 5–17 ani, niveluri Pre A1–B1, la sediu și online. Grupe de maximum 9 participanți."}
                                  </p>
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
                                  <p>
                                    {"Creioane și culori (pentru copii de 5–7 și 8–10 ani)"}
                                  </p>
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
                                    {"Clubul Iubește ARTA"}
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
