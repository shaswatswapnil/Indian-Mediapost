import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { articles } from '@/lib/data';
import { getReadingMinutes, getSummaryAndBody } from '@/lib/article';
import { siteName } from '@/lib/site';
import { getImageData } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { ArticleCard } from '@/components/article-card';
import { ListenButton } from '@/components/listen-button';
import { ShareButtons } from '@/components/share-buttons';
import { StoryImage } from '@/components/story-image';

type ArticlePageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { id } = await params;
  const article = articles.find(a => a.id === id);
  if (!article) return { title: 'Story not found' };

  const description = getSummaryAndBody(article).summary ?? article.content;
  const image = getImageData(article.imageId)?.url;
  const images = image ? [image] : undefined;

  return {
    title: article.title,
    description,
    openGraph: {
      type: 'article',
      siteName,
      title: article.title,
      description,
      publishedTime: article.date,
      authors: [article.author],
      section: article.category,
      images,
    },
    twitter: { card: 'summary_large_image', title: article.title, description, images },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;
  const article = articles.find(a => a.id === id);

  if (!article) {
    notFound();
  }

  const image = getImageData(article.imageId);
  const { summary, body } = getSummaryAndBody(article);
  const categoryHref = `/category/${article.category.toLowerCase()}`;
  const relatedArticles = articles.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <div aria-hidden className="reading-progress fixed inset-x-0 top-0 z-50 h-1 bg-brand" />
      <main className="container mx-auto flex-1 px-4 py-8 md:px-6 md:py-12">
        <div className="mx-auto max-w-4xl">
          <article>
            <Link
              href={categoryHref}
              className="inline-block text-sm font-bold uppercase tracking-wide text-primary hover:underline"
            >
              {article.category}
            </Link>
            <h1 className="mt-4 font-headline text-4xl font-black leading-[1.02] md:text-6xl lg:text-7xl">{article.title}</h1>
            {summary && <p className="mt-5 font-serif text-xl leading-relaxed text-muted-foreground md:text-2xl">{summary}</p>}

            <div className="mt-6 flex flex-col gap-4 border-y border-border py-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-semibold">By {article.author}</p>
                <p className="text-sm text-muted-foreground">
                  <time dateTime={article.date}>
                    {new Date(article.date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      timeZone: 'UTC',
                    })}
                  </time>
                  {' · '}
                  {getReadingMinutes(article.content)} min read
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <ListenButton text={`${article.title}. ${article.content}`} />
                <ShareButtons title={article.title} />
              </div>
            </div>

            {image && (
              <figure className="my-8">
                <div className="relative aspect-[3/2] w-full overflow-hidden bg-muted">
                  <StoryImage article={article} priority sizes="(max-width: 896px) 100vw, 896px" />
                </div>
                <figcaption className="mt-2 text-sm text-muted-foreground">
                  {article.imageCaption ?? image.caption ?? 'Representational image'}
                  {' | Photo: '}
                  <a href={image.creditUrl} target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
                    {image.credit}
                  </a>
                </figcaption>
              </figure>
            )}

            <div className="prose prose-lg mx-auto mt-8 max-w-[40rem] font-serif text-foreground md:prose-xl">
              {body.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-6">{paragraph}</p>
              ))}
            </div>
          </article>

          <Separator className="my-12" />

          <aside>
            <h2 className="mb-6 border-b-2 border-foreground pb-3 font-headline text-3xl font-black">
              <Link href={categoryHref} className="hover:text-primary">
                More in {article.category}
              </Link>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map(related => (
                <ArticleCard key={related.id} article={related} showCategory={false} />
              ))}
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
