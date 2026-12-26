'use client';

import { useEffect, useMemo, useState } from 'react';
import { Pause, Play } from 'lucide-react';
import { ArticleCard } from '@/components/article-card';
import type { Article } from '@/lib/types';

type FeaturedCarouselProps = {
  articles: Article[];
};

const controlClass =
  'rounded-full border border-border px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-muted-foreground hover:text-foreground disabled:cursor-not-allowed disabled:opacity-40';

export function FeaturedCarousel({ articles }: FeaturedCarouselProps) {
  const items = useMemo(() => articles.filter(article => article?.id), [articles]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(4);
  const [paused, setPaused] = useState(false);
  const [interacting, setInteracting] = useState(false);

  const maxIndex = Math.max(0, items.length - cardsPerView);
  const currentIndex = Math.min(activeIndex, maxIndex);

  useEffect(() => {
    // Start paused for people who ask for less motion; they can still press play.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPaused(true);
  }, []);

  useEffect(() => {
    if (maxIndex === 0 || paused || interacting) return;
    const timer = window.setInterval(() => {
      setActiveIndex(current => (current >= maxIndex ? 0 : current + 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [maxIndex, paused, interacting]);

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

  const goTo = (index: number) => setActiveIndex(Math.min(Math.max(index, 0), maxIndex));

  if (items.length === 0) return null;

  return (
    <section aria-label="Featured stories" className="border-b py-6 sm:py-8">
      <div
        className="overflow-hidden rounded-2xl border border-border/70 bg-white shadow-[0_16px_40px_-32px_rgba(0,0,0,0.45)]"
        onPointerEnter={event => event.pointerType === 'mouse' && setInteracting(true)}
        onPointerLeave={() => setInteracting(false)}
        onFocus={() => setInteracting(true)}
        onBlur={() => setInteracting(false)}
      >
        <div
          className="flex transition-transform duration-500 ease-out motion-reduce:transition-none"
          style={{ transform: `translateX(-${(currentIndex * 100) / cardsPerView}%)` }}
        >
          {items.map((article, index) => (
            <div
              key={article.id}
              className="px-3 py-4"
              style={{ flex: `0 0 ${100 / cardsPerView}%` }}
              inert={index < currentIndex || index >= currentIndex + cardsPerView}
            >
              <div className="h-full rounded-xl border border-border/60 bg-white p-4 shadow-sm">
                <ArticleCard article={article} showImage={true} variant="default" />
              </div>
            </div>
          ))}
        </div>
      </div>

      {maxIndex > 0 && (
        <div className="mt-4 flex items-center justify-between gap-4">
          <button type="button" onClick={() => goTo(currentIndex - 1)} disabled={currentIndex === 0} className={controlClass}>
            Prev
          </button>
          <div className="flex items-center">
            <button
              type="button"
              onClick={() => setPaused(current => !current)}
              aria-label={paused ? 'Play carousel' : 'Pause carousel'}
              className="mr-2 flex h-8 w-8 items-center justify-center rounded-full border border-border hover:bg-accent"
            >
              {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
            </button>
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={`dot-${index}`}
                type="button"
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === currentIndex || undefined}
                onClick={() => goTo(index)}
                className="flex h-6 w-6 items-center justify-center"
              >
                <span
                  className={`h-2.5 w-2.5 rounded-full transition ${
                    index === currentIndex ? 'bg-foreground' : 'bg-muted-foreground/50'
                  }`}
                />
              </button>
            ))}
          </div>
          <button type="button" onClick={() => goTo(currentIndex + 1)} disabled={currentIndex === maxIndex} className={controlClass}>
            Next
          </button>
        </div>
      )}
    </section>
  );
}
