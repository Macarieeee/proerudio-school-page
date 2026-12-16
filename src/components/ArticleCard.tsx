import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { getPageImage } from "@/lib/page-images";
import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import '@/styles/article-card.css';

export type Article = {
  title: string;
  category: string;
  excerpt: string;
  href: string;
  internal?: boolean;
};

export const ArticleCard = ({ article }: { article: Article }) => (
  <article className="article-card group relative flex h-full flex-col overflow-hidden rounded-2xl border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
    {article.internal ? (
      <Link to={article.href} aria-label={`Citește articolul: ${article.title}`} className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-offset-2" />
    ) : (
      <a href={article.href} target="_blank" rel="noopener noreferrer" aria-label={`Citește articolul: ${article.title}`} className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-primary focus-visible:ring-offset-2" />
    )}
    <div className="article-card-media relative overflow-hidden">
      <ResponsivePhoto variant="card" src={getPageImage(article.href)} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <span className="absolute left-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-sm">{article.category}</span>
    </div>
    <div className="article-card-body flex flex-1 flex-col">
      <h2 className="article-card-title font-bold text-card-foreground transition-colors group-hover:text-primary">{article.title}</h2>
      <p className="article-card-excerpt flex-1 text-muted-foreground">{article.excerpt}</p>
      <span className="inline-flex items-center text-sm font-semibold text-primary">Citește articolul <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" /></span>
    </div>
  </article>
);

