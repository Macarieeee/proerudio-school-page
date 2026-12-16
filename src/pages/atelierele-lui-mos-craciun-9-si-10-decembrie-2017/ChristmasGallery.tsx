import { useEffect, useRef, useState } from 'react';
import photos from './photos.json';

const batchSize = 18;
const localUrl = (path: string) => `${import.meta.env.BASE_URL}${path.slice(1)}`;

export default function ChristmasGallery() {
  const [visible, setVisible] = useState(batchSize);
  const firstNewPhoto = useRef<HTMLAnchorElement>(null);
  const previousCount = useRef(visible);
  useEffect(() => {
    if (previousCount.current < visible) firstNewPhoto.current?.focus();
    previousCount.current = visible;
  }, [visible]);

  return <section aria-label="Fotografii de la Atelierele lui Moș Crăciun din 2017">
    <div id="galerie-ateliere-2017" className="photo-gallery">
      {photos.slice(0, visible).map((photo, index) => <a
        key={photo.full}
        href={localUrl(photo.full)}
        ref={index === previousCount.current ? firstNewPhoto : undefined}
      >
        <img src={localUrl(photo.thumbnail)} width={photo.width} height={photo.height}
          loading="lazy" decoding="async" alt={`Atelierele lui Moș Crăciun 2017, fotografia ${index + 1} din ${photos.length}`} />
      </a>)}
    </div>
    {visible < photos.length && <div className="card-grid-more">
      <button type="button" className="grid-more-button" aria-controls="galerie-ateliere-2017"
        onClick={() => setVisible(count => Math.min(count + batchSize, photos.length))}>
        Mai multe fotografii ({visible} din {photos.length})
      </button>
    </div>}
  </section>;
}
