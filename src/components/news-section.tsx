import type { Article } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ArticleCard } from './article-card';
import { SectionHeading } from './section-heading';

type NewsSectionProps = { title: string; href: string; articles: Article[] };

/** One lead story with text-only headlines below it. */
export function NewsSection({ title, href, articles }: NewsSectionProps) {
  const [lead, ...rest] = articles;
  if (!lead) return null;

  return (
    <section className="rise-in">
      <SectionHeading title={title} href={href} />
      <ArticleCard article={lead} variant="lead" showCategory={false} />
      <ul className="mt-4 divide-y divide-border border-t border-border">
        {rest.map((article, index) => (
          <li key={article.id} className={cn('py-3', index >= 1 && 'max-sm:hidden')}>
            <ArticleCard article={article} variant="text" showCategory={false} />
          </li>
        ))}
      </ul>
    </section>
  );
}

/** A large photo story beside a grid of four smaller ones. */
export function FeatureSection({ title, href, articles, flip = false }: NewsSectionProps & { flip?: boolean }) {
  const [lead, ...rest] = articles;
  if (!lead) return null;

  return (
    <section className="rise-in container mx-auto px-4 md:px-6">
      <SectionHeading title={title} href={href} />
      <div className="grid gap-6 lg:grid-cols-12">
        <ArticleCard
          article={lead}
          variant="overlay"
          size="lg"
          showCategory={false}
          className={cn('min-h-[26rem] lg:col-span-7', flip && 'lg:order-2')}
        />
        <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-6 lg:col-span-5">
          {rest.map((article, index) => (
            <ArticleCard
              key={article.id}
              article={article}
              showCategory={false}
              className={cn(index >= 2 && 'max-sm:hidden')}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
