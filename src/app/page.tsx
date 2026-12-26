import Link from 'next/link';
import { ArticleCard } from '@/components/article-card';
import { Briefing } from '@/components/briefing';
import { ExploreTabs } from '@/components/explore-tabs';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { FeatureSection, NewsSection } from '@/components/news-section';
import { SectionHeading } from '@/components/section-heading';
import { StoryRail } from '@/components/story-rail';
import { VideoStage, type Video } from '@/components/video-stage';
import { formatShortDate, getSummaryAndBody } from '@/lib/article';
import { articles } from '@/lib/data';
import type { Article } from '@/lib/types';
import { cn, getImageData } from '@/lib/utils';

const LEAD_ID = '5';
const EDITORS_PICK_IDS = ['20', '7', '30', '41', '28', '3', '8', '1'];

const videos: Video[] = [
  { src: '/video/interview.mp4', title: 'The Interview' },
  { src: '/video/video1.mp4', title: 'Earth at Night' },
];

export default function Home() {
  const leadStory = articles.find(a => a.id === LEAD_ID) || articles[0];
  const leadSummary = getSummaryAndBody(leadStory).summary;
  const editorsPicks = EDITORS_PICK_IDS.flatMap(id => articles.find(a => a.id === id) ?? []);
  const photosFirst = [...articles].sort(
    (a, b) => Number(!getImageData(a.imageId)) - Number(!getImageData(b.imageId)),
  );
  const latestByDate = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  // Each story appears once on the page, so every pick is removed from later sections.
  const usedIds = new Set([leadStory.id, ...EDITORS_PICK_IDS]);
  const pick = (source: Article[], count: number, category?: Article['category']) => {
    const picked = source
      .filter(a => !usedIds.has(a.id) && (!category || a.category === category))
      .slice(0, count);
    picked.forEach(a => usedIds.add(a.id));
    return picked;
  };

  const topNews = pick(latestByDate, 2);
  const latest = pick(latestByDate, 5);
  const national = pick(photosFirst, 5, 'National');
  const sports = pick(photosFirst, 5, 'Sports');
  const world = pick(photosFirst, 3, 'World');
  const business = pick(photosFirst, 3, 'Business');
  const technology = pick(photosFirst, 3, 'Technology');
  const opinion = pick(photosFirst, 4, 'Opinion');
  const originals = pick(photosFirst, 2, 'Original');
  const topics = [
    { name: 'State', href: '/category/state', articles: pick(photosFirst, 4, 'State') },
    { name: 'Politics', href: '/category/politics', articles: pick(photosFirst, 4, 'Politics') },
    { name: 'Bureaucracy', href: '/category/bureaucracy', articles: pick(photosFirst, 4, 'Bureaucracy') },
    { name: 'Film', href: '/category/film', articles: pick(photosFirst, 4, 'Film') },
    { name: 'Lifestyle', href: '/category/lifestyle', articles: pick(photosFirst, 4, 'Lifestyle') },
    { name: 'Health', href: '/category/health', articles: pick(photosFirst, 4, 'Health') },
  ];
  const briefing = pick(latestByDate, 4);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 space-y-14 sm:space-y-20">
        <div className="dark bg-background pb-10 pt-6 text-foreground sm:pb-14">
          <div className="container mx-auto grid gap-10 px-4 md:grid-cols-2 md:px-6 lg:grid-cols-12 lg:gap-8">
            <article id="videos" className="scroll-mt-16 md:col-span-2 lg:order-2 lg:col-span-6">
              <VideoStage videos={videos} />
              <div className="mt-6">
                <p className="text-sm font-bold uppercase tracking-wide text-primary">{leadStory.category}</p>
                <h1 className="mt-2 font-headline text-4xl font-black leading-none sm:text-5xl xl:text-6xl">
                  <Link href={`/article/${leadStory.id}`} className="headline-link">
                    {leadStory.title}
                  </Link>
                </h1>
                {leadSummary && <p className="mt-4 font-serif text-lg leading-relaxed text-muted-foreground">{leadSummary}</p>}
                <p className="mt-3 text-sm text-muted-foreground">
                  By {leadStory.author} · <time dateTime={leadStory.date}>{formatShortDate(leadStory.date)}</time>
                </p>
              </div>
            </article>

            <section className="lg:order-1 lg:col-span-3">
              <SectionHeading title="Top News" />
              <div className="grid gap-x-4 gap-y-8 max-sm:grid-cols-2">
                {topNews.map(article => (
                  <ArticleCard key={article.id} article={article} />
                ))}
              </div>
            </section>

            <section className="lg:order-3 lg:col-span-3">
              <SectionHeading title="Latest" />
              <ul className="border-l border-border">
                {latest.map((article, index) => (
                  <li key={article.id} className={cn('relative pb-6 pl-6 last:pb-0', index >= 4 && 'max-sm:hidden')}>
                    <span aria-hidden className="absolute -left-[5px] top-1 h-2.5 w-2.5 rounded-full bg-brand" />
                    <ArticleCard article={article} variant="text" />
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        <StoryRail title="Editors’ Picks" articles={editorsPicks} />

        <FeatureSection title="National" href="/category/national" articles={national} />

        <Briefing articles={briefing} />

        <div className="container mx-auto grid gap-12 px-4 md:grid-cols-3 md:gap-8 md:px-6">
          <NewsSection title="World" href="/category/world" articles={world} />
          <NewsSection title="Business" href="/category/business" articles={business} />
          <NewsSection title="Tech" href="/category/technology" articles={technology} />
        </div>

        <section className="dark bg-background py-12 text-foreground sm:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeading title="Originals" href="/category/original" />
            <div className="grid gap-4 md:grid-cols-2">
              {originals.map(article => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="overlay"
                  size="lg"
                  showCategory={false}
                  className="min-h-[24rem] lg:min-h-[32rem]"
                />
              ))}
            </div>
          </div>
        </section>

        <FeatureSection title="Sports" href="/category/sports" articles={sports} flip />

        <section className="bg-secondary py-12 sm:py-16">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeading title="Opinion" href="/category/opinion" />
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {opinion.map((article, index) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  variant="opinion"
                  className={cn(index >= 3 && 'max-sm:hidden')}
                />
              ))}
            </div>
          </div>
        </section>

        <ExploreTabs topics={topics} />
      </main>
      <Footer />
    </div>
  );
}
