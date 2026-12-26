export type Article = {
  id: string;
  title: string;
  category: 'World' | 'Business' | 'Technology' | 'Sports' | 'Politics' | 'National' | 'Opinion' | 'Film' | 'Lifestyle' | 'Health' | 'State' | 'Bureaucracy' | 'Original';
  content: string;
  imageId: string;
  author: string;
  date: string;
  breaking?: boolean;
  summary?: string;
  imageCaption?: string;
  imageCredit?: string;
};
