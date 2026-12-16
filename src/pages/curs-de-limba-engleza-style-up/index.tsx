import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon, UsersRound as ContentUsersRoundIcon, Palette as ContentPaletteIcon, PencilLine as ContentPencilLineIcon, Info as ContentInfoIcon } from 'lucide-react';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import ContentPageLayout from '@/components/ContentPageLayout';
import image0 from "@/assets/about-classroom.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" src={"/media/bd3ec7dfbfa63a1fcd78.webp"} srcSet={`${import.meta.env.BASE_URL}media/8de84b5732e3b7a70a31.webp 640w, ${import.meta.env.BASE_URL}media/bd3ec7dfbfa63a1fcd78.webp 870w`} sizes="100vw" alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
          {"Curs de creație în limba engleză "}<strong>{"Style Up!"}</strong>
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-purple">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Curs de creație în limba engleză Style Up!"}>
        <h1>
          {"Curs de creație în limba engleză "}<strong>{"Style Up!"}</strong>
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <div data-id={"240"}></div>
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
                                <img loading="lazy" decoding={"async"} alt={"Curs de creație în limba engleză STYLE UP!"} title={"Curs de creație în limba engleză STYLE UP!"} srcSet={"/media/bd3ec7dfbfa63a1fcd78.webp 870w, /media/2d1c3435a8639dab8dcb.webp 300w, /media/56394871dc48a2f0cd8f.webp 768w, /media/a2c33aebafdf683fc9e1.webp 260w, /media/e8a07886a67aab4683f1.webp 50w, /media/18c6b180cd0d1e8c83e4.webp 144w"} sizes={"(max-width:767px) 480px, (max-width:870px) 100vw, 870px"} src={"/media/bd3ec7dfbfa63a1fcd78.webp"} />
                              </div>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <ContentHeading as="h2" icon={ContentLanguagesIcon}>
                                {"Curs de creație în limba engleză"}
                                <span>
                                  <strong>{"STYLE UP!"}</strong>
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
                              <ContentHeading as="p" data-heading-style="h5" icon={ContentUsersRoundIcon}>
                                <strong>
                                  {"Cursuri de weekend pentru copii."}
                                </strong>
                              </ContentHeading>
                              <ArticleIntroduction title={"Curs de creație în limba engleză Style Up!"} label={"Ateliere creative"} icon={ContentPaletteIcon}><p>
                                {"Cursul de creație în limba engleză "}<strong>{"Style Up!"}</strong>{" este o combinație de stiluri și tehnici, teorie și practică, materiale și resurse creative. Participarea la acest curs nu necesită experiență, ci doar "}
                                <strong>
                                  {"entuziasm și dorința de a descoperi lucruri noi"}
                                </strong>
                                {" folosind în același timp pentru comunicare cunoștințele de limba engleză."}
                              </p></ArticleIntroduction>
                              <p>
                                {"Aici le vom arăta copiilor cum să îmbine materialele și culorile pentru a crea modele unice pe care le pot lua cu ei acasă. Noutatea constă în faptul că profesorul va utiliza "}
                                <strong>
                                  {"exclusiv limba engleză"}
                                </strong>
                                {" pentru a da explicații și sprijini copiii în timpul activităților, iar copiii vor fi încurajați prin recompense să folosească limba engleză și între ei."}
                              </p>
                              <p>
                                {"Iată ce cuprinde fiecare dintre cele patru module propuse:"}
                              </p>
                              <p>
                                {"1) Bijuterii din mărgele "}
                                <strong>
                                  {"(Beading Passion)"}
                                </strong>
                                <br />
                                {"\nÎnvață să creezi cercei, coliere, pandantive, broșe și brățări la modă pentru a-ți lărgi colecția cu accesorii pe gustul tău sau pentru a le oferi persoanelor dragi din jurul tău."}
                              </p>
                              <p>
                                {"2) Accesorii din hârtie "}
                                <strong>
                                  {"(Paper Crafting Fans)"}
                                </strong>
                                <br />
                                {"\nArta împăturirii hârtiei poate fi o activitate distractivă atunci când obții accesorii, dar și practică atunci când înveți să împachetezi un cadou sau să confecționezi o copertă de carte."}
                              </p>
                              <p>
                                {"3) Artizanat din obiecte reciclate "}
                                <strong>
                                  {"(Recycling Addict)"}
                                </strong>
                                <br />
                                {"\nGândește-te de două ori înainte de a arunca obiecte cum ar fi sticle de plastic, nasturi, cartoane, doze și alte ambalaje, sau chiar rochii, cămăși care ți-au rămas mici și eșarfe mai vechi. Vino la cursul nostru și vei afla ce lucruri minunate pot ieși din “resturi” sau cât de simplu este să dai încă o șansă textilelor vechi."}
                              </p>
                              <p>
                                {"4) Secretele Quilling-ului "}
                                <strong>
                                  {"(Quilling Secrets)"}
                                </strong>
                                <br />
                                {"\nÎți place să migălești și te încântă combinațiile de culori? Atunci încearcă această activitate relaxantă și vei fi uimit ce obiecte de decor, accesorii și felicitări artizanale vor ieși din mâinile tale."}
                              </p>
                              <ContentHeading as="h3" data-heading-style="h5" icon={ContentPencilLineIcon}>
                                {"De ce v-ați înscrie copiii la cursul de creație "}<strong>{"Style Up!"}</strong>{"?"}
                              </ContentHeading>
                              <p>
                                {"• Fiindcă "}
                                <strong>
                                  {"vor exersa folosirea limbii engleze într-un context inedi"}
                                </strong>
                                {"t. Dacă sunt începători, nu vă faceți griji! Este suficient pentru început să asocieze explicația cu demonstrația și sigur vor pleca acasă și cu câteva cuvinte nou-achiziționate din limba engleză."}
                                <br />
                                {"\n• Fiindcă "}
                                <strong>
                                  {"vor învăța"}
                                </strong>
                                <strong>
                                  {" tehnici de bază"}
                                </strong>
                                {" în rulare și împăturire, uneltele și accesoriile necesare acestor activități, cum să facă în mod corect bucle, cercei ciorchine, brățări pe fir elastic și pe sârmă cu memorie, brățări și cercei din ace cu buclă și cap, cercei din lanț, brățări și cercei din hârtie, inele pe bază de inel și pe sârmă cu memorie, cum să recicleze obiecte vechi din plastic și materialele textile, transformându-le în bijuterii și accesorii vestimentare la modă."}
                                <br />
                                {"\n• Fiindcă își vor îmbunătăți "}
                                <strong>
                                  {"abilități precum precizia, dexteritatea, combinarea culorilor, creativitatea și motricitatea fină."}
                                </strong>
                                <br />
                                {"\n• Fiindcă vom descoperi împreună latura creativă a fiecăruia și o vom transpune într-o creație handmade."}
                                <br />
                                {"\n• Fiindcă ne vom distra și "}
                                <strong>
                                  {"ne vom face prieteni."}
                                </strong>
                                <br />
                                {"\n• Fiindcă vom învăța să lucrăm în echipă, doar într-un curs nimeni nu e complet independent."}
                                <br />
                                {"\n• Fiindcă vor obține niște informații pe care le pot folosi toată viață și aplică în cele mai diverse contexte, chiar și să se distreze cu prietenii lor acasă reluând tehnicile învățate la curs "}
                                <strong>
                                  {"pentru a crea alte accesorii haioase și cadouri speciale pentru persoanele dragi."}
                                </strong>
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
                                  <CourseDetailsCard
  heading={<><h2>
                                        <strong>{"STYLE UP!"}</strong>
                                      </h2></>}
  category={<><p>
                                        <big>
                                          {"CURS DE CREAȚIE ÎN LIMBA ENGLEZĂ"}
                                        </big>
                                      </p></>}
  image={{ src: getContentPageImage("/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-style-up/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image0 + "\")"}}>
                                        <img loading="lazy" decoding={"async"} alt={"Curs de creație în limba engleză STYLE UP!"} src={"/media/26ebb8430a7f6208598b.webp"} />
                                      </div>}
  tariff={{ kind: 'standard', price: {"amount":"70","currency":"Lei","unit":"modul"} }}
  facts={<>
                                      <span>
                                        <p></p>
                                        <ul className="course-facts-list">
                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"}></rect>
                                                <path d={"M7 3v4m10-4v4M3 11h18"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Un modul cuprinde două cursuri"}
                                            </strong>
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"12"} cy={"12"} r={"9"}></circle>
                                                <path d={"M12 7v5l3 2"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Desfășurare: "}
                                            </strong>
                                            {"sâmbătă dimineața de la ora 10.00"}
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
                                            {"90 minute / modul"}
                                          </li>

                                          <li className={"course-fact"}>
                                            <span className={"course-fact-icon"}>
                                              <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                                                <circle cx={"9"} cy={"8"} r={"3"}></circle>
                                                <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                                              </svg>
                                            </span>
                                            <strong>
                                              {"Vârstă: "}
                                            </strong>
                                            {"9 - 11 ani / modul"}
                                          </li>
                                        </ul>
                                        <p>
                                          {"O grupă cuprinde între 4 și 10 copii."}
                                        </p>
                                      </span>
                                    </>}
  action={<>
                                      <a href={"/inscriere-cursuri-pro-erudio/"} title={"Înscrie-te la acest curs"} className={"course-enroll-button"}>
                                        <span>
                                          {"Înscrie-te la acest curs"}
                                        </span>
                                      </a>
                                    </>}
/>
                                  <div>
                                    <div>
                                      <ContentHeading as="h3" data-heading-style="h4" icon={ContentInfoIcon}>
                                        <strong>
                                          {"IMPORTANT:"}
                                        </strong>
                                      </ContentHeading>
                                      <p>
                                        <span>
                                          {"Modulul include toate materialele cu care se lucrează în cadrul cursului. Se poate achiziționa tot pachetul odată sau fiecare modul pe rând. Nu este obligatorie participarea la toate modulele."}
                                        </span>
                                      </p>
                                      <p>
                                        <span>
                                          <em>
                                            {"Este necesară înscrierea copilului cu cel puțin o săptămână înainte."}
                                          </em>
                                        </span>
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
                  </div>
                  <div>
                    <div>
                      <div>
                        <div>
                          <div>
                            <div>
                              <ContentHeading as="h3" icon={ContentPaletteIcon}>
                                {"Alte cursuri de weekend:"}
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
                            <div className={"related-content-grid"}>
                              <a href={"/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-act-out/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-act-out/")} />
                                  <h3>
                                    {"Curs în limba engleză "}<strong>{"Act Out!"}</strong>
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Copiii descoperă primele cuvinte în engleză prin poezii, cântece și activități de interpretare."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-weekend-in-limba-engleza/curs-in-limba-engleza-speak-up/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-weekend-in-limba-engleza/curs-in-limba-engleza-speak-up/")} />
                                  <h3>
                                    {"Curs în limba engleză "}<strong>{"Speak Up!"}</strong>
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Află cum cursanții învață să își organizeze ideile și să se exprime liber și convingător în fața unui public."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-weekend-in-limba-engleza/cursuri-interactive-de-conversatie-cu-profesori-internationali/"} className={"related-content-card"}>
                                <div className="related-content-media isolate">
                                  <CardBackgroundPhoto src={getPageImage("/cursuri-de-weekend-in-limba-engleza/cursuri-interactive-de-conversatie-cu-profesori-internationali/")} />
                                  <h3>
                                    {"Cursuri interactive/de conversație cu profesori internaționali"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>{"Citește despre cursurile interactive cu profesori internaționali, în care cursanții exersează engleza prin conversație."}</p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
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
