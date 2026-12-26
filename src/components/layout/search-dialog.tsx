'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { articles } from '@/lib/data';

const MAX_RESULTS = 8;

function searchArticles(query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return [];

  return articles.filter(article => {
    const text = `${article.title} ${article.category} ${article.author}`.toLowerCase();
    return words.every(word => text.includes(word));
  });
}

export function SearchDialog() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');

  useEffect(() => {
    const openOnShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen(true);
      }
    };
    window.addEventListener('keydown', openOnShortcut);
    return () => window.removeEventListener('keydown', openOnShortcut);
  }, []);

  const matches = searchArticles(query);
  const results = matches.slice(0, MAX_RESULTS);

  const handleOpenChange = (next: boolean) => {
    setOpen(next);
    if (!next) setQuery('');
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (results.length === 0) return;
    router.push(`/article/${results[0].id}`);
    handleOpenChange(false);
  };

  let status = '';
  if (query.trim()) {
    if (matches.length === 0) status = 'No stories found. Try another word.';
    else if (matches.length > MAX_RESULTS) status = `Showing ${MAX_RESULTS} of ${matches.length} stories`;
    else status = `${matches.length} ${matches.length === 1 ? 'story' : 'stories'} found`;
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger
        aria-label="Search stories"
        aria-keyshortcuts="Meta+K Control+K"
        className="flex h-11 min-w-11 items-center justify-center gap-2 hover:text-primary"
      >
        <Search className="h-5 w-5" aria-hidden />
        <span aria-hidden className="hidden text-sm font-bold lg:inline">
          Search <kbd className="ml-1 border border-border px-1.5 py-0.5 font-body text-xs text-muted-foreground">Ctrl K</kbd>
        </span>
      </DialogTrigger>
      <DialogContent className="max-h-[85vh] overflow-y-auto">
        <DialogHeader className="text-left">
          <DialogTitle className="font-headline text-2xl">Search stories</DialogTitle>
          <DialogDescription>Search by headline, section or author.</DialogDescription>
        </DialogHeader>
        <form role="search" onSubmit={handleSubmit}>
          <Input
            type="search"
            aria-label="Search stories"
            placeholder="e.g. cricket"
            value={query}
            onChange={event => setQuery(event.target.value)}
          />
        </form>
        <p role="status" className="text-sm text-muted-foreground">
          {status}
        </p>
        {results.length > 0 && (
          <ul className="divide-y divide-border">
            {results.map(article => (
              <li key={article.id}>
                <Link
                  href={`/article/${article.id}`}
                  onClick={() => handleOpenChange(false)}
                  className="block py-3 hover:underline"
                >
                  <span className="block text-xs text-muted-foreground">{article.category}</span>
                  <span className="font-headline font-semibold">{article.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </DialogContent>
    </Dialog>
  );
}
