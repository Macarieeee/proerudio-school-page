import events from '@/data/events.json';
import { findPageByFolder } from '@/lib/site-routes';
import { getPageImage } from '@/lib/page-images';
import { CardBackgroundPhoto } from '@/components/ResponsivePhoto';

export default function EventCards({ currentFolder }: { currentFolder?: string }) {
  const Heading = currentFolder ? 'h3' : 'h2';
  return <div className="related-content-grid">
    {events.filter(event => event.folder !== currentFolder).map(event => {
      const page = findPageByFolder(event.folder)!;
      return <a key={event.folder} className="related-content-card" href={page.path}>
        <div className="related-content-media isolate"><CardBackgroundPhoto src={getPageImage(page.path)} /><Heading>{event.title}</Heading></div>
        <div className="related-content-body">
          <span className="related-content-badge">Evenimente Pro Erudio</span>
          <p>{event.description}</p>
          <span className="related-content-action">Vezi evenimentul <span aria-hidden="true">→</span></span>
        </div>
      </a>;
    })}
  </div>;
}
