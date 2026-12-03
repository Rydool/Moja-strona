export type NewsPost = {
  id: number;
  slug: string;
  title: string;
  date: string;
  content: string;
  images?: string[];
  video?: string; // ← poprawnie: JEDEN link
};

export const posts: NewsPost[] = [];
