import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { approvedCourseFacts } from '@/data/approved-course-facts';
import heroImage640w from '@/assets/optimized/f052c8ee8b8ed3-640w.webp';
import heroImage1280w from '@/assets/optimized/f052c8ee8b8ed3-1280w.webp';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ArticleIntroduction, ContentHeading } from '@/components/ContentPresentation';
import { ClipboardCheck as ContentClipboardCheckIcon, Wallet as ContentWalletIcon, PencilLine as ContentPencilLineIcon, Info as ContentInfoIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
import ImportantNotice from '@/components/ImportantNotice';
import OptionalExamNotice from '@/components/OptionalExamNotice';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/optimized/f052c8ee8b8ed3-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';
import image1 from "@/assets/about-classroom.jpg";
import image2 from "@/assets/curriculum-students.jpg";
import image3 from "@/assets/facility-auditorium.jpg";
import image4 from "@/assets/programs-student.jpg";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body py-16 md:py-20" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground"}>
      <ResponsivePhoto variant="hero" srcSet={`${heroImage640w} 640w, ${heroImage1280w} 1280w, ${heroImage} 1920w`} sizes="100vw" src={heroImage} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
      <div className={"absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20"}></div>
      <div className={"container relative mx-auto px-4 py-20 md:py-24"}>
        <div className={"max-w-4xl text-background"}>
          <a className={"mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80 transition-colors hover:text-background"} href={"/"}>
            <svg xmlns={"http://www.w3.org/2000/svg"} width={"24"} height={"24"} viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} className={"lucide lucide-arrow-left h-4 w-4"}>
              <path d={"m12 19-7-7 7-7"}></path>
              <path d={"M19 12H5"}></path>
            </svg>
            {" Înapoi la pagina principală"}
          </a>
          <p className={"mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
            {"Cursuri pentru adolescenți de 16–19 ani"}
          </p>
          <h1 className={"mb-6 text-4xl font-bold leading-tight md:text-6xl"}>
            <strong>{"Head for IELTS"}</strong>
          </h1>
          <p className={"max-w-3xl text-lg leading-relaxed text-background/90 md:text-xl"}>
            {"Engleză pentru parcursul tău academic."}
            <br />
            {"Disponibil la sediu și online."}
          </p>
        </div>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 text-card-foreground shadow-sm md:p-10 structured-content content-theme-blue">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Head for IELTS — pregătire pentru următorul pas"}>
        <h1>
          <strong>{"Head for IELTS"}</strong>
        </h1>
        <p>
          {"Engleză pentru parcursul tău academic."}
          <br />
          {"Disponibil la sediu și online."}
        </p>
      </section>
      <div>
        <ArticleIntroduction title={"Curs de limba engleză Head for IELTS"} label={"Pregătire și evaluare"} icon={ContentClipboardCheckIcon}><p>
          {"Îți dorești să studiezi în străinătate sau ai nevoie de o certificare a competențelor tale de limba engleză? Cursul "}
          <strong>
            {"Head for IELTS"}
          </strong>
          {" te ajută să îți organizezi pregătirea în funcție de obiectivul tău și să abordezi testul cu mai multă siguranță."}
        </p></ArticleIntroduction>
        <p>
          {"Îmbinăm dezvoltarea cunoștințelor de engleză cu exersarea cerințelor specifice IELTS, astfel încât să înțelegi ce ai de făcut la fiecare probă și cum îți poți îmbunătăți performanța."}
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Ce este IELTS?"}
        </ContentHeading>
        <p>
          <strong>
            {"IELTS — International English Language Testing System"}
          </strong>
          {" este un test internațional care evaluează patru competențe de limba engleză: "}
          <strong>
            {"ascultare, citire, scriere și vorbire"}
          </strong>
          {"."}
        </p>
        <p>
          {"Există două variante principale:"}
        </p>
        <ul>
          <li>
            <strong>
              {"IELTS Academic"}
            </strong>
            {" — destinat, în principal, celor care doresc să urmeze studii universitare sau postuniversitare și celor care au nevoie de certificare pentru anumite profesii."}
          </li>
          <li>
            <strong>
              {"IELTS General Training"}
            </strong>
            {" — utilizat pentru anumite proceduri de migrație, formare și studii sub nivel universitar."}
          </li>
        </ul>
        <p>
          {"Alegerea variantei trebuie făcută în funcție de cerințele instituției sau autorității căreia îi vei prezenta rezultatul."}
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Cum este structurat testul?"}
        </ContentHeading>
        <ContentHeading as="h3" icon={ContentClipboardCheckIcon}>
          {"IELTS cuprinde patru probe:"}
        </ContentHeading>
        <ul>
          <li>
            <strong>
              {"Listening"}
            </strong>
            {" — înțelegerea mesajelor audiate;"}
          </li>
          <li>
            <strong>
              {"Reading"}
            </strong>
            {" — înțelegerea textelor scrise;"}
          </li>
          <li>
            <strong>
              {"Writing"}
            </strong>
            {" — redactarea unor texte conform cerințelor;"}
          </li>
          <li>
            <strong>
              {"Speaking"}
            </strong>
            {" — comunicare orală în cadrul unui interviu cu un examinator."}
          </li>
        </ul>
        <p>
          {"Durata totală este de aproximativ "}
          <strong>
            {"2 ore și 45 de minute"}
          </strong>
          {", iar proba de Speaking durează "}
          <strong>
            {"11–14 minute"}
          </strong>
          {". Programarea exactă a probelor este comunicată de centrul de examinare."}
        </p>
        <p>
          {"Probele de Listening și Speaking sunt comune celor două variante, în timp ce Reading și Writing au cerințe diferite."}
        </p>
        <ContentHeading as="h2" icon={ContentWalletIcon}>
          {"Cum se interpretează rezultatele?"}
        </ContentHeading>
        <p>
          {"IELTS folosește o "}
          <strong>
            {"scală de punctaj de la 0 la 9"}
          </strong>
          {", cu scoruri întregi sau jumătăți de bandă. Primești un rezultat pentru fiecare competență și un scor general."}
        </p>
        <p>
          {"Nu există un prag unic de promovare: fiecare universitate, organizație sau autoritate stabilește scorul necesar și poate solicita rezultate minime pentru fiecare probă."}
        </p>
        <p>
          {"Ca reper orientativ, scorurile se raportează la Cadrul European Comun de Referință pentru Limbi astfel:"}
        </p>
        <table>
          <caption className="sr-only">Corespondență orientativă între nivelurile CEFR și scorurile IELTS</caption>
          <thead>
            <tr>
              <th scope={"col"}>
                {"Nivel CEFR"}
              </th>
              <th scope={"col"}>
                {"Scor IELTS orientativ"}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope={"row"}>
                {"B1"}
              </th>
              <td>
                {"4,0–5,0"}
              </td>
            </tr>
            <tr>
              <th scope={"row"}>
                {"B2"}
              </th>
              <td>
                {"5,5–6,5"}
              </td>
            </tr>
            <tr>
              <th scope={"row"}>
                {"C1"}
              </th>
              <td>
                {"7,0–8,0"}
              </td>
            </tr>
            <tr>
              <th scope={"row"}>
                {"C2"}
              </th>
              <td>
                {"8,5–9,0"}
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          {"Această corespondență este orientativă; pentru înscriere contează cerințele exacte ale instituției alese."}
        </p>
        <p>
          {"Rezultatele IELTS sunt recomandate pentru utilizare în termen de "}
          <strong>
            {"doi ani de la susținerea testului"}
          </strong>
          {". Instituțiile care le acceptă pot avea propriile reguli privind vechimea acestora."}
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Cum te ajutăm să te pregătești?"}
        </ContentHeading>
        <ul>
          <li>
            <strong>
              {"Clarificăm obiectivul."}
            </strong>
            {" Analizăm cerințele programului sau instituției vizate și discutăm diferențele dintre IELTS și TOEFL, dacă ambele sunt acceptate."}
          </li>
          <li>
            <strong>
              {"Îți consolidăm nivelul de engleză."}
            </strong>
            {" Lucrăm la vocabular, gramatică și la toate cele patru competențe evaluate."}
          </li>
          <li>
            <strong>
              {"Exersăm formatul testului."}
            </strong>
            {" Te familiarizezi cu sarcinile și criteriile de evaluare și înveți strategii pentru fiecare probă."}
          </li>
          <li>
            <strong>
              {"Antrenăm gestionarea timpului."}
            </strong>
            {" Înveți să prioritizezi, să păstrezi un ritm potrivit și să îți verifici răspunsurile."}
          </li>
          <li>
            <strong>
              {"Dezvoltăm exprimarea clară și argumentată."}
            </strong>
            {" Exersăm organizarea ideilor, redactarea și susținerea unui punct de vedere."}
          </li>
          <li>
            <strong>
              {"Construim o pregătire organizată."}
            </strong>
            {" Prin exercițiu, feedback și simulări, te ajutăm să gestionezi mai bine presiunea evaluării."}
          </li>
          <li>
            <strong>
              {"Susținem studiul individual."}
            </strong>
            {" Îți recomandăm resurse online și materiale de pregătire potrivite obiectivelor tale."}
          </li>
        </ul>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Suntem alături de tine la fiecare etapă"}
        </ContentHeading>
        <ContentHeading as="h3" icon={ContentPencilLineIcon}>
          {"Înainte de înscrierea la test:"}
        </ContentHeading>
        <ul>
          <li>
            {"organizăm "}
            <strong>
              {"o simulare la sediul nostru"}
            </strong>
            {", pentru a te familiariza cu desfășurarea probelor;"}
          </li>
          <li>
            {"redactăm "}
            <strong>
              {"rapoarte de evaluare"}
            </strong>
            {", care evidențiază punctele forte și aspectele de consolidat;"}
          </li>
          <li>
            {"te sprijinim în "}
            <strong>
              {"procesul de înscriere"}
            </strong>
            {"."}
          </li>
        </ul>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Este IELTS potrivit pentru tine?"}
        </ContentHeading>
        <p>
          {"Alegerea pornește de la scopul pentru care ai nevoie de test și de la cerințele instituției vizate. Discutăm apoi particularitățile probelor și modul în care te poți pregăti pentru ele."}
        </p>
        <p>
          {"La IELTS Academic, de exemplu, prima sarcină de Writing presupune descrierea unor informații vizuale, precum grafice, tabele, diagrame sau procese. În cadrul cursului, înveți să selectezi informațiile relevante și să le prezinți clar și structurat."}
        </p>
        <p>
          {"IELTS este disponibil și "}
          <strong>
            {"pe computer"}
          </strong>
          {". Formatul și opțiunile de susținere trebuie verificate la centrul ales, împreună cu datele disponibile și taxa de examinare."}
        </p>
        <p>
          <strong>
            {"Pornim de la planurile tale și construim împreună un parcurs de pregătire către scorul de care ai nevoie."}
          </strong>
        </p>
        <ContentHeading as="h3" data-heading-style="h4" icon={ContentInfoIcon}>
          {"Detalii organizatorice:"}
        </ContentHeading>
        <p></p>
        <OptionalExamNotice />
        <CourseDetailsCard
  heading={<><h2>
              <strong>{"HEAD FOR IELTS"}</strong>
            </h2></>}
  category={<><p>
              <big>
                {"CURS DE LIMBA ENGLEZĂ"}
              </big>
            </p></>}
  image={{ src: getContentPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ielts/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image1 + "\")"}}>
              <img loading="lazy" src={image1 + ""} alt={""} />
            </div>}
  tariff={{ kind: 'standard', price: {"amount":"130","currency":"Lei","unit":"curs (2 ore)"} }}
  facts={<>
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
                  {"Durata unui curs: "}
                </strong>
                {" 120 de minute"}
              </li>

              <li className={"course-fact"}>
                <span className={"course-fact-icon"}>
                  <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"}></rect>
                    <path d={"M7 3v4m10-4v4M3 11h18"}></path>
                  </svg>
                </span>
                <strong>
                  {"Frecvența: "}
                </strong>
                {"un curs / săptămână"}
              </li>

              <li className={"course-fact"}>
                <span className={"course-fact-icon"}>
                  <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <circle cx={"9"} cy={"8"} r={"3"}></circle>
                    <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                  </svg>
                </span>
                <strong>
                  {"Număr de participanți: "}
                </strong>
                {"maximum 10 în grupă"}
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
                {" 17 ani și peste"}
              </li>
            </ul>
            <p></p>
          </>}
  action={<>
            <a href="/inscriere-cursuri-pro-erudio/?course=curs-de-limba-engleza-head-for-ielts#inscriere" className={"course-enroll-button"}>
              {"Înscrie-te la acest curs"}
            </a>
          </>}
/>
        <p></p>
        <ImportantNotice title="Modalități de plată">
        <p>
          {"Taxa cursurilor se poate achita în cont sau la casierie sediu Coșbuc:"}
        </p>
        <ul>
          <li>
            {"Integral până pe 28 septembrie (10% reducere), "}
            <strong>
              {"4095 lei"}
            </strong>
          </li>
          <li>
            {"în 5 tranșe egale (septembrie, noiembrie, ianuarie, martie și mai) (5% reducere), 864 lei/tranșă plată."}
          </li>
          <li>
            {"Lunar până pe data de 5 a fiecarei luni prin înmulțirea numărului maxim de cursuri din lună cu prețul pe curs."}
          </li>
        </ul>
</ImportantNotice>
      </div>
      <section className={"not-prose mt-14 border-t pt-10"}>
        <div className={"mb-6"}>
          <p className={"mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary"}>
            {"Continuă pregătirea"}
          </p>
          <ContentHeading as="h2" icon={ContentUsersRoundIcon} className={"!m-0 !border-0 !p-0 !text-xl font-bold !text-foreground md:!text-2xl"}>
            {"Alte cursuri pentru copii de 12–19 ani"}
          </ContentHeading>
        </div>
        <div id={":r0:"} className={"related-content-grid"}>
          <a className={"related-content-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ketpet/"}>
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ketpet/")} />
              <h3>
                <strong>{"Head For Key/Preliminary"}</strong>{" — pregătire pentru examenele Cambridge English"}
              </h3>
            </div>
            <div className={"related-content-body"}>
              <span className={"related-content-badge"}>
                {approvedCourseFacts.keyPreliminary.ageLabel}
              </span>
              <p>{"Pregătire pentru A2 Key for Schools și B1 Preliminary for Schools. Află cum exersează cursanții competențele și formatul examenului."}</p>
              <span className={"related-content-action"}>
                {"Vezi cursul"}
                <span aria-hidden={"true"}>
                  {"→"}
                </span>
              </span>
            </div>
          </a>
          <a className={"related-content-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-fce-cae-cpe/"}>
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-fce-cae-cpe/")} />
              <h3>
                <strong>{"Head for FCE/CAE/CPE"}</strong>{" — engleză pentru noi perspective"}
              </h3>
            </div>
            <div className={"related-content-body"}>
              <span className={"related-content-badge"}>
                {"12–19 ani"}
              </span>
              <p>{"Explorează programul de pregătire pentru examenele Cambridge English B2 First, C1 Advanced și C2 Proficiency."}</p>
              <span className={"related-content-action"}>
                {"Vezi cursul"}
                <span aria-hidden={"true"}>
                  {"→"}
                </span>
              </span>
            </div>
          </a>
          <a className={"related-content-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-pentru-tineri-head-for-toefl/"}>
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-pentru-tineri-head-for-toefl/")} />
              <h3>
                <strong>{"Head for TOEFL"}</strong>{" — engleză pentru parcursul tău academic"}
              </h3>
            </div>
            <div className={"related-content-body"}>
              <span className={"related-content-badge"}>
                {"12–19 ani"}
              </span>
              <p>{"Descoperă cursul de engleză pentru tinerii care vor să își consolideze competențele și să se pregătească pentru examenul TOEFL."}</p>
              <span className={"related-content-action"}>
                {"Vezi cursul"}
                <span aria-hidden={"true"}>
                  {"→"}
                </span>
              </span>
            </div>
          </a>
        </div>
      </section>
    </article>
  </ContentPageLayout>;
}
