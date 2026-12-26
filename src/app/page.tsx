import Link from 'next/link';
import { ArticleCard } from '@/components/article-card';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { NewsSection } from '@/components/news-section';
import { SectionHeading } from '@/components/section-heading';
import { formatShortDate, getSummaryAndBody } from '@/lib/article';
import { articles } from '@/lib/data';
import type { Article } from '@/lib/types';
import { cn } from '@/lib/utils';

const LEAD_ID = '5';
const EDITORS_PICK_IDS = ['2', '3', '4', '8'];

type Video = { src: string; title: string };

const mainVideo: Video = { src: '/video/interview.mp4', title: 'The Interview' };
const moreVideos: Video[] = [{ src: '/video/video1.mp4', title: 'Earth at Night' }];

function VideoPlayer({ video }: { video: Video }) {
  return (
    <video
      className="aspect-video w-full bg-black object-contain"
      aria-label={video.title}
      controls
      preload="metadata"
      playsInline
    >
      <source src={video.src} type="video/mp4" />
    </video>
  );
}

export default function Home() {
  const leadStory = articles.find(a => a.id === LEAD_ID) || articles[0];
  const editorsPicks = articles.filter(a => EDITORS_PICK_IDS.includes(a.id));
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

  const topStories = pick(latestByDate, 2);
  const latest = pick(latestByDate, 6);
  const opinion = pick(articles, 4, 'Opinion');
  const originals = pick(articles, 2, 'Original');

  const leadSummary = getSummaryAndBody(leadStory).summary;

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 space-y-10 pt-6 sm:space-y-14">
        <div className="container mx-auto grid gap-8 px-4 md:grid-cols-2 md:px-6 lg:grid-cols-12 lg:gap-0">
          <article
            id="videos"
            className="scroll-mt-16 md:col-span-2 lg:order-2 lg:col-span-6 lg:border-x lg:px-6"
          >
            <figure>
              <VideoPlayer video={mainVideo} />
              <figcaption className="mt-2 text-sm text-muted-foreground">
                <span className="font-bold uppercase tracking-wide text-primary">Video</span> {mainVideo.title}
              </figcaption>
            </figure>

            <div className="mt-4 border-t border-border pt-4">
              <p className="text-sm font-bold uppercase tracking-wide text-primary">{leadStory.category}</p>
              <h1 className="mt-1 font-headline text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl">
                <Link href={`/article/${leadStory.id}`} className="hover:underline">
                  {leadStory.title}
                </Link>
              </h1>
              {leadSummary && <p className="mt-3 text-lg leading-relaxed text-muted-foreground">{leadSummary}</p>}
              <p className="mt-3 text-sm text-muted-foreground">
                By {leadStory.author} · <time dateTime={leadStory.date}>{formatShortDate(leadStory.date)}</time>
              </p>
            </div>

            <div className="mt-4 space-y-4 border-t border-border pt-4">
              {moreVideos.map(video => (
                <figure key={video.src} className="grid grid-cols-2 items-center gap-4">
                  <VideoPlayer video={video} />
                  <figcaption>
                    <p className="text-xs font-bold uppercase tracking-wide text-primary">Video</p>
                    <p className="mt-1 font-headline text-xl font-semibold leading-snug">{video.title}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </article>

          <section className="grid content-start gap-6 max-sm:grid-cols-2 max-sm:gap-4 lg:order-1 lg:col-span-3 lg:pr-6">
            <div className="-mb-5 max-sm:col-span-2 max-sm:-mb-4">
              <SectionHeading title="Top News" />
            </div>
            {topStories.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </section>

          <section className="lg:order-3 lg:col-span-3 lg:pl-6">
            <SectionHeading title="Latest" />
            <ul className="-mt-3 divide-y divide-border">
              {latest.map((article, index) => (
                <li key={article.id} className={cn('py-3', index >= 4 && 'max-sm:hidden')}>
                  <ArticleCard article={article} variant="text" />
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="container mx-auto px-4 md:px-6">
          <SectionHeading title="Editors’ Picks" />
          <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:grid-cols-4">
            {editorsPicks.map(article => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        </section>

        <div className="container mx-auto px-4 md:px-6">
          <NewsSection title="National" href="/category/national" articles={pick(articles, 5, 'National')} layout="wide" />
        </div>

        <div className="container mx-auto grid gap-10 px-4 md:grid-cols-3 md:gap-8 md:px-6">
          <NewsSection title="International" href="/category/world" articles={pick(articles, 4, 'World')} />
          <NewsSection title="Business" href="/category/business" articles={pick(articles, 4, 'Business')} />
          <NewsSection title="Technology" href="/category/technology" articles={pick(articles, 4, 'Technology')} />
        </div>

        <section className="bg-secondary py-8 sm:py-10">
          <div className="container mx-auto px-4 md:px-6">
            <SectionHeading title="Opinion" href="/category/opinion" />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              {opinion.map((article, index) => (
                <div key={article.id} className={cn(index >= 3 && 'max-sm:hidden')}>
                  <ArticleCard article={article} variant="opinion" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="container mx-auto px-4 md:px-6">
          <SectionHeading title="Investigations & Originals" href="/category/original" accent="highlight" />
          <div className="grid gap-5 sm:gap-8 md:grid-cols-2">
            {originals.map(article => (
              <ArticleCard key={article.id} article={article} variant="lead" compactOnPhone showCategory={false} />
            ))}
          </div>
        </section>

        <div className="container mx-auto px-4 md:px-6">
          <NewsSection title="Sports" href="/category/sports" articles={pick(articles, 5, 'Sports')} layout="wide" />
        </div>

        <div className="container mx-auto grid gap-10 px-4 md:grid-cols-3 md:gap-8 md:px-6">
          <NewsSection title="State" href="/category/state" articles={pick(articles, 4, 'State')} />
          <NewsSection title="Politics" href="/category/politics" articles={pick(articles, 4, 'Politics')} />
          <NewsSection title="Bureaucracy" href="/category/bureaucracy" articles={pick(articles, 4, 'Bureaucracy')} />
        </div>

        <div className="container mx-auto grid gap-10 px-4 md:grid-cols-3 md:gap-8 md:px-6">
          <NewsSection title="Film" href="/category/film" articles={pick(articles, 4, 'Film')} />
          <NewsSection title="Lifestyle" href="/category/lifestyle" articles={pick(articles, 4, 'Lifestyle')} />
          <NewsSection title="Health" href="/category/health" articles={pick(articles, 4, 'Health')} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
