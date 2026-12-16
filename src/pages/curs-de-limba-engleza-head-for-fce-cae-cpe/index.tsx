import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { approvedCourseFacts } from '@/data/approved-course-facts';
import heroImage640w from '@/assets/optimized/cbbdbf324dedca-640w.webp';
import heroImage1280w from '@/assets/optimized/cbbdbf324dedca-1280w.webp';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ArticleIntroduction, ContentHeading } from '@/components/ContentPresentation';
import { ClipboardCheck as ContentClipboardCheckIcon, BookOpen as ContentBookOpenIcon, Info as ContentInfoIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
import ImportantNotice from '@/components/ImportantNotice';
import OptionalExamNotice from '@/components/OptionalExamNotice';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/optimized/cbbdbf324dedca-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';
import image1 from "@/assets/about-classroom.jpg";
import image2 from "@/assets/curriculum-students.jpg";
import image3 from "@/assets/facility-library.jpg";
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
            {"Cursuri pentru copii și adolescenți de 14 - 19 ani"}
          </p>
          <h1 className={"mb-6 text-4xl font-bold leading-tight md:text-6xl"}>
            <strong>{"Head for FCE/CAE/CPE"}</strong>
          </h1>
          <p className={"max-w-3xl text-lg leading-relaxed text-background/90 md:text-xl"}>
            {"Pregătire pentru examenele Cambridge English."}
            <br />
            {"Disponibil la sediu și online."}
          </p>
        </div>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 text-card-foreground shadow-sm md:p-10 structured-content content-theme-blue">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Head for FCE/CAE/CPE — engleză pentru noi perspective"}>
        <h1>
          <strong>{"Head for FCE/CAE/CPE"}</strong>
        </h1>
        <p>
          {"Pregătire pentru examenele Cambridge English."}
          <br />
          {"Disponibil la sediu și online."}
        </p>
      </section>
      <div>
        <ArticleIntroduction title={"Curs de limba engleză HEAD FOR FCE/CAE/CPE"} label={"Pregătire și evaluare"} icon={ContentClipboardCheckIcon}><p>
          {"Pe măsură ce avansezi în învățarea limbii engleze, apar noi perspective și obiective: studii în străinătate, oportunități profesionale sau obținerea unei certificări care să îți reflecte cunoștințele. Pregătirea din timp îți oferă răgazul de a construi un parcurs potrivit planurilor tale."}
        </p></ArticleIntroduction>
        <p>
          {"Un "}
          <strong>
            {"certificat Cambridge English"}
          </strong>
          {" îți poate susține aceste planuri: este "}
          <strong>
            {"recunoscut internațional"}
          </strong>
          {", poate fi inclus în CV și poate permite "}
          <strong>
            {"echivalarea probei de competențe lingvistice de la Bacalaureat (nivel minim B1)"}
          </strong>
          {", în condițiile reglementărilor aplicabile."}
        </p>
        <p>
          {"Certificatele Cambridge English "}
          <strong>
            {"nu au termen de expirare"}
          </strong>
          {". Totuși, universitățile și celelalte instituții care le solicită pot stabili propriile cerințe privind nivelul, punctajul și vechimea rezultatelor. De aceea, dacă îți dorești să studiezi în străinătate, este important să verifici cerințele programului ales."}
        </p>
        <p>
          <strong>
            {"B2 First (FCE), C1 Advanced (CAE) sau C2 Proficiency (CPE)?"}
          </strong>
          {" Alegem împreună examenul potrivit, în funcție de nivelul tău de engleză și de obiectivele pe care îți dorești să le atingi."}
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Cum te ajutăm să te pregătești?"}
        </ContentHeading>
        <p>
          <strong>
            {"Pornim de la nivelul tău."}
          </strong>
          {" Înainte de începerea cursului, îți evaluăm cunoștințele și îți recomandăm examenul și sesiunea de susținere potrivite."}
        </p>
        <p>
          <strong>
            {"Consolidăm competențele de limbă engleză."}
          </strong>
          {" Dezvoltăm citirea, scrierea, ascultarea și vorbirea, alături de folosirea corectă și nuanțată a vocabularului și a structurilor gramaticale."}
        </p>
        <p>
          <strong>
            {"Exersăm formatul examenului."}
          </strong>
          {" Te familiarizezi cu cerințele și criteriile de evaluare pentru "}
          <em>
            {"Reading and Use of English, Writing, Listening și Speaking"}
          </em>
          {". Înveți strategii care te ajută să abordezi sarcinile clar, organizat și eficient."}
        </p>
        <p>
          <strong>
            {"Antrenăm gestionarea timpului și concentrarea."}
          </strong>
          {" Prin exerciții și simulări, înveți să îți dozezi efortul, să menții un ritm de lucru potrivit și să îți verifici răspunsurile."}
        </p>
        <p>
          <strong>
            {"Acordăm atenție exprimării orale și scrise."}
          </strong>
          {" Te sprijinim să îți structurezi ideile, să analizezi informații, să interpretezi texte și să îți argumentezi convingător punctul de vedere."}
        </p>
        <p>
          <strong>
            {"Învățăm din feedback."}
          </strong>
          {" Identificăm dificultățile întâlnite și lucrăm asupra lor, astfel încât să înțelegi greșelile și să îți poți îmbunătăți performanța."}
        </p>
        <ContentHeading as="h2" icon={ContentBookOpenIcon}>
          {"Pregătire temeinică, într-o atmosferă prietenoasă"}
        </ContentHeading>
        <p>
          {"Folosim manuale și materiale didactice atent alese, potrivite nivelului și cerințelor fiecărui examen. Alternăm exercițiile specifice cu dezbateri, conversații, activități de colaborare și resurse video, pentru lecții dinamice și motivante."}
        </p>
        <p>
          {"Ne dorim să poți folosi engleza cu autonomie și încredere: să înțelegi perspective diferite, să susții o idee și să comunici eficient în contexte educaționale, sociale și profesionale."}
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Suntem alături de tine la fiecare etapă"}
        </ContentHeading>
        <ul>
          <li>
            <strong>
              {"Simulare gratuită înainte de înscriere."}
            </strong>
            {" Organizăm la sediul nostru, împreună cu partenerii de la "}
            <strong>
              {"European Examinations Centre"}
            </strong>
            {", o simulare completă pentru a te familiariza cu desfășurarea probelor."}
          </li>
          <li>
            <strong>
              {"Rapoarte periodice de evaluare."}
            </strong>
            {" Urmărim progresul și îți oferim recomandări concrete privind aspectele de consolidat."}
          </li>
          <li>
            <strong>
              {"Sprijin pentru înscriere."}
            </strong>
            {" Te ajutăm să parcurgi pașii necesari și organizăm la sediu sesiuni de examinare paper-based, cu sprijinul European Examinations Centre."}
          </li>
          <li>
            <strong>
              {"Îndrumare și încurajare."}
            </strong>
            {" Îți răspundem la întrebări și te sprijinim pe tot parcursul pregătirii, pentru ca tu să abordezi examenul cât mai bine pregătit."}
          </li>
        </ul>
        <p>
          <strong>
            {"Construim împreună competențe care îți vor fi utile la examen și dincolo de el."}
          </strong>
        </p>
        <ContentHeading as="h2" icon={ContentInfoIcon}>
          {"Detalii organizatorice"}
        </ContentHeading>
        <OptionalExamNotice />
        <CourseDetailsCard
  heading={<><h2>
              <strong>{"Head for FCE/CAE/CPE"}</strong>
            </h2></>}
  category={<><p>
              <big>
                {"CURS DE LIMBA ENGLEZĂ"}
              </big>
            </p></>}
  image={{ src: getContentPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-fce-cae-cpe/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image1 + "\")"}}>
              <img loading="lazy" src={image1 + ""} alt={""} />
            </div>}
  tariff={{ kind: 'standard', price: {"amount":"130","currency":"Lei","unit":"curs"} }}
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
                  {"Durata unui curs:"}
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
                  {"Frecvență:"}
                </strong>
                {" o ședință pe săptămână"}
              </li>
              <li className={"course-fact"}>
                <span className={"course-fact-icon"}>
                  <svg viewBox={"0 0 24 24"} fill={"none"} stroke={"currentColor"} strokeWidth={"1.7"} strokeLinecap={"round"} strokeLinejoin={"round"} aria-hidden={"true"}>
                    <circle cx={"9"} cy={"8"} r={"3"}></circle>
                    <path d={"M3 21v-3a6 6 0 0 1 12 0v3m1-16a3 3 0 0 1 0 6m3 10v-3a6 6 0 0 0-2-4"}></path>
                  </svg>
                </span>
                <strong>
                  {"Număr de participanți:"}
                </strong>
                {" maximum 10 cursanți în grupă"}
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
                {" 14 - 19 ani"}
              </li>
            </ul>
          </>}
  action={<>
            <a href="/inscriere-cursuri-pro-erudio/?course=curs-de-limba-engleza-head-for-fce-cae-cpe#inscriere" className={"course-enroll-button"}>
              {"Înscrie-te la acest curs"}
            </a>
          </>}
/>
        <ImportantNotice title="Taxe și modalități de plată">
        <p>
          {"Taxa poate fi achitată "}
          <strong>
            {"prin transfer bancar sau la casierie sediu Coșbuc"}
          </strong>
          {", în una dintre următoarele variante:"}
        </p>
        <ul>
          <li>
            <strong>
              {"Plată integrală până la 28 septembrie:"}
            </strong>
            {" 4.095 lei, cu o reducere de "}
            <strong>
              {"10%"}
            </strong>
            {" inclusă."}
          </li>
          <li>
            <strong>
              {"Plată în cinci tranșe egale:"}
            </strong>
            {" 864 lei/tranșă, în lunile septembrie, noiembrie, ianuarie, martie și mai, cu o reducere de "}
            <strong>
              {"5%"}
            </strong>
            {" inclusă."}
          </li>
          <li>
            <strong>
              {"Plată lunară, până la data de 5 a fiecărei luni:"}
            </strong>
            {" suma se calculează înmulțind numărul maxim de ședințe din luna respectivă cu tariful de "}
            <strong>
              {"130 lei/ curs"}
            </strong>
            {"."}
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
          <a className={"related-content-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-pentru-tineri-head-for-toefl/"}>
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-pentru-tineri-head-for-toefl/")} />
              <h3>
                <strong>{"Head for TOEFL"}</strong>{" — engleză pentru parcursul tău academic"}
              </h3>
            </div>
            <div className={"related-content-body"}>
              <span className={"related-content-badge"}>
                {"12 - 19 ani"}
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
