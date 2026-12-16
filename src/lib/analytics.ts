import type { Consent } from './consent';

type AnalyticsWindow = Window & { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
let initialized = false;
let loaded = false;
function push(..._args: unknown[]) {
  const win = window as AnalyticsWindow;
  win.dataLayer ||= [];
  // Google's public gtag command queue uses the actual Arguments object.
  // eslint-disable-next-line prefer-rest-params -- Preserve the documented gtag API command format.
  win.dataLayer.push(arguments);
}
function script(id: string, src: string) {
  if (document.getElementById(id)) return;
  const element = document.createElement('script');
  element.id = id; element.async = true; element.src = src;
  document.head.append(element);
}
export function startAnalytics(consent: Consent) {
  const win = window as AnalyticsWindow;
  if (!initialized) {
    initialized = true; win.gtag = push;
    push('consent', 'default', { analytics_storage: 'denied', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    push('set', 'ads_data_redaction', true);
  }
  push('consent', 'update', { analytics_storage: consent.analytics ? 'granted' : 'denied', ad_storage: consent.marketing ? 'granted' : 'denied', ad_user_data: consent.marketing ? 'granted' : 'denied', ad_personalization: consent.marketing ? 'granted' : 'denied' });
  const gtm = import.meta.env.VITE_GTM_ID as string | undefined;
  const ga4 = import.meta.env.VITE_GA4_ID as string | undefined;
  // Basic Consent Mode sends no requests before consent. GTM may contain advertising tags.
  if (consent.analytics && consent.marketing && /^GTM-[A-Z0-9]+$/.test(gtm || '')) {
    if (!loaded) { win.dataLayer?.push({ 'gtm.start': Date.now(), event: 'gtm.js' }); script('proerudio-gtm', `https://www.googletagmanager.com/gtm.js?id=${gtm}`); loaded = true; }
  } else if (consent.analytics && !gtm && /^G-[A-Z0-9]+$/.test(ga4 || '')) {
    if (!loaded) { push('js', new Date()); push('config', ga4, { send_page_view: false, allow_google_signals: false }); script('proerudio-ga4', `https://www.googletagmanager.com/gtag/js?id=${ga4}`); loaded = true; }
  }
  if (!consent.analytics) return;
  const track = (name: string, detail: Record<string, string> = {}) => {
    // Whitelist only: no form values, contact details, query strings or child data.
    if (gtm && loaded) win.dataLayer?.push({ event: name, ...detail });
    else if (loaded) push('event', name, detail);
  };
  const pageview = () => track('page_view', { page_location: window.location.origin + window.location.pathname });
  pageview();
  const click = (event: MouseEvent) => {
    const href = (event.target as Element).closest?.('a')?.getAttribute('href') || '';
    const channel = href.startsWith('mailto:') ? 'email' : href.startsWith('tel:') ? 'phone' : /^https:\/\/(wa.me|api.whatsapp.com)\//.test(href) ? 'whatsapp' : '';
    if (channel) track('contact_click', { channel });
  };
  const success = (event: Event) => {
    const kind = (event as CustomEvent<{kind?: string}>).detail?.kind;
    if (kind === 'annual' || kind === 'summer') track('registration_success', { form_kind: kind });
  };
  document.addEventListener('click', click);
  window.addEventListener('proerudio:registration-success', success);
  window.addEventListener('proerudio:page-view', pageview);
  return () => { document.removeEventListener('click', click); window.removeEventListener('proerudio:registration-success', success); window.removeEventListener('proerudio:page-view', pageview); };
}
