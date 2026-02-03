import { articles } from '@/lib/data';
import { notFound } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Footer } from '@/components/layout/footer';
import { ArticleCard } from '@/components/article-card';
import { categories as headerCategories } from '@/components/layout/header';

// Helper to format category name for display
function getCategoryName(slug: string): string {
    const category = headerCategories.find(c => c.href.endsWith(slug));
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

export default function CategoryPage({ params }: { params: { categoryName: string } }) {
    const categorySlug = params.categoryName.toLowerCase();
    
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
            <main className="container mx-auto flex-1 px-4 py-8 md:px-6">
                <h1 className="font-headline text-4xl font-bold border-b-4 border-black pb-2 mb-8">
                    {categoryDisplayName}
                </h1>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {categoryArticles.map((article) => (
                        <ArticleCard key={article.id} article={article} showImage={true} />
                    ))}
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
