import { CalendarDays } from 'lucide-react';
import { ArticleCard, type Article } from '@/components/ArticleCard';
import ExpandableCardGrid from '@/components/ExpandableCardGrid';

const schoolYears = [
  "2026-2027",
  "2025-2026",
  "2024-2025",
  "2023-2024",
  "2022-2023",
  "2021-2022",
  "2020-2021",
  "2019-2020",
  "2018-2019",
  "2017-2018",
  "2016-2017",
  "2015-2016",
];

const yearArticles: Article[] = schoolYears.map((year) => ({
  title: `Structura anului școlar ${year}`,
  category: "An școlar",
  excerpt: `Calendarul anului școlar ${year}: perioade de cursuri, vacanțe și date importante pentru elevi și părinți.`,

  href: `https://www.proerudio.ro/structura-anului-scolar-${year}/`,
}));

export default function SchoolYearArchive() {
  return (
    <section className="related-content mt-16 border-t pt-10" aria-labelledby="school-year-archive-title">
      <h2 id="school-year-archive-title" className="mb-4 flex items-center gap-3 text-3xl font-bold">
        <CalendarDays className="h-8 w-8 shrink-0 text-primary" aria-hidden="true" />
        Structura anilor școlari
      </h2>
      <p className="mb-8 text-lg text-muted-foreground">Calendare, vacanțe și momente importante din anii școlari Pro Erudio.</p>
      <ExpandableCardGrid className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {yearArticles.map((article) => <ArticleCard key={article.title} article={article} />)}
      </ExpandableCardGrid>
    </section>
  );
}
