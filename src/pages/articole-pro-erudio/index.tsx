import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import articlesHeroImage640w from "@/assets/optimized/ff382ce0d0cd83-640w.webp";
import articlesHeroImage1280w from "@/assets/optimized/ff382ce0d0cd83-1280w.webp";
import '@/styles/friendly-site.css';
import { ArticleCard, type Article } from "@/components/ArticleCard";
import ExpandableCardGrid from '@/components/ExpandableCardGrid';
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import articlesHeroImage from "@/assets/optimized/ff382ce0d0cd83-1920w.webp";

const editorialArticles: Article[] = [
{
  "title": "Nivelurile de limba engleză A1–C2: ce înseamnă și cum îți dai seama la ce nivel te afli?",
  "category": "Limba engleză",
  "excerpt": "Atunci când înveți limba engleză, probabil ai întâlnit denumiri precum A1, A2, B1, B2, C1 sau C2. Dar ce reprezintă aceste niveluri, ce ar trebui să știi la fiecare etapă și cât timp este necesar pentru a progresa?",
  "href": "/niveluri-limba-engleza-a1-a2-b1-b2-c1-c2/",
  "internal": true
},
  {
    title: "Copilul ascultă doar dacă țipi. Mit sau realitate?",
    category: "Parenting",
    excerpt: "Despre comunicarea dintre părinți și copii și alternativele sănătoase la ridicarea tonului.",

    href: "/copilul-asculta-doar-daca-tipi-mit-sau-realitate/",
    internal: true,
  },
  {
    title: "8 motive să-mi trimit copilul într-o tabără",
    category: "Tabere",
    excerpt: "Independență, prietenii, natură și experiențe care îi ajută pe copii să crească armonios.",

    href: "/8-motive-sa-mi-trimit-copilul-tabara/",
    internal: true,
  },
  {
    title: "Examen Cambridge English – De ce să îl susții?",
    category: "Examene Cambridge",
    excerpt: "Beneficiile unei certificări Cambridge și felul în care aceasta susține parcursul academic.",

    href: "/examen-cambridge-english-de-ce-sa-il-sustii/",
    internal: true,
  },
  {
    title: "Expresii din limbi străine folosite în viața de zi cu zi",
    category: "Limbi străine",
    excerpt: "Expresii internaționale întâlnite frecvent în conversațiile și textele de zi cu zi.",

    href: "/expresii-din-limbi-straine-folosite-in-viata-de-zi-cu-zi/",
    internal: true,
  },
  {
    title: "Copii fericiți versus copii de succes – secretele unei copilării fericite",
    category: "Educație",
    excerpt: "Despre echilibrul dintre performanță, dezvoltare emoțională și bucuria copilăriei.",

    href: "/copii-fericiti-versus-copii-de-succes-secretele-unei-copilarii-fericite/",
    internal: true,
  },
  {
    title: "De ce limba engleză?",
    category: "Limba engleză",
    excerpt: "Motivele pentru care engleza este o investiție valoroasă în educație și în viitor.",

    href: "/de-ce-limba-engleza/",
    internal: true,
  },
  {
    title: "Jocul – modul perfect de a pune bazele unei educații solide",
    category: "Educație",
    excerpt: "Cum stimulează jocul curiozitatea, creativitatea și dorința naturală de a învăța.",

    href: "/jocul-modul-perfect-de-a-pune-bazele-unei-educatii-solide/",
    internal: true,
  },
  {
    title: "10 motive pentru a învăța o limbă străină indiferent de vârstă",
    category: "Limbi străine",
    excerpt: "Avantajele cognitive, profesionale și personale ale învățării unei limbi noi.",

    href: "/10-motive-pentru-a-invata-o-limba-straina-indiferent-de-varsta/",
    internal: true,
  },
  {
    title: "Cum să-i cultiv copilului meu dragul de lectură",
    category: "Lectură",
    excerpt: "Idei practice prin care cărțile pot deveni o prezență firească și iubită în viața copilului.",

    href: "/cum-sa-i-cultiv-copilului-meu-dragul-de-lectura/",
    internal: true,
  },
];

const articles = editorialArticles;

const Articles = () => (
  <div className="friendly-home friendly-course friendly-site min-h-screen">
    <Header />
    <main id="continut-principal" tabIndex={-1} className="pt-[var(--site-header-height,88px)]">
      <section className="desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background">
        <ResponsivePhoto variant="hero" srcSet={`${articlesHeroImage640w} 640w, ${articlesHeroImage1280w} 1280w, ${articlesHeroImage} 1920w`} sizes="100vw" src={articlesHeroImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20" />
        <div className="container relative mx-auto max-w-6xl px-4 py-20 md:py-24">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80"><ArrowLeft className="h-4 w-4" />Pagina principală</Link>
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"><BookOpen className="h-4 w-4" />Pro Erudio · School of English</p>
          <h1 className="max-w-5xl text-4xl font-bold leading-tight md:text-6xl">Articole Pro Erudio</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-background/90">Informații utile despre educație, limbi străine, parenting și tabere.</p>
        </div>
      </section>

      <section className="detail-page-body py-16 md:py-24">
        <div className="container mx-auto px-4">
          <ExpandableCardGrid className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => <ArticleCard key={article.title} article={article} />)}
          </ExpandableCardGrid>
        </div>
      </section>
    </main>
    <Footer />
  </div>
);

export default Articles;
