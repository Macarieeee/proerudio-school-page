import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import EventWelcome from '@/components/EventWelcome';
import { contentTopic, headingIcon, normalizeContentText } from '@/lib/content-icons';
import '@/styles/content-presentation.css';

type ElementProps = { children?: ReactNode; className?: string; id?: string; 'data-introduction-full'?: boolean };
type Page = { folder: string; title: string };
type Topic = ReturnType<typeof contentTopic>;

const directoryIntroductions: Record<string, string> = {
  'cursuri-de-limba-engleza-pentru-copii-de-4-11-ani': 'Descoperă cursurile de limba engleză pentru copii de 4–11 ani și alege programul potrivit vârstei și etapei de învățare a copilului.',
  'cursuri-de-limba-engleza-pentru-copii-de-12-19-ani': 'Explorează cursurile de limba engleză pentru copii și adolescenți de 12–19 ani, de la dezvoltarea comunicării la pregătirea pentru examene.',
  'cursuri-de-pregatire-pentru-examene': 'Descoperă programele de pregătire pentru examene și alege cursul potrivit nivelului de engleză și obiectivelor cursantului.',
};

// These sections already have their own presentation and must not be decorated twice.
const customSection = /(?:related-content|course-details|course-overview|team-card|team-profile|registration-|mock-test|event-welcome|halloween-|contact-|course-share|mobile-page-intro|photo-gallery|event-partners|diplomas-facebook)/;
const protectedTags = new Set(['svg', 'nav', 'aside', 'form', 'figure', 'table', 'dl', 'ul', 'ol']);

function nodeText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (isValidElement<ElementProps>(node)) return nodeText(node.props.children);
  return Children.toArray(node).map(child => nodeText(child)).join('');
}

function containsMedia(node: ReactNode): boolean {
  return Children.toArray(node).some(child => isValidElement<ElementProps>(child) &&
    (['img', 'iframe', 'svg', 'video'].includes(String(child.type)) || containsMedia(child.props.children)));
}

function hasEventWelcome(node: ReactNode): boolean {
  return Children.toArray(node).some(child => isValidElement<ElementProps>(child) &&
    (child.type === EventWelcome || hasEventWelcome(child.props.children)));
}

function findIntroduction(children: ReactNode, page: Page) {
  let paragraph: ReactElement<ElementProps> | undefined;
  let duplicateTitle: ReactElement<ElementProps> | undefined;
  let finished = false;
  function visit(nodes: ReactNode, parent = 'article') {
    Children.forEach(nodes, node => {
      if (finished || !isValidElement<ElementProps>(node) || typeof node.type !== 'string') return;
      if (customSection.test(node.props.className || '') || protectedTags.has(node.type)) return;
      const text = nodeText(node.props.children).trim();
      if (/^h[23456]$/.test(node.type)) {
        if (normalizeContentText(text) === normalizeContentText(page.title)) duplicateTitle = node;
        return;
      }
      if (node.type === 'p' && !containsMedia(node.props.children) && text.length >= 45) {
        if (['article', 'div', 'section'].includes(parent)) paragraph = node;
        finished = true;
        return;
      }
      visit(node.props.children, node.type);
    });
  }
  visit(children);
  return { paragraph, duplicateTitle: paragraph ? duplicateTitle : undefined };
}

function Introduction({ page, topic, paragraph }: { page: Page; topic: Topic; paragraph: ReactElement<ElementProps> }) {
  const Icon = topic.icon;
  const text = nodeText(paragraph.props.children).trim();
  // Keep the full original paragraph below the card when it needs a shorter introduction.
  const firstSentence = text.match(/^.{45,400}?[.!?](?:\s|$)/)?.[0]?.trim();
  const summary = text.length > 450 && !paragraph.props['data-introduction-full'] ? firstSentence || `${text.slice(0, 397).replace(/\s+\S*$/, '')}…` : undefined;
  return <section className={`content-introduction${topic.label === 'Înscrieri Pro Erudio' ? ' content-introduction-without-label' : ''}`} aria-label={`Introducere: ${page.title}`}>
    <div className="content-introduction-art" aria-hidden="true"><Icon strokeWidth={1.3} /></div>
    <div className="content-introduction-copy">
      {topic.label !== 'Înscrieri Pro Erudio' && <span className="content-introduction-label"><Icon aria-hidden="true" />{topic.label}</span>}
      <h2>{page.title.replace(/\\['’]/g, '’')}</h2>
      {summary ? <p>{summary}</p> : paragraph}
    </div>
  </section>;
}

function formatArticle(article: ReactElement<ElementProps>, page: Page) {
  if (/halloween-page|contact-page/.test(article.props.className || '')) return article;
  const topic = contentTopic(page.folder, /teacher-profile/.test(article.props.className || ''));
  const introduction = hasEventWelcome(article.props.children)
    ? { paragraph: undefined, duplicateTitle: undefined }
    : findIntroduction(article.props.children, page);

  function decorateHeading(node: ReactElement<ElementProps>) {
    const text = nodeText(node.props.children).trim();
    const Icon = /\p{Extended_Pictographic}/u.test(text) ? undefined : headingIcon(text) || topic.icon;
    if (!text || containsMedia(node.props.children)) return node;
    return cloneElement(node, { className: `${node.props.className || ''} content-section-heading${Icon ? ' content-section-heading-with-icon' : ''}`.trim() },
      Icon && <span className="content-section-icon" aria-hidden="true"><Icon /></span>,
      <span className="content-section-title">{node.props.children}</span>);
  }

  function format(nodes: ReactNode, parent = 'article'): ReactNode {
    return Children.map(nodes, node => {
      // Some imported pages use a plain text label above a list instead of a heading.
      if (typeof node === 'string' && ['div', 'section', 'article'].includes(parent)) {
        const label = node.trim();
        if (label.length >= 5 && label.length <= 90 && label.endsWith(':') && headingIcon(label)) {
          return decorateHeading(<h3>{node}</h3>);
        }
      }
      if (!isValidElement<ElementProps>(node) || typeof node.type !== 'string') return node;
      if (/mobile-page-intro/.test(node.props.className || '') && !introduction.paragraph && directoryIntroductions[page.folder]) {
        return <>{node}<Introduction page={page} topic={topic} paragraph={<p>{directoryIntroductions[page.folder]}</p>} /></>;
      }
      if (node === introduction.duplicateTitle) return null;
      if (node === introduction.paragraph) return <>
        <Introduction page={page} topic={topic} paragraph={node} />
        {nodeText(node.props.children).trim().length > 450 && !node.props['data-introduction-full'] && node}
      </>;
      if (customSection.test(node.props.className || '') || protectedTags.has(node.type)) return node;
      if (node.type === 'p') {
        const label = nodeText(node.props.children).trim();
        if (label.length >= 5 && label.length <= 90 && label.endsWith(':') && headingIcon(label) && !containsMedia(node.props.children)) {
          return decorateHeading(<h3 id={node.props.id}>{node.props.children}</h3>);
        }
      }
      if (/^h[23456]$/.test(node.type)) {
        return decorateHeading(node);
      }
      return cloneElement(node, {}, format(node.props.children, node.type));
    });
  }

  return cloneElement(article, { className: `${article.props.className || ''} structured-content content-theme-${topic.theme}` }, format(article.props.children));
}

/** Enhance article content only; hero elements are never passed to this component. */
export default function ContentPresentation({ page, children }: { page?: Page; children: ReactNode }) {
  if (!page) return <>{children}</>;
  function visit(nodes: ReactNode): ReactNode {
    return Children.map(nodes, node => {
      if (!isValidElement<ElementProps>(node) || typeof node.type !== 'string') return node;
      if (/(?:^|\s)page-content(?:\s|$)/.test(node.props.className || '')) return formatArticle(node, page);
      return cloneElement(node, {}, visit(node.props.children));
    });
  }
  return <>{visit(children)}</>;
}
