import siteImages from '@/data/site-images.generated.json';
const catalogImages: Record<string, string> = siteImages;
import routeAliases from '@/data/route-aliases.json';
import articlesHeroImage from '@/assets/optimized/ff382ce0d0cd83-1920w.webp';
import editorsHeroImage from '@/assets/optimized/b0af525cc4648b-1467w.webp';
import classroomImage from '@/assets/about-classroom.jpg';
import campPromotion from '@/assets/optimized/tabere-promovare.webp';
import miguelPortrait from '@/pages/miguel-angel-villaescusa/miguel-angel-villaescusa.jpg';
import { pagePrimaryImages } from '@/data/page-primary-images';

const fallbackImages: Record<string, string> = {
  '/cursuri-de-vara/editors-club/': editorsHeroImage,
  '/alte-cursuri-pentru-copii/proiectul-arta/': classroomImage,
  '/be-your-own-kind-of-beautiful/': classroomImage,
  '/jurnal-de-tabara-british-camps-2015-seria-2/': classroomImage,
  '/tabara-de-limba-engleza-british-camps-seria-2-ziua-1/': classroomImage,
  '/cine-suntem/hunter-wilson/': '/media/23cae14e055c55fbf35b.webp',
};

const aliases: Record<string, string> = {
  ...routeAliases,
  '/structura-anului-scolar-2022-2023/': '/structura-anului-scolar-2023-2024/',
  '/structura-anului-scolar-2019-2020/': '/structura-anului-scolar-2020-2021/',
};

export function getPageImage(href: string) {
  const url = new URL(href, 'https://www.proerudio.ro');
  if (url.hostname === 'tabere.proerudio.ro') return campPromotion;
  if (!['www.proerudio.ro', 'proerudio.ro'].includes(url.hostname)) return undefined;
  const original = url.pathname.replace(/\/?$/, '/');
  const path = aliases[original] || original;
  if (path === '/articole-pro-erudio/') return articlesHeroImage;
  if (path === '/cine-suntem/miguel-angel-villaescusa/') return miguelPortrait;
  return pagePrimaryImages[path] || catalogImages[path] || fallbackImages[path];
}
