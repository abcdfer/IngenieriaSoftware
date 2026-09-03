export type CategoryGroup = 'all' | 'cloud-devops' | 'ai-ml' | 'web-frontend' | 'engineering-standards';

export interface CodeSnippet {
  language: string;
  title: string;
  code: string;
}

export interface Quote {
  text: string;
  author: string;
}

export interface Milestone {
  id: string;
  year: number;
  era: '2010-2012' | '2013-2016' | '2017-2020';
  categoryTag: string;
  categoryGroup: CategoryGroup;
  title: string;
  subtitle: string;
  description: string;
  extendedDescription: string;
  quote?: Quote;
  keyTakeaways: string[];
  codeSnippet?: CodeSnippet;
  imageUrl: string;
  impactScore: number;
  // Extended technical report fields
  technicalDeepDive?: string;
  industryImpact?: string;
  beforeAfter?: { before: string; after: string };
  relatedTech?: string[];
  metrics?: { label: string; value: string }[];
  realWorldCases?: string[];
  legacy?: string;
}

export interface Presenter {
  name: string;
  role: string;
  initials: string;
}

export type ViewMode = 'timeline' | 'slides';
