import { CardBackgroundPhoto, ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from '@/assets/optimized/48a745fa8554a9-640w.webp';
import heroImage1280w from '@/assets/optimized/48a745fa8554a9-1280w.webp';
import { ContentHeading, ArticleIntroduction } from '@/components/ContentPresentation';
import { Languages as ContentLanguagesIcon } from 'lucide-react';
import { getPageImage } from "@/lib/page-images";
import heroImage from '@/assets/optimized/48a745fa8554a9-1920w.webp';
import ContentPageLayout from '@/components/ContentPageLayout';

const courses = [
  {
    "title": "Cursuri de limba germană",
    "href": "/alte-cursuri-pentru-copii/cursuri-de-limba-germana-pentru-copii-si-adolescenti/",
    "description": "Povești, cântece și exerciții prin care copiii și adolescenții descoperă limba germană."
  },
  {
    "title": "Parler français, c’est cool!",
    "href": "/parler-francais-cest-cool/",
    "description": "Curs de limba franceză pentru copii, cu activități de comunicare și explorare a culturii francofone."
  },
  {
    "title": "Descoperă Magia Dansului!",
    "href": "/descopera-magia-dansului/",
    "description": "Jocuri ritmice, exerciții de coordonare și coregrafii pentru copii, la sediul Pro Erudio Orizont."
  },
  {
    "title": "Curs de limba japoneză",
    "href": "/cursuri-de-limba-japoneza-pentru-copii/",
    "description": "Copiii descoperă limba japoneză și se apropie de cultura Japoniei."
  }
];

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
          {"Alte cursuri pentru copii"}
        </h1>
      </div>
    </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-blue">
      <section className="mobile-page-intro" aria-label="Alte cursuri pentru copii">
        <img loading="lazy" src={heroImage} alt="" decoding="async" />
        <h1>Alte cursuri pentru copii</h1>
      </section>
      <ContentHeading as="h2" icon={ContentLanguagesIcon}>Limbi străine și dans pentru copii</ContentHeading>
      <ArticleIntroduction title="Descoperă cursurile Pro Erudio" label="Alte cursuri pentru copii" icon={ContentLanguagesIcon}>
        <p>Pe lângă limba engleză, copiii pot descoperi la Pro Erudio limba germană, franceză și japoneză sau își pot exersa coordonarea și expresivitatea prin dans.</p>
        <p>Alege cursul care îl interesează pe copilul tău pentru a afla detaliile programului.</p>
      </ArticleIntroduction>
      <div className="related-content-grid" aria-label="Cursuri disponibile în această categorie">
        {courses.map(course => (
          <a className="related-content-card" href={course.href} key={course.href}>
            <div className="related-content-media isolate">
              <CardBackgroundPhoto src={getPageImage(course.href)} />
              <h3>{course.title}</h3>
            </div>
            <div className="related-content-body">
              <p>{course.description}</p>
              <span className="related-content-action">Descoperă cursul <span aria-hidden="true">→</span></span>
            </div>
          </a>
        ))}
      </div>
    </article>
  </ContentPageLayout>;
}
