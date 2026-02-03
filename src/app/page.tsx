import { ArticleCard } from '@/components/article-card';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { articles } from '@/lib/data';
import { Separator } from '@/components/ui/separator';
import Image from 'next/image';
import Link from 'next/link';
import { getImageData } from '@/lib/utils';

export default function Home() {
  // Article selection logic
  const mainArticle = articles.find(a => a.id === '1') || articles[0];
  const featuredArticles = articles.filter(a => ['2', '5', '4', '21'].includes(a.id));
  
  const nationalArticles = articles.filter(a => a.category === 'National').slice(0, 5);
  const worldArticles = articles.filter(a => a.category === 'World' && a.id !== mainArticle.id).slice(0, 4);
  
  const businessArticles = articles.filter(a => a.category === 'Business').slice(0, 4);
  const techArticles = articles.filter(a => a.category === 'Technology').slice(0, 4);
  
  const sportsArticles = articles.filter(a => a.category === 'Sports').slice(0, 4);

  const opinionArticles = articles.filter(a => a.category === 'Opinion');
  const lifestyleAndHealth = articles.filter(a => a.category === 'Lifestyle' || a.category === 'Health' || a.category === 'Film');


  const { url: mainArticleImageUrl, hint: mainArticleImageHint } = getImageData(mainArticle.imageId);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto flex-1 px-4 py-8 md:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          {/* Main content */}
          <div className="lg:col-span-2">
            <section className="border-b pb-8">
                <h2 className="font-headline text-4xl font-bold hover:underline">
                  <Link href={`/article/${mainArticle.id}`}>{mainArticle.title}</Link>
                </h2>
                <p className="mt-2 text-lg text-muted-foreground">{mainArticle.content.substring(0, 150)}...</p>
                <div className="mt-4 relative h-[32rem] w-full">
                  <Image src={mainArticleImageUrl} alt={mainArticle.title} fill className="object-cover" data-ai-hint={mainArticleImageHint} priority sizes="(max-width: 768px) 100vw, 66vw"/>
                </div>
                 <p className="mt-2 text-xs text-muted-foreground">By {mainArticle.author}</p>
            </section>
            
            <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
              {featuredArticles.map(article => (
                <ArticleCard key={article.id} article={article} variant="default" showImage={true} />
              ))}
            </section>
            
            <Separator className="my-8" />
            
            <section>
                <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">National</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    {nationalArticles.map(article => (
                        <ArticleCard key={article.id} article={article} showImage={true} />
                    ))}
                </div>
            </section>
            
            <Separator className="my-8" />
            
            <section>
                <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">World</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {worldArticles.map(article => (
                        <ArticleCard key={article.id} article={article} showImage={true} />
                    ))}
                </div>
            </section>

            <Separator className="my-8" />

            <section className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
                <div>
                    <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">Business</h2>
                    <div className="space-y-6">
                        {businessArticles.slice(0,1).map(article => (
                            <ArticleCard key={article.id} article={article} showImage={true} />
                        ))}
                        {businessArticles.slice(1,4).map(article => (
                            <ArticleCard key={article.id} article={article} variant='small' />
                        ))}
                    </div>
                </div>
                <div>
                    <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">Technology</h2>
                     <div className="space-y-6">
                        {techArticles.slice(0,1).map(article => (
                            <ArticleCard key={article.id} article={article} showImage={true} />
                        ))}
                        {techArticles.slice(1,4).map(article => (
                            <ArticleCard key={article.id} article={article} variant='small' />
                        ))}
                    </div>
                </div>
            </section>
            
            <Separator className="my-8" />
            
            <section>
                <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">Sports</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {sportsArticles.map(article => (
                        <ArticleCard key={article.id} article={article} showImage={true} />
                    ))}
                </div>
            </section>

          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <aside className="sticky top-8 space-y-8">
              <div>
                <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">Opinion</h2>
                <div className="space-y-6">
                    {opinionArticles.slice(0, 2).map(article => (
                       <ArticleCard key={article.id} article={article} variant="horizontal" showImage={false} />
                    ))}
                    {opinionArticles.slice(2, 6).map(article => (
                      <ArticleCard key={article.id} article={article} variant="small" showImage={false} />
                    ))}
                </div>
              </div>

              <div>
                <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">Lifestyle, Health & Film</h2>
                 <div className="space-y-4">
                    {lifestyleAndHealth.slice(0, 10).map(article => (
                      <ArticleCard key={article.id} article={article} variant="small" showImage={false} />
                    ))}
                 </div>
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
