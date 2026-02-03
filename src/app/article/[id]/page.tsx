import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { articles } from '@/lib/data';
import { getImageData } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';
import { ArticleCard } from '@/components/article-card';

export default function ArticlePage({ params }: { params: { id: string } }) {
  const article = articles.find((a) => a.id === params.id);

  if (!article) {
    notFound();
  }

  const { url: imageUrl, hint: imageHint } = getImageData(article.imageId);
  const relatedArticles = articles.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="container mx-auto flex-1 px-4 py-8 md:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <article>
              <h1 className="font-headline text-4xl font-bold md:text-5xl">{article.title}</h1>
              <p className="mt-4 text-lg text-muted-foreground">By {article.author}</p>
              <p className="text-sm text-muted-foreground">{new Date(article.date).toLocaleDateString('en-US', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric',
              })}</p>
              
              <div className="my-6 relative h-[24rem] md:h-[32rem] w-full">
                <Image src={imageUrl} alt={article.title} fill className="object-cover" data-ai-hint={imageHint} priority sizes="(max-width: 768px) 100vw, 66vw"/>
              </div>

              <div className="prose prose-lg max-w-none text-black">
                {article.content.split('\n').map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
              </div>
            </article>
          </div>
          
          <div className="lg:col-span-1">
             <aside className="sticky top-8">
               <h2 className="font-headline text-2xl font-bold border-b-4 border-black pb-2 mb-6">
                 <Link href={`/category/${article.category.toLowerCase()}`} className="hover:underline">
                    More in {article.category}
                 </Link>
               </h2>
               <div className="space-y-6">
                 {relatedArticles.map(related => (
                   <ArticleCard key={related.id} article={related} variant="horizontal" showImage={false} />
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
