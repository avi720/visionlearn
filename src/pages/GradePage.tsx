import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Filter } from 'lucide-react';
import { Layout } from '../components/Layout';
import { TopicSection } from '../components/TopicSection';
import { GRADE_PAGES, getPageStats } from '../data/catalog';
import type { PageTheme } from '../types/catalog';

function getThemeBadgeClass(theme: PageTheme): string {
  if (theme === 'exam') return 'badge-exam';
  if (theme === 'english') return 'badge-english';
  return 'badge-math';
}

export function GradePage() {
  const { pageId } = useParams<{ pageId: string }>();
  const [onlyActive, setOnlyActive] = useState(false);

  const page = pageId ? GRADE_PAGES[pageId] : undefined;

  useEffect(() => {
    setOnlyActive(false);
    window.scrollTo({ top: 0 });
  }, [pageId]);

  useEffect(() => {
    document.title = page
      ? `${page.title} — אפליקציות לימודיות אינטראקטיביות`
      : 'דף לא נמצא — אפליקציות לימודיות';
  }, [page]);

  if (!page) {
    return (
      <Layout>
        <div className="empty-state">
          <h1 style={{ marginBottom: '0.5rem' }}>הכיתה או השאלון לא נמצאו</h1>
          <p style={{ marginBottom: '1.25rem' }}>הקישור שחיפשתם אינו קיים בקטלוג.</p>
          <Link to="/" className="back-btn">
            <ArrowRight size={16} />
            חזרה לדף הראשי
          </Link>
        </div>
      </Layout>
    );
  }

  const { topicsCount, appsCount } = getPageStats(page);

  const visibleGroups = page.groups
    .map((group) => ({
      ...group,
      topics: onlyActive ? group.topics.filter((t) => t.appIds.length > 0) : group.topics,
    }))
    .filter((group) => group.topics.length > 0);

  return (
    <Layout>
      <section className="grade-header-card">
        <Link to="/" className="back-btn" id="back-to-home">
          <ArrowRight size={16} />
          חזרה לדף הראשי
        </Link>

        <div className="grade-header-meta">
          <span className={`badge ${getThemeBadgeClass(page.theme)}`}>{page.badge}</span>
          <span className={`badge ${appsCount > 0 ? 'badge-active' : 'badge-muted'}`}>
            {topicsCount === 1 ? 'נושא אחד' : `${topicsCount} נושאים`} &middot;{' '}
            {appsCount === 0
              ? 'בקרוב'
              : appsCount === 1
                ? 'אפליקציה אחת פעילה'
                : `${appsCount} אפליקציות פעילות`}
          </span>
        </div>

        <h1 className="grade-header-title">{page.title}</h1>
        <p className="grade-header-intro">{page.intro}</p>

        {appsCount > 0 && (
          <div className="filter-bar">
            <button
              type="button"
              id="filter-active-topics"
              className={`toggle-btn ${onlyActive ? 'active' : ''}`}
              onClick={() => setOnlyActive((prev) => !prev)}
            >
              <Filter size={15} />
              {onlyActive ? 'מציג רק נושאים עם אפליקציות פעילות' : 'הצג רק נושאים עם אפליקציות'}
            </button>
          </div>
        )}
      </section>

      {page.notice && <div className="info-banner">{page.notice}</div>}

      {visibleGroups.map((group, idx) => (
        <section key={group.heading ?? idx} className="chapter-group">
          {group.heading && <h2 className="chapter-heading">{group.heading}</h2>}
          {group.subtitle && <p className="chapter-subtitle">{group.subtitle}</p>}
          <div className="topics-list">
            {group.topics.map((topic) => (
              <TopicSection key={topic.id} topic={topic} pageId={page.id} />
            ))}
          </div>
        </section>
      ))}
    </Layout>
  );
}
