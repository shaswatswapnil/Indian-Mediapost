import { ArticleCard } from '@/components/article-card';
import { CategoryIcon } from '@/components/category-icon';
import { FeaturedArticle } from '@/components/featured-article';
import { Footer } from '@/components/layout/footer';
import { Header } from '@/components/layout/header';
import { articles } from '@/lib/data';

export default function Home() {
  const [featuredArticle, ...otherArticles] = articles;

  const categories = [
    { name: 'World', articles: otherArticles.filter((a) => a.category === 'World') },
    { name: 'Business', articles: otherArticles.filter((a) => a.category === 'Business') },
    { name: 'Technology', articles: otherArticles.filter((a) => a.category === 'Technology') },
    { name: 'Sports', articles: otherArticles.filter((a) => a.category === 'Sports') },
    { name: 'Politics', articles: otherArticles.filter((a) => a.category === 'Politics') },
  ].filter((c) => c.articles.length > 0);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <div className="container mx-auto px-4 py-8 md:px-6">
          {featuredArticle && (
            <section className="mb-12">
              <FeaturedArticle article={featuredArticle} />
            </section>
          )}

          <div className="grid gap-16">
            {categories.map((category) => (
              <section key={category.name}>
                <div className="mb-8 flex items-center gap-3 border-b-2 border-primary pb-2">
                  <CategoryIcon category={category.name} className="h-7 w-7 text-primary" />
                  <h2 className="font-headline text-3xl font-bold text-foreground">
                    {category.name}
                  </h2>
                </div>
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                  {category.articles.map((article) => (
                    <ArticleCard key={article.id} article={article} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
