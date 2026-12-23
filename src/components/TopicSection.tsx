import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { TopicData } from '../types/catalog';
import { APPS_REGISTRY } from '../data/catalog';
import { AppPreviewPlate } from './AppPreviewPlate';
import { BidiText } from './BidiText';

interface TopicSectionProps {
  topic: TopicData;
  pageId: string;
}

export function TopicSection({ topic, pageId }: TopicSectionProps) {
  const apps = topic.appIds.map((id) => APPS_REGISTRY[id]).filter(Boolean);

  return (
    <article className={`topic-row ${apps.length > 0 ? 'has-apps' : ''}`} id={`topic-${topic.id}`}>
      <div className="topic-info">
        <div className="topic-title-line">
          <h3 className="topic-title">
            <BidiText text={topic.title} />
          </h3>
          {apps.length > 0 && (
            <span className="topic-live-note">
              <span className="live-dot" aria-hidden="true" />
              {apps.length === 1 ? 'מעבדה פעילה' : `${apps.length} מעבדות פעילות`}
            </span>
          )}
        </div>

        {topic.subtopics.length > 0 && (
          <ul className="subtopic-bullets">
            {topic.subtopics.map((subtopic) => (
              <li key={subtopic}>
                <BidiText text={subtopic} />
              </li>
            ))}
          </ul>
        )}
      </div>

      {apps.length > 0 ? (
        <div className="topic-apps-grid">
          {apps.map((app) => (
            <Link
              key={app.id}
              to={`/app/${app.id}`}
              state={{ fromGradeId: pageId }}
              className="lab-card"
              id={`launch-app-${app.id}`}
            >
              <AppPreviewPlate appId={app.id} theme={app.theme} previewKind={app.previewKind} compact />
              <div className="lab-card-body">
                <div className="lab-card-title">{app.title}</div>
                <p className="lab-card-desc">{app.desc}</p>
                <span className="lab-card-cta">
                  פתיחת המעבדה
                  <ArrowLeft size={15} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <p className="topic-quiet-note">מעבדה אינטראקטיבית לנושא זה בתכנון.</p>
      )}
    </article>
  );
}
