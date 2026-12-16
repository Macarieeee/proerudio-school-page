import { Component, type ErrorInfo, type ReactNode } from 'react';
import { Link } from 'react-router-dom';

export default class RouteErrorBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Eroare la încărcarea paginii Pro Erudio', error, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return <main className="container mx-auto space-y-4 px-4 py-16">
      <h1 className="text-2xl font-bold">Pagina nu s-a putut încărca</h1>
      <p>Reîncarcă pagina pentru a încerca din nou.</p>
      <button type="button" className="block rounded bg-primary px-4 py-2 text-primary-foreground" onClick={() => window.location.reload()}>Reîncarcă pagina</button>
      <Link to="/" className="inline-block underline">Înapoi la pagina principală</Link>
    </main>;
  }
}
