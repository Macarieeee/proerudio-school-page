import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { approvedCourseFacts } from '@/data/approved-course-facts';
import heroImage640w from '@/assets/optimized/2e5ee5ae32d66e-640w.webp';
import heroImage1280w from '@/assets/optimized/2e5ee5ae32d66e-1280w.webp';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ArticleIntroduction, ContentHeading } from '@/components/ContentPresentation';
import { ClipboardCheck as ContentClipboardCheckIcon, PencilLine as ContentPencilLineIcon, BookOpen as ContentBookOpenIcon, Camera as ContentCameraIcon, Info as ContentInfoIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
import ImportantNotice from '@/components/ImportantNotice';
import OptionalExamNotice from '@/components/OptionalExamNotice';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/optimized/2e5ee5ae32d66e-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';
import image1 from "@/assets/about-classroom.jpg";
import image2 from "@/assets/facility-auditorium.jpg";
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
            {`Cursuri pentru copii și adolescenți de ${approvedCourseFacts.keyPreliminary.ageLabel}`}
          </p>
          <h1 className={"mb-6 text-4xl font-bold leading-tight md:text-6xl"}>
            <strong>{"Head for Key/Preliminary"}</strong>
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
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Head for Key/Preliminary — pregătire pentru examenele Cambridge English"}>
        <h1>
          <strong>{"Head for Key/Preliminary"}</strong>
        </h1>
        <p>
          {"Pregătire pentru examenele Cambridge English."}
          <br />
          {"Disponibil la sediu și online."}
        </p>
      </section>
      <div>
        <ArticleIntroduction title={"Curs de limba engleză Head for Key/Preliminary"} label={"Pregătire și evaluare"} icon={ContentClipboardCheckIcon}><p>
          {"Ai crescut, ai acumulat cunoștințe și te gândești la primul tău examen Cambridge English? Te ajutăm să faci următorul pas cu încredere."}
        </p></ArticleIntroduction>
        <p>
          {"Cursul "}<strong>{"Head for Key/Preliminary"}</strong>{" îmbină dezvoltarea competențelor de limba engleză cu pregătirea pentru "}
          <strong>
            {"A2 Key for Schools (KET)"}
          </strong>
          {" și "}
          <strong>
            {"B1 Preliminary for Schools (PET)"}
          </strong>
          {". Alegem împreună obiectivul potrivit nivelului tău și construim, pas cu pas, drumul către examen."}
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"De ce să te pregătești pentru un examen?"}
        </ContentHeading>
        <p>
          {"Un examen îți oferă "}
          <strong>
            {"un obiectiv concret"}
          </strong>
          {" și un motiv în plus să înveți cu perseverență. Atunci când te pregătești pentru un examen simți o dorință mai puternică de a învăța fiindcă susținerea unui examen în intervalul imediat următor dă un scop tangibil efortului, iar reușita îți dă un nou avânt."}
        </p>
        <p>
          {"În plus, ai parte de o "}
          <strong>
            {"evaluare externă"}
          </strong>
          {", o certificare a faptului că ești pe calea cea bună, că ai atins un anumit standard în învățarea limbii engleze."}
        </p>
        <p>
          {"Promovarea unui examen Cambridge este "}
          <strong>
            {"o victorie de etapă"}
          </strong>
          {": te antrenează pentru susținerea altor examene mai importante și mai grele, îți dă încredere în tine și în propriile forțe, îți semnalează din timp anumite puncte slabe (timiditate excesivă la proba de speaking, lentoare în parcurgerea sarcinilor la probele de reading sau writing etc.) și știi unde mai ai de lucrat."}
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Cum te ajutăm să te pregătești?"}
        </ContentHeading>
        <ul>
          <li>
            <strong>
              {"Îți dezvolți toate cele patru competențe:"}
            </strong>
            {" citire, scriere, ascultare și vorbire — "}
            <em>
              {"Reading, Writing, Listening și Speaking"}
            </em>
            {". Construim o bază solidă de cunoștințe, pe care să o poți folosi atât la examen, cât și în comunicarea de zi cu zi."}
          </li>
          <li>
            <strong>
              {"Te familiarizezi cu formatul examenului."}
            </strong>
            {" Exersezi tipurile de sarcini și înveți strategii de abordare pentru fiecare probă."}
          </li>
          <li>
            <strong>
              {"Înveți să îți organizezi timpul."}
            </strong>
            {" Descoperi cum să lucrezi într-un ritm potrivit și să îți rezervi timp pentru verificarea răspunsurilor."}
          </li>
          <li>
            <strong>
              {"Îți antrenezi atenția și rezistența la efort."}
            </strong>
            {" Prin exercițiu progresiv și simulări, te obișnuiești să rămâi concentrat pe parcursul probelor."}
          </li>
          <li>
            <strong>
              {"Capeți mai multă siguranță."}
            </strong>
            {" Exersezi într-un mediu în care poți pune întrebări, poți greși și poți învăța din feedback."}
          </li>
        </ul>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Suntem alături de tine la fiecare pas."}
        </ContentHeading>
        <ContentHeading as="h3" icon={ContentPencilLineIcon}>
          {"Înainte de înscrierea la examen:"}
        </ContentHeading>
        <ul>
          <li>
            {"organizăm "}
            <strong>
              {"o simulare de examen la sediul nostru în luna februarie"}
            </strong>
            {", pentru a te familiariza cu experiența evaluării;"}
          </li>
          <li>
            {"îți oferim "}
            <strong>
              {"un raport de evaluare"}
            </strong>
            {", care evidențiază nivelul de pregătire pentru fiecare probă și aspectele de consolidat;"}
          </li>
          <li>
            {"te sprijinim în "}
            <strong>
              {"procesul de înscriere la examen"}
            </strong>
            {"."}
          </li>
        </ul>
        <ContentHeading as="h2" icon={ContentBookOpenIcon}>
          {"Pregătire serioasă, lecții antrenante"}
        </ContentHeading>
        <p>
          {"Un obiectiv important se construiește prin implicare, dar și prin bucuria de a învăța. De aceea, folosim o "}
          <strong>
            {"abordare integrată și interactivă"}
          </strong>
          {", în care conversația, gramatica și vocabularul se îmbină cu jocuri/concursuri, activități interactive la tabla smart, prezentări de proiect și lucru în perechi, secvențe video și activități practice."}
        </p>
        <p>
          {"Alternăm exercițiile specifice examenului cu situații de comunicare care te încurajează să îți exprimi ideile și să folosești ceea ce ai învățat. Limba engleză este limba de comunicare la curs, iar atmosfera prietenoasă îți oferă spațiul de care ai nevoie pentru a participa și a progresa."}
        </p>
        <p>
          <strong>
            {"Te pregătești pentru un examen și, în același timp, înveți să folosești engleza cu mai multă autonomie și încredere."}
          </strong>
        </p>
        <ContentHeading as="h2" icon={ContentCameraIcon}>
          {"Momente de la cursurile "}<strong>{"Head for Key/Preliminary"}</strong>
        </ContentHeading>
        <div className={"photo-gallery"} style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "12px"}}>
          <a href={"/media/7580d99372a9c68ef37c.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/7580d99372a9c68ef37c.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/d5b17be135d9d26eda99.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/d5b17be135d9d26eda99.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/00c40c8aafd3ec1c853d.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/00c40c8aafd3ec1c853d.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/e9b3a3dafe76a99bb980.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/e9b3a3dafe76a99bb980.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/d10e5bf4e3aee329bd19.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/d10e5bf4e3aee329bd19.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/9b82d1f80cfadf041900.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/9b82d1f80cfadf041900.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/7724d0c9feae21a75056.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/7724d0c9feae21a75056.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
        </div>
        <ContentHeading as="h3" data-heading-style="h4" icon={ContentInfoIcon}>
          {"Detalii organizatorice:"}
        </ContentHeading>
        <p></p>
        <OptionalExamNotice />
        <CourseDetailsCard
  heading={<><h2>
              <strong>{"Head for Key/Preliminary"}</strong>
            </h2></>}
  category={<><p>
              <big>
                {"CURS DE LIMBA ENGLEZĂ"}
              </big>
            </p></>}
  image={{ src: getContentPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ketpet/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image1 + "\")"}}>
              <img loading="lazy" src={image1 + ""} alt={""} />
            </div>}
  tariff={{ kind: 'standard', price: {"amount":"120","currency":"Lei","unit":"curs (2 ore)"} }}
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
                  {"Frecvență: "}
                </strong>
                {"un curs pe săptămână"}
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
                {approvedCourseFacts.keyPreliminary.ageLabel}
              </li>
            </ul>
            <p></p>
          </>}
  action={<>
            <a href="/inscriere-cursuri-pro-erudio/?course=curs-de-limba-engleza-head-for-ketpet#inscriere" className={"course-enroll-button"}>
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
              {"3780 lei"}
            </strong>
          </li>
          <li>
            {"în 5 tranșe egale (septembrie, noiembrie, ianuarie, martie si mai) (5% reducere), 798 lei/tranșă plată."}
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
            {"Alte cursuri pentru copii de 12 - 19 ani"}
          </ContentHeading>
        </div>
        <div id={":r0:"} className={"related-content-grid"}>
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
