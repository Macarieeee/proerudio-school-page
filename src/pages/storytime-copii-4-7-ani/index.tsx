import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import heroImage640w from '@/assets/optimized/c5a6b575842341-640w.webp';
import heroImage1280w from '@/assets/optimized/c5a6b575842341-1280w.webp';
import ConsentEmbed from '@/components/ConsentEmbed';
import { getPageImage as getContentPageImage } from '@/lib/page-images';
import { ArticleIntroduction, ContentHeading } from '@/components/ContentPresentation';
import { BookOpen as ContentBookOpenIcon, MessageCircle as ContentMessageCircleIcon, Info as ContentInfoIcon } from 'lucide-react';
import heroImage from '@/assets/optimized/c5a6b575842341-1920w.webp';
import MobilePageIntro from '@/components/MobilePageIntro';
import ContentPageLayout from '@/components/ContentPageLayout';
import CourseDetailsCard from '@/components/CourseDetailsCard';
import { Button } from '@/components/ui/button';

export default function Storytime() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
<section className="desktop-page-hero page-hero relative flex min-h-[620px] items-center overflow-hidden">
          <ResponsivePhoto variant="hero" srcSet={`${heroImage640w} 640w, ${heroImage1280w} 1280w, ${heroImage} 1920w`} sizes="100vw" src={heroImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/65 to-foreground/20" aria-hidden="true" />

          <div className="container relative z-10 mx-auto px-4 py-20">
            <div className="max-w-3xl">
              <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-background/80">
                Curs intensiv de vară pentru copii
              </p>
              <h1 className="mb-6 text-4xl font-bold leading-tight text-background lg:text-6xl">
                <strong>Storytime!</strong>
              </h1>
              <p className="mt-6 mb-8 max-w-3xl text-lg leading-relaxed text-background/90 md:text-xl">
                Curs de vară de limba engleză prin povești pentru copii de 4–7 ani.
                <br />
                Disponibil la sediu și online.
              </p>
            </div>
          </div>
        </section>
  }>
    <article className="page-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <MobilePageIntro hideImage slug="storytime-copii-4-7-ani" title="Storytime!" summary="Curs de vară de limba engleză prin povești pentru copii de 4–7 ani. Disponibil la sediu și online." />
      <ArticleIntroduction title={"Storytime! – Copii 4 - 7 ani"} label={"Lectură și povești"} icon={ContentBookOpenIcon}><p>
        În vacanță e timpul să călătorim. Storytime este mijlocul magic de transport prin care copiii
        trăiesc aventuri de neuitat, iar limba engleză devine instrumentul prin care dezleagă mistere.
      </p></ArticleIntroduction>
      <section>
        <ContentHeading as="h2" icon={ContentBookOpenIcon}>O călătorie de vară în timp, spațiu și imaginație</ContentHeading>
        <p>Fiecare oră aduce o altă poveste, iar învățarea se face prin joc, dialoguri ghidate, secvențe video, cântece, poezii cu mișcare și activități în echipă.</p>
        <ContentHeading as="h2" icon={ContentMessageCircleIcon}>Povești, creativitate și comunicare</ContentHeading>
        <ul>
          <li><strong>Povești în engleză:</strong> The Princess and the Frog, Puss in Boots, Gerry the Giant și alte aventuri potrivite copiilor de 4–7 ani.</li>
          <li><strong>Lucru manual și motricitate:</strong> colorăm, decupăm, lipim, trasăm și unim pentru a fixa vocabularul prin activități practice.</li>
          <li><strong>Cântece și mișcare:</strong> învățăm poezii cu mișcare, cântece și jocuri de echipă care încurajează comunicarea naturală.</li>
          <li><strong>Jocuri și concursuri:</strong> treasure hunts, charades, guess what și alte jocuri care transformă engleza într-o experiență vie.</li>
        </ul>
        <ContentHeading as="h2" icon={ContentBookOpenIcon}>La sfârșitul cursului, copiii:</ContentHeading>
        <ul>
          <li>Vor descoperi plăcerea de a asculta povești în limba engleză.</li>
          <li>Vor putea spune câteva povești în limba engleză.</li>
          <li>Își vor îmbogăți vocabularul legat de temele abordate.</li>
          <li>Vor putea purta scurte dialoguri ghidate.</li>
          <li>Vor reacționa verbal și nonverbal la instrucțiuni date în limba engleză.</li>
          <li>Vor cânta în limba engleză.</li>
        </ul>
      </section>
      <section id="detalii">
        <ContentHeading as="h2" icon={ContentInfoIcon}>Detalii organizatorice</ContentHeading>
        <CourseDetailsCard
  heading={<><h3>Storytime!</h3><p>Copii de 4–7 ani · La sediu și online</p></>}
  category={<><p><big>Curs de vară de limba engleză</big></p></>}
  image={{ src: getContentPageImage("/cursuri-de-vara/cursuri-de-vara-in-limba-engleza/storytime-copii-4-7-ani/") }}
  tariff={{ kind: 'standard', price: {"amount":"350","currency":"Lei","unit":"modul"} }}
  facts={<>
            <ul className="course-facts-list">
              <li>Durata unui curs: 90 de minute</li>
              <li>Durata unui modul: 5 ședințe, luni–vineri, o săptămână</li>
              <li>Număr de participanți: maximum 10 copii în grupă</li>
              <li>Orarul se stabilește în urma înscrierii</li>
              <li>10% reducere la achiziția unui nou modul</li>
            </ul>
          </>}
  action={<>
            <Button asChild size="lg"><a href="/inscriere-cursuri-pentru-copii-si-adolescenti/?course=storytime-copii-4-7-ani#vara">Înscrie-te la acest curs</a></Button>
          </>}
/>
      </section>
      <section>
        <ContentHeading as="h2" icon={ContentBookOpenIcon}>Momente Storytime</ContentHeading>
        <div className="grid gap-6 lg:grid-cols-2">
          {["https://www.youtube.com/embed/tiKXx6WTeqk", "https://www.youtube.com/embed/sKV_LBmW1fg"].map((video, index) => (
            <div key={video} className="relative aspect-video overflow-hidden rounded-xl border">
              <ConsentEmbed src={video} title={`Momente Storytime – video ${index + 1}`} loading="lazy" className="absolute inset-0 h-full w-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen />
            </div>
          ))}
        </div>
      </section>
    </article>
  </ContentPageLayout>;
}
