import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { Suspense, type ComponentType } from 'react';
import RetiredCampPage from '../src/components/RetiredCampPage';
import AppShell from '../src/components/AppShell';
import ScrollToPage from '../src/components/ScrollToPage';
import RouteErrorBoundary from '../src/components/RouteErrorBoundary';
export { getPageMetadata, serializeSchema } from '../src/lib/site-metadata';

const modules = import.meta.glob<{ default: ComponentType }>('../src/pages/*/index.tsx', { eager: true });

export function render(folder: string, path: string, basename: string) {
  const Page = folder === 'retired' ? RetiredCampPage : modules[`../src/pages/${folder}/index.tsx`]?.default;
  if (!Page) throw new Error(`Missing page: ${folder}`);
  return renderToString(
    <StaticRouter basename={basename || '/'} location={`${basename}${path}`}>
      <AppShell>
        <RouteErrorBoundary key={path}><Suspense><Page /><ScrollToPage /></Suspense></RouteErrorBoundary>
      </AppShell>
    </StaticRouter>,
  );
}
