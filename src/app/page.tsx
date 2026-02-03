import { ArticleCard } from '@/components/article-card';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { articles } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import Link from 'next/link';
import { getImageData } from '@/lib/utils';

export default function Home() {
  const [mainArticle, opinionArticle1, opinionArticle2, ...otherArticles] = articles;
  const { url: mainArticleImageUrl, hint: mainArticleImageHint } = getImageData(mainArticle.imageId);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto flex-1 px-4 py-8 md:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2">
            <section className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div className="md:col-span-2 border-b pb-8">
                <h2 className="font-headline text-4xl font-bold hover:underline">
                  <Link href={`/article/${mainArticle.id}`}>{mainArticle.title}</Link>
                </h2>
                <p className="mt-2 text-lg text-muted-foreground">{mainArticle.content.substring(0, 150)}...</p>
                <div className="mt-4 relative h-[32rem] w-full">
                  <Image src={mainArticleImageUrl} alt={mainArticle.title} fill className="object-cover" data-ai-hint={mainArticleImageHint} priority sizes="(max-width: 768px) 100vw, 66vw"/>
                </div>
                 <p className="mt-2 text-xs text-muted-foreground">By {mainArticle.author}</p>
              </div>

              <ArticleCard article={otherArticles[0]} variant="default" showImage={true} />
              <div className='space-y-4'>
                <ArticleCard article={otherArticles[1]} variant="small" showImage={false} />
                <ArticleCard article={otherArticles[2]} variant="small" showImage={false} />
              </div>
            </section>
            
            <Separator className="my-8" />
            
            <section>
                <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">Latest News</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {otherArticles.slice(3, 6).map(article => (
                        <ArticleCard key={article.id} article={article} showImage={true} />
                    ))}
                </div>
            </section>
            
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <aside className="sticky top-8">
              <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">Opinion</h2>
              <div className="space-y-6">
                  <ArticleCard article={opinionArticle1} variant="horizontal" showImage={false} />
                  <ArticleCard article={opinionArticle2} variant="horizontal" showImage={false} />
                  {articles.slice(5,10).map(article=>(
                      <ArticleCard key={article.id} article={article} variant="small" showImage={false} />
                  ))}
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
