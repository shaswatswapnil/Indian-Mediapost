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
import { cn } from '@/lib/utils';
import { BreakingBar } from './breaking-bar';
import { CategoryMenu } from './category-menu';
import { SearchDialog } from './search-dialog';

const navItemClass = 'flex h-11 items-center border-b-[3px] border-transparent pt-[3px] hover:border-foreground';

export function Header() {
  const pathname = usePathname();
  const date = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <>
      <header className="bg-white">
        <div className="container mx-auto grid grid-cols-[1fr_auto_1fr] items-center px-4 py-2 md:px-6 md:py-3">
          <div className="-ml-3 flex items-center">
            <CategoryMenu pathname={pathname} />
            <SearchDialog />
          </div>
          <Link href="/">
            <Image
              src="/branding/logo1.jpeg"
              alt="The Indian Mediapost"
              width={895}
              height={248}
              priority
              sizes="(max-width: 768px) 160px, 250px"
              className="h-auto w-[160px] md:w-[250px]"
            />
          </Link>
          <p className="hidden text-right text-sm leading-snug text-muted-foreground md:block">
            {date}
            <br />
            New Delhi, India
          </p>
        </div>
      </header>

      {/* Outside <header> so it can stay visible for the whole page, not just the masthead. */}
      <nav aria-label="Main sections" className="sticky top-0 z-40 border-y border-foreground bg-white">
        <div className="container mx-auto flex justify-center px-4 md:px-6">
          <ul className="flex items-center gap-x-6 overflow-x-auto text-sm font-semibold">
            {mainCategories.map(item => {
              const isCurrent = pathname === item.href;
              return (
                <li key={item.name} className="flex-shrink-0">
                  <Link
                    href={item.href}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={cn(navItemClass, isCurrent && 'border-primary text-primary hover:border-primary')}
                  >
                    {item.name}
                  </Link>
                </li>
              );
            })}
            <li className="flex-shrink-0">
              <DropdownMenu>
                <DropdownMenuTrigger className={cn(navItemClass, 'gap-1')}>
                  MORE <ChevronDown className="h-4 w-4" aria-hidden />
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
        </div>
      </nav>

      <BreakingBar />
    </>
  );
}
