import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, X } from 'lucide-react';
import { Layout } from '../components/Layout';
import { GradeCard } from '../components/GradeCard';
import { AppPreviewPlate } from '../components/AppPreviewPlate';
import { CATALOG_SECTIONS, GRADE_PAGES, getAllActiveApps } from '../data/catalog';
import type { GradePageData } from '../types/catalog';

type SectionFilter = 'all' | 'math-grades' | 'math-exams' | 'english-grades';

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

const SECTION_TABS: { id: SectionFilter; label: string }[] = [
  { id: 'all', label: 'הכול' },
  { id: 'math-grades', label: 'מתמטיקה · כיתות' },
  { id: 'math-exams', label: 'שאלוני בגרות' },
  { id: 'english-grades', label: 'אנגלית' },
];

export function HomePage() {
  const [query, setQuery] = useState('');
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>('all');
  const activeApps = useMemo(() => getAllActiveApps(), []);

  useEffect(() => {
    document.title = 'VisionLearn — מעבדות לימוד אינטראקטיביות';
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
    return CATALOG_SECTIONS.filter(
      (section) => sectionFilter === 'all' || section.id === sectionFilter
    )
      .map((section) => {
        const pages = section.pageIds
          .map((id) => GRADE_PAGES[id])
          .filter((page): page is GradePageData => Boolean(page))
          .filter((page) => !normalizedQuery || pageMatchesQuery(page, normalizedQuery));
        return { ...section, pages };
      })
      .filter((section) => section.pages.length > 0);
  }, [normalizedQuery, sectionFilter]);

  return (
    <Layout>
      {/* Editorial Opening — sits directly on the warm studio ground */}
      <section className="hero-editorial">
        <div className="hero-copy">
          <h1 className="hero-heading">ללמוד דרך העיניים, שלב אחר שלב.</h1>
          <p className="hero-lead">
            מעבדות תרגול אינטראקטיביות במתמטיקה ובאנגלית — מסודרות לפי כיתות, שאלוני בגרות
            ונושאי הלימוד, לשיעור הפרטי ולתרגול עצמי בבית.
          </p>

          <div className="hero-actions">
            <a href="#active-labs" className="btn-ink">
              למעבדות הפעילות
              <ArrowLeft size={16} aria-hidden="true" />
            </a>
            <a href="#curriculum-index" className="btn-quiet">
              דפדוף לפי כיתות ושאלונים
            </a>
          </div>
        </div>

        {/* Focal visual composition: quiet geometric studio plate */}
        <div className="hero-stage" aria-hidden="true">
          <div className="hero-plate-main">
            <AppPreviewPlate appId="spatial-vision-372" theme="exam" />
            <div className="hero-plate-caption">
              <span>ראייה מרחבית · שאלון 372</span>
              <span>תלת-ממד והיטלים</span>
            </div>
          </div>
          <div className="hero-plate-pair">
            <div className="hero-mini-tile">
              <AppPreviewPlate appId="triangle-similarity" theme="math" compact />
            </div>
            <div className="hero-mini-tile">
              <AppPreviewPlate appId="vertical-multiplication" theme="math" compact />
            </div>
          </div>
        </div>
      </section>

      {/* Live Labs Showcase with real visual previews */}
      {filteredApps.length > 0 && (
        <section
          className="content-band"
          id="active-labs"
          aria-labelledby="active-apps-heading"
        >
          <div className="band-header">
            <div>
              <h2 className="band-title" id="active-apps-heading">
                מעבדות זמינות לתרגול עכשיו
              </h2>
              <p className="band-sub">
                פתחו ישירות בדפדפן, במחשב או בנייד — ללא התקנה וללא הרשמה.
              </p>
            </div>
            <span className="band-meta">{filteredApps.length} מעבדות פעילות</span>
          </div>

          <div className="labs-showcase-grid">
            {filteredApps.map((app) => (
              <Link
                key={app.id}
                to={`/app/${app.id}`}
                className="lab-card"
                id={`featured-app-${app.id}`}
              >
                <AppPreviewPlate appId={app.id} theme={app.theme} />
                <div className="lab-card-body">
                  <span className="lab-card-kicker" data-theme={app.theme}>
                    {app.subjectLabel}
                  </span>
                  <h3 className="lab-card-title">{app.title}</h3>
                  <p className="lab-card-desc">{app.desc}</p>
                  <span className="lab-card-cta">
                    פתיחת המעבדה
                    <ArrowLeft size={15} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Curriculum Directory: Search + Subject Tabs + Clean Editorial Rows */}
      <section
        className="content-band"
        id="curriculum-index"
        aria-labelledby="curriculum-heading"
      >
        <div className="band-header">
          <div>
            <h2 className="band-title" id="curriculum-heading">
              מפת הכיתות והשאלונים
            </h2>
            <p className="band-sub">
              בחרו כיתה או שאלון בגרות כדי לצפות בחלוקה לנושאי הלימוד ובמעבדות התרגול.
            </p>
          </div>
        </div>

        <div className="directory-controls">
          <div className="filter-tabs" role="tablist" aria-label="סינון לפי מקצוע">
            {SECTION_TABS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={sectionFilter === tab.id}
                className={`filter-tab ${sectionFilter === tab.id ? 'active' : ''}`}
                onClick={() => setSectionFilter(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="search-wrap">
            <Search size={17} className="search-icon" aria-hidden="true" />
            <input
              id="catalog-search"
              type="search"
              className="search-input"
              placeholder="חיפוש כיתה, שאלון או נושא..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="חיפוש נושא, כיתה או שאלון"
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
        </div>

        {filteredSections.length > 0 ? (
          <div className="directory-groups">
            {filteredSections.map((section) => (
              <div
                key={section.id}
                className="directory-group"
                aria-labelledby={`section-${section.id}`}
              >
                <div className="group-label-row">
                  <h3 className="group-label" id={`section-${section.id}`}>
                    {section.title}
                  </h3>
                  <span className="group-count">{section.pages.length}</span>
                </div>
                <div className="grades-grid">
                  {section.pages.map((page) => (
                    <GradeCard key={page.id} page={page} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <p>לא נמצאו כיתות או נושאים התואמים לחיפוש &ldquo;{query}&rdquo;.</p>
            <button
              type="button"
              className="btn-quiet"
              onClick={() => {
                setQuery('');
                setSectionFilter('all');
              }}
            >
              הצג את כל הכיתות
            </button>
          </div>
        )}
      </section>
    </Layout>
  );
}
