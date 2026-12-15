import { Info } from 'lucide-react';
import { useId, type ReactNode } from 'react';
import '@/styles/important-notice.css';

export default function ImportantNotice({ children, title }: { children: ReactNode; title: string }) {
  const titleId = useId();
  return <aside className="important-notice" role="note" aria-labelledby={titleId}>
    <div className="important-notice-header">
      <span className="important-notice-icon" aria-hidden="true"><Info /></span>
      <h3 id={titleId}>{title}</h3>
    </div>
    <div className="important-notice-body">{children}</div>
  </aside>;
}
