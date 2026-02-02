import Image from 'next/image';
import type { Article } from '@/lib/types';
import { getImageData } from '@/lib/utils';
import { ArticleSummary } from './article-summary';
import { Badge } from './ui/badge';
import { Card } from './ui/card';

export function FeaturedArticle({ article }: { article: Article }) {
  const { url, hint } = getImageData(article.imageId);

  return (
    <Card className="overflow-hidden shadow-lg transition-shadow hover:shadow-xl">
        <div className="lg:grid lg:grid-cols-5 lg:gap-8">
            <div className="relative h-64 w-full lg:col-span-2 lg:h-auto">
                <Image
                src={url}
                alt={article.title}
                fill
                className="object-cover"
                data-ai-hint={hint}
                priority
                />
            </div>
            <div className="p-6 lg:col-span-3">
                <Badge variant="outline" className="mb-2 border-accent text-accent">{article.category}</Badge>
                <h1 className="mb-4 font-headline text-3xl font-bold leading-tight text-foreground md:text-4xl">
                {article.title}
                </h1>
                <p className="mb-4 text-sm text-muted-foreground md:text-base">
                By {article.author} on {new Date(article.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
                <p className="mb-6 line-clamp-4 text-base text-foreground/80">{article.content}</p>
                <ArticleSummary articleContent={article.content} />
            </div>
        </div>
    </Card>
  );
}
