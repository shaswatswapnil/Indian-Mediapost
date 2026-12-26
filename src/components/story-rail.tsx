'use client';

import { useRef } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { Article } from '@/lib/types';
import { ArticleCard } from './article-card';
import { SectionHeading } from './section-heading';

const arrowClass =
  'flex h-11 w-11 items-center justify-center border border-foreground hover:bg-foreground hover:text-background';

/** Tall photo cards in a row that swipes on touch and scrolls with the arrow buttons. */
export function StoryRail({ title, articles }: { title: string; articles: Article[] }) {
  const railRef = useRef<HTMLUListElement>(null);

  const scroll = (direction: 1 | -1) => {
    const rail = railRef.current;
    if (!rail) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    rail.scrollBy({ left: direction * rail.clientWidth * 0.75, behavior: reduceMotion ? 'auto' : 'smooth' });
  };

  return (
    <section className="container mx-auto px-4 md:px-6">
      <SectionHeading title={title}>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous stories" onClick={() => scroll(-1)} className={arrowClass}>
            <ArrowLeft className="h-5 w-5" aria-hidden />
          </button>
          <button type="button" aria-label="More stories" onClick={() => scroll(1)} className={arrowClass}>
            <ArrowRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      </SectionHeading>
      <ul
        ref={railRef}
        className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 md:-mx-6 md:scroll-px-6 md:px-6"
      >
        {articles.map(article => (
          <li key={article.id} className="w-[72vw] max-w-[19rem] flex-shrink-0 snap-start">
            <ArticleCard article={article} variant="overlay" className="aspect-[3/4]" />
          </li>
        ))}
      </ul>
    </section>
  );
}
