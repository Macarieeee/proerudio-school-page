import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { Content as DialogContent } from '@radix-ui/react-dialog';
import { Dialog, DialogClose, DialogOverlay, DialogPortal, DialogTitle } from '@/components/ui/dialog';
import { X } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import DetailLayout from '@/components/DetailLayout';
import { expandCardGrid } from '@/lib/expand-card-grids';
import { useLocation } from 'react-router-dom';
import EventCards from '@/components/EventCards';
import events from '@/data/events.json';
import { findPage } from '@/lib/site-routes';
import '@/styles/friendly-site.css';

type Props = { hero: ReactNode; children: ReactNode; bodyClass: string };

export default function ContentPageLayout({ hero, children, bodyClass }: Props) {
  const { pathname } = useLocation();
  const page = findPage(pathname);
  const currentEvent = events.find(event => event.folder === page?.folder);
  const [image, setImage] = useState<{ src: string; alt: string } | null>(null);
  const imageTrigger = useRef<HTMLAnchorElement | null>(null);
  const mainRef = useRef<HTMLElement | null>(null);
  const onClick = (event: MouseEvent<HTMLElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return;
    if (expandCardGrid(event.target)) return;
    const link = (event.target as Element).closest<HTMLAnchorElement>('.photo-gallery a');
    if (!link || link.hasAttribute('download') || !/\.(jpe?g|png|webp|gif)$/i.test(new URL(link.href).pathname)) return;
    event.preventDefault();
    imageTrigger.current = link;
    setImage({ src: link.href, alt: link.querySelector('img')?.alt || '' });
  };
  return <div className="friendly-home friendly-course friendly-site min-h-screen">
    <Header />
    <main ref={mainRef} id="continut-principal" tabIndex={-1} className="pt-[var(--site-header-height,88px)]" onClick={onClick}>
      {hero}
      <section className={bodyClass}><DetailLayout>
        {children}
        {currentEvent && <section className="mt-14 border-t pt-10" aria-labelledby="other-events-title">
          <h2 id="other-events-title" className="mb-6 text-2xl font-bold">Alte evenimente Pro Erudio</h2>
          <EventCards currentFolder={currentEvent.folder} />
        </section>}
      </DetailLayout></section>
    </main>
    <Footer />
    <Dialog open={image !== null} onOpenChange={open => { if (!open) setImage(null); }}>
      <DialogPortal>
        <DialogOverlay className="motion-reduce:animate-none" />
        <DialogContent className="fixed left-1/2 top-1/2 z-[51] grid w-max max-w-[95vw] -translate-x-1/2 -translate-y-1/2 gap-2 outline-none"
          aria-describedby={undefined}
          onCloseAutoFocus={event => {
            event.preventDefault();
            const target = imageTrigger.current?.isConnected ? imageTrigger.current : mainRef.current;
            target?.focus({ preventScroll: true });
            imageTrigger.current = null;
          }}>
          <DialogTitle className="sr-only">Imagine mărită</DialogTitle>
          <DialogClose aria-label="Închide imaginea"
            className="justify-self-end rounded-full bg-background p-3 text-foreground focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background">
            <X className="size-5" aria-hidden="true" />
          </DialogClose>
          {image && <img src={image.src} alt={image.alt} className="max-h-[calc(100dvh-5rem)] max-w-full rounded-xl object-contain" />}
        </DialogContent>
      </DialogPortal>
    </Dialog>
  </div>;
}
