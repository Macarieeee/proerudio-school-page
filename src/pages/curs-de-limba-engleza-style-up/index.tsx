import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import ContentPageLayout from '@/components/ContentPageLayout';
import image0 from "@/assets/about-classroom.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <img src={"https://www.proerudio.ro/wp-content/uploads/2016/01/Curs-de-creatie-in-limba-engleza-STYLE-UP.jpg"} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
    <article className={"page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10"}>
      <section className={"mobile-page-intro"} aria-label={"Curs de creație în limba engleză Style Up!"}>
        <img src={"https://www.proerudio.ro/wp-content/uploads/2016/01/Curs-de-creatie-in-limba-engleza-STYLE-UP.jpg"} alt={"Curs de creație în limba engleză Style Up!"} decoding={"async"} />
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
                                <img decoding={"async"} alt={"Curs de creație în limba engleză STYLE UP!"} title={"Curs de creație în limba engleză STYLE UP!"} srcSet={"https://www.proerudio.ro/wp-content/uploads/2016/01/Curs-de-creatie-in-limba-engleza-STYLE-UP.jpg 870w, https://www.proerudio.ro/wp-content/uploads/2016/01/Curs-de-creatie-in-limba-engleza-STYLE-UP-300x157.jpg 300w, https://www.proerudio.ro/wp-content/uploads/2016/01/Curs-de-creatie-in-limba-engleza-STYLE-UP-768x401.jpg 768w, https://www.proerudio.ro/wp-content/uploads/2016/01/Curs-de-creatie-in-limba-engleza-STYLE-UP-260x136.jpg 260w, https://www.proerudio.ro/wp-content/uploads/2016/01/Curs-de-creatie-in-limba-engleza-STYLE-UP-50x26.jpg 50w, https://www.proerudio.ro/wp-content/uploads/2016/01/Curs-de-creatie-in-limba-engleza-STYLE-UP-144x75.jpg 144w"} sizes={"(max-width:767px) 480px, (max-width:870px) 100vw, 870px"} src={"https://www.proerudio.ro/wp-content/uploads/2016/01/Curs-de-creatie-in-limba-engleza-STYLE-UP.jpg"} />
                              </div>
                            </figure>
                          </div>
                          <div>
                            <div>
                              <h2>
                                {"Curs de creație în limba engleză"}
                                <span>
                                  <strong>{"STYLE UP!"}</strong>
                                </span>
                              </h2>
                            </div>
                          </div>
                          <div>
                            <div>
                              <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"false"} data-share={"false"}></div>
                            </div>
                          </div>
                          <div>
                            <div>
                              <h5>
                                <strong>
                                  {"Cursuri de weekend pentru copii."}
                                </strong>
                              </h5>
                              <p>
                                {"Cursul de creație în limba engleză "}<strong>{"Style Up!"}</strong>{" este o combinație de stiluri și tehnici, teorie și practică, materiale și resurse creative. Participarea la acest curs nu necesită experiență, ci doar "}
                                <strong>
                                  {"entuziasm și dorința de a descoperi lucruri noi"}
                                </strong>
                                {" folosind în același timp pentru comunicare cunoștințele de limba engleză."}
                              </p>
                              <p>
                                {"Aici le vom arată copiilor cum să îmbine materialele și culorile pentru a crea modele unice pe care le pot lua cu ei acasă. Noutatea constă în faptul că profesorul va utiliza "}
                                <strong>
                                  {"exclusiv limba engleză"}
                                </strong>
                                {" pentru a da explicații și sprijini copiii în timpul activităților, iar copiii vor fi încurajați prin recompense să folosească limba engleză și între ei."}
                              </p>
                              <p>
                                {"Iată ce cuprinde fiecare din cele patru module propuse:"}
                              </p>
                              <p>
                                {"1) Bijuterii din mărgele "}
                                <strong>
                                  {"(Beading Passion)"}
                                </strong>
                                <br />
                                {"\nÎnvață să creezi cercei, coliere, pandantive, broșe și brățări la modă pentru a-ți largi colecția cu accesorii pe gustul tău sau pentru a le oferi persoanelor dragi din jurul tău."}
                              </p>
                              <p>
                                {"2) Accesorii din hârtie "}
                                <strong>
                                  {"(Paper Crafting Fans)"}
                                </strong>
                                <br />
                                {"\nArtă împăturirii hârtiei poate fi o activitate distractivă atunci când obții accesorii, dar și practică atunci când înveți să împachetezi un cadou sau să confecționezi o coperta de carte."}
                              </p>
                              <p>
                                {"3) Artizanat din obiecte reciclate "}
                                <strong>
                                  {"( Recycling Addict)"}
                                </strong>
                                <br />
                                {"\nGândește-te de două ori înainte de a aruncă obiecte cum ar fi sticle de plastic, nasturi, cartoane, doze și alte ambalaje, sau chiar rochii, cămăși care ți-au rămas mici și eșarfe mai vechi. Vino la cursul nostru și vei află ce lucruri minunate pot ieși din “resturi” sau cât de simplu este să dai încă o șansă textilelor vechi."}
                              </p>
                              <p>
                                {"4) Secretele Quilling-ului "}
                                <strong>
                                  {"( Quilling Secrets)"}
                                </strong>
                                <br />
                                {"\nÎți place să migălești și te încânta combinațiile de culori? Atunci încearcă această activitate relaxantă și vei fi uimit ce obiecte de decor, accesorii și felicitări artizanat vor ieși din mâinile tale."}
                              </p>
                              <h5>
                                {"De ce v-ați înscrie copiii la cursul de creație "}<strong>{"Style Up!"}</strong>{"?"}
                              </h5>
                              <p>
                                {"• Fiindcă "}
                                <strong>
                                  {"vor exersa folosirea limbii engleze într-un context inedi"}
                                </strong>
                                {"t. Dacă sunt începători, nu va faceți griji! Este suficient pentru început să asocieze explicația cu demonstrația și sigur vor pleca acasă și cu câteva cuvinte nou-achiziționate din limba engleză."}
                                <br />
                                {"\n• Fiindcă "}
                                <strong>
                                  {"vor învață"}
                                </strong>
                                <strong>
                                  {"tehnici de baza"}
                                </strong>
                                {" în rulare și împăturire, uneltele și accesoriile necesare acestor activități, cum să facă în mod corect bucle, cercei ciorchine, brățări pe fir elastic și pe sârmă cu memorie, brățări și cercei din ace cu buclă și cap, cercei din lanț, brățări și cercei din hârtie, inele pe baza de inel și pe sârmă cu memorie,cum să recicleze obiecte vechi din plastic și materialele textile, transformându-le în bijuterii și accesorii vestimentare la modă."}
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
                                {"\n• Fiindcă vom învață să lucrăm în echipa, doar într-un curs nimeni nu e complet independent."}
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
                                      <h4>
                                        {"Detalii organizatorice:"}
                                      </h4>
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
                                  <CourseDetailsCard>
                                    <div className={"course-details-header"}>
                                      <div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image0 + "\")"}}>
                                        <img decoding={"async"} alt={"Curs de creație în limba engleză STYLE UP!"} src={"https://www.proerudio.ro/wp-content/uploads/2016/01/style-up.jpg"} />
                                      </div>
                                      <h2>
                                        <strong>{"STYLE UP!"}</strong>
                                      </h2>
                                      <div className={"course-price"}>
                                        <sup>
                                          {"Lei"}
                                        </sup>
                                        <span>
                                          {"70"}
                                        </span>
                                        <sup>
                                          {"Modul"}
                                        </sup>
                                      </div>
                                      <hr />
                                      <p>
                                        <big>
                                          {"CURS DE CREAȚIE ÎN LIMBA ENGLEZĂ"}
                                        </big>
                                      </p>
                                    </div>
                                    <div className={"course-details-facts"}>
                                      <span>
                                        <p></p>
                                        <ul>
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
                                    </div>
                                    <div className={"course-details-footer"}>
                                      <a href={"/inscriere-cursuri-pro-erudio/"} title={"Înscrie-te la acest curs"} className={"course-enroll-button"}>
                                        <span>
                                          {"Înscrie-te la acest curs"}
                                        </span>
                                      </a>
                                    </div>
                                  </CourseDetailsCard>
                                  <div>
                                    <div>
                                      <h4>
                                        <strong>
                                          {"IMPORTANT:"}
                                        </strong>
                                      </h4>
                                      <p>
                                        <span>
                                          {"Modulul include toate materialele cu care se lucreazăîn cadrul cursului. Se poate achiziționa tot pachetul odată sau fiecare modul pe rând. Nu este obligatorie participarea la toate modulele."}
                                        </span>
                                      </p>
                                      <p>
                                        <span>
                                          <em>
                                            {"Este necesara înscrierea copilului cu cel puțin o săptămânăînainte."}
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
                              <h3>
                                {"Alte cursuri de weekend:"}
                              </h3>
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
                                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/cursuri-de-weekend-in-limba-engleza/curs-de-limba-engleza-act-out/")}")`}}>
                                  <h3>
                                    {"Curs în limba engleză "}<strong>{"Act Out!"}</strong>
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>
                                    {"Poeziile și cântecelele englezești clasice pentru copii (celebrele nursery rhymes și chants), îi vor ajută pe copiii dumneavoastă să învețe primele cuvinte și noțiuni în limba engleză într-un mod plăcut. Elementul nou constă în dramatizarea textelor, fiecare poezie fiind transpusă de grupul de copii în scurte scenete jucate chiar de ei."}
                                  </p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-weekend-in-limba-engleza/curs-in-limba-engleza-speak-up/"} className={"related-content-card"}>
                                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/cursuri-de-weekend-in-limba-engleza/curs-in-limba-engleza-speak-up/")}")`}}>
                                  <h3>
                                    {"Curs în limba engleză "}<strong>{"Speak Up!"}</strong>
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>
                                    {"Cursul pe care vi-l propunem este o inițiere în artă retoricii fiindcă nu este niciodată prea devreme să înveți cum să-ți argumentezi propriul punct de vedere, cum să-ți organizezi un discurs, cum să improvizezi pe o tema dată, cum să iei un interviu și să răspunzi la întrebări incomode fără să clipești."}
                                  </p>
                                  <span className={"related-content-action"}>
                                    {"Vezi cursul"}
                                    <span aria-hidden={"true"}>
                                      {"→"}
                                    </span>
                                  </span>
                                </div>
                              </a>
                              <a href={"/cursuri-de-weekend-in-limba-engleza/cursuri-interactive-de-conversatie-cu-profesori-internationali/"} className={"related-content-card"}>
                                <div className={"related-content-media"} style={{"backgroundImage": `url("${getPageImage("/cursuri-de-weekend-in-limba-engleza/cursuri-interactive-de-conversatie-cu-profesori-internationali/")}")`}}>
                                  <h3>
                                    {"Cursuri interactive/de conversație cu profesori internaționali"}
                                  </h3>
                                </div>
                                <div className={"related-content-body"}>
                                  <span className={"related-content-badge"}>
                                    {"Cursuri Pro Erudio"}
                                  </span>
                                  <p>
                                    {"Optica părinților și cea a profesorilor cu privire la modul în care ar trebui învățată o limbă străină în zilele noastre diferă extrem de mult: de la părerea că tot ce ai nevoie este să petreci timp într-o țară în care limba maternă este limba țintă a cursantului, până la părerea că așa cum noi am învățat totul din cărți, copiii noștri trebuie să procedeze la fel, ajutați fiind de toate resursele tehnologiei moderne de care noi, evident, nu ne-am bucurat în anii școlii."}
                                  </p>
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
