import { ArticleCard } from '@/components/article-card';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { articles } from '@/lib/data';
import type { Article } from '@/lib/types';
import { Separator } from '@/components/ui/separator';
import { FeaturedCarousel } from '@/components/featured-carousel';
import Image from 'next/image';
import Link from 'next/link';
import { cn, getImageData } from '@/lib/utils';

const FEATURED_IDS = ['2', '3', '4', '8'];

// Phones show only the first few stories in each section; the rest appear from the sm breakpoint up.
const phoneLimit = (index: number, limit: number) => (index >= limit ? 'max-sm:hidden' : undefined);

export default function Home() {
  const mainStory = articles.find(a => a.id === '5') || articles[0];
  const featuredStories = articles.filter(a => FEATURED_IDS.includes(a.id));
  const latestByDate = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  // Each story appears once on the page, so every pick is removed from later sections.
  const usedIds = new Set([mainStory.id, ...FEATURED_IDS]);
  const pick = (source: Article[], count: number, categories?: Article['category'][]) => {
    const picked = source
      .filter(a => !usedIds.has(a.id) && (!categories || categories.includes(a.category)))
      .slice(0, count);
    picked.forEach(a => usedIds.add(a.id));
    return picked;
  };

  const topNews = pick(latestByDate, 4);
  const latestUpdates = pick(latestByDate, 6);
  const nationalArticles = pick(articles, 3, ['National']);
  const worldArticles = pick(articles, 3, ['World']);
  const businessTechArticles = pick(articles, 3, ['Business', 'Technology']);
  const sportsArticles = pick(articles, 3, ['Sports']);
  const opinionArticles = pick(articles, 5, ['Opinion']);
  const stateArticles = pick(articles, 4, ['State']);
  const politicsArticles = pick(articles, 4, ['Politics']);
  const bureaucracyArticles = pick(articles, 4, ['Bureaucracy']);
  const originalArticles = pick(articles, 4, ['Original']);
  const filmArticles = pick(articles, 4, ['Film']);
  const lifestyleHealthArticles = pick(articles, 4, ['Lifestyle', 'Health']);
  const artsLifestyleArticles = pick(articles, 4, ['Film', 'Lifestyle', 'Health']);
  const moreStories = pick(latestByDate, 6);

  const sectionHeadingClass =
    "font-headline text-2xl font-bold tracking-tight sm:text-3xl relative inline-block pb-1 after:absolute after:left-0 after:bottom-0 after:h-[3px] after:w-12 after:bg-primary after:content-['']";
  const seeAllClass =
    'inline-flex min-h-6 items-center text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:underline';
  const sectionLabelClass =
    "inline-flex items-center rounded-full border border-primary/40 bg-accent px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-foreground";

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto flex-1 border-x border-border bg-white px-4 py-6 sm:py-8 md:px-6">
        <section className="border-b-2 border-black pb-6 sm:pb-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="order-2 space-y-4 lg:order-none lg:col-span-3">
              <div className={sectionLabelClass}>Top News</div>
              <div className="divide-y divide-border">
                {topNews.map(article => (
                  <div key={article.id} className="py-4">
                    <ArticleCard article={article} variant="horizontal" showImage={true} imageFirst={true} />
                  </div>
                ))}
              </div>
            </div>

            <div id="videos" className="order-1 scroll-mt-4 lg:order-none lg:col-span-7 lg:border-x lg:border-border lg:px-8">
              <div className="rounded-3xl border border-border bg-neutral-50/90 p-4 shadow-[0_30px_80px_-50px_rgba(15,23,42,0.6)] sm:p-6">
                <div className="relative w-full overflow-hidden rounded-2xl bg-black">
                  <div className="aspect-video">
                    <video
                      className="h-full w-full object-cover"
                      controls
                      preload="metadata"
                      playsInline
                    >
                      <source src="/video/interview.mp4" type="video/mp4" />
                    </video>
                  </div>
                </div>
                <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                      Main Video
                    </p>
                    <h1 className="font-headline text-3xl font-bold leading-tight md:text-4xl">
                      <Link href={`/article/${mainStory.id}`} className="hover:underline">
                        {mainStory.title}
                      </Link>
                    </h1>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    Now Playing
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-5">
                  {[
                    { src: '/video/video1.mp4', label: 'Interview Highlights' },
                    { src: '/video/video2.mp4', label: 'Committee Briefing' },
                  ].map(video => (
                    <div
                      key={video.label}
                      className="group relative overflow-hidden rounded-2xl border border-border bg-white shadow-[0_18px_40px_-28px_rgba(15,23,42,0.6)]"
                    >
                      <div className="relative w-full">
                        <div className="aspect-video">
                          <video
                            className="h-full w-full object-cover"
                            controls
                            preload="metadata"
                            playsInline
                          >
                            <source src={video.src} type="video/mp4" />
                          </video>
                        </div>
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-70" />
                      </div>
                      <div className="px-3 py-2">
                        <p className="text-xs font-semibold text-foreground line-clamp-2">{video.label}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="order-3 space-y-4 lg:order-none lg:col-span-2">
              <div className={sectionLabelClass}>Latest</div>
              <div className="divide-y divide-border">
                {latestUpdates.map((article, index) => (
                  <div key={article.id} className={cn('py-3', phoneLimit(index, 3))}>
                    <ArticleCard article={article} variant="compact" showImage={true} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <FeaturedCarousel articles={featuredStories} />

        <section className="grid grid-cols-1 gap-10 py-6 sm:py-8 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>National</h2>
                <Link href="/category/national" className={seeAllClass}>
                  See all
                </Link>
              </div>
              <div className="mt-6 space-y-6">
                {nationalArticles.map((article, index) => (
                  <div key={article.id} className={phoneLimit(index, 2)}>
                    <ArticleCard article={article} variant="horizontal" showImage={true} imageFirst={true} />
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>International</h2>
                <Link href="/category/world" className={seeAllClass}>
                  See all
                </Link>
              </div>
              <div className="mt-6 space-y-6">
                {worldArticles.map((article, index) => (
                  <div key={article.id} className={phoneLimit(index, 2)}>
                    <ArticleCard article={article} variant="horizontal" showImage={true} imageFirst={true} />
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>Business & Tech</h2>
                <Link href="/category/business" className={seeAllClass}>
                  See all
                </Link>
              </div>
              <div className="mt-6 space-y-6">
                {businessTechArticles.map((article, index) => (
                  <div key={article.id} className={phoneLimit(index, 2)}>
                    <ArticleCard article={article} variant="horizontal" showImage={true} imageFirst={true} />
                  </div>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>Sports</h2>
                <Link href="/category/sports" className={seeAllClass}>
                  See all
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-2 gap-4 sm:gap-6 md:grid-cols-3">
                {sportsArticles.map((article, index) => (
                  <div key={article.id} className={phoneLimit(index, 2)}>
                    <ArticleCard article={article} showImage={true} imageClassName="h-28 sm:h-48" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-10 lg:col-span-4">
            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>Opinion</h2>
                <Link href="/category/opinion" className={seeAllClass}>
                  See all
                </Link>
              </div>
              <div className="mt-6 space-y-6">
                {opinionArticles.map((article, index) => (
                  <div key={article.id} className={phoneLimit(index, 3)}>
                    <ArticleCard article={article} variant="compact" showImage={true} />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>Arts & Lifestyle</h2>
              </div>
              <div className="mt-6 space-y-6">
                {artsLifestyleArticles.map((article, index) => (
                  <div key={article.id} className={phoneLimit(index, 2)}>
                    <ArticleCard article={article} variant="compact" showImage={true} />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>More Stories</h2>
              </div>
              <ul className="mt-6 space-y-4">
                {moreStories.map((article, index) => {
                  const imageData = getImageData(article.imageId);
                  return (
                    <li key={article.id} className={phoneLimit(index, 3)}>
                      <div className="flex items-start gap-3">
                        <div className="relative h-12 w-12 flex-shrink-0">
                          <Image
                            src={imageData.url}
                            alt={article.title}
                            fill
                            className="object-cover"
                            data-ai-hint={imageData.hint}
                            sizes="48px"
                          />
                        </div>
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                            {article.category}
                          </p>
                          <Link href={`/article/${article.id}`} className="text-sm font-semibold leading-snug hover:underline">
                            {article.title}
                          </Link>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </aside>
        </section>

        <section className="border-t-2 border-black py-8 sm:py-10">
          <div className="mb-8 flex items-end justify-between">
            <h2 className={sectionHeadingClass}>State & Politics</h2>
            <div className="flex flex-wrap justify-end gap-x-4 gap-y-1">
              <Link href="/category/state" className={seeAllClass}>
                All State
              </Link>
              <Link href="/category/politics" className={seeAllClass}>
                All Politics
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              {stateArticles.map((article, index) => (
                <div key={article.id} className={phoneLimit(index, 2)}>
                  <ArticleCard article={article} variant="horizontal" showImage={true} imageFirst={true} />
                </div>
              ))}
            </div>
            <div className="space-y-6">
              {politicsArticles.map((article, index) => (
                <div key={article.id} className={phoneLimit(index, 2)}>
                  <ArticleCard article={article} variant="horizontal" showImage={true} imageFirst={true} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="border-t py-8 sm:py-10 relative left-1/2 right-1/2 -mx-[50vw] w-screen"
          style={{ backgroundColor: '#F2A12B' }}
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="mb-8 flex items-end justify-between">
              <h2 className={sectionHeadingClass}>Investigations & Originals</h2>
              <div className="text-[11px] uppercase tracking-[0.2em] text-foreground/80">Deep Dive</div>
            </div>
            <div className="grid grid-cols-2 gap-4 sm:gap-8 lg:grid-cols-4 [&_p]:text-foreground">
              {originalArticles.map(article => (
                <ArticleCard key={article.id} article={article} showImage={true} imageClassName="h-28 sm:h-48" />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t py-8 sm:py-10">
          <div className="mb-8 flex items-end justify-between">
            <h2 className={sectionHeadingClass}>Bureaucracy Watch</h2>
            <div className="flex flex-wrap justify-end gap-x-4 gap-y-1">
              <Link href="/category/bureaucracy" className={seeAllClass}>
                See all
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {bureaucracyArticles.map((article, index) => (
              <div key={article.id} className={phoneLimit(index, 2)}>
                <ArticleCard article={article} variant="compact" showImage={true} />
              </div>
            ))}
          </div>
        </section>

        <section className="border-t py-8 sm:py-10">
          <div className="mb-8 flex items-end justify-between">
            <h2 className={sectionHeadingClass}>Film, Lifestyle & Health</h2>
            <div className="flex flex-wrap justify-end gap-x-4 gap-y-1">
              <Link href="/category/film" className={seeAllClass}>
                All Film
              </Link>
              <Link href="/category/lifestyle" className={seeAllClass}>
                All Lifestyle
              </Link>
              <Link href="/category/health" className={seeAllClass}>
                All Health
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              {filmArticles.map((article, index) => (
                <div key={article.id} className={phoneLimit(index, 2)}>
                  <ArticleCard article={article} showImage={true} imageClassName="h-28 sm:h-48" />
                </div>
              ))}
            </div>
            <div className="space-y-6">
              {lifestyleHealthArticles.map((article, index) => (
                <div key={article.id} className={phoneLimit(index, 2)}>
                  <ArticleCard article={article} variant="horizontal" showImage={true} imageFirst={true} />
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
