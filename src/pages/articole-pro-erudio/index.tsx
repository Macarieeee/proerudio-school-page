import '@/styles/friendly-site.css';
import { ArticleCard, type Article } from "@/components/ArticleCard";
import MobilePageIntro from '@/components/MobilePageIntro';
import ExpandableCardGrid from '@/components/ExpandableCardGrid';
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ArrowLeft, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import articlesHeroImage from "@/assets/articole-pro-erudio.jpg";

const editorialArticles: Article[] = [
  {
    title: "Copilul ascultă doar dacă țipi. Mit sau realitate?",
    category: "Parenting",
    excerpt: "Despre comunicarea dintre părinți și copii și alternativele sănătoase la ridicarea tonului.",

    href: "https://www.proerudio.ro/copilul-asculta-doar-daca-tipi-mit-sau-realitate/",
  },
  {
    title: "8 motive să-mi trimit copilul într-o tabără",
    category: "Tabere",
    excerpt: "Independență, prietenii, natură și experiențe care îi ajută pe copii să crească armonios.",

    href: "/8-motive-sa-mi-trimit-copilul-tabara",
    internal: true,
  },
  {
    title: "Examen Cambridge English – De ce să îl susții?",
    category: "Examene Cambridge",
    excerpt: "Beneficiile unei certificări Cambridge și felul în care aceasta susține parcursul academic.",

    href: "https://www.proerudio.ro/examen-cambridge-english-de-ce-sa-il-sustii/",
  },
  {
    title: "Expresii din limbi străine folosite în viața de zi cu zi",
    category: "Limbi străine",
    excerpt: "Expresii internaționale întâlnite frecvent în conversațiile și textele de zi cu zi.",

    href: "https://www.proerudio.ro/expresii-din-limbi-straine-folosite-in-viata-de-zi-cu-zi/",
  },
  {
    title: "Copii fericiți versus copii de succes – secretele unei copilării fericite",
    category: "Educație",
    excerpt: "Despre echilibrul dintre performanță, dezvoltare emoțională și bucuria copilăriei.",

    href: "https://www.proerudio.ro/copii-fericiti-versus-copii-de-succes-secretele-unei-copilarii-fericite/",
  },
  {
    title: "De ce limba engleză?",
    category: "Limba engleză",
    excerpt: "Motivele pentru care engleza este o investiție valoroasă în educație și în viitor.",

    href: "https://www.proerudio.ro/de-ce-limba-engleza/",
  },
  {
    title: "Jocul – modul perfect de a pune bazele unei educații solide",
    category: "Educație",
    excerpt: "Cum stimulează jocul curiozitatea, creativitatea și dorința naturală de a învăța.",

    href: "https://www.proerudio.ro/jocul-modul-perfect-de-a-pune-bazele-unei-educatii-solide/",
  },
  {
    title: "10 motive pentru a învăța o limbă străină indiferent de vârstă",
    category: "Limbi străine",
    excerpt: "Avantajele cognitive, profesionale și personale ale învățării unei limbi noi.",

    href: "https://www.proerudio.ro/10-motive-pentru-a-invata-o-limba-straina-indiferent-de-varsta/",
  },
  {
    title: "Cum să-i cultiv copilului meu dragul de lectură",
    category: "Lectură",
    excerpt: "Idei practice prin care cărțile pot deveni o prezență firească și iubită în viața copilului.",

    href: "https://www.proerudio.ro/cum-sa-i-cultiv-copilului-meu-dragul-de-lectura/",
  },
];

const articles = editorialArticles;

const Articles = () => (
  <div className="friendly-home friendly-course friendly-site min-h-screen">
    <Header />
    <main className="pt-[var(--site-header-height,88px)]">
      <section className="desktop-page-hero page-hero relative isolate overflow-hidden bg-foreground text-background">
        <img src={articlesHeroImage} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/65 to-foreground/20" />
        <div className="container relative mx-auto max-w-6xl px-4 py-20 md:py-24">
          <Link to="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-background/80"><ArrowLeft className="h-4 w-4" />Pagina principală</Link>
          <p className="mb-4 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-background/75"><BookOpen className="h-4 w-4" />Pro Erudio · School of English</p>
          <h1 className="max-w-5xl text-4xl font-bold leading-tight md:text-6xl">Toate articolele</h1>
        </div>
      </section>

      <MobilePageIntro slug="articole-pro-erudio" title="Toate articolele" />
      <section className="detail-page-body py-16 md:py-24">
        <div className="container mx-auto px-4">
          <p className="mb-6 max-w-2xl text-lg leading-relaxed text-muted-foreground">Informații utile despre educație, limbi străine, parenting și tabere.</p>
          <div className="mb-10 flex items-center gap-3 text-muted-foreground"><BookOpen className="h-5 w-5 text-primary" /><span>{articles.length} articole și resurse</span></div>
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
