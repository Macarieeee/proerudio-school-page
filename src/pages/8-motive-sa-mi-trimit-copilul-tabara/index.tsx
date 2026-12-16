import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import { ArticleIntroduction } from '@/components/ContentPresentation';
import { Tent as ContentTentIcon } from 'lucide-react';
import '@/styles/camp-benefits.css';
import MobilePageIntro from '@/components/MobilePageIntro';
import ContentPageLayout from '@/components/ContentPageLayout';
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Compass, Sparkles, ShieldCheck, UsersRound, Palette, Leaf, Camera, Flag } from "lucide-react";
import { Link } from "react-router-dom";
import campImage from "@/assets/summer-camp-romania.jpg";

const reasons = [
  {
    title: "Dezvoltarea independenței",
    lead: "În tabără, copiii sunt scoși din mediul lor obișnuit.",
    text: [
      "Departe de familie, au ocazia să se descopere în interacțiunea cu alți copii și adulți care nu fac parte din anturajul lor obișnuit. Învață să aibă grijă de ei înșiși, să ia decizii și să gestioneze aspecte ale rutinei zilnice — de la vestimentația potrivită până la activitățile la care vor să participe.",
      "Sunt încurajați să fie independenți, dar rămân supravegheați. Astfel învață să fie responsabili și își pot testa limitele în siguranță, alături de ghizi, instructori și supraveghetori dedicați.",
    ],
  },
  {
    title: "Creșterea încrederii în sine",
    lead: "A-ți face prieteni noi este o experiență cu teamă, curiozitate, entuziasm și satisfacție.",
    text: [
      "Fără părinți alături pentru a face primul pas, copilul învață să-și asculte instinctul, să se prezinte și să creeze singur conexiuni. În tabără, copiii descoperă că toți sunt în aceeași situație și formează rapid o comunitate.",
      "Încrederea se dezvoltă atunci când contribuția lor contează: ideea le este pusă în practică, opinia le este ascultată, iar reușitele devin cu adevărat ale lor.",
    ],
  },
  {
    title: "Pe mâini bune și în siguranță",
    lead: "Tabăra oferă echilibrul liniștitor dintre libertatea copilului și siguranța sa.",
    text: [
      "Pentru copiii crescuți în oraș, o săptămână de tabără poate însemna o libertate pe care nu au mai cunoscut-o: timp petrecut afară, aer curat, alergare și prietenii noi, departe de trafic și aglomerație.",
      "Accesul redus la calculator, tabletă, televizor și telefon este o vacanță binemeritată pentru mintea și sufletul ambelor părți: copii și părinți.",
    ],
  },
  {
    title: "Întărirea abilităților sociale",
    lead: "În tabără se pot lega prietenii adevărate, uneori pentru o viață.",
    text: [
      "Un grup divers le dă copiilor șansa să întâlnească persoane compatibile și să-și extindă cercul de prieteni. Experiența este valoroasă înaintea schimbării colectivului și îi ajută să devină mai toleranți.",
      "Departe de ecrane, învață să discute, să caute împreună soluții, să facă planuri și să-și împărtășească părerile și sentimentele — adică să comunice cu adevărat.",
    ],
  },
  {
    title: "Interese noi",
    lead: "Programul divers le permite copiilor să încerce lucruri pe care poate nu le-ar fi ales singuri.",
    text: ["Sporturi, ore de engleză, drumeții, jocuri de echipă, dans și karaoke pot aprinde o pasiune nouă sau pot deschide perspective neașteptate. Copiii descoperă că distracția adevărată nu este doar în fața unui ecran, ci în experiențele trăite împreună."],
  },
  {
    title: "Apreciere pentru natură",
    lead: "Nicio poveste sau înregistrare nu poate înlocui mirosul pădurii și cântecul păsărilor.",
    text: [
      "Taberele sunt, de obicei, mai aproape de natură și mai departe de agitația orașului. Copiii pot explora direct lumea din jur: atingerea unui melc, gustul unei coacăze sălbatice, o potecă nouă sau liniștea unei seri în aer liber.",
      "Activitățile în natură le oferă ocazia să vadă, să simtă, să miroasă și să încerce lucruri noi, construind o relație autentică cu mediul înconjurător.",
    ],
  },
  {
    title: "Investiție în amintiri plăcute",
    lead: "Copiii se întorc adesea după una dintre cele mai frumoase săptămâni ale lor.",
    text: ["Pleacă acasă cu prieteni noi, multe experiențe și mai multă încredere în propriile forțe. Amintirile taberei rămân alături de ei peste ani și devin parte din povestea copilăriei lor."],
  },
  {
    title: "Exersarea abilităților de lider",
    lead: "Tabăra este un mediu firesc pentru inițiativă, alegeri și lucru în echipă.",
    text: [
      "Copiii iau decizii, coordonează activități și contribuie la proiecte comune. Unii se remarcă prin inițiativă, iar rolurile se conturează natural, într-un spațiu în care fiecare poate descoperi ce aduce valoros echipei.",
      "Timpul petrecut față în față îi ajută să observe mai bine emoțiile celor din jur și să-și exerseze inteligența socială și emoțională — abilități tot mai importante într-o copilărie dominată de tehnologie.",
    ],
  },
];

const reasonIcons = [Compass, Sparkles, ShieldCheck, UsersRound, Palette, Leaf, Camera, Flag];

const CampBenefitsArticle = () => (
  <ContentPageLayout bodyClass="detail-page-body bg-muted/35 py-16 md:py-24" hero={
      <section className="desktop-page-hero page-hero relative isolate overflow-hidden">
        <ResponsivePhoto variant="hero" src={campImage} alt="Copii într-o tabără de vară" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/95 via-foreground/75 to-foreground/25" />
        <div className="container relative mx-auto max-w-6xl px-4 py-20">
          <div className="max-w-3xl text-background">
            <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80 hover:text-background">
              <ArrowLeft className="h-4 w-4" /> Înapoi la pagina principală
            </Link>
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-background/75">Educație • Tabere pentru copii</p>
            <h1 className="mb-6 text-4xl font-bold leading-tight md:text-6xl"><strong>8 motive</strong> să-mi trimit copilul într-o tabără</h1>
            <p className="max-w-2xl text-lg leading-relaxed text-background/90 md:text-xl">Vara este o oportunitate de creștere: experiențe noi, mai multă autonomie, prietenii și amintiri care rămân.</p>
          </div>
        </div>
      </section>

  }>
    <article className="page-content camp-benefits min-w-0 rounded-2xl border bg-card p-6 shadow-sm md:p-10 structured-content content-theme-green">
      <MobilePageIntro slug="8-motive-sa-mi-trimit-copilul-in-tabara" title="8 motive să-mi trimit copilul într-o tabără" />
        <section>
          <div>
            <ArticleIntroduction title={"8 motive să-mi trimit copilul în tabără"} label={"Tabere și experiențe"} icon={ContentTentIcon}><p className="text-xl leading-9 text-foreground md:text-2xl md:leading-10">Când planificăm cu grijă educația și activitățile extracurriculare ale copiilor, merită să ne amintim că <strong className="text-primary">verile sunt o oportunitate, nu timp pierdut</strong>. O tabără este un mod ideal de a încerca activități noi — inclusiv exersarea limbii engleze —, de a deveni mai responsabil și, mai ales, de a se distra și a-și face prieteni.</p></ArticleIntroduction>
          </div>
        </section>

        <div className="course-overview camp-reasons">
          {reasons.map((reason, index) => {
            const Icon = reasonIcons[index];
            return <section key={reason.title} className="camp-reason" aria-labelledby={`camp-reason-${index}`}>
              <div className="camp-reason-symbol" aria-hidden="true"><Icon strokeWidth={1.6} /></div>
              <div className="camp-reason-copy">
                <h2 id={`camp-reason-${index}`}><span className="camp-reason-number">{index + 1}.</span> {reason.title}</h2>
                <p className="camp-reason-lead">{reason.lead}</p>
                {reason.text.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>;
          })}
        </div>

        <section className="course-overview camp-benefits-cta">
          <div className="flex flex-col items-start gap-6">
            <div className="max-w-2xl"><p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] opacity-80">O vară de neuitat</p><h2 className="text-3xl font-bold md:text-4xl">Descoperă taberele Pro Erudio</h2><p className="mt-4 text-lg leading-relaxed opacity-90">Engleză, aventură, natură și prietenii într-un program construit pentru copii.</p></div>
            <Button asChild size="lg" variant="secondary" className="shrink-0 px-7"><a href="https://tabere.proerudio.ro" target="_blank" rel="noopener noreferrer">Vezi programele <ArrowRight className="ml-2 h-4 w-4" /></a></Button>
          </div>
        </section>
    </article>
  </ContentPageLayout>
);

export default CampBenefitsArticle;
