import Image from 'next/image';
import Link from 'next/link';
import type { Article } from '@/lib/types';
import { formatShortDate, getSummaryAndBody } from '@/lib/article';
import { cn, getImageData } from '@/lib/utils';

type ArticleCardProps = {
  article: Article;
  /** default: image on top. lead: larger, with summary. text: headline only. opinion: author first. */
  variant?: 'default' | 'lead' | 'text' | 'opinion';
  /** Lead only: image beside the text from the md breakpoint up. */
  horizontal?: boolean;
  /** Lead only: small thumbnail and no summary on phones, to keep long pages short. */
  compactOnPhone?: boolean;
  showCategory?: boolean;
};

function CardImage({ article, sizes, className }: { article: Article; sizes: string; className?: string }) {
  const { url, hint } = getImageData(article.imageId);

  // The headline next to it is the real link, so this one is skipped by keyboards and screen readers.
  return (
    <Link
      href={`/article/${article.id}`}
      tabIndex={-1}
      aria-hidden
      className={cn('relative block aspect-[3/2] w-full overflow-hidden bg-muted', className)}
    >
      <Image src={url} alt="" fill className="object-cover" data-ai-hint={hint} sizes={sizes} />
    </Link>
  );
}

export function ArticleCard({
  article,
  variant = 'default',
  horizontal = false,
  compactOnPhone = false,
  showCategory = true,
}: ArticleCardProps) {
  const href = `/article/${article.id}`;
  const date = (
    <time dateTime={article.date} className="text-xs text-muted-foreground">
      {formatShortDate(article.date)}
    </time>
  );
  const category = showCategory && (
    <p className="mb-1 text-xs font-bold uppercase tracking-wide text-primary">{article.category}</p>
  );

  if (variant === 'text') {
    return (
      <div>
        {category}
        <h3 className="font-headline text-lg font-semibold leading-snug">
          <Link href={href} className="hover:underline">{article.title}</Link>
        </h3>
        <p className="mt-1">{date}</p>
      </div>
    );
  }

  if (variant === 'opinion') {
    return (
      <div className="border-t border-foreground/30 pt-3">
        <p className="text-sm font-bold text-primary">{article.author}</p>
        <h3 className="mt-1 font-headline text-xl font-semibold leading-snug">
          <Link href={href} className="hover:underline">{article.title}</Link>
        </h3>
        <p className="mt-2">{date}</p>
      </div>
    );
  }

  if (variant === 'lead') {
    const summary = getSummaryAndBody(article).summary ?? article.content;
    return (
      <div
        className={cn(
          horizontal && 'grid gap-4 md:grid-cols-2 md:gap-6',
          compactOnPhone && 'max-sm:grid max-sm:grid-cols-[7rem_1fr] max-sm:items-start max-sm:gap-4',
        )}
      >
        <CardImage
          article={article}
          sizes={horizontal ? '(max-width: 768px) 100vw, 450px' : '(max-width: 768px) 100vw, 50vw'}
          className={cn(!horizontal && 'mb-3', compactOnPhone && 'max-sm:mb-0')}
        />
        <div>
          {category}
          <h3 className={cn(
              'font-headline text-2xl font-bold leading-tight',
              horizontal && 'md:text-3xl',
              compactOnPhone && 'max-sm:text-lg max-sm:leading-snug',
            )}>
            <Link href={href} className="hover:underline">{article.title}</Link>
          </h3>
          <p className={cn('mt-2 line-clamp-3 leading-relaxed text-muted-foreground', compactOnPhone && 'max-sm:hidden')}>
            {summary}
          </p>
          <p className="mt-2 text-xs text-muted-foreground">
            By {article.author} · {date}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <CardImage article={article} sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="mb-3" />
      {category}
      <h3 className="font-headline text-lg font-bold leading-snug sm:text-xl sm:leading-tight">
        <Link href={href} className="hover:underline">{article.title}</Link>
      </h3>
      <p className="mt-1">{date}</p>
    </div>
  );
}
