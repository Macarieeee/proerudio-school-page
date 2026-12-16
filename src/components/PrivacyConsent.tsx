import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { saveConsent, useConsent } from '@/lib/consent';
import { startAnalytics } from '@/lib/analytics';
import '@/styles/privacy-consent.css';

export default function PrivacyConsent() {
  const consent = useConsent();
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [media, setMedia] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const banner = useRef<HTMLElement | null>(null);
  const bannerVisible = ready && !consent.updatedAt;
  useEffect(() => { setReady(true); }, []);
  useEffect(() => startAnalytics(consent), [consent]);
  useEffect(() => {
    const show = () => {
      opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setMedia(consent.externalMedia);
      setAnalytics(consent.analytics);
      setMarketing(consent.marketing);
      setOpen(true);
    };
    window.addEventListener('open-privacy-settings', show);
    return () => window.removeEventListener('open-privacy-settings', show);
  }, [consent]);
  useEffect(() => {
    const region = banner.current;
    if (!bannerVisible || !region) return;
    const root = document.documentElement;
    let frame = 0;
    const revealFocus = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const target = document.activeElement;
        if (!(target instanceof HTMLElement) || target.closest('.site-header, .privacy-banner, [role="dialog"]')) return;
        const focused = target.getBoundingClientRect();
        const notice = region.getBoundingClientRect();
        if (focused.width === 0 || focused.height === 0 || focused.bottom <= notice.top ||
            focused.top >= notice.bottom || focused.right <= notice.left || focused.left >= notice.right) return;

        const header = document.querySelector('.site-header')?.getBoundingClientRect();
        const visibleTop = Math.max(0, header?.bottom || 0) + 8;
        const visibleBottom = notice.top - 8;
        const offset = focused.height < visibleBottom - visibleTop
          ? focused.bottom - visibleBottom
          : focused.top - visibleTop;
        window.scrollBy({ top: offset, behavior: 'instant' });
      });
    };
    const updateSpace = () => {
      root.style.setProperty('--privacy-banner-space', `${Math.ceil(window.innerHeight - region.getBoundingClientRect().top + 8)}px`);
      revealFocus();
    };
    const observer = new ResizeObserver(updateSpace);
    observer.observe(region);
    window.addEventListener('resize', updateSpace);
    document.addEventListener('focusin', revealFocus);
    updateSpace();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      root.style.removeProperty('--privacy-banner-space');
      window.removeEventListener('resize', updateSpace);
      document.removeEventListener('focusin', revealFocus);
    };
  }, [bannerVisible]);
  const choose = (externalMedia: boolean, analytics: boolean, marketing: boolean) => { saveConsent({ externalMedia, analytics, marketing }); setOpen(false); };
  return <>
    {bannerVisible && <section ref={banner} className="privacy-banner" role="region" aria-label="Preferințe de confidențialitate">
      <div><h2>Tu alegi ce se încarcă</h2><p>Conținutul YouTube, Google Maps și măsurarea vizitelor se încarcă doar cu acordul tău. Poți refuza sau modifica alegerea oricând din subsolul paginii.</p></div>
      <div className="privacy-actions">
        <Button variant="outline" onClick={() => choose(false, false, false)}>Refuză toate</Button>
        <Button variant="outline" onClick={event => {
          opener.current = event.currentTarget;
          setOpen(true);
        }}>Personalizează</Button>
        <Button onClick={() => choose(true, true, true)}>Acceptă toate</Button>
      </div>
    </section>}
    {bannerVisible && <div className="privacy-banner-space" aria-hidden="true" />}
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent className="privacy-dialog max-h-[85dvh] overflow-y-auto" onCloseAutoFocus={event => {
        event.preventDefault();
        if (opener.current?.isConnected && opener.current !== document.body) {
          opener.current.focus({ preventScroll: true });
        } else {
          const main = document.querySelector<HTMLElement>('main');
          if (main) {
            main.tabIndex = -1;
            main.focus({ preventScroll: true });
          }
        }
        opener.current = null;
      }}>
        <DialogTitle>Preferințe de confidențialitate</DialogTitle>
        <DialogDescription>Site-ul funcționează și dacă refuzi opțiunile de mai jos. Alegerea se păstrează pe acest dispozitiv timp de 6 luni.</DialogDescription>
        <p>Stocarea strict necesară păstrează preferințele alese pentru acest site.</p>
        <label><input type="checkbox" checked={media} onChange={event => setMedia(event.target.checked)} /><span><strong>Conținut extern</strong><small>Videoclipuri YouTube și hărți Google Maps. Furnizorii pot primi adresa IP și informații despre dispozitiv.</small></span></label>
        <label><input type="checkbox" checked={analytics} onChange={event => setAnalytics(event.target.checked)} /><span><strong>Statistici</strong><small>Măsurarea vizitelor și a utilizării site-ului, fără datele introduse în formulare.</small></span></label>
        <label><input type="checkbox" checked={marketing} onChange={event => setMarketing(event.target.checked)} /><span><strong>Marketing</strong><small>Măsurarea campaniilor publicitare, numai dacă serviciul este configurat.</small></span></label>
        <div className="privacy-actions">
          <Button variant="outline" onClick={() => choose(false, false, false)}>Refuză toate</Button>
          <Button onClick={() => choose(media, analytics, marketing)}>Salvează preferințele</Button>
        </div>
      </DialogContent>
    </Dialog>
  </>;
}
