import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import '@/styles/content-presentation.css';

type IntroductionProps = { title: string; label?: string; icon: LucideIcon; children: ReactNode };

export function ArticleIntroduction({ title, label, icon: Icon, children }: IntroductionProps) {
  return <section className={cn('content-introduction', !label && 'content-introduction-without-label')} aria-label={`Introducere: ${title}`}>
    <div className="content-introduction-art" aria-hidden="true"><Icon strokeWidth={1.3} /></div>
    <div className="content-introduction-copy">
      {label && <span className="content-introduction-label"><Icon aria-hidden="true" />{label}</span>}
      <h2>{title}</h2>
      {children}
    </div>
  </section>;
}

type HeadingProps = ComponentPropsWithoutRef<'h2' | 'p'> & { as: 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p'; icon?: LucideIcon };

export function ContentHeading({ as: Heading, icon: Icon, className, children, ...props }: HeadingProps) {
  return <Heading {...props} className={cn(className, 'content-section-heading', Icon && 'content-section-heading-with-icon')}>
    {Icon && <span className="content-section-icon" aria-hidden="true"><Icon /></span>}
    <span className="content-section-title">{children}</span>
  </Heading>;
}
