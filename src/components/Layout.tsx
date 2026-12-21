import type { ReactNode } from 'react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Type } from 'lucide-react';

interface LayoutProps {
  children: ReactNode;
  wide?: boolean;
}

export const FONT_STORAGE_KEY = 'visionlearn_large_text';

export function Layout({ children, wide = false }: LayoutProps) {
  const location = useLocation();
  const [largeText, setLargeText] = useState<boolean>(() => {
    try {
      return localStorage.getItem(FONT_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('large-text', largeText);
    try {
      localStorage.setItem(FONT_STORAGE_KEY, String(largeText));
    } catch {
      // Ignore storage errors in private browsing
    }
    // Sync large-text preference with any embedded simulation iframe
    const iframes = document.querySelectorAll<HTMLIFrameElement>('iframe.lab-embed-frame');
    iframes.forEach((frame) => {
      frame.contentWindow?.postMessage(
        { type: 'visionlearn-font', large: largeText },
        window.location.origin
      );
    });
  }, [largeText]);

  const searchParams = new URLSearchParams(location.search);
  const currentView = searchParams.get('view');
  const isHome = location.pathname === '/';
  const isTopicsActive = (isHome && currentView !== 'grades') || location.pathname.startsWith('/app/');
  const isGradesActive =
    (isHome && currentView === 'grades') || location.pathname.startsWith('/grade/');

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        דלג לתוכן הראשי
      </a>

      <header className="topbar">
        <div className="topbar-inner">
          <Link to="/" className="brand-link" id="nav-brand" aria-label="VisionLearn — דף הבית">
            <span className="brand-mark" aria-hidden="true">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 3.5L3.5 19.5H20.5L12 3.5Z"
                  stroke="currentColor"
                  strokeWidth="2.1"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 10.5L7.6 19.5H16.4L12 10.5Z"
                  fill="currentColor"
                  fillOpacity="0.28"
                />
              </svg>
            </span>
            <span className="brand-text">
              <span className="brand-name" dir="ltr">
                VisionLearn
              </span>
              <span className="brand-sub">מעבדות לימוד אינטראקטיביות</span>
            </span>
          </Link>

          <nav className="topbar-nav" aria-label="ניווט ראשי">
            <Link
              to="/?view=topics"
              id="nav-by-topic"
              className={`nav-link ${isTopicsActive ? 'active' : ''}`}
            >
              לפי נושא
            </Link>
            <Link
              to="/?view=grades"
              id="nav-by-grade"
              className={`nav-link ${isGradesActive ? 'active' : ''}`}
            >
              לפי כיתה
            </Link>
          </nav>

          <button
            type="button"
            id="toggle-large-text"
            className={`a11y-btn ${largeText ? 'active' : ''}`}
            onClick={() => setLargeText((prev) => !prev)}
            aria-pressed={largeText}
            title="הגדלת גודל הגופן לנוחות קריאה"
          >
            <Type size={15} aria-hidden="true" />
            <span>{largeText ? 'כתב רגיל' : 'כתב גדול'}</span>
          </button>
        </div>
      </header>

      <main className={`page-main ${wide ? 'page-main-wide' : ''}`} id="main-content">
        {children}
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <span className="footer-brand" dir="ltr">
            VisionLearn
          </span>
          <span className="footer-sep" aria-hidden="true">
            ·
          </span>
          <span>כלים חזותיים ללימוד מתמטיקה ואנגלית</span>
        </div>
      </footer>
    </div>
  );
}
