import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from '@/assets/optimized/8dc75ae4c37584-640w.webp';
import heroImage1280w from '@/assets/optimized/8dc75ae4c37584-1280w.webp';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ArticleIntroduction, ContentHeading } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon, CalendarDays as ContentCalendarDaysIcon, Target as ContentTargetIcon, BookOpen as ContentBookOpenIcon, ClipboardCheck as ContentClipboardCheckIcon, Camera as ContentCameraIcon, Info as ContentInfoIcon, UsersRound as ContentUsersRoundIcon } from 'lucide-react';
import ImportantNotice from '@/components/ImportantNotice';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/optimized/8dc75ae4c37584-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';
import image1 from "@/assets/about-classroom.jpg";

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
          {" "}<p className={"mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"}>
            {"Cursuri pentru copii de 4 - 11 ani"}
          </p>
          <h1 className={"mb-6 text-4xl font-bold leading-tight md:text-6xl"}>
            <strong>{"JOIN US FOR ENGLISH"}</strong>
          </h1>
          <p className={"max-w-3xl text-lg leading-relaxed text-background/90 md:text-xl"}>
            {"Cursuri de limba engleză pentru copii de 8 - 11 ani."}
            <br />
            {"Disponibile la sediu și ocazional/permanent online."}
          </p>
        </div>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 text-card-foreground shadow-sm md:p-10 structured-content content-theme-blue">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Curs de limba engleză – JOIN US FOR ENGLISH"}>
        <h1>
          <strong>{"JOIN US FOR ENGLISH"}</strong>
        </h1>
        <p>
          {"Cursuri de limba engleză pentru copii de 8 - 11 ani."}
          <br />
          {"Disponibile la sediu și ocazional/permanent online."}
        </p>
      </section>
      <div>
        <ArticleIntroduction title={"Curs de limba engleza – JOIN US FOR ENGLISH"} label={"Cursuri Pro Erudio"} icon={ContentLanguagesIcon}><p>
          <strong>{"Join Us for English"}</strong>{" continuă parcursul început în cadrul programului "}
          <strong>
            {"Join Us in Englishland"}
          </strong>
          {", deci pentru copiii care se înscriu la această vârstă la cursurile noastre va fi necesară o testare gratuită de nivel. La acest curs, copiii își completează cunoștințele de limbă engleză cu noțiuni de gramatică și vocabular mai dificil, învață să citească și să scrie în limba engleză, să comunice cu mai multă încredere și să înțeleagă texte audiate pe teme de interes pentru ei."}
        </p></ArticleIntroduction>

        <ContentHeading as="h3" icon={ContentCalendarDaysIcon}>
          {"Programul se adresează elevilor din "}
          <strong>
            {"clasele II–IV"}
          </strong>
          {" și este structurat pe trei niveluri:"}
        </ContentHeading>
        <ul>
          <li>
            <strong>
              {"Join Us for English 1"}
            </strong>
            {" (orientativ, dar nu obligatoriu, pregătire Starters) — pentru copii de 8 - 9 ani, clasa a II-a;"}
          </li>
          <li>
            <strong>
              {"Join Us for English 2"}
            </strong>
            {" (orientativ, dar nu obligatoriu, pregătire Movers) — pentru copii de 9 - 10 ani, clasa a III-a;"}
          </li>
          <li>
            <strong>
              {"Join Us for English 3"}
            </strong>
            {" (orientativ, dar nu obligatoriu, pregătire Flyers) — pentru copii de 10 - 11 ani, clasa a IV-a."}
          </li>
        </ul>
        <p>
          {"Repartizarea pe vârste și clase este orientativă. Pentru alegerea grupei potrivite, ținem cont atât de vârsta copilului, cât și de nivelul său de cunoaștere a limbii engleze (stabilit în funcție de rezultatele obținute la testele de progres sau la testul inițial de plasare)."}
        </p>
        <ContentHeading as="h2" icon={ContentTargetIcon}>
          {"Ce abilități dezvoltăm?"}
        </ContentHeading>
        <p>
          {"Pe lângă înțelegerea mesajelor orale și dezvoltarea exprimării verbale, cursul urmărește să îi ajute pe copii:"}
        </p>
        <ul>
          <li>
            {"să scrie corect, respectând regulile de ortografie și structurile gramaticale studiate;"}
          </li>
          <li>
            {"să înțeleagă texte în limba engleză și să răspundă la conținutul acestora oral, în scris sau prin acțiuni;"}
          </li>
          <li>
            {"să reacționeze spontan la mesaje scrise și la indicații verbale;"}
          </li>
          <li>
            {"să formuleze enunțuri proprii, oral și în scris;"}
          </li>
          <li>
            {"să participe la dialoguri inspirate din viața de zi cu zi, folosind modele de comunicare exersate la curs."}
          </li>
        </ul>
        <ContentHeading as="h2" icon={ContentBookOpenIcon}>
          {"Lecții dinamice, învățare cu plăcere"}
        </ContentHeading>
        <p>
          {"La această vârstă, curiozitatea copiilor este un aliat prețios, iar menținerea interesului presupune activități variate și provocări potrivite nivelului lor."}
        </p>
        <p>
          {"De aceea, folosim o "}
          <strong>
            {"abordare dinamică și interactivă"}
          </strong>
          {", alternând jocurile, dramatizările, cântecele, poveștile în imagini și secvențele video cu activități de citire, scriere, vocabular și gramatică."}
        </p>
        <p>
          {"Această varietate susține atenția, stimulează creativitatea și le oferă copiilor numeroase ocazii de a folosi limba engleză. Ne bucurăm când, la finalul lecției, auzim: "}
          <strong>
            {"„S-a terminat deja? Parcă abia a început!”"}
          </strong>
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"Pregătire pentru examene"}
        </ContentHeading>
        <p>
          {"Cursurile noastre urmăresc programa pentru pregătirea în vederea susținerii examenelor Cambridge, dar participarea la acestea nu este obligatorie."}
        </p>
        <p>
          {"În colaborare cu "}
          <strong>
            {"European Examinations Centre"}
          </strong>
          {", organizăm la sediu o simulare de examene Cambridge în luna martie și sesiuni private de examene Cambridge YLE (Starters, Movers, Flyers) la începutul lunii iunie."}
        </p>
        <ContentHeading as="h2" icon={ContentClipboardCheckIcon}>
          {"De ce recomandăm examenele Cambridge YLE?"}
        </ContentHeading>
        <ol>
          <li>
            <strong>
              {"Oferă un obiectiv concret."}
            </strong>
            {" Un scop apropiat și ușor de înțeles îi poate ajuta pe copii să își mențină motivația pentru învățare."}
          </li>
          <li>
            <strong>
              {"Asigură o evaluare externă a progresului."}
            </strong>
            {" Completează evaluările periodice de la curs și îi familiarizează pe copii cu experiența unui examen."}
          </li>
          <li>
            <strong>
              {"Evaluează toate cele patru competențe lingvistice:"}
            </strong>
            {" ascultare, citire, scriere și vorbire. Nivelurile Starters, Movers și Flyers propun sarcini variate, adaptate tinerilor cursanți."}
          </li>
          <li>
            <strong>
              {"Susțin încrederea în propriile capacități."}
            </strong>
            {" Recunoașterea progresului poate aduce satisfacție și un nou impuls pentru învățare."}
          </li>
          <li>
            <strong>
              {"Pot oferi posibilitatea echivalării probei de limbă engleză"}
            </strong>
            {" pentru admiterea în clasa a V-a cu program intensiv, în condițiile metodologiei aplicabile."}
          </li>
        </ol>
        <ContentHeading as="h2" icon={ContentLanguagesIcon}>
          {"Descoperim limba și cultura împreună"}
        </ContentHeading>
        <p>
          {"Învățarea unei limbi străine înseamnă și apropierea de cultura celor care o vorbesc. Prin activități tematice, marcăm sărbători și evenimente din lumea anglofonă, oferindu-le copiilor ocazia să descopere tradiții și să folosească limba engleză în contexte noi."}
        </p>
        <ContentHeading as="h2" icon={ContentCameraIcon}>
          {"Momente de la cursurile "}<strong>{"Join Us for English"}</strong>
        </ContentHeading>
        <div className={"photo-gallery"} style={{"display": "grid", "gridTemplateColumns": "repeat(3,minmax(0,1fr))", "gap": "12px"}}>
          <a href={"/media/4d287860a3ec62e64762.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/4d287860a3ec62e64762.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/38e259df010241a23c8d.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/38e259df010241a23c8d.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/4be5dd81f58e0126cc8b.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/4be5dd81f58e0126cc8b.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/541d4180945c4f418a9a.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/541d4180945c4f418a9a.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/92d30f5d40936ecc3a47.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/92d30f5d40936ecc3a47.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
          <a href={"/media/b5224093a492b85fb41e.webp"} aria-label={"Mărește imaginea"}>
            <img src={"/media/b5224093a492b85fb41e.webp"} alt={"Imagine de la cursurile Pro Erudio"} loading={"lazy"} />
          </a>
        </div>
        <ContentHeading as="h3" data-heading-style="h4" icon={ContentInfoIcon}>
          {"Detalii organizatorice:"}
        </ContentHeading>
        <p></p>
        <CourseDetailsCard
  heading={<><h2>
              <strong>{"JOIN US FOR ENGLISH"}</strong>
            </h2></>}
  category={<><p>
              <big>
                {"CURS DE LIMBA ENGLEZĂ"}
              </big>
            </p></>}
  image={{ src: getContentPageImage("/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-for-english/") }}
  fallbackPhoto={<div className={"course-details-photo"} style={{"backgroundImage": "url(\"" + image1 + "\")"}}>
              <img loading="lazy" src={image1 + ""} alt={""} />
            </div>}
  tariff={{ kind: 'standard', price: {"amount":"80","currency":"Lei","unit":"curs (90 de minute)"} }}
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
                <br />
                {"\n90 minute (85 curs și 5 pauză)"}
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
                {"8 - 11 ani"}
              </li>
            </ul>
            <p></p>
          </>}
  action={<>
            <a href="/inscriere-cursuri-pro-erudio/?course=curs-de-limba-engleza-join-us-for-english#inscriere" className={"course-enroll-button"}>
              {"Inscrie-te la acest curs"}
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
              {"5040 lei"}
            </strong>
          </li>
          <li>
            {"în 5 tranșe egale (septembrie, noiembrie, ianuarie, martie si mai) (5% reducere), 1064 lei/tranșă plată."}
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
            {"Alte cursuri pentru copii și adolescenți"}
          </ContentHeading>
        </div>
        <div id={":r0:"} className={"related-content-grid"}>
          <a className={"related-content-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-in-englishland/"}>
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-4-11-ani/curs-de-limba-engleza-join-us-in-englishland/")} />
              <h3>
                <strong>{"Join Us in Englishland"}</strong>{" — primii pași în limba engleză"}
              </h3>
            </div>
            <div className={"related-content-body"}>
              <span className={"related-content-badge"}>
                {"4 - 7 ani"}
              </span>
              <p>{"Un curs introductiv în care copiii descoperă limba engleză prin joc, povești și activități creative."}</p>
              <span className={"related-content-action"}>
                {"Vezi cursul"}
                <span aria-hidden={"true"}>
                  {"→"}
                </span>
              </span>
            </div>
          </a>
          <a className="related-content-card" href="/cursuri-de-limba-japoneza-pentru-copii/">
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage('/cursuri-de-limba-japoneza-pentru-copii/')} />
              <h3>Curs de limba japoneză pentru copii</h3>
            </div>
            <div className="related-content-body">
              <span className="related-content-badge">9 - 14 ani</span>
              <p>{"Descoperă cursul de japoneză pentru copii și felul în care învățarea unei limbi îi apropie de cultura Japoniei."}</p>
              <span className="related-content-action">Vezi cursul <span aria-hidden="true">→</span></span>
            </div>
          </a>
          <a className="related-content-card" href="/descopera-magia-dansului/">
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage('/descopera-magia-dansului/')} />
              <h3>Descoperă <strong>Magia Dansului!</strong></h3>
            </div>
            <div className="related-content-body">
              <span className="related-content-badge">4 - 12 ani</span>
              <p>{"Curs de dans la sediul Pro Erudio Orizont pentru copii, cu jocuri ritmice, exerciții de coordonare și coregrafii."}</p>
              <span className="related-content-action">Vezi cursul <span aria-hidden="true">→</span></span>
            </div>
          </a>
        </div>
      </section>
    </article>
  </ContentPageLayout>;
}
