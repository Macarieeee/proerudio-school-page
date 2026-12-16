import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import '@/styles/course-details-card.css';

export type CoursePrice = { amount: string; currency: string; unit?: string };

type CourseDetailsProps = {
  heading: ReactNode;
  category?: ReactNode;
  image?: { src?: string; alt?: string };
  fallbackPhoto?: ReactNode;
  tariff?: { kind: 'standard'; price: CoursePrice } | { kind: 'custom'; content: ReactNode };
  facts?: ReactNode;
  action?: ReactNode;
  children?: ReactNode;
  className?: string;
};

export function InlineCoursePrice({ price }: { price: CoursePrice }) {
  return <div className="course-price course-price-inline">
    <span className="course-tariff-label">Tarif:</span>{' '}
    <strong>{price.amount} {price.currency}</strong>
    {price.unit && ` / ${price.unit}`}
  </div>;
}

export default function CourseDetailsCard({ heading, category, image, fallbackPhoto, tariff, facts, action, children, className }: CourseDetailsProps) {
  const photo = image?.src
    ? <div className="course-details-photo"><img src={image.src} alt={image.alt ?? ''} loading="lazy" decoding="async" /></div>
    : fallbackPhoto;

  return <section className={cn('course-details-panel course-summary', className)}>
    <div className={cn('course-details-header', !photo && 'course-details-header-text-only')}>
      {photo}
      <div className="course-details-heading">{category}{heading}</div>
    </div>
    <div className="course-details-facts">{facts}</div>
    <div className="course-details-footer">
      {tariff && <div className="course-details-tariff">
        {tariff.kind === 'standard'
          ? <InlineCoursePrice price={tariff.price} />
          : <><span className="course-tariff-label">Tarif</span>{tariff.content}</>}
      </div>}
      <div className="course-details-action">{action}</div>
    </div>
    {children}
  </section>;
}
