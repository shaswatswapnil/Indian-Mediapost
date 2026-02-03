export type Article = {
  id: string;
  title: string;
  category: 'World' | 'Business' | 'Technology' | 'Sports' | 'Politics' | 'National' | 'Opinion' | 'Film' | 'Lifestyle' | 'Health';
  content: string;
  imageId: string;
  author: string;
  date: string;
};
