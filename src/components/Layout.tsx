import type { ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand-link" id="nav-brand">
            <span className="brand-mark" aria-hidden="true">
              <BookOpen size={18} />
            </span>
            <span>אפליקציות לימודיות</span>
          </Link>

          <nav className="topbar-nav" aria-label="ניווט מהיר">
            <Link to="/" className={`nav-pill ${isHome ? 'active' : ''}`}>
              דף ראשי
            </Link>
            <Link
              to="/grade/grade-5"
              className={`nav-pill ${location.pathname === '/grade/grade-5' ? 'active' : ''}`}
            >
              כיתה ה&apos;
            </Link>
            <Link
              to="/grade/grade-8"
              className={`nav-pill ${location.pathname === '/grade/grade-8' ? 'active' : ''}`}
            >
              כיתה ח&apos;
            </Link>
            <Link
              to="/grade/exam-372"
              className={`nav-pill ${location.pathname === '/grade/exam-372' ? 'active' : ''}`}
            >
              שאלון 372
            </Link>
          </nav>
        </div>
      </header>

      <main className="page-main">{children}</main>

      <footer className="site-footer">
        אפליקציות לימודיות אינטראקטיביות &middot; React + TypeScript
      </footer>
    </div>
  );
}
