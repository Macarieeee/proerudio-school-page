import { Suspense, useEffect } from 'react';
import { BrowserRouter, Navigate, useLocation } from 'react-router-dom';
import AppShell from '@/components/AppShell';
import ScrollToPage from '@/components/ScrollToPage';
import RouteErrorBoundary from '@/components/RouteErrorBoundary';
import { findPage, findRedirect, isRetired } from '@/lib/site-routes';
import { getPageComponent } from '@/lib/page-loader';

function ExternalRedirect({ to }: { to: string }) {
  useEffect(() => { window.location.replace(to); }, [to]);
  return <a href={to}>Continuă către noua adresă</a>;
}

function ActivePage() {
  const { pathname, search, hash } = useLocation();
  const page = findPage(pathname);
  const target = page ? undefined : findRedirect(pathname);
  if (target) {
    return /^https?:\/\//i.test(target) ? <ExternalRedirect to={target} /> : <Navigate replace to={target + search + hash} />;
  }

  const Page = getPageComponent(page?.folder || (isRetired(pathname) ? 'retired' : 'not-found'));
  return <RouteErrorBoundary key={pathname}>
    <Suspense fallback={<div role="status" className="p-10">Se încarcă pagina…</div>}>
      <Page />
      <ScrollToPage />
    </Suspense>
  </RouteErrorBoundary>;
}

export default function App() {
  return <BrowserRouter basename={import.meta.env.BASE_URL}>
    <AppShell><ActivePage /></AppShell>
  </BrowserRouter>;
}
