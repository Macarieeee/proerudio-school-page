import { findPageByFolder } from '@/lib/site-routes';
import { getPageImage } from '@/lib/page-images';

type Props = { slug: string; title: string; summary?: string; image?: string; hideImage?: boolean };

export default function MobilePageIntro({ slug, title, summary, image, hideImage = false }: Props) {
  const originalImage = hideImage ? undefined : image || getPageImage(findPageByFolder(slug)?.path || '/' + slug + '/');
  return (
    <section className={`mobile-page-intro${originalImage ? '' : ' mobile-page-intro-no-image'}`} aria-label={title}>
      {originalImage && <img src={originalImage} alt={title} loading="lazy" decoding="async" />}
      <h1>{title}</h1>
      {summary && <p>{summary}</p>}
    </section>
  );
}
