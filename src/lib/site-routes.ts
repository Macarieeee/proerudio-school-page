import pages from '@/data/site-routes.generated.json';
import retiredRoutes from '@/data/retired-routes.json';
import aliases from '@/data/route-aliases.json';

export type SitePage = (typeof pages)[number];

export function normalizePath(path: string) {
  return path.replace(/\/+$/, '').toLowerCase() || '/';
}

const pagesByPath = new Map(pages.map(page => [normalizePath(page.path), page]));
const aliasesByPath = new Map(Object.entries(aliases).map(([from, to]) => [normalizePath(from), to]));

const pagesByFolder = new Map(pages.map(page => [page.folder, page]));
export const findPageByFolder = (folder: string) => pagesByFolder.get(folder);
const retiredPaths = new Set(Object.keys(retiredRoutes).map(normalizePath));
export function isRetired(path: string) {
  const normalized = normalizePath(path);
  return normalized === '/410.html' || retiredPaths.has(normalized);
}
export const findPage = (path: string) => pagesByPath.get(normalizePath(path));
export const findRedirect = (path: string) => aliasesByPath.get(normalizePath(path));

export function relativePath(pathname: string, base: string) {
  const prefix = base.replace(/\/$/, '');
  if (pathname === prefix) return '/';
  return prefix && pathname.startsWith(prefix + '/') ? pathname.slice(prefix.length) : pathname;
}
