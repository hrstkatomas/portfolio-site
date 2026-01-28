/**
 * Blog post data structures and types
 */

export interface BlogPost {
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
  author?: string;
  tags?: string[];
}

export interface BlogPostMetadata {
  title: string;
  date: string;
  excerpt: string;
  author?: string;
  tags?: string[];
}
