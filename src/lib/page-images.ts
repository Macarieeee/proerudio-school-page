import pages from '@/data/pages.json';
import routeAliases from '@/data/route-aliases.json';
import articlesHeroImage from '@/assets/articole-pro-erudio.jpg';
import editorsHeroImage from '@/assets/newbannerirl.jpg';
import classroomImage from '@/assets/about-classroom.jpg';
import { pagePrimaryImages } from '@/data/page-primary-images';

const fallbackImages: Record<string, string> = {
  '/cursuri-de-vara/editors-club/': editorsHeroImage,
  '/alte-cursuri-pentru-copii/proiectul-arta/': classroomImage,
  '/be-your-own-kind-of-beautiful/': classroomImage,
  '/jurnal-de-tabara-british-camps-2015-seria-2/': classroomImage,
  '/tabara-de-limba-engleza-british-camps-seria-2-ziua-1/': classroomImage,
  '/cine-suntem/hunter-wilson/': 'https://www.proerudio.ro/wp-content/uploads/2019/09/Hunter-Wilson.jpg',
  '/cine-suntem/miguel-angel-villaescusa/': 'https://www.proerudio.ro/wp-content/uploads/2021/10/pro-erudio-cine-suntem.jpg',
};

const aliases: Record<string, string> = {
  ...routeAliases,
  '/structura-anului-scolar-2022-2023/': '/structura-anului-scolar-2023-2024/',
  '/structura-anului-scolar-2019-2020/': '/structura-anului-scolar-2020-2021/',
};

export function getPageImage(href: string) {
  const url = new URL(href, 'https://www.proerudio.ro');
  if (url.hostname === 'tabere.proerudio.ro') return 'https://tabere.proerudio.ro/og/herohome.jpeg';
  if (!['www.proerudio.ro', 'proerudio.ro'].includes(url.hostname)) return undefined;
  const original = url.pathname.replace(/\/?$/, '/');
  const path = aliases[original] || original;
  if (path === '/articole-pro-erudio/') return articlesHeroImage;
  return pagePrimaryImages[path] || pages.find(page => page.path === path)?.image || fallbackImages[path];
}
