import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Compass, GraduationCap, Search, X } from 'lucide-react';
import { Layout } from '../components/Layout';
import { GradeCard } from '../components/GradeCard';
import { AppPreviewPlate } from '../components/AppPreviewPlate';
import { CATALOG_SECTIONS, GRADE_PAGES, getAllActiveApps } from '../data/catalog';
import type { GradePageData, PageTheme } from '../types/catalog';

type BrowseMode = 'topics' | 'grades';
type SubjectFilter = 'all' | 'math' | 'exam' | 'english';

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

const SUBJECT_FILTERS: { id: SubjectFilter; label: string }[] = [
  { id: 'all', label: 'הכול' },
  { id: 'math', label: 'מתמטיקה · כיתות' },
  { id: 'exam', label: 'שאלוני בגרות' },
  { id: 'english', label: 'אנגלית' },
];

const SECTION_THEME_MAP: Record<string, PageTheme> = {
  'math-grades': 'math',
  'math-exams': 'exam',
  'english-grades': 'english',
};

const LEVEL_PILL_LABELS: Record<string, string> = {
  'grade-5': 'כיתה ה׳',
  'grade-6': 'כיתה ו׳',
  'grade-7': 'כיתה ז׳',
  'grade-8': 'כיתה ח׳',
  'grade-9': 'כיתה ט׳',
  'grade-10': 'כיתה י׳',
  'exam-371': '371',
  'exam-372': '372',
  'exam-471': '471',
  'exam-472': '472',
  'exam-571': '571',
  'exam-572': '572',
  'english-3': 'אנגלית ג׳',
  'english-4': 'אנגלית ד׳',
  'english-5': 'אנגלית ה׳',
};

export function HomePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const mode: BrowseMode = searchParams.get('view') === 'grades' ? 'grades' : 'topics';

  const [query, setQuery] = useState('');
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');
  const [levelFilter, setLevelFilter] = useState<string>('all');
  const activeApps = useMemo(() => getAllActiveApps(), []);

  useEffect(() => {
    document.title = 'VisionLearn — מה מתרגלים היום?';
  }, []);

  const { appToPages, availableLevels } = useMemo(() => {
    const map = new Map<string, Set<string>>();
    const levels: { id: string; label: string; count: number; theme: PageTheme }[] = [];

    for (const section of CATALOG_SECTIONS) {
      for (const pageId of section.pageIds) {
        const page = GRADE_PAGES[pageId];
        if (!page) continue;
        const appSet = new Set<string>();
        for (const group of page.groups) {
          for (const topic of group.topics) {
            for (const appId of topic.appIds) {
              appSet.add(appId);
              if (!map.has(appId)) map.set(appId, new Set());
              map.get(appId)!.add(pageId);
            }
          }
        }
        if (appSet.size > 0) {
          levels.push({
            id: pageId,
            label: LEVEL_PILL_LABELS[pageId] ?? page.title,
            count: appSet.size,
            theme: page.theme,
          });
        }
      }
    }
    return { appToPages: map, availableLevels: levels };
  }, []);

  const visibleLevels = useMemo(() => {
    if (subjectFilter === 'all') return availableLevels;
    return availableLevels.filter((lv) => lv.theme === subjectFilter);
  }, [availableLevels, subjectFilter]);

  const handleModeChange = (nextMode: BrowseMode) => {
    setSearchParams(nextMode === 'grades' ? { view: 'grades' } : {}, { replace: true });
    setSubjectFilter('all');
    setLevelFilter('all');
  };

  const handleSubjectChange = (nextSubject: SubjectFilter) => {
    setSubjectFilter(nextSubject);
    setLevelFilter('all');
  };

  const normalizedQuery = query.trim().toLowerCase();

  const filteredApps = useMemo(() => {
    return activeApps.filter((app) => {
      if (subjectFilter !== 'all' && app.theme !== subjectFilter) return false;
      if (levelFilter !== 'all') {
        const pages = appToPages.get(app.id);
        if (!pages || !pages.has(levelFilter)) return false;
      }
      if (!normalizedQuery) return true;
      return (
        app.title.toLowerCase().includes(normalizedQuery) ||
        app.desc.toLowerCase().includes(normalizedQuery) ||
        app.subjectLabel.toLowerCase().includes(normalizedQuery)
      );
    });
  }, [activeApps, subjectFilter, levelFilter, appToPages, normalizedQuery]);

  const filteredSections = useMemo(() => {
    return CATALOG_SECTIONS.filter(
      (section) => subjectFilter === 'all' || SECTION_THEME_MAP[section.id] === subjectFilter
    )
      .map((section) => {
        const pages = section.pageIds
          .map((id) => GRADE_PAGES[id])
          .filter((page): page is GradePageData => Boolean(page))
          .filter((page) => !normalizedQuery || pageMatchesQuery(page, normalizedQuery));
        return { ...section, pages };
      })
      .filter((section) => section.pages.length > 0);
  }, [normalizedQuery, subjectFilter]);

  return (
    <Layout>
      {/* Focused mode53-inspired opening: immediate choice of how to practice */}
      <section className="start-hero">
        <div className="start-hero-copy">
          <h1 className="start-heading">מה מתרגלים היום?</h1>
          <p className="start-lead">
            בחרו מעבדה אינטראקטיבית לפי הנושא שרוצים לתרגל עכשיו, או היכנסו לפי הכיתה והשאלון שלכם.
          </p>
        </div>

        {/* Simple 2-way mode switcher */}
        <div className="mode-switch-bar" role="tablist" aria-label="אופן בחירת התרגול">
          <button
            type="button"
            role="tab"
            id="mode-btn-topics"
            aria-selected={mode === 'topics'}
            className={`mode-switch-btn ${mode === 'topics' ? 'active' : ''}`}
            onClick={() => handleModeChange('topics')}
          >
            <Compass size={18} aria-hidden="true" />
            <span>תרגול לפי נושא</span>
            <span className="mode-count">{activeApps.length}</span>
          </button>

          <button
            type="button"
            role="tab"
            id="mode-btn-grades"
            aria-selected={mode === 'grades'}
            className={`mode-switch-btn ${mode === 'grades' ? 'active' : ''}`}
            onClick={() => handleModeChange('grades')}
          >
            <GraduationCap size={18} aria-hidden="true" />
            <span>בחירה לפי כיתה / שאלון</span>
            <span className="mode-count">{Object.keys(GRADE_PAGES).length}</span>
          </button>
        </div>
      </section>

      {/* Shared clean filter + search bar */}
      <div className="directory-controls">
        <div className="filter-tabs" role="tablist" aria-label="סינון לפי מקצוע">
          {SUBJECT_FILTERS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={subjectFilter === tab.id}
              className={`filter-tab ${subjectFilter === tab.id ? 'active' : ''}`}
              onClick={() => handleSubjectChange(tab.id)}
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
            placeholder={
              mode === 'topics'
                ? 'חיפוש מעבדה או נושא...'
                : 'חיפוש כיתה, שאלון או נושא...'
            }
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
      </div>

      {/* Secondary grade/exam level filter pills in topics mode */}
      {mode === 'topics' && visibleLevels.length > 1 && (
        <div className="level-filter-strip" role="group" aria-label="סינון לפי כיתה או שאלון">
          <button
            type="button"
            className={`level-pill ${levelFilter === 'all' ? 'active' : ''}`}
            onClick={() => setLevelFilter('all')}
            aria-pressed={levelFilter === 'all'}
          >
            כל הרמות
          </button>
          {visibleLevels.map((lv) => (
            <button
              key={lv.id}
              type="button"
              id={`level-pill-${lv.id}`}
              className={`level-pill ${levelFilter === lv.id ? 'active' : ''}`}
              data-theme={lv.theme}
              onClick={() => setLevelFilter(lv.id)}
              aria-pressed={levelFilter === lv.id}
            >
              <span>{lv.label}</span>
              <span className="level-pill-count">{lv.count}</span>
            </button>
          ))}
        </div>
      )}

      {/* MODE 1: Practice by Topic (Active Interactive Labs) */}
      {mode === 'topics' ? (
        <section className="content-band" aria-labelledby="active-apps-heading">
          <div className="band-header">
            <div>
              <h2 className="band-title" id="active-apps-heading">
                מעבדות זמינות לתרגול עכשיו
              </h2>
              <p className="band-sub">
                פתחו ישירות בדפדפן, במחשב או בנייד — ללא התקנה וללא הרשמה.
                {filteredApps.length !== activeApps.length && (
                  <> · מוצגות {filteredApps.length} מתוך {activeApps.length} מעבדות</>
                )}
              </p>
            </div>
            <button
              type="button"
              className="inline-switch-link"
              onClick={() => handleModeChange('grades')}
            >
              מעבר לכל הכיתות והנושאים
              <ArrowLeft size={15} aria-hidden="true" />
            </button>
          </div>

          {filteredApps.length > 0 ? (
            <div className="labs-showcase-grid">
              {filteredApps.map((app) => (
                <Link
                  key={app.id}
                  to={`/app/${app.id}`}
                  className="lab-card"
                  id={`featured-app-${app.id}`}
                >
                  <AppPreviewPlate appId={app.id} theme={app.theme} previewKind={app.previewKind} />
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
          ) : (
            <div className="empty-state">
              <p>
                {normalizedQuery
                  ? `לא נמצאו מעבדות פעילות התואמות לחיפוש "${query}".`
                  : 'מעבדות בקטגוריה זו יתווספו בקרוב.'}
              </p>
              <div className="empty-actions">
                <button
                  type="button"
                  className="btn-quiet"
                  onClick={() => {
                    setQuery('');
                    setSubjectFilter('all');
                    setLevelFilter('all');
                  }}
                >
                  הצג את כל המעבדות
                </button>
                <button
                  type="button"
                  className="btn-ink"
                  onClick={() => handleModeChange('grades')}
                >
                  צפה במפת הנושאים לפי כיתה
                </button>
              </div>
            </div>
          )}
        </section>
      ) : (
        /* MODE 2: Browse by Grade / Bagrut Exam */
        <section className="content-band" aria-labelledby="curriculum-heading">
          <div className="band-header">
            <div>
              <h2 className="band-title" id="curriculum-heading">
                בחירת כיתה או שאלון בגרות
              </h2>
              <p className="band-sub">
                בכל כיתה מופיעה מפת הנושאים המלאה והמעבדות המשויכות לכל נושא.
              </p>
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
                  setSubjectFilter('all');
                }}
              >
                הצג את כל הכיתות
              </button>
            </div>
          )}
        </section>
      )}
    </Layout>
  );
}
