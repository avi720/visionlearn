import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Layout } from '../components/Layout';
import { TopicSection } from '../components/TopicSection';
import { GRADE_PAGES, getPageStats } from '../data/catalog';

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
      ? `${page.title} — VisionLearn`
      : 'דף לא נמצא — VisionLearn';
  }, [page]);

  if (!page) {
    return (
      <Layout>
        <div className="empty-state">
          <h1>הכיתה או השאלון לא נמצאו</h1>
          <p>הקישור שחיפשתם אינו קיים במפת הנושאים.</p>
          <Link to="/" className="btn-ink">
            <ArrowRight size={16} aria-hidden="true" />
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
      <header className="grade-editorial-header" data-theme={page.theme}>
        <Link to="/?view=grades" className="breadcrumb-back" id="back-to-home">
          <ArrowRight size={16} aria-hidden="true" />
          חזרה לכל הכיתות והשאלונים
        </Link>

        <div className="grade-header-row">
          <div>
            <p className="grade-kicker" data-theme={page.theme}>
              {page.badge}
            </p>
            <h1 className="grade-page-title">{page.title}</h1>
            <p className="grade-page-intro">{page.intro}</p>
          </div>

          <div className="grade-summary-col">
            <div className="summary-line">
              <span>{topicsCount === 1 ? 'נושא אחד' : `${topicsCount} נושאי לימוד`}</span>
              {appsCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="summary-live">
                    <span className="live-dot" aria-hidden="true" />
                    {appsCount === 1 ? 'מעבדה אחת פעילה' : `${appsCount} מעבדות פעילות`}
                  </span>
                </>
              )}
            </div>

            {appsCount > 0 && (
              <button
                type="button"
                id="filter-active-topics"
                className={`filter-tab ${onlyActive ? 'active' : ''}`}
                onClick={() => setOnlyActive((prev) => !prev)}
                aria-pressed={onlyActive}
              >
                {onlyActive ? 'הצג את כל הנושאים' : 'הצג רק נושאים עם מעבדה'}
              </button>
            )}
          </div>
        </div>
      </header>

      {page.notice && <div className="notice-strip">{page.notice}</div>}

      <div className="syllabus-chapters">
        {visibleGroups.map((group, idx) => (
          <section key={group.heading ?? idx} className="chapter-block">
            {group.heading && (
              <div className="chapter-head">
                <h2 className="chapter-heading">{group.heading}</h2>
                {group.subtitle && <span className="chapter-sub">{group.subtitle}</span>}
              </div>
            )}

            <div className="syllabus-list">
              {group.topics.map((topic) => (
                <TopicSection key={topic.id} topic={topic} pageId={page.id} />
              ))}
            </div>
          </section>
        ))}
      </div>
    </Layout>
  );
}
