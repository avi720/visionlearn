import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowRight, ExternalLink, Home } from 'lucide-react';
import { APPS_REGISTRY, GRADE_PAGES } from '../data/catalog';
import { Layout } from '../components/Layout';

interface ViewerLocationState {
  fromGradeId?: string;
}

export function AppViewerPage() {
  const { appId } = useParams<{ appId: string }>();
  const location = useLocation();
  const state = (location.state as ViewerLocationState | null) ?? null;

  const app = appId ? APPS_REGISTRY[appId] : undefined;
  const fromGrade = state?.fromGradeId ? GRADE_PAGES[state.fromGradeId] : undefined;

  useEffect(() => {
    document.title = app
      ? `${app.title} — אפליקציות לימודיות`
      : 'אפליקציה לא נמצאה — אפליקציות לימודיות';
  }, [app]);

  if (!app) {
    return (
      <Layout>
        <div className="empty-state">
          <h1 style={{ marginBottom: '0.5rem' }}>האפליקציה לא נמצאה</h1>
          <p style={{ marginBottom: '1.25rem' }}>בדקו את הקישור או חזרו לדף הראשי.</p>
          <Link to="/" className="back-btn">
            <ArrowRight size={16} />
            חזרה לדף הראשי
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <div className="viewer-shell">
      <header className="viewer-toolbar">
        <div className="viewer-toolbar-right">
          {fromGrade ? (
            <Link to={`/grade/${fromGrade.id}`} className="toolbar-btn primary" id="viewer-back">
              <ArrowRight size={15} />
              חזרה ל{fromGrade.title}
            </Link>
          ) : (
            <Link to="/" className="toolbar-btn primary" id="viewer-back">
              <Home size={15} />
              דף ראשי
            </Link>
          )}
          <h1 className="viewer-title">{app.title}</h1>
        </div>

        <div className="viewer-actions">
          {app.kind === 'html' && (
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="toolbar-btn"
              id="viewer-open-standalone"
            >
              <ExternalLink size={15} />
              פתיחה במסך מלא
            </a>
          )}
        </div>
      </header>

      {app.kind === 'html' ? (
        <iframe src={app.url} title={app.title} className="viewer-frame" />
      ) : (
        <div className="viewer-frame">
          <app.component />
        </div>
      )}
    </div>
  );
}
