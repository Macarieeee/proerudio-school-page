import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ArrowLeft, BriefcaseBusiness, GraduationCap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ContentHeading } from '@/components/ContentPresentation';
import ContentPageLayout from '@/components/ContentPageLayout';
import teacherBanner640w from '@/assets/optimized/de65556dc03f9a-640w.webp';
import teacherBanner1280w from '@/assets/optimized/de65556dc03f9a-1280w.webp';
import teacherBanner from '@/assets/optimized/de65556dc03f9a-1920w.webp';
import portrait from './miguel-angel-villaescusa.jpg';

export default function Page() {
  return <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
    <section className="page-hero relative isolate overflow-hidden bg-foreground text-background">
      <ResponsivePhoto variant="hero" src={teacherBanner} srcSet={`${teacherBanner640w} 640w, ${teacherBanner1280w} 1280w, ${teacherBanner} 1920w`}
        sizes="100vw" alt="" className="absolute inset-0 h-full w-full object-cover object-top" />
      <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20" />
      <div className="container relative mx-auto max-w-6xl px-4 py-12 md:py-24">
        <Link className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/90" to="/echipa-pro-erudio/">
          <ArrowLeft aria-hidden="true" size={16} /> Echipa Pro Erudio
        </Link>
        <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-background/90">Profesor de limba engleză</p>
        <h1 className="max-w-5xl text-4xl font-bold leading-tight md:text-6xl">Miguel Angel Villaescusa</h1>
      </div>
    </section>
  }>
    <article className="page-content teacher-profile-content min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-teal">
      <div className="flex flex-col items-start gap-6 sm:flex-row">
        <img src={portrait} width={425} height={565} alt="Miguel Angel Villaescusa" decoding="async" className="rounded-xl" />
        <p>Miguel a crescut cu spaniola și engleza. A studiat filologia, traducerea și interpretarea și a predat limba engleză în Spania, România și Rusia. În anul universitar petrecut în Statele Unite a obținut media 3,8 din 4 (GPA).</p>
      </div>
      <ContentHeading as="h2" icon={GraduationCap}>Formare profesională</ContentHeading>
      <p>În 2020 a obținut licența în filologie la Universitatea din Țara Bascilor, în Spania, la secția de traducere și interpretare pentru limbile engleză și rusă. În 2022 a absolvit masteratul în literatură spaniolă și hispanică la Universitatea din Jaén, Spania.</p>
      <p>În timpul facultății, a studiat prin programul Erasmus și prin burse universitare la următoarele instituții.</p>
      <ul>
        <li>Lesley University, Statele Unite, 2016–2017</li>
        <li>Tomsk State University, Rusia, 2017–2018</li>
        <li>Universitatea din București, România, 2018–2019</li>
      </ul>
      <ContentHeading as="h2" icon={BriefcaseBusiness}>Experiență profesională</ContentHeading>
      <ul>
        <li>Asistent didactic la Lesley University, Statele Unite, 2016–2017.</li>
        <li>Asistent didactic la Tomsk State University, Rusia, 2017–2018.</li>
        <li>Consilier academic voluntar la International Research Center din cadrul Tomsk State University.</li>
        <li>Profesor de engleză și spaniolă la Home English School, Rusia, 2017–2018.</li>
        <li>Profesor de engleză la Pro Erudio School of English și Echo, București, 2018–2019.</li>
        <li>Cercetător la Universitatea din Țara Bascilor, Spania, 2019–2020.</li>
        <li>Profesor de engleză pentru copii și companii la școala de limbi străine K’mon, Bilbao, Spania.</li>
        <li>Profesor de spaniolă la ESP Club, Moscova, 2021–2022.</li>
        <li>Profesor de engleză la Eliot School din Mungia, Spania, cu începere din septembrie 2022.</li>
      </ul>
    </article>
  </ContentPageLayout>;
}
