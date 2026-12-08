import events from '@/data/events.json';
import pages from '@/data/pages.json';

export default function EventCards({ currentFolder }: { currentFolder?: string }) {
  return <div className="related-content-grid">
    {events.filter(event => event.folder !== currentFolder).map(event => {
      const page = pages.find(entry => entry.folder === event.folder)!;
      return <a key={event.folder} className="related-content-card" href={page.path}>
        <div className="related-content-media" style={{ backgroundImage: `url("${page.image}")` }}><h3>{event.title}</h3></div>
        <div className="related-content-body">
          <span className="related-content-badge">Evenimente Pro Erudio</span>
          <p>{event.description}</p>
          <span className="related-content-action">Vezi evenimentul <span aria-hidden="true">→</span></span>
        </div>
      </a>;
    })}
  </div>;
}
