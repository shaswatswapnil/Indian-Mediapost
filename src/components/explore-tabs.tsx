'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import type { Article } from '@/lib/types';
import { cn } from '@/lib/utils';
import { ArticleCard } from './article-card';

export type ExploreTopic = { name: string; href: string; articles: Article[] };

/** Several smaller sections in the space of one. */
export function ExploreTabs({ topics }: { topics: ExploreTopic[] }) {
  return (
    <section className="container mx-auto px-4 md:px-6">
      <h2 className="font-headline text-3xl font-black leading-none sm:text-4xl">
        Explore<span aria-hidden className="text-primary">.</span>
      </h2>
      <Tabs defaultValue={topics[0].name}>
        <TabsList className="mt-4 flex h-auto justify-start gap-6 overflow-x-auto border-b-2 border-foreground bg-transparent p-0">
          {topics.map(topic => (
            <TabsTrigger
              key={topic.name}
              value={topic.name}
              className="h-12 flex-shrink-0 border-b-4 border-transparent px-0 text-base font-bold hover:text-foreground focus-visible:ring-inset data-[state=active]:border-brand data-[state=active]:bg-transparent data-[state=active]:shadow-none"
            >
              {topic.name}
            </TabsTrigger>
          ))}
        </TabsList>
        {topics.map(topic => (
          <TabsContent key={topic.name} value={topic.name} className="mt-6">
            <div
              className={cn(
                'grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-6',
                topic.articles.length === 3 && 'lg:grid-cols-3',
                topic.articles.length > 3 && 'lg:grid-cols-4',
              )}
            >
              {topic.articles.map(article => (
                <ArticleCard key={article.id} article={article} showCategory={false} />
              ))}
            </div>
            <Link
              href={topic.href}
              className="group mt-6 inline-flex min-h-6 items-center gap-1 text-sm font-bold hover:text-primary"
            >
              All {topic.name} stories
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </Link>
          </TabsContent>
        ))}
      </Tabs>
    </section>
  );
}
