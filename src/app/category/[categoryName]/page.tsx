import { articles } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ArticleCard } from '@/components/article-card';
import { allCategories } from '@/lib/categories';

// Helper to format category name for display
function getCategoryName(slug: string): string {
    const category = allCategories.find(c => c.href.endsWith(slug));
    if (category) {
        // Capitalize each word for display
        return category.name
          .toLowerCase()
          .split(' ')
          .map(word => word.charAt(0).toUpperCase() + word.slice(1))
          .join(' ');
    }
    // Fallback for categories not in header or direct slugs like 'politics'
    return slug.charAt(0).toUpperCase() + slug.slice(1);
}

export default async function CategoryPage({ params }: { params: Promise<{ categoryName: string }> }) {
    const categorySlug = (await params).categoryName.toLowerCase();
    
    const categoryArticles = articles.filter(
        (article) => article.category.toLowerCase() === categorySlug
    );

    if (categoryArticles.length === 0) {
        notFound();
    }

    const categoryDisplayName = getCategoryName(categorySlug);

    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="container mx-auto flex-1 px-4 py-8 md:px-6 md:py-12">
                <h1 className="mb-8 border-b-2 border-foreground pb-4 font-headline text-5xl font-black leading-none md:text-7xl">
                    {categoryDisplayName}
                    <span aria-hidden className="text-primary">.</span>
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {categoryArticles.map((article, index) =>
                        index === 0 ? (
                            <ArticleCard
                                key={article.id}
                                article={article}
                                variant="overlay"
                                size="lg"
                                showCategory={false}
                                className="min-h-[26rem] md:col-span-2 lg:row-span-2"
                            />
                        ) : (
                            <ArticleCard key={article.id} article={article} showCategory={false} />
                        ),
                    )}
                </div>
            </main>
            <Footer />
        </div>
    );
}

export async function generateStaticParams() {
  const allCategories = [...new Set(articles.map(a => a.category.toLowerCase()))];
 
  return allCategories.map(categoryName => ({
    categoryName,
  }));
}
