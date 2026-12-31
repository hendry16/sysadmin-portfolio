import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import BlogList from './pages/BlogList';
import BlogDetail from './pages/BlogDetail';
import Admin from './pages/Admin';

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-tn-bg text-tn-text flex flex-col">
        {/* Navbar */}
        <header className="sticky top-0 z-50 bg-tn-bg/90 backdrop-blur border-b border-tn-border/60">
          <div className="max-w-5xl mx-auto px-5 h-14 flex items-center justify-between">
            <Link to="/" className="font-mono text-sm sm:text-base font-medium text-tn-green">
              hendri@masihol.dev<span className="text-tn-text">:</span>
              <span className="text-tn-blue">~</span><span className="text-tn-text">$</span>
            </Link>
            <nav className="flex items-center gap-5 font-mono text-xs sm:text-sm text-tn-muted">
              <Link to="/" className="hover:text-tn-blue transition-colors">~/home</Link>
              <Link to="/blog" className="hover:text-tn-blue transition-colors">~/blog</Link>
              <Link to="/admin" className="hover:text-tn-green transition-colors">~/admin</Link>
            </nav>
          </div>
        </header>

        {/* Konten */}
        <main className="flex-1 max-w-5xl w-full mx-auto px-5 py-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogDetail />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </main>

        {/* Footer */}
        <footer className="border-t border-tn-border/50">
          <div className="max-w-5xl mx-auto px-5 py-5 flex flex-col sm:flex-row justify-between gap-2 font-mono text-xs text-tn-dim">
            <span>Hosted on Nginx • Hapi.js • PostgreSQL</span>
            <span>© 2026 Hendri (masihol.dev)</span>
          </div>
        </footer>
      </div>
    </BrowserRouter>
  );
}

