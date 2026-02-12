import { ArticleCard } from '@/components/article-card';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { articles } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import { FeaturedCarousel } from '@/components/featured-carousel';
import Image from 'next/image';
import Link from 'next/link';
import { getImageData } from '@/lib/utils';

export default function Home() {
  const mainStory = articles.find(a => a.id === '5') || articles[0];
  const latestByDate = [...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );

  const topNews = latestByDate.filter(a => a.id !== mainStory.id).slice(0, 4);
  const latestUpdates = latestByDate.filter(a => a.id !== mainStory.id).slice(4, 10);
  const featuredStories = articles.filter(a => ['2', '3', '4', '8'].includes(a.id));

  const opinionArticles = articles.filter(a => a.category === 'Opinion').slice(0, 5);
  const nationalArticles = articles.filter(a => a.category === 'National' && a.id !== mainStory.id).slice(0, 3);
  const worldArticles = articles.filter(a => a.category === 'World').slice(0, 3);
  const businessTechArticles = articles.filter(a => ['Business', 'Technology'].includes(a.category)).slice(0, 3);
  const sportsArticles = articles.filter(a => a.category === 'Sports').slice(0, 3);
  const artsLifestyleArticles = articles.filter(a => ['Film', 'Lifestyle', 'Health'].includes(a.category)).slice(0, 4);
  const mostRead = latestByDate.filter(a => a.id !== mainStory.id).slice(0, 6);
  const stateArticles = articles.filter(a => a.category === 'State').slice(0, 4);
  const politicsArticles = articles.filter(a => a.category === 'Politics').slice(0, 4);
  const bureaucracyArticles = articles.filter(a => a.category === 'Bureaucracy').slice(0, 4);
  const originalArticles = articles.filter(a => a.category === 'Original').slice(0, 4);
  const filmArticles = articles.filter(a => a.category === 'Film').slice(0, 4);
  const lifestyleHealthArticles = articles.filter(a => ['Lifestyle', 'Health'].includes(a.category)).slice(0, 4);

  const sectionHeadingClass =
    "font-headline text-2xl font-bold tracking-tight sm:text-3xl relative inline-block pb-1 after:absolute after:left-0 after:bottom-0 after:h-[3px] after:w-12 after:bg-primary after:content-['']";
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

            <div className="order-1 lg:order-none lg:col-span-7 lg:border-x lg:border-border lg:px-8">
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
                    <h2 className="font-headline text-3xl font-bold leading-tight md:text-4xl">
                      Parliament Passes Controversial Digital Security Bill
                    </h2>
                  </div>
                  <div className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                    Now Playing
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-5">
                  {[
                    { src: '/video/video1.mp4', label: 'Interview Highlights' },
                    { src: '/video/video.mp4', label: 'Committee Briefing' },
                    { src: '/video/interview.mp4', label: 'Floor Debate' },
                    { src: '/video/video.mp4', label: 'Public Reaction' },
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
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-70" />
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
                {latestUpdates.map(article => (
                  <div key={article.id} className="py-3">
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
                <Link href="/category/national" className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:underline">
                  See all
                </Link>
              </div>
              <div className="mt-6 space-y-6">
                {nationalArticles.map(article => (
                  <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} imageFirst={true} />
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>International</h2>
                <Link href="/category/world" className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:underline">
                  See all
                </Link>
              </div>
              <div className="mt-6 space-y-6">
                {worldArticles.map(article => (
                  <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} imageFirst={true} />
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>Business & Tech</h2>
                <Link href="/category/business" className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:underline">
                  See all
                </Link>
              </div>
              <div className="mt-6 space-y-6">
                {businessTechArticles.map(article => (
                  <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} imageFirst={true} />
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>Sports</h2>
                <Link href="/category/sports" className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:underline">
                  See all
                </Link>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
                {sportsArticles.map(article => (
                  <ArticleCard key={article.id} article={article} showImage={true} />
                ))}
              </div>
            </div>
          </div>

          <aside className="space-y-10 lg:col-span-4">
            <div>
              <div className="border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>Opinion</h2>
              </div>
              <div className="mt-6 space-y-6">
                {opinionArticles.map(article => (
                  <ArticleCard key={article.id} article={article} variant="compact" showImage={true} />
                ))}
              </div>
            </div>

            <div>
              <div className="border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>Arts & Lifestyle</h2>
              </div>
              <div className="mt-6 space-y-6">
                {artsLifestyleArticles.map(article => (
                  <ArticleCard key={article.id} article={article} variant="compact" showImage={true} />
                ))}
              </div>
            </div>

            <div>
              <div className="border-b-2 border-black pb-2">
                <h2 className={sectionHeadingClass}>Most Read</h2>
              </div>
              <ol className="mt-6 space-y-4">
                {mostRead.map((article, index) => {
                  const imageData = getImageData(article.imageId);
                  return (
                    <li key={article.id} className="flex gap-4">
                      <span className="font-headline text-2xl text-muted-foreground">{index + 1}</span>
                      <div className="flex flex-1 items-start gap-3">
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
              </ol>
            </div>
          </aside>
        </section>

        <section className="border-t-2 border-black py-8 sm:py-10">
          <div className="mb-8 flex items-end justify-between">
            <h2 className={sectionHeadingClass}>State & Politics</h2>
            <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">In Focus</div>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              {stateArticles.map(article => (
                <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} imageFirst={true} />
              ))}
            </div>
            <div className="space-y-6">
              {politicsArticles.map(article => (
                <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} imageFirst={true} />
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
            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
              {originalArticles.map(article => (
                <ArticleCard key={article.id} article={article} showImage={true} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t py-8 sm:py-10">
          <div className="mb-8 flex items-end justify-between">
            <h2 className={sectionHeadingClass}>Bureaucracy Watch</h2>
            <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Explainer</div>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
            {bureaucracyArticles.map(article => (
              <ArticleCard key={article.id} article={article} variant="compact" showImage={true} />
            ))}
          </div>
        </section>

        <section className="border-t py-8 sm:py-10">
          <div className="mb-8 flex items-end justify-between">
            <h2 className={sectionHeadingClass}>Film, Lifestyle & Health</h2>
            <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Culture</div>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              {filmArticles.map(article => (
                <ArticleCard key={article.id} article={article} showImage={true} />
              ))}
            </div>
            <div className="space-y-6">
              {lifestyleHealthArticles.map(article => (
                <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} imageFirst={true} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
