import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { approvedCourseFacts } from '@/data/approved-course-facts';
import heroImage640w from '@/assets/optimized/00e9c0994828c5-640w.webp';
import heroImage1280w from '@/assets/optimized/00e9c0994828c5-1280w.webp';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ArticleIntroduction, ContentHeading } from '@/components/ContentPresentation';
import { ClipboardCheck as ContentClipboardCheckIcon, Wallet as ContentWalletIcon, UsersRound as ContentUsersRoundIcon, Info as ContentInfoIcon } from 'lucide-react';
import ImportantNotice from '@/components/ImportantNotice';
import OptionalExamNotice from '@/components/OptionalExamNotice';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/optimized/00e9c0994828c5-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';
import image1 from "@/assets/about-classroom.jpg";
import image2 from "@/assets/curriculum-students.jpg";
import image3 from "@/assets/facility-auditorium.jpg";
import image4 from "@/assets/facility-library.jpg";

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
            {"Cursuri pentru adolescenți de 16 - 19 ani"}
          </p>
          <h1 className={"mb-6 text-4xl font-bold leading-tight md:text-6xl"}>
            <strong>{"Head for TOEFL"}</strong>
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
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Head for TOEFL — engleză pentru parcursul tău academic"}>
        <h1>
          <strong>{"Head for TOEFL"}</strong>
        </h1>
        <p>
          {"Engleză pentru parcursul tău academic."}
          <br />
          {"Disponibil la sediu și online."}
        </p>
      </section>
      <div>
        <ArticleIntroduction title={"Curs de limba engleză pentru tineri HEAD FOR TOEFL"} label={"Pregătire și evaluare"} icon={ContentClipboardCheckIcon}><p>
          {"Îți dorești să studiezi în străinătate și ai nevoie de o certificare a competențelor tale de limba engleză? Cursul "}
          <strong>
            {"Head for TOEFL"}
          </strong>
          {" te ajută să îți consolidezi cunoștințele și să te pregătești pentru cerințele testului, pornind de la nivelul tău și de la scorul solicitat de instituția aleasă."}
        </p></ArticleIntroduction>
        <ContentHeading as="h2">
          {"Ce este "}<strong>{"TOEFL iBT®"}</strong>{"?"}
        </ContentHeading>
        <p>
          <strong>
            {"TOEFL iBT® — Test of English as a Foreign Language"}
          </strong>
          {" este un test de limba engleză dezvoltat de "}
          <strong>
            {"ETS — Educational Testing Service"}
          </strong>
          {", care evaluează capacitatea de a înțelege și de a folosi engleza în contexte academice și în situații de comunicare asociate vieții universitare."}
        </p>
        <p>
          {"Testul urmărește patru competențe: "}
          <strong>
            {"citire, ascultare, scriere și vorbire"}
          </strong>
          {". Poate fi susținut pe computer într-un centru autorizat sau, prin varianta "}
          <strong>
            {"Home Edition"}
          </strong>
          {", de acasă, cu supraveghere online și cu respectarea cerințelor tehnice și de examinare."}
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Cum este structurat testul?"}
        </ContentHeading>
        <p>
          {"Începând cu "}
          <strong>
            {"21 ianuarie 2026"}
          </strong>
          {", TOEFL iBT are un format actualizat, cu următoarele tipuri de sarcini:"}
        </p>
        <table>
          <thead>
            <tr>
              <th scope={"col"}>
                {"Probă"}
              </th>
              <th scope={"col"}>
                {"Activități principale"}
              </th>
              <th scope={"col"}>
                {"Durată de bază aproximativă"}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope={"row"}>
                {"Reading"}
              </th>
              <td>
                {"Completarea cuvintelor și înțelegerea textelor cotidiene și academice"}
              </td>
              <td>
                {"30 de minute"}
              </td>
            </tr>
            <tr>
              <th scope={"row"}>
                {"Listening"}
              </th>
              <td>
                {"Înțelegerea răspunsurilor, conversațiilor, anunțurilor și prezentărilor academice"}
              </td>
              <td>
                {"29 de minute"}
              </td>
            </tr>
            <tr>
              <th scope={"row"}>
                {"Writing"}
              </th>
              <td>
                {"Construirea propozițiilor, redactarea unui e-mail și participarea în scris la o discuție academică"}
              </td>
              <td>
                {"23 de minute"}
              </td>
            </tr>
            <tr>
              <th scope={"row"}>
                {"Speaking"}
              </th>
              <td>
                {"Ascultare și repetare, răspunsuri în cadrul unui interviu simulat"}
              </td>
              <td>
                {"8 minute"}
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          {"ETS recomandă să rezervi "}
          <strong>
            {"aproximativ două ore pentru completarea testului"}
          </strong>
          {", inclusiv pentru instrucțiuni. Durata și numărul de întrebări pot varia, deoarece secțiunile Reading și Listening sunt adaptive."}
        </p>
        <ContentHeading as="h2" icon={ContentWalletIcon}>
          {"Cum se interpretează rezultatele?"}
        </ContentHeading>
        <p>
          {"Pentru testele susținute începând cu 21 ianuarie 2026, rezultatele sunt raportate pe o "}
          <strong>
            {"scală de la 1 la 6"}
          </strong>
          {", în trepte de jumătate de punct. Primești un scor pentru fiecare secțiune și un scor general, calculat ca media celor patru rezultate, rotunjită conform regulilor ETS."}
        </p>
        <p>
          {"În perioada de tranziție de doi ani, raportul include și "}
          <strong>
            {"un scor general comparabil pe scala anterioară, de la 0 la 120"}
          </strong>
          {"."}
        </p>
        <table>
          <thead>
            <tr>
              <th scope={"col"}>
                {"Nivel CEFR"}
              </th>
              <th scope={"col"}>
                {"Scor TOEFL pe scala 1–6"}
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope={"row"}>
                {"A1"}
              </th>
              <td>
                {"1–1,5"}
              </td>
            </tr>
            <tr>
              <th scope={"row"}>
                {"A2"}
              </th>
              <td>
                {"2–2,5"}
              </td>
            </tr>
            <tr>
              <th scope={"row"}>
                {"B1"}
              </th>
              <td>
                {"3–3,5"}
              </td>
            </tr>
            <tr>
              <th scope={"row"}>
                {"B2"}
              </th>
              <td>
                {"4–4,5"}
              </td>
            </tr>
            <tr>
              <th scope={"row"}>
                {"C1"}
              </th>
              <td>
                {"5–5,5"}
              </td>
            </tr>
            <tr>
              <th scope={"row"}>
                {"C2"}
              </th>
              <td>
                {"6"}
              </td>
            </tr>
          </tbody>
        </table>
        <p>
          <strong>
            {"Nu există un punctaj unic de admitere pentru toate universitățile."}
          </strong>
          {" Fiecare instituție își stabilește cerințele și poate solicita scoruri minime atât la nivel general, cât și pentru anumite secțiuni."}
        </p>
        <p>
          {"Rezultatele TOEFL iBT sunt "}
          <strong>
            {"valabile doi ani de la data testului"}
          </strong>
          {"."}
        </p>
        <ContentHeading as="h2" icon={ContentUsersRoundIcon}>
          {"Cui se adresează?"}
        </ContentHeading>
        <p>
          {"TOEFL iBT poate fi o opțiune pentru cei care au nevoie de dovada competențelor de limba engleză pentru admitere la studii universitare sau postuniversitare, burse ori alte programe care acceptă acest test."}
        </p>
        <p>
          {"Înainte de înscriere, este important să verifici "}
          <strong>
            {"varianta de test acceptată, scorurile solicitate și termenul de transmitere a rezultatelor"}
          </strong>
          {". Dacă urmărești echivalarea unei probe din sistemul de învățământ românesc, trebuie consultate condițiile oficiale aplicabile."}
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Cum te ajutăm să te pregătești?"}
        </ContentHeading>
        <ul>
          <li>
            <strong>
              {"Clarificăm obiectivul."}
            </strong>
            {" Discutăm cerințele instituției vizate și diferențele dintre TOEFL și IELTS, dacă ambele sunt acceptate."}
          </li>
          <li>
            <strong>
              {"Îți consolidăm nivelul de engleză."}
            </strong>
            {" Dezvoltăm vocabularul, corectitudinea gramaticală și toate cele patru competențe evaluate."}
          </li>
          <li>
            <strong>
              {"Exersăm formatul actual al testului."}
            </strong>
            {" Lucrăm pe tipurile de sarcini și pe strategii potrivite fiecărei secțiuni."}
          </li>
          <li>
            <strong>
              {"Antrenăm gestionarea timpului și concentrarea."}
            </strong>
            {" Înveți să lucrezi organizat și să îți dozezi efortul."}
          </li>
          <li>
            <strong>
              {"Dezvoltăm exprimarea orală și scrisă."}
            </strong>
            {" Exersezi răspunsuri clare, coerente și relevante pentru cerință."}
          </li>
          <li>
            <strong>
              {"Susținem studiul individual."}
            </strong>
            {" Îți recomandăm resurse online și materiale potrivite aspectelor pe care ai nevoie să le consolidezi."}
          </li>
        </ul>
        <p>
          {"Alternăm exercițiile specifice testului cu activități interactive, pentru ca pregătirea să fie antrenantă și să dezvolte abilități utile și dincolo de examen."}
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Suntem alături de tine la fiecare etapă"}
        </ContentHeading>
        <ul>
          <li>
            {"Organizăm "}
            <strong>
              {"o simulare la sediul nostru"}
            </strong>
            {", înainte de înscrierea la test."}
          </li>
          <li>
            {"Oferim "}
            <strong>
              {"rapoarte periodice de evaluare"}
            </strong>
            {", care evidențiază progresul și aspectele de consolidat."}
          </li>
          <li>
            {"Te sprijinim în "}
            <strong>
              {"procesul de înscriere"}
            </strong>
            {"."}
          </li>
        </ul>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"TOEFL sau IELTS?"}
        </ContentHeading>
        <p>
          {"Alegerea pornește de la cerințele instituției la care dorești să aplici, apoi de la particularitățile fiecărui test și de la modul tău de lucru."}
        </p>
        <p>
          {"Pentru TOEFL iBT, este util să te simți confortabil să citești și să redactezi pe computer și să îți înregistrezi răspunsurile orale la microfon. Familiarizarea cu aceste activități face parte din pregătire."}
        </p>
        <p>
          <strong>
            {"Datele disponibile, centrele și taxa de examinare se verifică pe "}
            <a href={"https://www.ets.org/toefl.html"} target={"_blank"} rel={"noopener noreferrer"}>
              {"site-ul oficial ETS"}
            </a>
            {", la momentul înscrierii."}
          </strong>
        </p>
        <p>
          <strong>
            {"Pornim de la obiectivul tău și construim împreună un parcurs de pregătire către scorul de care ai nevoie."}
          </strong>
        </p>
        <ContentHeading as="h3" data-heading-style="h4" icon={ContentInfoIcon}>
          {"Detalii organizatorice:"}
        </ContentHeading>
        <OptionalExamNotice />
        <CourseDetailsCard
  heading={<><h2>
              <strong>{"TOEFL iBT®"}</strong>
            </h2></>}
  category={<><p>
              <big>
                {"CURS DE LIMBA ENGLEZĂ"}
              </big>
            </p></>}
  image={{ src: getContentPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-pentru-tineri-head-for-toefl/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image1 + "\")"}}>
              <img loading="lazy" src={image1 + ""} alt={""} />
            </div>}
  tariff={{ kind: 'standard', price: {"amount":"130","currency":"Lei","unit":"curs (2 ore)"} }}
  facts={<>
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
                {" 120 minute"}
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
                  {"Număr participanți: "}
                </strong>
                {"maxim 10 în grupă"}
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
                {"17 ani și peste"}
              </li>
            </ul>
          </>}
  action={<>
            <a href="/inscriere-cursuri-pro-erudio/?course=curs-de-limba-engleza-pentru-tineri-head-for-toefl#inscriere" className={"course-enroll-button"}>
              {"Inscrie-te la acest curs"}
            </a>
          </>}
/>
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
            {"în 5 tranșe egale (septembrie, noiembrie, ianuarie, martie si mai) (5% reducere), 864 lei/tranșă plată."}
          </li>
          <li>
            {"Lunar până pe data de 5 a fiecarei luni prin înmulțirea numărului maxim de cursuri din lună cu prețul pe curs."}
          </li>
        </ul>
</ImportantNotice>
        <div data-href={"https://www.facebook.com/proerudio"} data-layout={"standard"} data-action={"like"} data-show-faces={"true"} data-share={"false"}></div>
      </div>
      <section className={"not-prose mt-14 border-t pt-10"}>
        <div className={"mb-6"}>
          <p className={"mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary"}>
            {"Continuă pregătirea"}
          </p>
          <ContentHeading as="h2" icon={ContentUsersRoundIcon} className={"!m-0 !border-0 !p-0 !text-xl font-bold !text-foreground md:!text-2xl"}>
            {"Alte cursuri pentru copii de 12 - 19 ani"}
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
                {"12 - 19 ani"}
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
          <a className={"related-content-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ielts/"}>
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ielts/")} />
              <h3>
                <strong>{"Head for IELTS"}</strong>{" — pregătire pentru următorul pas"}
              </h3>
            </div>
            <div className={"related-content-body"}>
              <span className={"related-content-badge"}>
                {"12 - 19 ani"}
              </span>
              <p>{"Află cum programul Head for IELTS îi ajută pe cursanți să își organizeze pregătirea pentru probele IELTS în funcție de obiectiv."}</p>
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
