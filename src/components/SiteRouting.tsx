import { useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { findPage, findRedirect, isRetired, normalizePath, relativePath } from '@/lib/site-routes';

const base = import.meta.env.BASE_URL;
let metadataModule: Promise<typeof import('@/lib/site-metadata')> | undefined;

function loadMetadataModule() {
  metadataModule ??= import('@/lib/site-metadata').catch(error => {
    metadataModule = undefined;
    throw error;
  });
  return metadataModule;
}

function hasPrerenderedHead(pathname: string) {
  const marker = document.getElementById('root')?.dataset;
  const page = findPage(pathname);
  if (!marker?.prerendered || !marker.prerenderedPath) return false;

  if (page) {
    return marker.prerendered === page.folder &&
      normalizePath(marker.prerenderedPath) === normalizePath(page.path) &&
      !!document.head.querySelector('link[rel="canonical"][data-site-metadata]');
  }
  if (findRedirect(pathname)) return false;

  // Apache serves the shared error document while retaining the original URL.
  const statusFolder = isRetired(pathname) ? 'retired' : 'not-found';
  return marker.prerendered === statusFolder &&
    !!document.head.querySelector('meta[name="robots"][content="noindex"][data-site-metadata]');
}

export default function SiteRouting() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const previousPath = useRef(pathname);
  const initialHeadChecked = useRef(false);

  useEffect(() => {
    const shouldPreserve = !initialHeadChecked.current && hasPrerenderedHead(pathname);
    initialHeadChecked.current = true;
    if (shouldPreserve || (!findPage(pathname) && findRedirect(pathname))) return;

    let cancelled = false;
    function stillCurrent() {
      return !cancelled && normalizePath(relativePath(window.location.pathname, base)) === normalizePath(pathname);
    }

    void loadMetadataModule().then(({ applyPageMetadata }) => {
      if (stillCurrent()) applyPageMetadata(pathname);
    }).catch(error => {
      if (!stillCurrent()) return;
      const title = findPage(pathname)?.title;
      if (title) document.title = title;
      console.error('Metadatele Pro Erudio nu s-au putut actualiza.', error);
    });

    return () => { cancelled = true; };
  }, [pathname]);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.dispatchEvent(new Event('proerudio:page-view'));
  }, [pathname]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      const anchor = (event.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
      if (!anchor || anchor.target && anchor.target !== '_self' || anchor.hasAttribute('download') ||
        event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#')) return;
      const url = new URL(anchor.href);
      if (url.origin !== window.location.origin) return;
      const path = relativePath(url.pathname, base);
      const page = findPage(path);
      if (!page && !findRedirect(path) && !isRetired(path)) return;
      event.preventDefault();
      navigate((page?.path || path) + url.search + url.hash);
    }
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [navigate]);

  return null;
}
