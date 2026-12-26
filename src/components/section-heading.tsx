import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

type SectionHeadingProps = { title: string; href?: string; children?: ReactNode };

export function SectionHeading({ title, href, children }: SectionHeadingProps) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4 border-b-2 border-foreground pb-3">
      <h2 className="font-headline text-3xl font-black leading-none sm:text-4xl">
        {title}
        <span aria-hidden className="text-primary">.</span>
      </h2>
      {children}
      {href && (
        <Link
          href={href}
          aria-label={`See all ${title}`}
          className="group inline-flex min-h-6 flex-shrink-0 items-center gap-1 text-sm font-bold hover:text-primary"
        >
          See all
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
        </Link>
      )}
    </div>
  );
}
