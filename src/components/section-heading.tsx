import Link from 'next/link';
import { cn } from '@/lib/utils';

type SectionHeadingProps = {
  title: string;
  href?: string;
  accent?: 'primary' | 'highlight';
};

export function SectionHeading({ title, href, accent = 'primary' }: SectionHeadingProps) {
  return (
    <div className="relative mb-5 flex items-baseline justify-between gap-4 border-t border-current pt-3">
      <span
        aria-hidden
        className={cn('absolute left-0 top-0 h-1 w-14', accent === 'primary' ? 'bg-primary' : 'bg-highlight')}
      />
      <h2 className="font-headline text-2xl font-bold tracking-tight">{title}</h2>
      {href && (
        <Link
          href={href}
          aria-label={`See all ${title}`}
          className="inline-flex min-h-6 flex-shrink-0 items-center text-sm font-semibold hover:text-primary hover:underline"
        >
          See all
        </Link>
      )}
    </div>
  );
}
