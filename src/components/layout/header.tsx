import { BookOpen } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  return (
    <header className="border-b bg-card">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <BookOpen className="h-7 w-7 text-primary" />
          <span className="font-headline text-2xl font-bold text-foreground">
            NewsFeed
          </span>
        </Link>
      </div>
    </header>
  );
}
