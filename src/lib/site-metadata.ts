import rawMetadata from '@/data/site-metadata.generated.json';
import logo from '@/assets/ProErudioSchoolofEnglish.svg';
import brandedPhoto from '@/assets/about-classroom.jpg';
import { findPage, isRetired } from '@/lib/site-routes';

const origin = 'https://www.proerudio.ro';
const brand = 'Pro Erudio School of English';
const organizationId = origin + '/#organization';
const websiteId = origin + '/#website';

type PageMetadata = {
  title: string;
  description: string;
  canonical?: string;
  image?: string;
  article?: boolean;
  headline?: string;
  date?: string;
};

const metadata: Record<string, PageMetadata> = rawMetadata;
const notFound = { title: 'Pagina nu a fost găsită – Pro Erudio', description: 'Pagina căutată nu este disponibilă.' };

export function getPageMetadata(pathname: string) {
  const page = findPage(pathname);
  const entry: PageMetadata = page ? metadata[page.path] || notFound : isRetired(pathname)
    ? { title: 'Pagină de tabără arhivată – Pro Erudio', description: 'Vezi oferta curentă pe site-ul taberelor Pro Erudio.' }
    : notFound;
  const image = new URL(entry.image || brandedPhoto, origin).href;
  const organization = { '@type': 'EducationalOrganization', '@id': organizationId, name: brand, url: origin + '/', logo: new URL(logo, origin).href };
  const website = { '@type': 'WebSite', '@id': websiteId, url: origin + '/', name: brand, inLanguage: 'ro', publisher: { '@id': organizationId } };
  const schema = entry.canonical && {
    '@context': 'https://schema.org',
    '@graph': [organization, website, {
      '@type': 'WebPage',
      '@id': entry.canonical + '#page',
      name: entry.title,
      url: entry.canonical,
      description: entry.description,
      inLanguage: 'ro',
      isPartOf: { '@id': websiteId },
    }, ...(entry.article ? [{
      '@type': 'Article',
      headline: entry.headline || entry.title,
      mainEntityOfPage: { '@id': entry.canonical + '#page' },
      description: entry.description,
      ...(entry.image && { image }),
      ...(entry.date && { datePublished: entry.date }),
      inLanguage: 'ro',
      publisher: { '@id': organizationId },
    }] : [])],
  };
  return {
    title: entry.title,
    canonical: entry.canonical,
    schema,
    tags: [
      { name: 'description', content: entry.description },
      ...(entry.canonical ? [] : [{ name: 'robots', content: 'noindex' }]),
      { property: 'og:locale', content: 'ro_RO' },
      { property: 'og:site_name', content: brand },
      { property: 'og:type', content: entry.article ? 'article' : 'website' },
      { property: 'og:title', content: entry.title },
      { property: 'og:description', content: entry.description },
      { property: 'og:image', content: image },
      ...(entry.canonical ? [{ property: 'og:url', content: entry.canonical }] : []),
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: entry.title },
      { name: 'twitter:description', content: entry.description },
      { name: 'twitter:image', content: image },
    ],
  };
}

export function serializeSchema(schema: NonNullable<ReturnType<typeof getPageMetadata>['schema']>) {
  return JSON.stringify(schema).replace(/</g, '\\u003c');
}

export function applyPageMetadata(pathname: string) {
  const meta = getPageMetadata(pathname);
  const head = document.createDocumentFragment();

  if (meta.canonical) {
    const canonical = document.createElement('link');
    canonical.rel = 'canonical';
    canonical.href = meta.canonical;
    head.append(canonical);
  }
  for (const tag of meta.tags) {
    const element = document.createElement('meta');
    if (tag.property) element.setAttribute('property', tag.property);
    if (tag.name) element.name = tag.name;
    element.content = tag.content;
    head.append(element);
  }
  if (meta.schema) {
    const schema = document.createElement('script');
    schema.type = 'application/ld+json';
    schema.textContent = serializeSchema(meta.schema);
    head.append(schema);
  }
  for (const element of head.children) element.setAttribute('data-site-metadata', '');
  document.title = meta.title;
  document.head.querySelectorAll('[data-site-metadata]').forEach(node => node.remove());
  document.head.append(head);
}
