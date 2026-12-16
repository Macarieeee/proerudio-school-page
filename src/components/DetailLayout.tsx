import { getPageImage } from "@/lib/page-images";
import { ResponsivePhoto } from '@/components/ResponsivePhoto';
import { useEffect, useRef, type ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { findPage } from '@/lib/site-routes';
import articlesImage from '@/assets/facility-library.jpg';
import campPromotion from '@/assets/optimized/tabere-promovare.webp';

const schoolYear = findPage('/structura-anului-scolar-2026-2027/')!;
const cards = [
  { title: 'Structura anului școlar 2026–2027', image: getPageImage(schoolYear.path), path: schoolYear.path, label: 'Calendar școlar' },
  { title: 'Tabere Pro Erudio', image: campPromotion, path: 'https://tabere.proerudio.ro', label: 'Experiențe de neuitat' },
  { title: 'Articolele noastre', image: getPageImage("/articole-pro-erudio/") || articlesImage, path: '/articole-pro-erudio/', label: 'Inspirație și educație' },
];

export default function DetailLayout({ children }: { children: ReactNode }) {
  const layout = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const header = document.querySelector('header');
    if (!header) return;
    const update = () => layout.current?.style.setProperty('--detail-navbar-height', `${header.getBoundingClientRect().height}px`);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return <div ref={layout} className="detail-layout">
    <div className="detail-layout-content">{children}</div>
    <aside className="detail-sidebar" aria-label="Descoperă Pro Erudio">
      {cards.map(card => {
        const content = <><ResponsivePhoto variant="card" src={card.image} alt="" sizes="(min-width: 1024px) 260px, (min-width: 640px) 30vw, calc(100vw - 40px)" /><div className="detail-sidebar-caption"><span>{card.label}</span><h2>{card.title}</h2><ArrowUpRight aria-hidden="true" /></div></>;
        return card.path.startsWith('https:')
          ? <a key={card.path} className="detail-sidebar-card" href={card.path} target="_blank" rel="noopener noreferrer">{content}</a>
          : <Link key={card.path} className="detail-sidebar-card" to={card.path}>{content}</Link>;
      })}
    </aside>
  </div>;
}
