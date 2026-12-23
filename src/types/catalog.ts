import type { ComponentType } from 'react';

export type PageTheme = 'math' | 'exam' | 'english';

export type PreviewKind =
  | 'vertical-mult'
  | 'long-division'
  | 'number-tree'
  | 'fractions'
  | 'fraction-ops'
  | 'decimals'
  | 'percentages-ratio'
  | 'data-stats'
  | 'probability-tree'
  | 'normal-curve'
  | 'regression-scatter'
  | 'angles-polygons'
  | 'heights-area'
  | 'circle-geometry'
  | 'trig-unit'
  | 'triangle-similarity'
  | 'solids-3d'
  | 'spatial-cubes-3d'
  | 'vectors-3d'
  | 'planes-3d'
  | 'number-line'
  | 'equations-balance'
  | 'linear-graph'
  | 'linear-systems'
  | 'parabola-graph'
  | 'linear-prog'
  | 'conics-locus'
  | 'complex-gauss'
  | 'calculus-tangent'
  | 'calculus-asymptote'
  | 'calculus-area'
  | 'calculus-exp-ln'
  | 'calculus-trig'
  | 'optimization-box'
  | 'sequences-domino';

export interface HtmlAppEntry {
  id: string;
  kind: 'html';
  title: string;
  desc: string;
  /** Path under /public, e.g. "/vertical_multiplication.html" */
  url: string;
  subjectLabel: string;
  theme: PageTheme;
  previewKind?: PreviewKind;
}

export interface ReactAppEntry {
  id: string;
  kind: 'react';
  title: string;
  desc: string;
  component: ComponentType;
  subjectLabel: string;
  theme: PageTheme;
  previewKind?: PreviewKind;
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
