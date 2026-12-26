'use client';

import { ChevronDown } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { mainCategories, moreCategories } from '@/lib/categories';
import { articles } from '@/lib/data';
import { SocialLinks } from '@/components/social-links';
import { CategoryMenu } from './category-menu';
import { NewsTicker } from './news-ticker';
import { SearchDialog } from './search-dialog';

export function Header() {
  const pathname = usePathname();
  const today = new Date();
  const date = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
  const marqueeItems = [...articles]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 10);

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <div className="-ml-3 flex items-center">
            <CategoryMenu pathname={pathname} />
            <SearchDialog />
          </div>
          <SocialLinks className="hidden md:flex" />
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between py-4">
            <div className="hidden md:block text-sm font-semibold text-foreground">
              {date}<br/>Today’s Paper
            </div>
            <div className="text-center order-first md:order-none">
              <Link href="/" className="inline-flex items-center justify-center">
                <Image
                  src="/branding/logo1.jpeg"
                  alt="The Indian Mediapost"
                  width={680}
                  height={177}
                  priority
                  sizes="(max-width: 768px) 200px, 360px"
                  className="h-auto w-[200px] md:w-[360px] mix-blend-multiply"
                />
              </Link>
            </div>
            <div className="hidden md:block text-right text-sm font-semibold text-foreground">
                New Delhi, India
            </div>
        </div>
      </div>
      <div className="border-t border-b-2 border-border" style={{ backgroundColor: '#F2A12B' }}>
        <div className="container mx-auto px-4 md:px-6">
            <nav className="flex justify-center items-center h-12 text-foreground">
              <ul className="flex items-center gap-x-6 text-sm font-semibold overflow-x-auto">
                {mainCategories.map(item => (
                  <li key={item.name} className="flex-shrink-0">
                    <Link
                      href={item.href}
                      className={
                        pathname === item.href
                          ? 'font-bold underline underline-offset-4'
                          : 'hover:underline'
                      }
                      aria-current={pathname === item.href ? 'page' : undefined}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li className="flex-shrink-0">
                  <DropdownMenu>
                    <DropdownMenuTrigger className="flex items-center gap-1 font-semibold text-sm hover:underline">
                      MORE <ChevronDown className="h-4 w-4" />
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      {moreCategories.map(item => (
                        <DropdownMenuItem key={item.name} asChild>
                          <Link href={item.href} aria-current={pathname === item.href ? 'page' : undefined}>
                            {item.name}
                          </Link>
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
                </li>
              </ul>
            </nav>
        </div>
      </div>
      <NewsTicker items={marqueeItems} />
    </header>
  );
}
