import Link from 'next/link';
import { articles } from '@/lib/data';

/** Shows the newest story marked `breaking: true` in the data, or nothing. */
export function BreakingBar() {
  const [story] = articles
    .filter(article => article.breaking)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  if (!story) return null;

  return (
    <div className="bg-primary text-primary-foreground">
      <div className="container mx-auto flex items-baseline gap-3 px-4 py-2 md:px-6">
        <span className="text-xs font-bold uppercase tracking-wide">Breaking</span>
        <Link href={`/article/${story.id}`} className="font-semibold leading-snug hover:underline">
          {story.title}
        </Link>
      </div>
    </div>
  );
}
