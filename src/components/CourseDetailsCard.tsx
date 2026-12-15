import { Children, cloneElement, isValidElement, type ReactElement, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { getPageImage } from '@/lib/page-images';
import '@/styles/course-details-card.css';

type ContentProps = { children?: ReactNode; className?: string };

function hasClass(node: ReactNode, name: string): node is ReactElement<ContentProps> {
  return isValidElement<ContentProps>(node) && (node.props.className || '').split(/\s+/).includes(name);
}

function formatFacts(children: ReactNode): ReactNode {
  return Children.map(children, node => {
    if (!isValidElement<ContentProps>(node) || typeof node.type !== 'string') return node;
    if (node.type === 'ul') return cloneElement(node, { className: `${node.props.className || ''} course-facts-list`.trim() }, formatFacts(node.props.children));
    return node.props.children ? cloneElement(node, {}, formatFacts(node.props.children)) : node;
  });
}

function priceText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (isValidElement<ContentProps>(node)) return priceText(node.props.children);
  return Children.toArray(node).map(priceText).join('');
}

export function InlineCoursePrice({ price }: { price: ReactElement<ContentProps> }) {
  const parts = Children.toArray(price.props.children);
  const amount = parts.find(node => isValidElement(node) && node.type === 'span');
  const details = parts.filter(node => isValidElement(node) && node.type === 'sup');
  const currency = priceText(details[0]).trim();
  const description = priceText(details[1]).trim();
  const courseDuration = description.match(/^curs de (.+)$/i);
  const unit = courseDuration
    ? `curs (${courseDuration[1].replace(/^(\d+) minute$/, '$1 de minute')})`
    : description.replace(/^([A-ZȘĂÎÂȚ]+)/, value => value.toLocaleLowerCase('ro'));

  return <div className="course-price course-price-inline">
    <span className="course-tariff-label">Tarif:</span>{' '}
    <strong>{priceText(amount).trim()} {currency}</strong>
    {unit && ` / ${unit}`}
  </div>;
}

/** Preserve each course's supplied content while sharing one layout for every offer. */
export default function CourseDetailsCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const { pathname } = useLocation();
  const courseImage = getPageImage(pathname);
  const sections = Children.toArray(children);
  const header = sections.find(node => hasClass(node, 'course-details-header'));
  const facts = sections.find(node => hasClass(node, 'course-details-facts'));
  const footer = sections.find(node => hasClass(node, 'course-details-footer'));
  const headingContent = isValidElement<ContentProps>(header) ? Children.toArray(header.props.children) : [];
  const price = headingContent.find(node => hasClass(node, 'course-price') || hasClass(node, 'playday-prices'));
  const photo = headingContent.find(node => hasClass(node, 'course-details-photo'));
  const displayPhoto = courseImage
    ? <div className="course-details-photo"><img src={courseImage} alt="" loading="lazy" decoding="async" /></div>
    : photo;
  const category = headingContent.filter(node => isValidElement<ContentProps>(node) && node.type === 'p' && Children.toArray(node.props.children).some(child => isValidElement(child) && child.type === 'big'));
  const title = headingContent.filter(node => node !== price && node !== photo && !category.includes(node) && !(isValidElement(node) && node.type === 'hr'));

  // Give the facts list an explicit class so general article bullet styles do not apply.
  const factContent = isValidElement<ContentProps>(facts) ? formatFacts(facts.props.children) : facts;

  return <section className={`course-details-panel course-summary ${className}`.trim()}>
    <div className={`course-details-header${displayPhoto ? '' : ' course-details-header-text-only'}`}>
      {displayPhoto}
      <div className="course-details-heading">
        {category}
        {title}
      </div>
    </div>
    <div className="course-details-facts">{factContent}</div>
    <div className="course-details-footer">
      {price && <div className="course-details-tariff">{hasClass(price, 'course-price')
        ? <InlineCoursePrice price={price} />
        : <><span className="course-tariff-label">Tarif</span>{price}</>}</div>}
      <div className="course-details-action">{isValidElement<ContentProps>(footer) ? footer.props.children : footer}</div>
    </div>
    {sections.filter(node => node !== header && node !== facts && node !== footer)}
  </section>;
}
