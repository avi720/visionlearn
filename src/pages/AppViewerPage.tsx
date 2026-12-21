import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { APPS_REGISTRY, GRADE_PAGES } from '../data/catalog';
import { FONT_STORAGE_KEY, Layout } from '../components/Layout';

interface ViewerLocationState {
  fromGradeId?: string;
}

export function AppViewerPage() {
  const { appId } = useParams<{ appId: string }>();
  const location = useLocation();
  const state = (location.state as ViewerLocationState | null) ?? null;
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [frameHeight, setFrameHeight] = useState<number>(780);

  const app = appId ? APPS_REGISTRY[appId] : undefined;
  const fromGrade = state?.fromGradeId ? GRADE_PAGES[state.fromGradeId] : undefined;

  useEffect(() => {
    document.title = app
      ? `${app.title} — VisionLearn`
      : 'מעבדה לא נמצאה — VisionLearn';
    setFrameHeight(780);
  }, [app]);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return;
      const data = event.data as { type?: string; height?: number } | null;
      if (data?.type === 'visionlearn-height' && typeof data.height === 'number' && data.height > 200) {
        setFrameHeight(Math.ceil(data.height) + 12);
      }
    }
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const syncFontToFrame = () => {
    const frame = iframeRef.current;
    if (!frame?.contentWindow) return;
    let isLarge = false;
    try {
      isLarge = localStorage.getItem(FONT_STORAGE_KEY) === 'true';
    } catch {
      isLarge = document.documentElement.classList.contains('large-text');
    }
    frame.contentWindow.postMessage(
      { type: 'visionlearn-font', large: isLarge },
      window.location.origin
    );
  };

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
    <Layout wide>
      <div className="lab-context-bar">
        <div className="lab-context-right">
          {fromGrade ? (
            <Link to={`/grade/${fromGrade.id}`} className="breadcrumb-back inline" id="viewer-back">
              <ArrowRight size={15} aria-hidden="true" />
              חזרה ל{fromGrade.title}
            </Link>
          ) : (
            <Link to="/" className="breadcrumb-back inline" id="viewer-back">
              <ArrowRight size={15} aria-hidden="true" />
              חזרה לכל המעבדות
            </Link>
          )}
          <span className="lab-context-sep" aria-hidden="true">
            /
          </span>
          <h1 className="lab-context-title">{app.title}</h1>
          <span className="lab-context-subject">{app.subjectLabel}</span>
        </div>

        {app.kind === 'html' && (
          <a
            href={app.url}
            target="_blank"
            rel="noopener noreferrer"
            className="lab-standalone-link"
            id="viewer-open-standalone"
          >
            <ExternalLink size={14} aria-hidden="true" />
            <span>מסך מלא</span>
          </a>
        )}
      </div>

      {app.kind === 'html' ? (
        <iframe
          ref={iframeRef}
          src={`${app.url}?embed=1`}
          title={app.title}
          className="lab-embed-frame"
          style={{ height: `${frameHeight}px` }}
          onLoad={syncFontToFrame}
        />
      ) : (
        <div className="lab-react-host">
          <app.component />
        </div>
      )}
    </Layout>
  );
}
