import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from "@/assets/optimized/90ffe34d94f27d-640w.webp";
import heroImage1280w from "@/assets/optimized/90ffe34d94f27d-1280w.webp";
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { MessageCircle as ContentMessageCircleIcon, PencilLine as ContentPencilLineIcon } from 'lucide-react';
import ContentPageLayout from '@/components/ContentPageLayout';
import SummerRegistrationForm from '@/components/SummerRegistrationForm';
import heroImage from "@/assets/optimized/90ffe34d94f27d-1920w.webp";

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className={"desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background"}>
      <ResponsivePhoto variant="hero" srcSet={`${heroImage640w} 640w, ${heroImage1280w} 1280w, ${heroImage} 1920w`} sizes="100vw" src={heroImage} alt={""} className={"absolute inset-0 h-full w-full object-cover"} style={{ objectPosition: 'center 15%' }} />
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
          {"Înscriere cursuri de vară"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-blue">
      <section className={"mobile-page-intro mobile-page-intro-no-image"} aria-label={"Înscriere cursuri de vară"}>
        <h1>
          {"Înscriere cursuri de vară"}
        </h1>
      </section>
      <img loading="lazy" className="registration-poster" src="/media/67e2f510b4e96e70a25f.webp" width={1024} height={576} alt="Cursuri de vară pentru copii — Pro Erudio, 2026" decoding="async" />
      <section aria-labelledby="summer-intro-title" className="mb-10">
        <ContentHeading as="h2" icon={ContentMessageCircleIcon} id="summer-intro-title">O vară de descoperiri, prietenii și comunicare la Pro Erudio!</ContentHeading>
        <ArticleIntroduction title={"Înscriere cursuri de vară"} icon={ContentPencilLineIcon}><p>Vacanța este timpul perfect pentru a explora pasiuni noi și a învăța prin joacă. La cursurile de vară <strong>Pro Erudio</strong>, poveștile, muzica, teatrul, filmele și activitățile creative transformă învățarea într-o experiență plină de bucurie.</p></ArticleIntroduction>
        <p>Copiii își exersează comunicarea, își consolidează cunoștințele acumulate în timpul anului și descoperă lucruri noi alături de alți copii. Oferta cuprinde cursuri de limbi străine și activități de dezvoltare personală, pentru o vacanță activă, cu loc pentru curiozitate și prietenii noi.</p>
        <p><strong>Trimite o solicitare pentru cursul de vară dorit. Te așteptăm să învățăm și să ne bucurăm împreună de vacanță!</strong></p>
      </section>
      <section className="registration-container">
        <SummerRegistrationForm />
        <p>Locul se consideră ocupat doar după completarea fișei de înscriere/reînscriere și achitarea primei taxe.</p>
      </section>
    </article>
  </ContentPageLayout>;
}
