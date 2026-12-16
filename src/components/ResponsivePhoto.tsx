import type { ImgHTMLAttributes } from 'react';
import generatedPhotos from '@/data/responsive-media.generated.json';

type Photo = { id: string; width: number; height: number; variants: number[] };
type Props = ImgHTMLAttributes<HTMLImageElement> & { variant: 'hero' | 'card' };

const photos: Record<string, Photo> = generatedPhotos;
const cardSizes = '(min-width: 1280px) 380px, (min-width: 768px) 42vw, calc(100vw - 40px)';

export function ResponsivePhoto({ variant, src, srcSet, sizes, width, height, loading, decoding, fetchPriority, ...props }: Props) {
  const hero = variant === 'hero';
  const filename = src?.split(/[?#]/)[0].split('/').pop();
  const photo = filename ? photos[filename] : undefined;
  const maximum = hero ? 1920 : 768;
  const widths = photo?.variants.filter(candidate => candidate <= maximum) ?? [];
  let candidates = srcSet;
  if (photo && widths.length) {
    const sources = widths.map(candidate => `${import.meta.env.BASE_URL}media/responsive-v1/${candidate}/${photo.id}.webp ${candidate}w`);
    if (src && widths[widths.length - 1] < Math.min(photo.width, maximum)) {
      sources.push(`${src} ${photo.width}w`);
    }
    candidates = sources.join(', ');
  }
  return <img {...props} src={src} srcSet={candidates}
    sizes={candidates ? sizes ?? (hero ? '100vw' : cardSizes) : undefined}
    width={width ?? photo?.width} height={height ?? photo?.height}
    loading={hero ? 'eager' : loading ?? 'lazy'} decoding={decoding ?? (hero ? undefined : 'async')}
    {...{ fetchpriority: hero ? 'high' : fetchPriority }} data-preload-hero={hero && src ? true : undefined} />;
}

export function CardBackgroundPhoto({ src }: { src?: string }) {
  if (!src) return null;
  return <ResponsivePhoto variant="card" src={src} alt=""
    className="absolute inset-0 -z-10 !m-0 !h-full w-full !rounded-none !border-0 object-cover !shadow-none" />;
}
