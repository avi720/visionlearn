import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { GradePageData, PageTheme } from '../types/catalog';
import { getPageStats } from '../data/catalog';

interface GradeCardProps {
  page: GradePageData;
}

function getThemeBadgeClass(theme: PageTheme): string {
  if (theme === 'exam') return 'badge-exam';
  if (theme === 'english') return 'badge-english';
  return 'badge-math';
}

function formatAppsLabel(count: number): string {
  if (count === 0) return 'בקרוב';
  if (count === 1) return 'אפליקציה אחת פעילה';
  return `${count} אפליקציות פעילות`;
}

function formatTopicsLabel(count: number): string {
  return count === 1 ? 'נושא אחד' : `${count} נושאים`;
}

export function GradeCard({ page }: GradeCardProps) {
  const { topicsCount, appsCount } = getPageStats(page);

  return (
    <Link
      to={`/grade/${page.id}`}
      className="grade-card"
      data-theme={page.theme}
      id={`grade-card-${page.id}`}
    >
      <div className="card-top">
        <span className={`badge ${getThemeBadgeClass(page.theme)}`}>{page.badge}</span>
        <span className={`badge ${appsCount > 0 ? 'badge-active' : 'badge-muted'}`}>
          {formatAppsLabel(appsCount)}
        </span>
      </div>

      <h3 className="card-title">{page.title}</h3>
      <p className="card-desc">{page.shortDesc}</p>

      <div className="card-footer">
        <span className="card-stats">{formatTopicsLabel(topicsCount)}</span>
        <span className="card-cta">
          לנושאים
          <ArrowLeft size={15} />
        </span>
      </div>
    </Link>
  );
}
