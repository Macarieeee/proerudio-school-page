import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from '@/assets/optimized/5ce355f41494a7-640w.webp';
import heroImage1280w from '@/assets/optimized/5ce355f41494a7-1280w.webp';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { CalendarDays as ContentCalendarDaysIcon, BookOpen as ContentBookOpenIcon, ClipboardCheck as ContentClipboardCheckIcon, PencilLine as ContentPencilLineIcon } from 'lucide-react';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/optimized/5ce355f41494a7-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';
import '@/styles/exam-module-prices.css';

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
            {"Pregătire examene Cambridge"}
          </p>
          <h1 className={"mb-6 text-4xl font-bold leading-tight md:text-6xl"}>
            {"Modul opțional de pregătire pentru examenele Cambridge English"}
          </h1>
          <p className={"max-w-3xl text-lg leading-relaxed text-background/90 md:text-xl"}>
            {"Consolidare și simulări înaintea examenelor Cambridge English."}
          </p>
        </div>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 text-card-foreground shadow-sm md:p-10 structured-content content-theme-blue">
      <section className={"mobile-page-intro"} aria-label={"Modul opțional de pregătire pentru examenele Cambridge English"}>
        <img loading="lazy" src={"/media/908d043eaae783555328.webp"} alt={"Modul opțional de pregătire pentru examenele Cambridge English"} decoding={"async"} />
        <h1>
          {"Modul opțional de pregătire pentru examenele Cambridge English"}
        </h1>
        <p>
          {"Consolidare și simulări înaintea examenelor Cambridge English."}
        </p>
      </section>
      <div>
        <ContentHeading as="p" data-heading-style="h3" icon={ContentCalendarDaysIcon}>
          <span>
            {"Modulele de pregătire pentru examene sunt special dedicate copiilor care vor susține examenele Cambridge English la sfârșitul anului școlar. "}
          </span>
        </ContentHeading>
        <ContentHeading as="h2" data-heading-style="h3" icon={ContentBookOpenIcon}>
          {"Ce vom face la cursuri?"}
        </ContentHeading>
        <ul>
          <li>
            <span>
              {"ne vom familiariza cu structura examenului;"}
            </span>
          </li>
          <li>
            <span>
              {"vom lucra teste, cu accent pe strategii de abordare pentru fiecare parte, la fiecare probă;"}
            </span>
          </li>
          <li>
            <span>
              {"vom exersa părțile probei de interacțiune verbală, incluzând trucuri care să ne scoată din încurcătură în timpul examenului;"}
            </span>
          </li>
          <li>
            <span>
              {"vom învăța să ne organizăm timpul pentru a acoperi toate exercițiile;"}
            </span>
          </li>
          <li>
            <span>
              {"vom învăța cum să ne autoevaluăm munca pentru a putea stabili în mod independent unde trebuie să mai lucrăm;"}
            </span>
          </li>
        </ul>
        <ContentHeading as="h3" icon={ContentClipboardCheckIcon}>
          <span>
            {"De ce am hotărât să organizăm module de pregătire în loc să lucrăm teste la curs?"}
          </span>
        </ContentHeading>
        <ol>
          <li>
            <span>
              {"Obiectivul principal al cursului este să ne asigurăm că toți copiii învață limba engleză, exersând toate abilitățile: scris, citit, vorbit, ascultat. Obiectivul unui examen este să măsoare aceste abilități, urmând o structură standard. Obiective diferite, cursuri diferite."}
            </span>
          </li>
          <li>
            <span>
              {"Așa cum nu putem măsura fără să fi predat conținuturi noi, tot așa nu ne putem prezenta la examen fără să fi descifrat probă cu probă ce se așteaptă de la noi."}
            </span>
          </li>
          <li>
            <span>
              {"Programa cursului este oricum stufoasă, deci este aproape imposibil să predăm noțiuni noi, să le consolidăm prin exerciții (scris, citit etc.) și să lucrăm și structura examenului în timpul scurt pe care îl petrecem împreună."}
            </span>
          </li>
          <li>
            <span>
              {"Nu toți copiii doresc să participe la examen, deci ar fi nedrept să îi forțăm pe toți să lucreze teste."}
            </span>
          </li>
        </ol>
        <h2>
          <span>
            {"Cursurile se vor desfășura sâmbăta în următoarele perioade:"}
          </span>
        </h2>
        <dl className="exam-module-schedule">
          <div className="exam-module-schedule-card">
            <dt>Modul 1 <span>Martie – Aprilie</span></dt>
            <dd><span>14 martie</span><span>21 martie</span><span>28 martie</span><span>18 aprilie</span></dd>
          </div>
          <div className="exam-module-schedule-card">
            <dt>Modul 2 <span>Aprilie – Mai</span></dt>
            <dd><span>25 aprilie</span><span>9 mai</span><span>16 mai</span><span>23 mai</span></dd>
          </div>
        </dl>
        <ArticleIntroduction title={"Modul opțional de pregătire pentru examenele Cambridge English"} label={"Pregătire și evaluare"} icon={ContentClipboardCheckIcon}><p>
          <span>
            {"Înscrierile "}
            {"pentru modulele de pregătire în vederea susținerii examenelor Cambridge English se fac direct "}
            <span>
              <strong>
                {"la secretariat"}
              </strong>
            </span>
            {" (Adelina) sau "}
            <span>
              <strong>
                {"prin SMS sau pe WhatsApp"}
              </strong>
            </span>
            {" (0771 753 323)."}
          </span>
        </p></ArticleIntroduction>
        <p>
          <span>
            <strong>
              {"Termen limită pentru înscrieri: 11 martie"}
            </strong>
          </span>
        </p>
        <p>
          <span>
            {"Ne rezervăm dreptul de a anula cursul dacă nu se înscriu suficienți copii pentru o anumită serie sau de a forma mai multe serii dacă se înscriu mai mult de 10 copii pentru un anumit nivel."}
          </span>
        </p>
        <ContentHeading as="p" data-heading-style="h4" icon={ContentPencilLineIcon}>
          <span>
            {"Orarul cursurilor și profesorii care le vor susține se vor stabili în urma finalizării înscrierilor. Înscrierile pentru oricare dintre cele două variante se fac imediat după primirea Raportului de evaluare în urma susținerii simulării."}
          </span>
        </ContentHeading>
        <p></p>
        <p>
          {"Plata modulului se face imediat după confirmarea grupelor și a orarului. Suportul de curs nu este inclus în preț. Prețul setului de teste variază între "}
          <strong>
            {"50 și 100 de lei"}
          </strong>
          {", în funcție de nivelul examenului."}
        </p>
        <dl className="exam-module-prices" aria-label="Tarife module de pregătire">
          {[
            { name: 'YLE', price: 280, duration: '90 de minute' },
            { name: 'Key / Preliminary', price: 400, duration: '2 ore' },
            { name: 'First', price: 480, duration: '2 ore și 15 minute' },
            { name: 'Advanced / Proficiency / IELTS', price: 500, duration: '2 ore și 15 minute' },
          ].map(module => (
            <div className="exam-module-price-row" key={module.name}>
              <dt>{module.name}</dt>
              <dd className="exam-module-price"><strong>{module.price} lei*</strong><span> / modul · 4 cursuri</span></dd>
              <dd className="exam-module-duration"><span>Durata unui curs</span>{module.duration}</dd>
            </div>
          ))}
        </dl>
        <p>
          {"*Prețurile de mai sus sunt valabile doar pentru cursanții Pro Erudio."}
        </p>
        <p>
          {"În limita locurilor disponibile, la module se pot înscrie și copii care nu urmează cursurile de limba engleză Pro Erudio. Pentru aceștia, tariful fiecărui modul este cu 50 de lei mai mare decât cel pentru cursanții noștri:"}
        </p>
        <ul>
          <li><strong>YLE:</strong> 330 lei / modul.</li>
          <li><strong>Key / Preliminary:</strong> 450 lei / modul.</li>
          <li><strong>First:</strong> 530 lei / modul.</li>
          <li><strong>Advanced / Proficiency / IELTS:</strong> 550 lei / modul.</li>
        </ul>
      </div>
      <section className={"not-prose mt-14 border-t pt-10"}>
        <div className={"mb-6"}>
          <p className={"mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-primary"}>
            {"Continuă pregătirea"}
          </p>
          <ContentHeading as="h2" icon={ContentClipboardCheckIcon} className={"!m-0 !border-0 !p-0 !text-xl font-bold !text-foreground md:!text-2xl"}>
            {"Alte cursuri de pregătire pentru examene"}
          </ContentHeading>
        </div>
        <div id={":r0:"} className={"related-content-grid"}>
          <a className={"related-content-card"} href={"/cambridge-mock-tests/"}>
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage("/cambridge-mock-tests/")} />
              <h3>
                {"Cambridge Mock Tests"}
              </h3>
            </div>
            <div className={"related-content-body"}>
              <span className={"related-content-badge"}>
                {"Cursuri Pro Erudio"}
              </span>
              <p>{"Exersează pentru Cambridge English cu simulări digitale pentru B1 Preliminary, B2 First și C1 Advanced."}</p>
              <span className={"related-content-action"}>
                {"Vezi cursul"}
                <span aria-hidden={"true"}>
                  {"→"}
                </span>
              </span>
            </div>
          </a>
          <a className={"related-content-card"} href={"/cursuri-de-weekend-in-limba-engleza/cursuri-interactive-de-conversatie-cu-profesori-internationali/"}>
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage("/cursuri-de-weekend-in-limba-engleza/cursuri-interactive-de-conversatie-cu-profesori-internationali/")} />
              <h3>
                {"Cursuri interactive cu profesori internaționali"}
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
          <a className={"related-content-card"} href={"/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-fce-cae-cpe/"}>
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage("/cursuri-de-limba-engleza-pentru-copii-de-12-19-ani/curs-de-limba-engleza-head-for-fce-cae-cpe/")} />
              <h3>
                <strong>{"Head for FCE/CAE/CPE"}</strong>{" — engleză pentru noi perspective"}
              </h3>
            </div>
            <div className={"related-content-body"}>
              <span className={"related-content-badge"}>
                {"14 - 19 ani"}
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
        </div>
      </section>
    </article>
  </ContentPageLayout>;
}
