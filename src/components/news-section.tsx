import type { Article } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ArticleCard } from './article-card';
import { SectionHeading } from './section-heading';

type NewsSectionProps = {
  title: string;
  href: string;
  articles: Article[];
  /** wide: headlines beside the lead story. column: headlines below it. */
  layout?: 'wide' | 'column';
};

export function NewsSection({ title, href, articles, layout = 'column' }: NewsSectionProps) {
  const [lead, ...rest] = articles;
  if (!lead) return null;

  const wide = layout === 'wide';
  // Phones show only the first headlines; "See all" leads to the rest.
  const phoneHeadlines = wide ? 2 : 1;

  return (
    <section>
      <SectionHeading title={title} href={href} />
      <div className={cn(wide && 'grid gap-5 lg:grid-cols-12 lg:gap-8')}>
        <div className={cn(wide && 'lg:col-span-8')}>
          <ArticleCard article={lead} variant="lead" horizontal={wide} compactOnPhone={!wide} showCategory={false} />
        </div>
        {rest.length > 0 && (
          <ul
            className={cn(
              'divide-y divide-border',
              wide ? 'max-lg:border-t lg:col-span-4 lg:border-l lg:pl-8' : 'mt-4 border-t border-border',
            )}
          >
            {rest.map((article, index) => (
              <li
                key={article.id}
                className={cn('py-3', wide && 'lg:first:pt-0', index >= phoneHeadlines && 'max-sm:hidden')}
              >
                <ArticleCard article={article} variant="text" showCategory={false} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
