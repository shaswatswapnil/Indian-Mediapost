'use client';

import Link from 'next/link';
import { Headphones, Square } from 'lucide-react';
import { useSpeech } from '@/hooks/use-speech';
import { getSummaryAndBody } from '@/lib/article';
import type { Article } from '@/lib/types';
import { cn } from '@/lib/utils';

/** Red band of short stories that can be read aloud, highlighting each one as it plays. */
export function Briefing({ articles }: { articles: Article[] }) {
  const { supported, current, speaking, speak, stop } = useSpeech();

  const toggle = () => {
    if (speaking) return stop();
    speak(articles.map(article => `${article.title}. ${getSummaryAndBody(article).summary ?? ''}`));
  };

  return (
    <section className="bg-brand py-10 text-white sm:py-14">
      <div className="container mx-auto grid gap-8 px-4 md:px-6 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="font-headline text-5xl font-black leading-[0.95] sm:text-6xl">The Briefing</h2>
          <p className="mt-4 max-w-xs text-lg leading-snug">
            {articles.length} stories to catch up on. Read them, or press play and listen.
          </p>
          {supported && (
            <button
              type="button"
              onClick={toggle}
              className="mt-6 inline-flex h-12 items-center gap-3 bg-white px-5 font-bold text-black transition-colors hover:bg-black hover:text-white"
            >
              {speaking ? <Square className="h-4 w-4 fill-current" aria-hidden /> : <Headphones className="h-5 w-5" aria-hidden />}
              {speaking ? 'Stop' : 'Listen now'}
            </button>
          )}
        </div>
        <ol className="lg:col-span-8">
          {articles.map((article, index) => (
            <li
              key={article.id}
              aria-current={current === index || undefined}
              className={cn(
                'flex gap-4 border-t border-white/40 px-3 py-4 transition-colors duration-300 last:border-b sm:gap-6',
                current === index && 'bg-black',
              )}
            >
              <span aria-hidden className="w-6 flex-shrink-0 font-headline text-2xl font-black leading-tight">
                {index + 1}
              </span>
              <h3 className="font-headline text-xl font-extrabold leading-tight sm:text-2xl">
                <Link href={`/article/${article.id}`} className="hover:underline">
                  {article.title}
                </Link>
              </h3>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
