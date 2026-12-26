'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { allCategories } from '@/lib/categories';

export function CategoryMenu({ pathname }: { pathname: string }) {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        aria-label="Open menu"
        className="flex h-11 w-11 items-center justify-center hover:text-primary"
      >
        <Menu className="h-5 w-5" />
      </SheetTrigger>
      <SheetContent side="left" className="overflow-y-auto">
        <SheetHeader className="text-left">
          <SheetTitle className="font-headline text-3xl font-black">Sections</SheetTitle>
          <SheetDescription className="sr-only">Browse news by category</SheetDescription>
        </SheetHeader>
        <nav aria-label="All sections" className="mt-4">
          <ul className="divide-y divide-border">
            {allCategories.map(item => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={pathname === item.href ? 'page' : undefined}
                  className="block py-3 font-headline text-lg font-extrabold hover:text-primary aria-[current=page]:text-primary"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </SheetContent>
    </Sheet>
  );
}
