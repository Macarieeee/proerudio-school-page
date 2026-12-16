import { lazy, type ComponentType } from 'react';
import pageLoaders from '@/data/site-page-loaders.generated';
const readyPages = new Map<string, ComponentType>();
const lazyPages = new Map<string, ComponentType>();

export async function preloadPage(folder: string) {
  const load = pageLoaders[folder];
  if (!load) throw new Error(`Missing route module: ${folder}`);
  readyPages.set(folder, (await load()).default);
}

export function getPageComponent(folder: string) {
  const ready = readyPages.get(folder);
  if (ready) return ready;
  let Page = lazyPages.get(folder);
  if (!Page) {
    Page = lazy(() => {
      const load = pageLoaders[folder];
      return load ? load() : Promise.reject(new Error(`Missing route module: ${folder}`));
    });
    lazyPages.set(folder, Page);
  }
  return Page;
}
