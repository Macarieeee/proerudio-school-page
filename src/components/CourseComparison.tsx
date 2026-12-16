import { useId, useRef, useState, type CSSProperties, type KeyboardEvent, type ReactNode } from 'react';
import { Info } from 'lucide-react';
import { InlineCoursePrice, type CoursePrice } from '@/components/CourseDetailsCard';
import { useIsMobile } from '@/hooks/use-mobile';
import '@/styles/course-comparison.css';

type Fact = { key: string; label: ReactNode; value: ReactNode; icon?: ReactNode };

type Offer = {
  name: string;
  category: string;
  price?: CoursePrice;
  facts: Fact[];
  notes?: ReactNode;
  action?: ReactNode;
};

type CourseComparisonProps = {
  labels: string[];
  offers: [Offer, ...Offer[]];
  image?: string;
  commonNotes?: ReactNode;
};

export default function CourseComparison({ labels, offers, image, commonNotes }: CourseComparisonProps) {
  const id = useId();
  const mobile = useIsMobile();
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const referenceFacts = new Map<string, Fact>();
  for (const offer of offers) {
    for (const fact of offer.facts) {
      if (!referenceFacts.has(fact.key)) referenceFacts.set(fact.key, fact);
    }
  }
  const rows = [...referenceFacts.values()];
  const commonName = offers.every(offer => offer.name === offers[0].name) ? offers[0].name : '';
  const commonCategory = offers.every(offer => offer.category === offers[0].category) ? offers[0].category : '';
  const gridStyle = { '--comparison-columns': offers.length, '--comparison-rows': rows.length + 3,
    '--comparison-body-rows': rows.length + 1, '--comparison-fact-rows': rows.length } as CSSProperties;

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
      {offers.map((_, index) => <button key={labels[index]} ref={node => { tabs.current[index] = node; }}
        type="button" role="tab" id={`${id}-tab-${index}`} aria-controls={`${id}-offer-${index}`}
        aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
        onClick={() => setSelected(index)} onKeyDown={event => navigateTabs(event, index)}>{labels[index]}</button>)}
    </div>}
    <div className="course-comparison-grid" style={gridStyle}>
      {offers.map((offer, index) => <section key={labels[index]} className="course-comparison-option" id={`${id}-offer-${index}`}
        hidden={mobile && selected !== index} role={mobile ? 'tabpanel' : undefined} tabIndex={mobile ? 0 : undefined}
        aria-labelledby={mobile ? `${id}-tab-${index}` : `${id}-label-${index}`}>
        <div className="course-comparison-heading">
          {!commonCategory && <span className="course-comparison-category">{offer.category}</span>}
          <h3 id={`${id}-label-${index}`}>{labels[index]}</h3>
          {!commonName && <p>{offer.name}</p>}
        </div>
        <div className="course-comparison-body">
          <dl className="course-comparison-facts">
            {rows.map(fallback => {
              const { key } = fallback;
              const fact = offer.facts.find(entry => entry.key === key);
              const reference = fact ?? fallback;
              return <div key={key} className="course-comparison-fact" data-fact={key}>
                <dt>{reference.icon && <span aria-hidden="true">{reference.icon}</span>}{reference.label}</dt>
                <dd>{fact ? fact.value : <span aria-label="Nu este precizat">—</span>}</dd>
              </div>;
            })}
          </dl>
          <div className="course-comparison-details">
            {!commonNotes && offer.notes && <details><summary>Condiții și detalii</summary><div>{offer.notes}</div></details>}
          </div>
        </div>
        <div className="course-comparison-footer">
          {offer.price && <InlineCoursePrice price={offer.price} />}
          <div className="course-comparison-actions">{offer.action}</div>
        </div>
      </section>)}
    </div>
    {commonNotes && <aside className="course-comparison-notes" role="note" aria-label="Informații pentru toate variantele">
      <Info aria-hidden="true" /><div>{commonNotes}</div>
    </aside>}
  </section>;
}
