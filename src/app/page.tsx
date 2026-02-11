import { ArticleCard } from '@/components/article-card';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { articles } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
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

  const { url: mainStoryImageUrl, hint: mainStoryImageHint } = getImageData(mainStory.imageId);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto flex-1 border-x border-border bg-white px-4 py-6 sm:py-8 md:px-6">
        <section className="border-b-2 border-black pb-6 sm:pb-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="order-2 space-y-4 lg:order-none lg:col-span-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Top News
              </div>
              <div className="divide-y divide-border">
                {topNews.map(article => (
                  <div key={article.id} className="py-4">
                    <ArticleCard article={article} variant="horizontal" showImage={true} />
                  </div>
                ))}
              </div>
            </div>

            <div className="order-1 lg:order-none lg:col-span-6 lg:border-x lg:border-border lg:px-6">
              <Link href={`/article/${mainStory.id}`}>
                <div className="relative h-56 w-full sm:h-80 lg:h-96">
                  <Image
                    src={mainStoryImageUrl}
                    alt={mainStory.title}
                    fill
                    className="object-cover"
                    data-ai-hint={mainStoryImageHint}
                    priority
                    sizes="(max-width: 1024px) 100vw, 60vw"
                  />
                </div>
              </Link>
              <div className="mt-4 space-y-3">
                <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
                  {mainStory.category}
                </p>
                <h2 className="font-headline text-3xl font-bold leading-tight md:text-4xl">
                  <Link href={`/article/${mainStory.id}`} className="hover:underline">
                    {mainStory.title}
                  </Link>
                </h2>
                <p className="text-base text-muted-foreground line-clamp-3">
                  {mainStory.content}
                </p>
                <p className="text-xs text-muted-foreground">By {mainStory.author}</p>
              </div>
            </div>

            <div className="order-3 space-y-4 lg:order-none lg:col-span-3">
              <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Latest
              </div>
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

        <section className="border-b py-6 sm:py-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredStories.map((article, index) => (
              <div key={article.id} className={`space-y-3 ${index > 0 ? 'lg:border-l lg:border-border lg:pl-6' : ''}`}>
                <ArticleCard article={article} showImage={true} variant="default" />
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-10 py-6 sm:py-8 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className="font-headline text-2xl font-bold tracking-tight">National</h2>
                <Link href="/category/national" className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:underline">
                  See all
                </Link>
              </div>
              <div className="mt-6 space-y-6">
                {nationalArticles.map(article => (
                  <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} />
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className="font-headline text-2xl font-bold tracking-tight">International</h2>
                <Link href="/category/world" className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:underline">
                  See all
                </Link>
              </div>
              <div className="mt-6 space-y-6">
                {worldArticles.map(article => (
                  <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} />
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className="font-headline text-2xl font-bold tracking-tight">Business & Tech</h2>
                <Link href="/category/business" className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:underline">
                  See all
                </Link>
              </div>
              <div className="mt-6 space-y-6">
                {businessTechArticles.map(article => (
                  <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} />
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <div className="flex items-end justify-between border-b-2 border-black pb-2">
                <h2 className="font-headline text-2xl font-bold tracking-tight">Sports</h2>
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
                <h2 className="font-headline text-2xl font-bold tracking-tight">Opinion</h2>
              </div>
              <div className="mt-6 space-y-6">
                {opinionArticles.map(article => (
                  <ArticleCard key={article.id} article={article} variant="compact" showImage={true} />
                ))}
              </div>
            </div>

            <div>
              <div className="border-b-2 border-black pb-2">
                <h2 className="font-headline text-2xl font-bold tracking-tight">Arts & Lifestyle</h2>
              </div>
              <div className="mt-6 space-y-6">
                {artsLifestyleArticles.map(article => (
                  <ArticleCard key={article.id} article={article} variant="compact" showImage={true} />
                ))}
              </div>
            </div>

            <div>
              <div className="border-b-2 border-black pb-2">
                <h2 className="font-headline text-2xl font-bold tracking-tight">Most Read</h2>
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
            <h2 className="font-headline text-2xl font-bold tracking-tight">State & Politics</h2>
            <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">In Focus</div>
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-6">
              {stateArticles.map(article => (
                <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} />
              ))}
            </div>
            <div className="space-y-6">
              {politicsArticles.map(article => (
                <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} />
              ))}
            </div>
          </div>
        </section>

        <section className="border-t py-8 sm:py-10">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-headline text-2xl font-bold tracking-tight">Investigations & Originals</h2>
            <div className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Deep Dive</div>
          </div>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
            {originalArticles.map(article => (
              <ArticleCard key={article.id} article={article} showImage={true} />
            ))}
          </div>
        </section>

        <section className="border-t py-8 sm:py-10">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="font-headline text-2xl font-bold tracking-tight">Bureaucracy Watch</h2>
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
            <h2 className="font-headline text-2xl font-bold tracking-tight">Film, Lifestyle & Health</h2>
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
                <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
