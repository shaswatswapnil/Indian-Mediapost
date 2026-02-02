export type Article = {
  id: string;
  title: string;
  category: 'World' | 'Business' | 'Technology' | 'Sports' | 'Politics';
  content: string;
  imageId: string;
  author: string;
  date: string;
};
