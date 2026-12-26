import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/types';
import { getImageData } from '@/lib/utils';
import { Separator } from './ui/separator';

type ArticleCardProps = {
  article: Article;
  variant?: 'default' | 'horizontal' | 'small' | 'minimal' | 'compact';
  showImage?: boolean;
  imageFirst?: boolean;
  imageClassName?: string;
};

export function ArticleCard({
  article,
  variant = 'default',
  showImage = true,
  imageFirst = false,
  imageClassName = 'h-48',
}: ArticleCardProps) {
  const { url, hint } = getImageData(article.imageId);
  const metaLabelClass =
    "inline-flex items-center rounded-full border border-primary/35 bg-accent px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-muted-foreground";

  if (variant === 'horizontal') {
    return (
      <div className="flex gap-4 font-bold">
        {showImage && (
          <div className={imageFirst ? 'order-1' : 'order-2'}>
            <div className="relative h-24 w-24 flex-shrink-0 md:w-32">
              <Image
                src={url}
                alt={article.title}
                fill
                className="object-cover"
                data-ai-hint={hint}
                sizes="128px"
              />
            </div>
          </div>
        )}
        <div className={`flex-1 space-y-2 ${imageFirst ? 'order-2' : 'order-1'}`}>
          <p className={metaLabelClass}>{article.category}</p>
          <h3 className="font-headline text-lg font-bold leading-snug hover:underline">
            <Link href={`/article/${article.id}`}>{article.title}</Link>
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 max-sm:hidden">{article.content}</p>
          <p className="text-xs text-muted-foreground">By {article.author}</p>
        </div>
      </div>
    );
  }

  if (variant === 'small') {
    return (
      <div className="space-y-2 font-bold">
        <p className={metaLabelClass}>{article.category}</p>
        <h3 className="font-headline text-base font-bold leading-tight hover:underline">
          <Link href={`/article/${article.id}`}>{article.title}</Link>
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-2">{article.content}</p>
        <Separator className="mt-3" />
      </div>
    );
  }

  if (variant === 'minimal') {
    return (
      <div className="space-y-2 font-bold">
        <p className={metaLabelClass}>{article.author}</p>
        <h3 className="font-headline text-lg font-bold leading-snug hover:underline">
          <Link href={`/article/${article.id}`}>{article.title}</Link>
        </h3>
        <Separator className="mt-3" />
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className="flex gap-3 font-bold">
        {showImage && (
          <div className="relative h-14 w-14 flex-shrink-0 sm:h-16 sm:w-16">
            <Image
              src={url}
              alt={article.title}
              fill
              className="object-cover"
              data-ai-hint={hint}
              sizes="(max-width: 640px) 56px, 64px"
            />
          </div>
        )}
        <div className="space-y-1">
          <p className={metaLabelClass}>{article.category}</p>
          <h3 className="font-headline text-sm font-semibold leading-snug hover:underline">
            <Link href={`/article/${article.id}`}>{article.title}</Link>
          </h3>
        </div>
      </div>
    );
  }

  return (
    <div className="font-bold">
      {showImage && (
        <div className={`relative mb-2 w-full ${imageClassName}`}>
          <Link href={`/article/${article.id}`}>
            <Image
              src={url}
              alt={article.title}
              fill
              className="object-cover"
              data-ai-hint={hint}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </Link>
        </div>
      )}
      <p className={metaLabelClass}>{article.category}</p>
      <h3 className="font-headline text-xl font-bold leading-tight hover:underline">
        <Link href={`/article/${article.id}`}>{article.title}</Link>
      </h3>
      <p className="mt-2 text-xs text-muted-foreground">
        {new Date(article.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
      </p>
    </div>
  );
}
