import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, X } from 'lucide-react';
import { Layout } from '../components/Layout';
import { GradeCard } from '../components/GradeCard';
import { CATALOG_SECTIONS, GRADE_PAGES, getAllActiveApps } from '../data/catalog';
import type { GradePageData, PageTheme } from '../types/catalog';

function getThemeBadgeClass(theme: PageTheme): string {
  if (theme === 'exam') return 'badge-exam';
  if (theme === 'english') return 'badge-english';
  return 'badge-math';
}

function pageMatchesQuery(page: GradePageData, q: string): boolean {
  if (
    page.title.toLowerCase().includes(q) ||
    page.badge.toLowerCase().includes(q) ||
    page.shortDesc.toLowerCase().includes(q)
  ) {
    return true;
  }
  for (const group of page.groups) {
    if (group.heading?.toLowerCase().includes(q)) return true;
    for (const topic of group.topics) {
      if (topic.title.toLowerCase().includes(q)) return true;
      if (topic.subtopics.some((s) => s.toLowerCase().includes(q))) return true;
    }
  }
  return false;
}

export function HomePage() {
  const [query, setQuery] = useState('');
  const activeApps = useMemo(() => getAllActiveApps(), []);

  useEffect(() => {
    document.title = 'אפליקציות לימודיות אינטראקטיביות';
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredApps = useMemo(() => {
    if (!normalizedQuery) return activeApps;
    return activeApps.filter(
      (app) =>
        app.title.toLowerCase().includes(normalizedQuery) ||
        app.desc.toLowerCase().includes(normalizedQuery) ||
        app.subjectLabel.toLowerCase().includes(normalizedQuery)
    );
  }, [activeApps, normalizedQuery]);

  const filteredSections = useMemo(() => {
    return CATALOG_SECTIONS.map((section) => {
      const pages = section.pageIds
        .map((id) => GRADE_PAGES[id])
        .filter((page): page is GradePageData => Boolean(page))
        .filter((page) => !normalizedQuery || pageMatchesQuery(page, normalizedQuery));
      return { ...section, pages };
    }).filter((section) => section.pages.length > 0);
  }, [normalizedQuery]);

  const totalPages = Object.keys(GRADE_PAGES).length;

  return (
    <Layout>
      <section className="hero-panel">
        <div className="hero-top">
          <div>
            <h1 className="hero-title">אפליקציות לימודיות אינטראקטיביות</h1>
            <p className="hero-subtitle">
              בחרו כיתה, שאלון בגרות או חפשו נושא לימוד כדי לפתוח כלי תרגול אינטראקטיביים.
            </p>
          </div>

          <div className="hero-stats">
            <span className="stat-pill accent">{activeApps.length} אפליקציות פעילות</span>
            <span className="stat-pill">{totalPages} כיתות ושאלונים</span>
          </div>
        </div>

        <div className="search-wrap">
          <Search size={18} className="search-icon" aria-hidden="true" />
          <input
            id="catalog-search"
            type="search"
            className="search-input"
            placeholder="חיפוש לפי כיתה, שאלון, נושא או אפליקציה (למשל: שברים, 372, דמיון)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="חיפוש בקטלוג"
          />
          {query && (
            <button
              type="button"
              className="search-clear"
              onClick={() => setQuery('')}
              aria-label="נקה חיפוש"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </section>

      {filteredApps.length > 0 && (
        <section className="catalog-section" aria-labelledby="active-apps-heading">
          <div className="section-header">
            <h2 className="section-title" id="active-apps-heading">
              זמין כעת לתרגול
            </h2>
            <span className="section-count">{filteredApps.length}</span>
          </div>
          <div className="featured-grid">
            {filteredApps.map((app) => (
              <Link
                key={app.id}
                to={`/app/${app.id}`}
                className="featured-app-card"
                id={`featured-app-${app.id}`}
              >
                <span className={`badge ${getThemeBadgeClass(app.theme)}`}>{app.subjectLabel}</span>
                <div className="featured-app-title">{app.title}</div>
                <p className="featured-app-desc">{app.desc}</p>
                <span className="featured-app-cta">
                  פתיחת האפליקציה
                  <ArrowLeft size={15} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {filteredSections.length > 0 ? (
        filteredSections.map((section) => (
          <section
            key={section.id}
            className="catalog-section"
            aria-labelledby={`section-${section.id}`}
          >
            <div className="section-header">
              <h2 className="section-title" id={`section-${section.id}`}>
                {section.title}
              </h2>
              <span className="section-count">{section.pages.length}</span>
            </div>
            <div className="cards-grid">
              {section.pages.map((page) => (
                <GradeCard key={page.id} page={page} />
              ))}
            </div>
          </section>
        ))
      ) : (
        <div className="empty-state">
          לא נמצאו כיתות או נושאים התואמים לחיפוש &ldquo;{query}&rdquo;.
        </div>
      )}
    </Layout>
  );
}
