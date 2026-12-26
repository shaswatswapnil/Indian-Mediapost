import Link from 'next/link';
import type { Article } from '@/lib/types';
import { formatShortDate, getSummaryAndBody } from '@/lib/article';
import { cn } from '@/lib/utils';
import { StoryImage } from './story-image';

type ArticleCardProps = {
  article: Article;
  /**
   * default: photo on top. text: headline only. opinion: author and serif headline.
   * lead: photo, headline and summary; a small thumbnail row on phones.
   * overlay: headline on top of the photo, filling the height it is given.
   */
  variant?: 'default' | 'lead' | 'text' | 'opinion' | 'overlay';
  size?: 'md' | 'lg';
  showCategory?: boolean;
  className?: string;
};

const zoomClass = 'transition-transform duration-500 ease-out motion-safe:group-hover:scale-105';

export function ArticleCard({
  article,
  variant = 'default',
  size = 'md',
  showCategory = true,
  className,
}: ArticleCardProps) {
  const href = `/article/${article.id}`;
  const headline = (
    <Link href={href} className="headline-link after:absolute after:inset-0">
      {article.title}
    </Link>
  );
  const date = (
    <time dateTime={article.date} className="text-xs text-muted-foreground">
      {formatShortDate(article.date)}
    </time>
  );
  const category = showCategory && (
    <p className="mb-1.5 text-xs font-bold uppercase tracking-wide text-primary">{article.category}</p>
  );

  if (variant === 'overlay') {
    return (
      <div className={cn('dark group relative isolate flex items-end overflow-hidden bg-background text-white', className)}>
        <StoryImage
          article={article}
          sizes={size === 'lg' ? '(max-width: 1024px) 100vw, 800px' : '(max-width: 640px) 80vw, 400px'}
          className={cn('-z-20', zoomClass)}
        />
        <span aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-black via-black/55 to-transparent" />
        <div className={cn('w-full', size === 'lg' ? 'p-5 sm:p-8' : 'p-5')}>
          {showCategory && (
            <p className="mb-3 inline-block bg-brand px-2 py-1 text-xs font-bold uppercase tracking-wide">
              {article.category}
            </p>
          )}
          <h3
            className={cn(
              'font-headline font-extrabold leading-[1.08]',
              size === 'lg' ? 'text-3xl sm:text-4xl xl:text-5xl' : 'text-2xl',
            )}
          >
            {headline}
          </h3>
          {size === 'lg' && (
            <p className="mt-3 line-clamp-2 max-w-prose text-white/85">
              {getSummaryAndBody(article).summary ?? article.content}
            </p>
          )}
          <p className="mt-3 text-xs text-white/80">{formatShortDate(article.date)}</p>
        </div>
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div className={cn('group relative', className)}>
        {category}
        <h3 className="font-headline text-lg font-bold leading-snug">{headline}</h3>
        <p className="mt-1">{date}</p>
      </div>
    );
  }

  if (variant === 'opinion') {
    return (
      <div className={cn('group relative flex h-full flex-col border-t-2 border-primary pt-4', className)}>
        <h3 className="font-serif text-2xl font-medium italic leading-tight">{headline}</h3>
        <p className="mt-auto pt-4 text-sm font-bold">{article.author}</p>
        <p>{date}</p>
      </div>
    );
  }

  if (variant === 'lead') {
    return (
      <div className={cn('group relative max-sm:grid max-sm:grid-cols-[7rem_1fr] max-sm:items-start max-sm:gap-4', className)}>
        <div className="relative aspect-[3/2] overflow-hidden bg-muted sm:mb-4">
          <StoryImage article={article} sizes="(max-width: 640px) 112px, (max-width: 768px) 100vw, 430px" className={zoomClass} />
        </div>
        <div>
          {category}
          <h3 className="font-headline text-lg font-extrabold leading-tight sm:text-2xl">{headline}</h3>
          <p className="mt-2 line-clamp-3 font-serif leading-relaxed text-muted-foreground max-sm:hidden">
            {getSummaryAndBody(article).summary ?? article.content}
          </p>
          <p className="mt-2">{date}</p>
        </div>
      </div>
    );
  }

  return (
    <div className={cn('group relative', className)}>
      <div className="relative mb-3 aspect-[3/2] overflow-hidden bg-muted">
        <StoryImage article={article} sizes="(max-width: 768px) 50vw, 340px" className={zoomClass} />
      </div>
      {category}
      <h3 className="font-headline text-lg font-extrabold leading-tight sm:text-xl">{headline}</h3>
      <p className="mt-1.5">{date}</p>
    </div>
  );
}
