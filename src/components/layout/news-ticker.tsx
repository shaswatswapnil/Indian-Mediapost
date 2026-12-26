'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Pause, Play } from 'lucide-react';
import type { Article } from '@/lib/types';

export function NewsTicker({ items }: { items: Article[] }) {
  const [paused, setPaused] = useState(false);

  // The list is rendered twice so the loop is seamless; the copy is hidden from assistive tech.
  const renderItems = (isCopy: boolean) => (
    <div
      className={`flex items-center gap-6 pr-6 ${isCopy ? 'motion-reduce:hidden' : ''}`}
      aria-hidden={isCopy || undefined}
    >
      {items.map(item => (
        <Link
          key={item.id}
          href={`/article/${item.id}`}
          tabIndex={isCopy ? -1 : undefined}
          className="whitespace-nowrap rounded-full border border-border/60 bg-secondary/70 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-foreground hover:bg-accent"
        >
          {item.title}
        </Link>
      ))}
    </div>
  );

  return (
    <div className="border-b bg-white">
      <div className="container mx-auto flex items-center gap-3 px-4 md:px-6">
        <button
          type="button"
          onClick={() => setPaused(current => !current)}
          aria-label={paused ? 'Play headlines' : 'Pause headlines'}
          className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full border border-border text-foreground hover:bg-accent motion-reduce:hidden"
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
        <div className="ticker min-w-0 flex-1 overflow-hidden py-2">
          <div className="ticker-track flex" data-paused={paused}>
            {renderItems(false)}
            {renderItems(true)}
          </div>
        </div>
      </div>
    </div>
  );
}
