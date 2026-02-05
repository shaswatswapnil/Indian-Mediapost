import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/types';
import { getImageData } from '@/lib/utils';
import { Separator } from './ui/separator';

type ArticleCardProps = {
  article: Article;
  variant?: 'default' | 'horizontal' | 'small' | 'minimal';
  showImage?: boolean;
};

export function ArticleCard({ article, variant = 'default', showImage = true }: ArticleCardProps) {
  const { url, hint } = getImageData(article.imageId);

  if (variant === 'horizontal') {
    return (
      <div className="flex gap-4">
        <div className="flex-1">
          <h3 className="font-headline text-lg font-bold hover:underline">
            <Link href={`/article/${article.id}`}>{article.title}</Link>
          </h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{article.content}</p>
          <p className="mt-2 text-xs text-muted-foreground">{article.author}</p>
        </div>
        {showImage && (
          <div className="relative h-24 w-24 flex-shrink-0 md:w-32">
            <Image src={url} alt={article.title} fill className="object-cover" data-ai-hint={hint} sizes="128px" />
          </div>
        )}
      </div>
    );
  }
  
  if (variant === 'small') {
     return (
        <div>
            <h3 className="font-headline text-md font-bold hover:underline leading-tight">
              <Link href={`/article/${article.id}`}>{article.title}</Link>
            </h3>
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{article.content}</p>
            <Separator className="mt-3" />
        </div>
     );
  }
  
  if (variant === 'minimal') {
    return (
      <div>
         <p className="text-sm font-semibold">{article.author}</p>
         <h3 className="font-headline text-lg font-bold hover:underline">
           <Link href={`/article/${article.id}`}>{article.title}</Link>
         </h3>
         <Separator className="mt-3" />
      </div>
    )
  }

  // Default variant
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
