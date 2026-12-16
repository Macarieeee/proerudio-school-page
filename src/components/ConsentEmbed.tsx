import type { IframeHTMLAttributes } from 'react';
import { openPrivacySettings, useConsent } from '@/lib/consent';

export default function ConsentEmbed({ src, title = 'Conținut extern', className, ...props }: IframeHTMLAttributes<HTMLIFrameElement>) {
  const consent = useConsent();
  let allowed = false;
  let source = src;
  try {
    const url = new URL(src || '');
    allowed = url.protocol === 'https:' && ['www.youtube.com', 'www.youtube-nocookie.com', 'www.google.com', 'maps.google.com', 'player.vimeo.com'].includes(url.hostname);
    if (url.hostname === 'www.youtube.com') { url.hostname = 'www.youtube-nocookie.com'; source = url.toString(); }
  } catch { /* Invalid remote sources never become frames. */ }
  if (consent.externalMedia && allowed) return <iframe {...props} src={source} title={title} className={className} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />;
  return <span className={`consent-embed ${className || ''}`} style={props.style}>
    <span><strong>{title}</strong></span><span>Pentru a vedea acest conținut, permite încărcarea serviciilor externe.</span>
    <button type="button" className="consent-embed-button" onClick={openPrivacySettings}>Alege preferințele</button>
  </span>;
}
