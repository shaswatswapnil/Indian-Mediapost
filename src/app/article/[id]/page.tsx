import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { articles } from '@/lib/data';
import { getReadingMinutes, getSummaryAndBody } from '@/lib/article';
import { siteName } from '@/lib/site';
import { getImageData } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { ArticleCard } from '@/components/article-card';
import { ShareButtons } from '@/components/share-buttons';

type ArticlePageProps = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { id } = await params;
  const article = articles.find(a => a.id === id);
  if (!article) return { title: 'Story not found' };

  const description = getSummaryAndBody(article).summary ?? article.content;
  const image = getImageData(article.imageId).url;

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
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: article.title, description, images: [image] },
  };
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { id } = await params;
  const article = articles.find(a => a.id === id);

  if (!article) {
    notFound();
  }

  const { url: imageUrl, hint: imageHint } = getImageData(article.imageId);
  const { summary, body } = getSummaryAndBody(article);
  const categoryHref = `/category/${article.category.toLowerCase()}`;
  const relatedArticles = articles.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto flex-1 bg-white px-4 py-8 md:px-6 shadow-sm">
        <div className="mx-auto max-w-3xl">
          <article>
            <Link
              href={categoryHref}
              className="inline-block border-b-2 border-primary pb-0.5 text-sm font-bold uppercase tracking-wider hover:border-foreground"
            >
              {article.category}
            </Link>
            <h1 className="mt-4 font-headline text-4xl font-bold md:text-5xl lg:text-6xl">{article.title}</h1>
            {summary && <p className="mt-4 text-xl leading-relaxed text-foreground/80">{summary}</p>}

            <div className="mt-6 flex flex-col gap-4 border-y border-border py-4 sm:flex-row sm:items-center sm:justify-between">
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
              <ShareButtons title={article.title} />
            </div>

            <figure className="my-8">
              <div className="relative h-56 w-full sm:h-[24rem] md:h-[28rem]">
                <Image
                  src={imageUrl}
                  alt={article.imageCaption ?? ''}
                  fill
                  className="object-cover"
                  data-ai-hint={imageHint}
                  priority
                  sizes="(max-width: 768px) 100vw, 768px"
                />
              </div>
              <figcaption className="mt-2 text-sm text-muted-foreground">
                {article.imageCaption ?? 'Representational image'}
                {article.imageCredit && ` | Photo: ${article.imageCredit}`}
              </figcaption>
            </figure>

            <div className="prose prose-lg max-w-[42.5rem] text-foreground md:prose-xl">
              {body.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-6">{paragraph}</p>
              ))}
            </div>
          </article>

          <Separator className="my-12" />

          <aside>
            <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">
              <Link href={categoryHref} className="hover:underline">
                More in {article.category}
              </Link>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {relatedArticles.map(related => (
                <ArticleCard key={related.id} article={related} variant="default" showImage={true} />
              ))}
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </div>
  );
}
