import type { ComponentType } from 'react';

export type PageTheme = 'math' | 'exam' | 'english';

export interface HtmlAppEntry {
  id: string;
  kind: 'html';
  title: string;
  desc: string;
  /** Path under /public, e.g. "/vertical_multiplication.html" */
  url: string;
  subjectLabel: string;
  theme: PageTheme;
}

export interface ReactAppEntry {
  id: string;
  kind: 'react';
  title: string;
  desc: string;
  component: ComponentType;
  subjectLabel: string;
  theme: PageTheme;
}

export type AppEntry = HtmlAppEntry | ReactAppEntry;

export interface TopicData {
  id: string;
  title: string;
  subtopics: string[];
  /** References to app IDs in APPS_REGISTRY */
  appIds: string[];
}

export interface TopicGroup {
  heading?: string;
  subtitle?: string;
  topics: TopicData[];
}

export interface GradePageData {
  id: string;
  theme: PageTheme;
  badge: string;
  title: string;
  shortDesc: string;
  intro: string;
  notice?: string;
  groups: TopicGroup[];
}

export interface CatalogSection {
  id: string;
  title: string;
  pageIds: string[];
}
