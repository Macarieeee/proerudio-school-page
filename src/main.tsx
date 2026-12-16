import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App';
import { preloadPage } from '@/lib/page-loader';
import { findPage, isRetired, relativePath } from '@/lib/site-routes';
import './index.css';

const container = document.getElementById('root');
if (!container) throw new Error('Missing application root');

async function start(root: HTMLElement) {
  const folder = root.dataset.prerendered;
  const path = relativePath(window.location.pathname, import.meta.env.BASE_URL);
  const currentFolder = findPage(path)?.folder || (isRetired(path) ? 'retired' : 'not-found');
  if (folder && folder === currentFolder) {
    try {
      await preloadPage(folder);
      hydrateRoot(root, <App />);
      return;
    } catch (error) {
      // The boundary offers a manual reload if a deployment removed this chunk.
      console.error('Nu s-a putut încărca modulul paginii prerandate.', error);
    }
  }
  createRoot(root).render(<App />);
}

void start(container);
