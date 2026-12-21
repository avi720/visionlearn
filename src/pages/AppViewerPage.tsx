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
      ? `${app.title} — VisionLearn`
      : 'אפליקציה לא נמצאה — VisionLearn';
  }, [app]);

  if (!app) {
    return (
      <Layout>
        <div className="empty-state">
          <h1>המעבדה לא נמצאה</h1>
          <p>בדקו את הקישור או חזרו לדף הראשי.</p>
          <Link to="/" className="btn-ink">
            <ArrowRight size={16} aria-hidden="true" />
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
            <Link to={`/grade/${fromGrade.id}`} className="viewer-back-btn" id="viewer-back">
              <ArrowRight size={15} aria-hidden="true" />
              חזרה ל{fromGrade.title}
            </Link>
          ) : (
            <Link to="/" className="viewer-back-btn" id="viewer-back">
              <Home size={15} aria-hidden="true" />
              כל המעבדות
            </Link>
          )}
          <div className="viewer-heading-group">
            <h1 className="viewer-title">{app.title}</h1>
            <span className="viewer-subject">{app.subjectLabel}</span>
          </div>
        </div>

        <div className="viewer-actions">
          {app.kind === 'html' && (
            <a
              href={app.url}
              target="_blank"
              rel="noopener noreferrer"
              className="viewer-action-btn"
              id="viewer-open-standalone"
            >
              <ExternalLink size={15} aria-hidden="true" />
              מסך מלא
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
