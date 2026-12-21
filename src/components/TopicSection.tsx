import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { TopicData } from '../types/catalog';
import { APPS_REGISTRY } from '../data/catalog';

interface TopicSectionProps {
  topic: TopicData;
  pageId: string;
}

export function TopicSection({ topic, pageId }: TopicSectionProps) {
  const apps = topic.appIds.map((id) => APPS_REGISTRY[id]).filter(Boolean);

  return (
    <article className="topic-card" id={`topic-${topic.id}`}>
      <div className="topic-header">
        <h3 className="topic-title">{topic.title}</h3>
        {apps.length > 0 && (
          <span className="badge badge-active">
            {apps.length === 1 ? 'אפליקציה אחת פעילה' : `${apps.length} אפליקציות פעילות`}
          </span>
        )}
      </div>

      {topic.subtopics.length > 0 && (
        <ul className="subtopics-list">
          {topic.subtopics.map((subtopic) => (
            <li key={subtopic}>{subtopic}</li>
          ))}
        </ul>
      )}

      {apps.length > 0 ? (
        <div className="apps-grid">
          {apps.map((app) => (
            <Link
              key={app.id}
              to={`/app/${app.id}`}
              state={{ fromGradeId: pageId }}
              className="app-launch-card"
              id={`launch-app-${app.id}`}
            >
              <div className="app-launch-title">{app.title}</div>
              <p className="app-launch-desc">{app.desc}</p>
              <span className="app-launch-cta">
                פתיחת האפליקציה
                <ArrowLeft size={15} />
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-apps">אפליקציות אינטראקטיביות בנושא זה יתווספו בקרוב.</div>
      )}
    </article>
  );
}
