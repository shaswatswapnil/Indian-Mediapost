import Image from 'next/image';
import type { Article } from '@/lib/types';
import { getImageData } from '@/lib/utils';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { ArticleSummary } from './article-summary';

export function ArticleCard({ article }: { article: Article }) {
  const { url, hint } = getImageData(article.imageId);

  return (
    <Card className="flex flex-col overflow-hidden shadow-md transition-shadow hover:shadow-lg">
      <div className="relative h-48 w-full">
        <Image
          src={url}
          alt={article.title}
          fill
          className="object-cover"
          data-ai-hint={hint}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <CardHeader>
        <CardTitle className="font-headline text-xl leading-snug">{article.title}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="mb-4 text-xs text-muted-foreground">
          By {article.author} &middot; {new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
        </p>
        <p className="line-clamp-3 text-sm text-foreground/80">{article.content}</p>
      </CardContent>
      <CardFooter>
        <ArticleSummary articleContent={article.content} />
      </CardFooter>
    </Card>
  );
}
