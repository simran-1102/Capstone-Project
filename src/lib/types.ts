export type Article = {
  id: string;
  topicId: string;
  title: string;
  content: string;
  summary: string;
  imageUrl: string;
  imageHint: string;
  source: {
    name: string;
    logoUrl: string;
  };
  bias: 'left' | 'center' | 'right';
  credibilityScore: number;
  category: string;
  publishedAt: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  readingHistory: string[];
};
