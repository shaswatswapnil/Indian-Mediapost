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
  const mainStory = articles.find(a => a.id === '5') || articles[0];
  const topStoriesRight = articles.filter(a => ['1', '21'].includes(a.id));
  
  const featuredStories = articles.filter(a => ['2', '3', '4', '8'].includes(a.id));

  const opinionArticles = articles.filter(a => a.category === 'Opinion').slice(0, 5);

  const businessAndTech = articles.filter(a => a.category === 'Business' || a.category === 'Technology').slice(0, 5);

  const moreNews = articles.filter(a => ['14', '23', '34', '37', '41', '54'].includes(a.id));

  const { url: mainStoryImageUrl, hint: mainStoryImageHint } = getImageData(mainStory.imageId);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto flex-1 bg-white px-4 py-8 md:px-6 shadow-sm">
        
        {/* Top Section */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 border-b pb-8">
          <div className="lg:col-span-2">
              <Link href={`/article/${mainStory.id}`}>
                <div className="relative h-80 md:h-[30rem] w-full mb-4">
                  <Image src={mainStoryImageUrl} alt={mainStory.title} fill className="object-cover" data-ai-hint={mainStoryImageHint} priority sizes="(max-width: 1024px) 100vw, 66vw"/>
                </div>
              </Link>
              <h2 className="font-headline text-3xl md:text-4xl font-bold hover:underline">
                <Link href={`/article/${mainStory.id}`}>{mainStory.title}</Link>
              </h2>
              <p className="mt-2 text-lg text-muted-foreground line-clamp-3">{mainStory.content}</p>
              <p className="mt-2 text-sm text-muted-foreground">By {mainStory.author}</p>
          </div>
          <div className="space-y-6">
            {topStoriesRight.map((article, index) => (
              <div key={article.id}>
                <ArticleCard article={article} variant="horizontal" showImage={true} />
                {index < topStoriesRight.length -1 && <Separator className="mt-6" />}
              </div>
            ))}
          </div>
        </section>

        {/* Featured Section */}
        <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 py-8 border-b">
          {featuredStories.map(article => (
            <ArticleCard key={article.id} article={article} showImage={true} variant='default'/>
          ))}
        </section>

        {/* Main Content Body */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-x-12 py-8">
            {/* Left Rail */}
            <div className="lg:col-span-2">
                <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">More News</h2>
                <div className="space-y-8">
                  {moreNews.map(article => (
                      <ArticleCard key={article.id} article={article} variant="horizontal" showImage={true} />
                  ))}
                </div>
            </div>

            {/* Right Rail */}
            <div className="mt-8 lg:mt-0">
                <div className="space-y-8">
                    <div>
                        <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">Opinion</h2>
                        <div className="space-y-6">
                            {opinionArticles.map(article => (
                               <ArticleCard key={article.id} article={article} variant="minimal" showImage={false} />
                            ))}
                        </div>
                    </div>
                    <div>
                        <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">Business & Tech</h2>
                        <div className="space-y-6">
                          {businessAndTech.map(article => (
                            <ArticleCard key={article.id} article={article} variant="small" showImage={false} />
                          ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>

      </main>
      <Footer />
    </div>
  );
}
