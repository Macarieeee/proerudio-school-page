import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ArticleIntroduction, ContentHeading } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon, Target as ContentTargetIcon, Music as ContentMusicIcon, BookOpen as ContentBookOpenIcon, Info as ContentInfoIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
import ImportantNotice from '@/components/ImportantNotice';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import FriendlyDoodles from '@/components/FriendlyDoodles';
import { Drama, Magnet, BookOpen, Images, Presentation, Headphones, Film } from 'lucide-react';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/curs-de-limba-engleza-join-us-in-englishland.jpeg';
import ContentPageLayout from '@/components/ContentPageLayout';
import image1 from "@/assets/about-classroom.jpg";

export default function Page({ friendly = true }: { friendly?: boolean }) {
  return <ContentPageLayout bodyClass="detail-page-body py-16 md:py-20" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground"}>
      <ResponsivePhoto variant="hero" src={heroImage} alt={""} className={"absolute inset-0 h-full w-full object-cover"} />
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
            {"Cursuri pentru copii de 4 - 11 ani"}
          </p>
          <h1 className={"mb-6 text-4xl font-bold leading-tight md:text-6xl"}>
            <strong>{"Join Us in Englishland"}</strong>
          </h1>
          <p className={"max-w-3xl text-lg leading-relaxed text-background/90 md:text-xl"}>
            {"Cursuri de limba engleză pentru copii de 4 - 7 ani."}
            <br />
            {"Disponibile la sediu (ocazional online, la solicitarea părinților)."}
          </p>
        </div>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 text-card-foreground shadow-sm md:p-10 structured-content content-theme-blue">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Join Us in Englishland — primii pași în limba engleză"}>

        <h1>
          <strong>{"Join Us in Englishland"}</strong>
        </h1>
        <p>
          {"Cursuri de limba engleză pentru copii de 4 - 7 ani."}
          <br />
          {"Disponibile la sediu (ocazional online, la solicitarea părinților)."}
        </p>
      </section>
<CourseDetailsCard
  heading={<><h2>
              <strong>{"JOIN US IN ENGLISHLAND"}</strong>
            </h2></>}
  category={<><p>
              <big>
                {"CURS DE LIMBA ENGLEZĂ"}
              </big>
            </p></>}
  image={{ src: getContentPageImage("/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-in-englishland/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image1 + "\")"}}>
              <img loading="lazy" src={image1 + ""} alt={""} />
            </div>}
  tariff={{ kind: 'standard', price: {"amount":"60","currency":"Lei","unit":"curs (60 de minute)"} }}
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
                <br />
                {"\n60 minute (55 curs și 5 pauză)"}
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
                    <rect x={"3"} y={"5"} width={"18"} height={"16"} rx={"3"}></rect>
                    <path d={"M7 3v4m10-4v4M3 11h18"}></path>
                  </svg>
                </span>
                <strong>
                  {"Frecvența: "}
                </strong>
                {"două cursuri / săptămână"}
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
                {"4 - 7 ani"}
              </li>
            </ul>
          </>}
  action={<>
            <a href="/inscriere-cursuri-pro-erudio/?course=curs-de-limba-engleza-join-us-in-englishland#inscriere" className={"course-enroll-button"}>
              {"Înscrie-te la acest curs"}
            </a>
          </>}
/>

      <div>
        <ArticleIntroduction title={"Curs de limba engleză – JOIN US IN ENGLISHLAND"} label={"Cursuri Pro Erudio"} icon={ContentLanguagesIcon}><p>
          <strong>{"Join Us in Englishland"}</strong>{" îi invită pe cei mici să descopere limba engleză prin joc, povești și activități creative, într-o atmosferă prietenoasă, adaptată vârstei lor."}
        </p></ArticleIntroduction>
        <p>
          {"Programul se adresează preșcolarilor și elevilor din clasa pregătitoare și clasa I și este structurat pe trei niveluri:"}
        </p>
        <ul>
          <li>
            <strong>
              {"Join Us in Englishland 1"}
            </strong>
            {" — pentru copii de 4 - 5 ani;"}
          </li>
          <li>
            <strong>
              {"Join Us in Englishland 2"}
            </strong>
            {" — pentru copii de 5 - 6 ani;"}
          </li>
          <li>
            <strong>
              {"Join Us in Englishland 3"}
            </strong>
            {" — pentru copii de 6 - 7 ani."}
          </li>
        </ul>
        {friendly && <FriendlyDoodles theme="explore" />}
        <ContentHeading as="h2" icon={ContentTargetIcon}>
          {"Ce ne propunem?"}
        </ContentHeading>
        <p>
          {"Cultivăm curiozitatea și bucuria de a învăța limba engleză, punând accent pe înțelegerea mesajelor orale și pe dezvoltarea comunicării. Pe parcursul celor trei ani de curs, urmărim:"}
        </p>
        <ul>
          <li>
            {"dezvoltarea interesului și a plăcerii de a învăța limba engleză;"}
          </li>
          <li>
            {"formarea capacității de a înțelege mesaje audiate;"}
          </li>
          <li>
            {"dezvoltarea capacității de a reproduce și de a formula mesaje orale în limba engleză."}
          </li>
        </ul>
        {friendly && <FriendlyDoodles theme="play" flip />}
        <ContentHeading as="h2" icon={ContentMusicIcon}>
          {"Învățăm prin joc, povești și cântece"}
        </ContentHeading>
        <p>
          {"Dezvoltarea creativității și interacțiunea directă joacă roluri esențiale în dezvoltarea copiilor. De aceea, construim cursurile de limbă engleză în jurul poveștilor și al personajelor preferate, care acționează în situații apropiate de universul copiilor, cu muzică și activități interactive, respectând nevoile grupei de vârstă și interesele exprimate."}
        </p>
        <p>
          {"La curs, copiii sunt încurajați:"}
        </p>
        <ul>
          <li>
            {"să intre în rolul personajelor îndrăgite;"}
          </li>
          <li>
            {"să răspundă prin gesturi și mișcare la mesajele audiate;"}
          </li>
          <li>
            {"să creeze scurte dialoguri, cu sprijinul profesorului;"}
          </li>
          <li>
            {"să selecteze și să ordoneze imagini pentru a construi o poveste;"}
          </li>
          <li>
            {"să coloreze urmând indicații în limba engleză; să recunoască grafic cuvinte în limba engleză (în special la nivelul 3 de studiu)"}
          </li>
          <li>
            {"să descrie imagini folosind cuvintele și structurile învățate."}
          </li>
        </ul>
        <p>
          {"Astfel, cei mici învață cuvinte, expresii și propoziții în contexte cu sens, inspirate din viața de zi cu zi sau din lumea imaginației. Limba engleză devine treptat un mijloc firesc de participare la joc și de exprimare."}
        </p>
        {friendly && <FriendlyDoodles theme="study" />}
        <ContentHeading as="h2" icon={ContentBookOpenIcon}>
          {"Materiale care aduc învățarea la viață"}
        </ContentHeading>
        <p>
          {"Pentru a transforma fiecare lecție într-o experiență atractivă, folosim o varietate de materiale didactice, alături de tabla interactivă pe care alegem să o folosim moderat:"}
        </p>
        <ul data-materials="">
          <li><Drama aria-hidden="true" className="hidden material-icon" />
            {"marionete și păpuși;"}
          </li>
          <li><Magnet aria-hidden="true" className="hidden material-icon" />
            {"forme magnetice;"}
          </li>
          <li><BookOpen aria-hidden="true" className="hidden material-icon" />
            {"carduri cu povești;"}
          </li>
          <li><Images aria-hidden="true" className="hidden material-icon" />
            {"cartonașe și imagini tematice de mari dimensiuni;"}
          </li>
          <li><Presentation aria-hidden="true" className="hidden material-icon" />
            {"postere cu povești ilustrate;"}
          </li>
          <li><Headphones aria-hidden="true" className="hidden material-icon" />
            {"materiale audio;"}
          </li>
          <li><Film aria-hidden="true" className="hidden material-icon" />
            {"materiale video cu povești și activități adaptate vârstei."}
          </li>
        </ul>
        <p>
          {"Prin fiecare activitate, îi încurajăm pe copii să descopere, să participe și să capete încredere în folosirea limbii engleze."}
        </p>
        <ContentHeading as="h3" className="content-section-heading-compact" icon={ContentLanguagesIcon}>
          {"Câteva imagini de la cursurile de limba engleză "}<strong>{"JOIN US IN ENGLISHLAND"}</strong>{":"}
        </ContentHeading>
        <div className={"photo-gallery"} style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "12px"}}>
          <a href={"/media/48f3b67f73dd7b7600df.jpg"} aria-label={"Mărește imaginea"}>
            <img src={"/media/48f3b67f73dd7b7600df.jpg"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/fdf4f5539104a9e704ce.jpg"} aria-label={"Mărește imaginea"}>
            <img src={"/media/fdf4f5539104a9e704ce.jpg"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/ed3b9cc61008c45c17c1.jpg"} aria-label={"Mărește imaginea"}>
            <img src={"/media/ed3b9cc61008c45c17c1.jpg"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/d71cf1bff5142987812c.jpg"} aria-label={"Mărește imaginea"}>
            <img src={"/media/d71cf1bff5142987812c.jpg"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/b5224093a492b85fb41e.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/b5224093a492b85fb41e.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/92d30f5d40936ecc3a47.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/92d30f5d40936ecc3a47.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
        </div>
        <ContentHeading as="h3" data-heading-style="h4" icon={ContentInfoIcon}>
          {"Detalii organizatorice:"}
        </ContentHeading>

        <ImportantNotice title="Modalități de plată">
        <p>
          {"Taxa cursurilor se poate achita în cont sau la casierie sediu Coșbuc:"}
        </p>
        <ul>
          <li>
            {"Integral până pe "}
            <strong>
              {"28 septembrie"}
            </strong>
            {" (10% reducere), "}
            <strong>
              {"3780 lei"}
            </strong>
          </li>
          <li>
            {"în 5 tranșe egale (septembrie, noiembrie, ianuarie, martie si mai) (5% reducere), "}
            <strong>
              {"798 lei"}
            </strong>
            {"/tranșă plată."}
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
            {"Alte cursuri pentru copii și adolescenți"}
          </ContentHeading>
        </div>
        <div id={":r0:"} className={"related-content-grid"}>
          <a className={"related-content-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-for-english/"}>
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-for-english/")} />
              <h3>
                {"Curs de limba engleză – "}<strong>{"JOIN US FOR ENGLISH"}</strong>
              </h3>
            </div>
            <div className={"related-content-body"}>
              <span className={"related-content-badge"}>
                {"8 - 11 ani"}
              </span>
              <p>{"Descoperă cursul care continuă programul Englishland și îi ajută pe copii să își dezvolte comunicarea, citirea și scrierea în engleză."}</p>
              <span className={"related-content-action"}>
                {"Vezi cursul"}
                <span aria-hidden={"true"}>
                  {"→"}
                </span>
              </span>
            </div>
          </a>
          <a className="related-content-card" href="/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ketpet/">
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage('/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-ketpet/')} />
              <h3>Curs de limba engleză – <strong>HEAD FOR KEY/PRELIMINARY</strong></h3>
            </div>
            <div className="related-content-body">
              <span className="related-content-badge">12 - 14 ani</span>
              <p>{"Pregătire pentru A2 Key for Schools și B1 Preliminary for Schools. Află cum exersează cursanții competențele și formatul examenului."}</p>
              <span className="related-content-action">Vezi cursul <span aria-hidden="true">→</span></span>
            </div>
          </a>
          <a className="related-content-card" href="/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/">
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage('/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/')} />
              <h3>Curs de limba germană – <strong>WIESO NICHT?</strong></h3>
            </div>
            <div className="related-content-body">
              <span className="related-content-badge">5 - 17 ani</span>
              <p>{"Cunoaște cursurile de germană la Pro Erudio, unde poveștile, cântecele și exercițiile îi ajută pe copii să descopere limba."}</p>
              <span className="related-content-action">Vezi cursul <span aria-hidden="true">→</span></span>
            </div>
          </a>
        </div>
      </section>
    </article>
  </ContentPageLayout>;
}
