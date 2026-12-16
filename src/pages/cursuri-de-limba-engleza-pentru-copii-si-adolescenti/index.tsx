import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from '@/assets/optimized/06b4ffffcac75a-640w.webp';
import heroImage1280w from '@/assets/optimized/06b4ffffcac75a-1280w.webp';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { UsersRound as ContentUsersRoundIcon, Languages as ContentLanguagesIcon, MessageCircle as ContentMessageCircleIcon, Target as ContentTargetIcon, ClipboardCheck as ContentClipboardCheckIcon } from 'lucide-react';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/optimized/06b4ffffcac75a-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';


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
          {"Engleză pentru copii și adolescenți – cursuri"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-blue">
      <section className={"mobile-page-intro"} aria-label={"Engleză pentru copii și adolescenți – cursuri"}>
        <img loading="lazy" src={"/media/8b43fc53b2b0bea56dbc.jpg"} alt={"Engleză pentru copii și adolescenți – cursuri"} decoding={"async"} />
        <h1>
          {"Engleză pentru copii și adolescenți – cursuri"}
        </h1>
      </section>
      <div>
        <div itemProp={"mainContentOfPage"}>
          <ContentHeading as="h2" icon={ContentUsersRoundIcon}>
            {"Engleză pentru copii și adolescenți"}
          </ContentHeading>
          <ArticleIntroduction title={"Engleză pentru copii și adolescenți – cursuri"} label={"Cursuri Pro Erudio"} icon={ContentLanguagesIcon}><p>
            {"Într-o lume conectată, cunoașterea limbii engleze deschide accesul la informație, educație, experiențe culturale și noi oportunități. Dincolo de avantajele pentru viitoarea carieră, aceasta le oferă copiilor și adolescenților libertatea de a comunica, de a explora și de a se implica în lumea din jur cu mai multă încredere."}
          </p></ArticleIntroduction>
          <p>
            {"Inteligența artificială influențează tot mai mult felul în care comunicăm, căutăm informații și învățăm. Cunoașterea limbii engleze facilitează accesul la numeroase resurse și instrumente digitale, inclusiv la cele care pot sprijini învățarea prin conversații, explicații și exerciții suplimentare. Pentru a le folosi cu discernământ, copiii au nevoie să înțeleagă mesajele, să verifice informațiile și să își formuleze propriile idei."}
          </p>
          <p>
            {"La Pro Erudio, îi încurajăm pe copii să descopere limba engleză încă de la vârste mici, prin experiențe de învățare adaptate nevoilor, intereselor și etapei lor de dezvoltare. Construim treptat abilitățile de comunicare și cultivăm curiozitatea, gândirea critică și bucuria de a învăța. Considerăm tehnologia un sprijin valoros atunci când completează îndrumarea profesorului, efortul personal și interacțiunea cu ceilalți."}
          </p>
          <p>
            {"Descoperiți cursurile potrivite vârstei și nivelului de cunoștințe al copilului dumneavoastră."}
          </p>
          <ContentHeading as="h2" icon={ContentLanguagesIcon}>
            {"Cursuri de limba engleză pentru copii de 4–11 ani"}
          </ContentHeading>
          <p>Compară <a href="/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/">cursurile de engleză pentru copii de 4–11 ani</a> pentru a alege grupa potrivită.</p>
          <p>
            {"Primii ani de învățare sunt o ocazie de a construi o relație pozitivă cu limba engleză. Prin contact constant cu aceasta, joc și interacțiune, copiii se familiarizează cu sunetele, cuvintele și expresiile noi și capătă treptat încredere să le folosească."}
          </p>
          <ContentHeading as="h3" icon={ContentMessageCircleIcon}>
            {"Pentru cei mici: joc, descoperire și comunicare"}
          </ContentHeading>
          <p>
            {"Cursurile pentru preșcolari și elevii din clasa pregătitoare și clasa I sunt interactive și pun accent pe înțelegerea mesajelor audiate și exprimarea orală."}
          </p>
          <p>
            {"Prin povești, cântece, jocuri și activități de rol, copiii descoperă limba engleză în contexte variate, apropiate de universul lor. Îi încurajăm să participe, să experimenteze și să se exprime într-o atmosferă prietenoasă."}
          </p>
          <ContentHeading as="h3" icon={ContentTargetIcon}>
            {"Din clasa a II-a: consolidare și noi abilități"}
          </ContentHeading>
          <p>
            {"Începând cu clasa a II-a, introducem treptat activități mai complexe, care dezvoltă citirea, scrierea și folosirea vocabularului și a structurilor gramaticale."}
          </p>
          <p>
            {"Copiii învață să înțeleagă povești, să participe la conversații ghidate, să interpreteze roluri și să redacteze texte scurte după model. Noțiunile noi sunt prezentate prin exemple și activități adaptate vârstei, astfel încât să fie ușor de înțeles și de folosit."}
          </p>
          <ContentHeading as="h3" icon={ContentUsersRoundIcon}>
            {"Grupe mici, atenție pentru fiecare copil"}
          </ContentHeading>
          <p>
            {"Toate cursurile noastre de limba engleză pentru copii se desfășoară în grupe mici (maximum 10 copii), care îi permit profesorului să urmărească progresul fiecărui cursant și să îi ofere sprijinul potrivit."}
          </p>
          <p>
            {"În același timp, interacțiunea cu ceilalți copii creează numeroase ocazii de comunicare, colaborare și învățare împreună. Astfel, fiecare copil are loc să se exprime și să participe activ la lecție."}
          </p>
          <a className={"course-overview-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-in-englishland/"}>
            <div className={"course-overview-photo"}>
              <img decoding={"async"} alt={""} title={"join-us-in-englishland"} src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-in-englishland/") || "/media/ba186fb68963a3d061ef.webp"} loading={"lazy"} />
            </div>
            <div className={"course-overview-body"}>
              <h3>
                <strong>{"Join Us in Englishland"}</strong>
              </h3>
              <p>
                {"Cursuri de limba engleză pentru copii de 4–7 ani"}
              </p>
              <p>
                {"Primii pași în limba engleză încep cu joc, povești și curiozitate. "}<strong>{"Join Us in Englishland"}</strong>{" cultivă interesul și plăcerea de a învăța, punând accent pe înțelegerea mesajelor audiate și pe dezvoltarea comunicării orale."}
              </p>
              <span className={"course-overview-action"}>
                {"Descoperiți cursul "}<strong>{"Join Us in Englishland"}</strong>
                <span aria-hidden={"true"}>
                  {" →"}
                </span>
              </span>
            </div>
          </a>
          <a className={"course-overview-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-for-english/"}>
            <div className={"course-overview-photo"}>
              <img decoding={"async"} alt={""} title={"join-us-for-english"} src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-for-english/") || "/media/db9e89980ce67bfa0506.webp"} loading={"lazy"} />
            </div>
            <div className={"course-overview-body"}>
              <h3>
                <strong>{"Join Us for English"}</strong>
              </h3>
              <p>
                {"Cursuri de limba engleză pentru copii de 8–11 ani"}
              </p>
              <p>
                <strong>{"Join Us for English"}</strong>{" dezvoltă abilitățile de comunicare și cultivă plăcerea de a învăța limba engleză. Prin activități interactive, adaptate vârstei și nivelului de cunoștințe, copiii își consolidează înțelegerea mesajelor orale și scrise, își îmbogățesc vocabularul și capătă mai multă încredere în exprimare."}
              </p>
              <p>
                {"Jocurile, conversațiile și proiectele se îmbină cu exerciții de citire, scriere și gramatică, oferind o bază solidă pentru următoarele etape de învățare."}
              </p>
              <span className={"course-overview-action"}>
                {"Descoperiți cursul "}<strong>{"Join Us for English"}</strong>
                <span aria-hidden={"true"}>
                  {" →"}
                </span>
              </span>
            </div>
          </a>
          <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
            {"Cursuri de engleză — pregătire pentru examene"}
          </ContentHeading>
          <p>
            {"Cunoașterea limbii engleze deschide oportunități, iar o certificare recunoscută internațional poate confirma competențele dobândite."}
          </p>
          <p>
            {"Pregătirea pentru un examen oferă un obiectiv concret și un parcurs structurat de învățare. Cursanții își dezvoltă abilitățile de ascultare, citire, scriere și vorbire și se familiarizează cu cerințele evaluării."}
          </p>
          <ContentHeading as="h3" icon={ContentClipboardCheckIcon}>
            {"Alegerea examenului potrivit"}
          </ContentHeading>
          <p>
            {"Examenele Cambridge English, IELTS și TOEFL răspund unor nevoi educaționale diferite. Alegerea depinde de nivelul cursantului, de obiectivele sale și de cerințele instituției la care dorește să studieze."}
          </p>
          <ul>
            <li>
              {"Certificatele Cambridge English nu au termen de expirare, însă instituțiile care le solicită pot stabili propriile condiții privind vechimea rezultatelor."}
            </li>
            <li>
              {"Rezultatele IELTS sunt recomandate pentru utilizare în interval de doi ani, iar instituțiile pot avea reguli proprii de acceptare."}
            </li>
            <li>
              {"Rezultatele TOEFL sunt valabile doi ani de la data testului."}
            </li>
          </ul>
          <ContentHeading as="h3" icon={ContentLanguagesIcon}>
            {"Recunoaștere și echivalare"}
          </ContentHeading>
          <p>
            {"În România, rezultatele obținute la anumite examene Cambridge English, IELTS și TOEFL pot fi folosite pentru echivalarea probei de evaluare a competențelor lingvistice de la Bacalaureat, cu respectarea cerințelor privind tipul examenului, punctajul și valabilitatea rezultatelor."}
          </p>
          <p>
            {"De asemenea, anumite certificate Cambridge English pot permite echivalarea probei de limba engleză pentru admiterea în clasa a V-a cu program intensiv și în clasa a IX-a cu predare în regim bilingv, în condițiile metodologiilor aplicabile."}
          </p>
          <p>
            {"La Pro Erudio, pregătirea pentru examene urmărește atât familiarizarea cu formatul și cerințele acestora, cât și dezvoltarea unor competențe de comunicare pe care cursanții să le folosească dincolo de examen."}
          </p>
          <a className={"course-overview-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ketpet/"}>
            <div className={"course-overview-photo"}>
              <img decoding={"async"} alt={""} title={"Head For Key/Preliminary"} src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ketpet/") || "/media/3532b952a4ad5086a667.webp"} loading={"lazy"} />
            </div>
            <div className={"course-overview-body"}>
              <h3>
                {"Head For Key/Preliminary"}
              </h3>
              <p>
                {"Cursuri de limba engleză"}
              </p>
              <p>
                {"pentru copii de 12–14 ani"}
              </p>
              <span className={"course-overview-action"}>
                {"Descoperă cursul"}
                <span aria-hidden={"true"}>
                  {" →"}
                </span>
              </span>
            </div>
          </a>
          <a className={"course-overview-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-fce-cae-cpe/"}>
            <div className={"course-overview-photo"}>
              <img decoding={"async"} alt={""} title={"head-for-cae"} src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-fce-cae-cpe/") || "/media/196b3e7584562aaeef25.webp"} loading={"lazy"} />
            </div>
            <div className={"course-overview-body"}>
              <h3>
                {"FCE/CAE/CPE"}
              </h3>
              <p>
                {"Cursuri de limba engleză"}
              </p>
              <p>
                {"pentru adolescenți de 14"}
                {"–19 ani"}
              </p>
              <span className={"course-overview-action"}>
                {"Descoperă cursul"}
                <span aria-hidden={"true"}>
                  {" →"}
                </span>
              </span>
            </div>
          </a>
          <a className={"course-overview-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ielts/"}>
            <div className={"course-overview-photo"}>
              <img decoding={"async"} alt={""} title={"ielts1"} src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ielts/") || "/media/2f3f639825d48c18447c.webp"} loading={"lazy"} />
            </div>
            <div className={"course-overview-body"}>
              <h3>
                <strong>{"HEAD FOR IELTS"}</strong>
              </h3>
              <p>
                {"Cursuri de limba engleză"}
              </p>
              <p>
                {"pentru copii de 17 ani și peste"}
              </p>
              <span className={"course-overview-action"}>
                {"Descoperă cursul"}
                <span aria-hidden={"true"}>
                  {" →"}
                </span>
              </span>
            </div>
          </a>
          <a className={"course-overview-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-pentru-tineri-head-for-toefl/"}>
            <div className={"course-overview-photo"}>
              <img decoding={"async"} alt={""} title={"toefl"} src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-pentru-tineri-head-for-toefl/") || "/media/566dc7064afbda810e16.webp"} loading={"lazy"} />
            </div>
            <div className={"course-overview-body"}>
              <h3>
                <strong>{"HEAD FOR TOEFL"}</strong>
              </h3>
              <p>
                {"Cursuri de limba engleză"}
              </p>
              <p>
                {"pentru copii de 17 ani și peste"}
              </p>
              <span className={"course-overview-action"}>
                {"Descoperă cursul"}
                <span aria-hidden={"true"}>
                  {" →"}
                </span>
              </span>
            </div>
          </a>
          <section className={"course-overview-preparation"}>
            <h2>
              {"Pregătire examene Cambridge"}
            </h2>
            <a className={"course-overview-card"} href={"/modul-optional-de-pregatire-pentru-examenele-cambridge-english/"}>
              <div className={"course-overview-photo"}>
                <img src={getPageImage("/modul-optional-de-pregatire-pentru-examenele-cambridge-english/") || "/media/908d043eaae783555328.webp"} alt={""} loading={"lazy"} />
              </div>
              <div className={"course-overview-body"}>
                <h3>
                  {"Modul opțional de pregătire pentru examenele Cambridge English"}
                </h3>
                <p>
                  {"Pregătire suplimentară pentru participanții la examenele Cambridge English, cu accent pe cerințele și formatul examenului."}
                </p>
                <span className={"course-overview-action"}>
                  {"Vezi detaliile"}
                  <span aria-hidden={"true"}>
                    {" →"}
                  </span>
                </span>
              </div>
            </a>
            <a className={"course-overview-card"} href={"/cambridge-mock-tests/"}>
              <div className={"course-overview-photo"}>
                <img src={getPageImage("/cambridge-mock-tests/") || "/media/300e525a923d16f42579.webp"} alt={""} loading={"lazy"} />
              </div>
              <div className={"course-overview-body"}>
                <h3>
                  {"Cambridge Mock Tests"}
                </h3>
                <p>
                  {"Teste digitale și simulări pentru familiarizarea cu structura examenelor Cambridge, tipurile de exerciții și gestionarea timpului."}
                </p>
                <span className={"course-overview-action"}>
                  {"Vezi detaliile"}
                  <span aria-hidden={"true"}>
                    {" →"}
                  </span>
                </span>
              </div>
            </a>
            <a className={"course-overview-card"} href={"/cursuri-de-weekend-in-limba-engleza/cursuri-interactive-de-conversatie-cu-profesori-internationali/"}>
              <div className={"course-overview-photo"}>
                <img src={getPageImage("/cursuri-de-weekend-in-limba-engleza/cursuri-interactive-de-conversatie-cu-profesori-internationali/") || "/media/99876222307e4dabdad5.webp"} alt={""} loading={"lazy"} />
              </div>
              <div className={"course-overview-body"}>
                <h3>
                  {"Cursuri interactive/de conversație cu profesori internaționali"}
                </h3>
                <p>
                  {"Cursuri de conversație în weekend, cu trainer internațional, pentru copii cu un nivel de engleză cel puțin elementar."}
                </p>
                <span className={"course-overview-action"}>
                  {"Vezi detaliile"}
                  <span aria-hidden={"true"}>
                    {" →"}
                  </span>
                </span>
              </div>
            </a>
          </section>
        </div>
      </div>
    </article>
  </ContentPageLayout>;
}
