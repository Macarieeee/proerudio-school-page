import { Children, cloneElement, isValidElement, useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactElement, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { Info } from 'lucide-react';
import { InlineCoursePrice } from '@/components/CourseDetailsCard';
import { useIsMobile } from '@/hooks/use-mobile';
import { getPageImage } from '@/lib/page-images';
import '@/styles/course-comparison.css';

type ContentProps = { children?: ReactNode; className?: string };
type ContentElement = ReactElement<ContentProps>;
type Fact = { key: string; label: ReactNode; value: ReactNode; icon?: ReactNode };

function hasClass(node: ReactNode, name: string): boolean {
  return isValidElement<ContentProps>(node) && (node.props.className || '').split(/\s+/).includes(name);
}

function text(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node);
  if (isValidElement<ContentProps>(node)) return text(node.props.children);
  return Children.toArray(node).map(text).join('');
}

function normalize(value: string) {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[:\s]+/g, ' ').trim();
}

/** Read the existing offer markup so fees, footnotes and enrollment links keep one source. */
function readOffer(card: ContentElement) {
  const sections = Children.toArray(card.props.children);
  const header = sections.find(node => hasClass(node, 'course-details-header'));
  const body = sections.find(node => hasClass(node, 'course-details-facts'));
  const footer = sections.find(node => hasClass(node, 'course-details-footer'));
  const heading = isValidElement<ContentProps>(header) ? Children.toArray(header.props.children) : [];
  const name = heading.filter(node => isValidElement(node) && /^h[234]$/.test(String(node.type))).map(text).join(' ').trim();
  const category = heading.filter(node => isValidElement(node) && node.type === 'p').map(text).join(' ').trim();
  const price = heading.find(node => hasClass(node, 'course-price'));
  const facts: Fact[] = [];
  const extraNotes: ReactNode[] = [];

  function collect(nodes: ReactNode): ReactNode {
    return Children.map(nodes, node => {
      if (!isValidElement<ContentProps>(node)) return node;
      if (hasClass(node, 'course-fact')) {
        const parts = Children.toArray(node.props.children);
        const label = parts.find(part => isValidElement(part) && part.type === 'strong');
        const icon = parts.find(part => hasClass(part, 'course-fact-icon'));
        const value = parts.filter(part => part !== label && part !== icon && !(isValidElement(part) && part.type === 'br'));
        // Full-sentence notes in legacy fact lists belong with conditions, not in comparison rows.
        if (!label || text(label).length > 80 || !text(value).trim()) {
          extraNotes.push(<p key={extraNotes.length}>{parts.filter(part => part !== icon)}</p>);
        } else {
          facts.push({ key: normalize(text(label)), label: isValidElement<ContentProps>(label) ? label.props.children : label,
            value, icon: isValidElement<ContentProps>(icon) ? icon.props.children : undefined });
        }
        return null;
      }
      const remaining = collect(node.props.children);
      return text(remaining).trim() ? cloneElement(node, {}, remaining) : null;
    });
  }

  const remaining = isValidElement<ContentProps>(body) ? collect(body.props.children) : null;
  return { name, category, price, facts, notes: <>{extraNotes}{remaining}</>,
    action: isValidElement<ContentProps>(footer) ? footer.props.children : footer };
}

export default function CourseComparison({ children, labels }: { children: ReactNode; labels: string[] }) {
  const id = useId();
  const { pathname } = useLocation();
  const mobile = useIsMobile();
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const offers = Children.toArray(children).filter(isValidElement<ContentProps>).map(readOffer);
  const keys = [...new Set(offers.flatMap(offer => offer.facts.map(fact => fact.key)))];
  const commonName = offers.every(offer => offer.name === offers[0].name) ? offers[0].name : '';
  const commonCategory = offers.every(offer => offer.category === offers[0].category) ? offers[0].category : '';
  const commonNotes = text(offers[0].notes).trim() && offers.every(offer => normalize(text(offer.notes)) === normalize(text(offers[0].notes))) ? offers[0].notes : null;
  const image = getPageImage(pathname);
  const gridStyle = { '--comparison-columns': offers.length, '--comparison-rows': keys.length + 3,
    '--comparison-body-rows': keys.length + 1, '--comparison-fact-rows': keys.length } as CSSProperties;

  function navigateTabs(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const next = event.key === 'ArrowRight' ? (index + 1) % offers.length
      : event.key === 'ArrowLeft' ? (index + offers.length - 1) % offers.length
      : event.key === 'Home' ? 0 : event.key === 'End' ? offers.length - 1 : undefined;
    if (next === undefined) return;
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  }

  return <section className="course-comparison" aria-labelledby={`${id}-title`}>
    <div className="course-comparison-intro">
      {image && <img src={image} alt="" loading="lazy" decoding="async" />}
      <div>
        {commonCategory && <span className="course-comparison-category">{commonCategory}</span>}
        <h2 id={`${id}-title`}>Alege varianta potrivită</h2>
        {commonName && <p>{commonName}</p>}
      </div>
    </div>
    {mobile && <div className="course-comparison-tabs" role="tablist" aria-label="Variante de curs">
      {offers.map((_, index) => <button key={index} ref={node => { tabs.current[index] = node; }}
        type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-offer-${index}`}
        aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
        onClick={() => setSelected(index)} onKeyDown={event => navigateTabs(event, index)}>{labels[index]}</button>)}
    </div>}
    <div className="course-comparison-grid" style={gridStyle}>
      {offers.map((offer, index) => <section key={index} className="course-comparison-option" id={`${id}-offer-${index}`}
        hidden={mobile && selected !== index} role={mobile ? 'tabpanel' : undefined} tabIndex={mobile ? 0 : undefined}
        aria-labelledby={mobile ? `${id}-tab-${index}` : `${id}-label-${index}`}>
        <div className="course-comparison-heading">
          {!commonCategory && <span className="course-comparison-category">{offer.category}</span>}
          <h3 id={`${id}-label-${index}`}>{labels[index]}</h3>
          {!commonName && <p>{offer.name}</p>}
        </div>
        <div className="course-comparison-body">
          <dl className="course-comparison-facts">
            {keys.map(key => {
              const fact = offer.facts.find(entry => entry.key === key);
              const reference = fact || offers.flatMap(entry => entry.facts).find(entry => entry.key === key)!;
              return <div key={key} className="course-comparison-fact" data-fact={key}>
                <dt>{reference.icon && <span aria-hidden="true">{reference.icon}</span>}{reference.label}</dt>
                <dd>{fact ? fact.value : <span aria-label="Nu este precizat">—</span>}</dd>
              </div>;
            })}
          </dl>
          <div className="course-comparison-details">
            {!commonNotes && text(offer.notes).trim() && <details><summary>Condiții și detalii</summary><div>{offer.notes}</div></details>}
          </div>
        </div>
        <div className="course-comparison-footer">
          {isValidElement<ContentProps>(offer.price) && <InlineCoursePrice price={offer.price} />}
          <div className="course-comparison-actions">{offer.action}</div>
        </div>
      </section>)}
    </div>
    {commonNotes && <aside className="course-comparison-notes" role="note" aria-label="Informații pentru toate variantele">
      <Info aria-hidden="true" /><div>{commonNotes}</div>
    </aside>}
  </section>;
}
