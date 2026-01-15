
export interface Article {
  id: string;
  title: string;
  slug: string;
  content: string;
  summary: string;
  featuredImage: string;
  category: string;
  tags: string[];
  author: string;
  seoTitle: string;
  seoDescription: string;
  isPublished: boolean;
  viewCount: number;
  publishedAt: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
}

export interface Match {
  id: string;
  teamHome: string;
  teamAway: string;
  scoreHome: number;
  scoreAway: number;
  time: string;
  status: 'LIVE' | 'FINISHED' | 'UPCOMING';
}

export interface SiteSettings {
  breakingNews: string[];
  footerDescription: string;
  contactEmail: string;
}

export type ViewType = 'public' | 'dashboard';
