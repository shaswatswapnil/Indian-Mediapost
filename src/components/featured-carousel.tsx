'use client';

import { useEffect, useMemo, useState } from 'react';
import { ArticleCard } from '@/components/article-card';
import type { Article } from '@/lib/types';

type FeaturedCarouselProps = {
  articles: Article[];
};

export function FeaturedCarousel({ articles }: FeaturedCarouselProps) {
  const items = useMemo(() => articles.filter(article => article?.id), [articles]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(4);

  useEffect(() => {
    if (items.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIndex(current => {
        const maxIndex = Math.max(0, items.length - cardsPerView);
        return current >= maxIndex ? 0 : current + 1;
      });
    }, 4500);
    return () => window.clearInterval(timer);
  }, [items.length, cardsPerView]);

  useEffect(() => {
    const updateCardsPerView = () => {
      const width = window.innerWidth;
      if (width < 640) {
        setCardsPerView(1);
      } else if (width < 1024) {
        setCardsPerView(2);
      } else {
        setCardsPerView(4);
      }
    };
    updateCardsPerView();
    window.addEventListener('resize', updateCardsPerView);
    return () => window.removeEventListener('resize', updateCardsPerView);
  }, []);

  const goTo = (index: number) => {
    const maxIndex = Math.max(0, items.length - cardsPerView);
    const safeIndex = Math.min(Math.max(index, 0), maxIndex);
    setActiveIndex(safeIndex);
  };

  if (items.length === 0) return null;

  return (
    <section className="border-b py-6 sm:py-8">
      <div className="relative">
        <div className="overflow-hidden rounded-2xl border border-border/70 bg-white shadow-[0_16px_40px_-32px_rgba(0,0,0,0.45)]">
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${(activeIndex * 100) / cardsPerView}%)` }}
          >
            {items.map(article => (
              <div
                key={article.id}
                className="px-3 py-4"
                style={{ flex: `0 0 ${100 / cardsPerView}%` }}
              >
                <div className="h-full rounded-xl border border-border/60 bg-white p-4 shadow-sm">
                  <ArticleCard article={article} showImage={true} variant="default" />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => goTo(activeIndex - 1)}
            className="rounded-full border border-border/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground hover:border-border hover:text-foreground"
          >
            Prev
          </button>
          <div className="flex items-center gap-2">
            {Array.from({ length: Math.max(1, items.length - cardsPerView + 1) }).map((_, index) => (
              <button
                key={`dot-${index}`}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                onClick={() => goTo(index)}
                className={`h-2.5 w-2.5 rounded-full transition ${
                  index === activeIndex ? 'bg-primary' : 'bg-border/70 hover:bg-border'
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={() => goTo(activeIndex + 1)}
            className="rounded-full border border-border/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground hover:border-border hover:text-foreground"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
