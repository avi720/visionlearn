import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { GradePageData } from '../types/catalog';
import { getPageStats } from '../data/catalog';
import { BidiText } from './BidiText';

interface GradeCardProps {
  page: GradePageData;
}

function getGradeGlyph(pageId: string): string {
  const map: Record<string, string> = {
    'grade-5': "ה׳",
    'grade-6': "ו׳",
    'grade-7': "ז׳",
    'grade-8': "ח׳",
    'grade-9': "ט׳",
    'grade-10': "י׳",
    'exam-371': '371',
    'exam-372': '372',
    'exam-471': '471',
    'exam-472': '472',
    'exam-571': '571',
    'exam-572': '572',
    'english-3': "ג׳",
    'english-4': "ד׳",
    'english-5': "ה׳",
  };
  return map[pageId] ?? pageId;
}

export function GradeCard({ page }: GradeCardProps) {
  const { topicsCount, appsCount } = getPageStats(page);
  const glyph = getGradeGlyph(page.id);
  const isExamGlyph = page.theme === 'exam';

  return (
    <Link
      to={`/grade/${page.id}`}
      className={`grade-row ${appsCount > 0 ? 'has-apps' : ''}`}
      data-theme={page.theme}
      id={`grade-card-${page.id}`}
    >
      <div className={`grade-glyph ${isExamGlyph ? 'is-num' : ''}`} aria-hidden="true">
        {glyph}
      </div>

      <div className="grade-row-body">
        <div className="grade-row-head">
          <h3 className="grade-row-title">{page.title}</h3>
          <span className="grade-row-meta">
            <BidiText text={page.badge} />
          </span>
        </div>
        <p className="grade-row-desc">
          <BidiText text={page.shortDesc} />
        </p>
        <div className="grade-row-foot">
          <span className="grade-row-topics">
            {topicsCount === 1 ? 'נושא אחד' : `${topicsCount} נושאים`}
          </span>
          {appsCount > 0 && (
            <span className="grade-row-live">
              <span className="live-dot" aria-hidden="true" />
              {appsCount === 1 ? 'מעבדה אחת מוכנה' : `${appsCount} מעבדות מוכנות`}
            </span>
          )}
        </div>
      </div>

      <span className="grade-row-arrow" aria-hidden="true">
        <ArrowLeft size={18} />
      </span>
    </Link>
  );
}
