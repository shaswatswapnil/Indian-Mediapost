import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/types';
import { getImageData } from '@/lib/utils';
import { Separator } from './ui/separator';

type ArticleCardProps = {
  article: Article;
  variant?: 'default' | 'horizontal' | 'small';
  showImage?: boolean;
};

export function ArticleCard({ article, variant = 'default', showImage = true }: ArticleCardProps) {
  const { url, hint } = getImageData(article.imageId);

  if (variant === 'horizontal') {
    return (
      <div className="grid grid-cols-3 gap-4 border-b pb-4">
        <div className="col-span-2">
          <p className="text-sm font-semibold">{article.author}</p>
          <h3 className="font-headline text-lg font-bold hover:underline">
            <Link href={`/article/${article.id}`}>{article.title}</Link>
          </h3>
        </div>
        {showImage && (
          <div className="relative h-24 w-full">
            <Image src={url} alt={article.title} fill className="object-cover" data-ai-hint={hint} sizes="33vw" />
          </div>
        )}
      </div>
    );
  }
  
  if (variant === 'small') {
     return (
        <div className="border-b pb-3">
           <h3 className="font-headline text-md font-bold hover:underline leading-tight">
              <Link href={`/article/${article.id}`}>{article.title}</Link>
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{article.content}</p>
        </div>
     );
  }

  return (
    <div>
      {showImage && (
        <div className="relative mb-2 h-48 w-full">
          <Image src={url} alt={article.title} fill className="object-cover" data-ai-hint={hint} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"/>
        </div>
      )}
      <h3 className="font-headline text-xl font-bold hover:underline leading-tight">
        <Link href={`/article/${article.id}`}>{article.title}</Link>
      </h3>
      <p className="mt-2 text-sm text-muted-foreground line-clamp-3">{article.content}</p>
      <p className="mt-2 text-xs text-muted-foreground">{new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}</p>
    </div>
  );
}
