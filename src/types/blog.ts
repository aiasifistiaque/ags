export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  coverImage: string;
  publishedAt: string;
  category: string;
  author: string;
  readingTime: number;
  content: string;
  tags: string[];
}
