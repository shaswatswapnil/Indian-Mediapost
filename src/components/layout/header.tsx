'use client';

import { Search, Menu, ChevronDown } from 'lucide-react';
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

export function Header() {
  const pathname = usePathname();
  const today = new Date();
  const date = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between py-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <button><Menu className="h-5 w-5" /></button>
            <button><Search className="h-5 w-5" /></button>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <DropdownMenu>
              <DropdownMenuTrigger className="flex items-center gap-1 hover:underline focus:outline-none">
                Language <ChevronDown className="h-4 w-4" />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem asChild>
                  <Link href="/">English</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/">Hindi</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/">International</Link>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <div className="flex items-center gap-3 text-muted-foreground">
              <a href="tel:+911112223333" aria-label="Call">
                <Image src="/branding/telephone.png" alt="Phone" width={20} height={20} className="h-5 w-5" />
              </a>
              <a href="mailto:info@indianmediapost.com" aria-label="Email">
                <Image src="/branding/email.png" alt="Email" width={20} height={20} className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Facebook">
                <Image src="/branding/facebook.png" alt="Facebook" width={20} height={20} className="h-5 w-5" />
              </a>
              <a href="#" aria-label="Instagram">
                <Image src="/branding/instagram.png" alt="Instagram" width={20} height={20} className="h-5 w-5" />
              </a>
              <a href="#" aria-label="X (Twitter)">
                <Image src="/branding/twitter.png" alt="X (Twitter)" width={20} height={20} className="h-5 w-5" />
              </a>
              <a href="#" aria-label="YouTube">
                <Image src="/branding/youtube.png" alt="YouTube" width={20} height={20} className="h-5 w-5" />
              </a>
              <a href="#" aria-label="LinkedIn">
                <Image src="/branding/linkedin.png" alt="LinkedIn" width={20} height={20} className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between py-4">
            <div className="text-sm hidden md:block">{date}<br/>Today’s Paper</div>
            <div className="text-center order-first md:order-none">
              <Link href="/" className="inline-flex items-center justify-center">
                <Image
                  src="/branding/logo1.jpeg"
                  alt="The Indian Mediapost"
                  width={895}
                  height={233}
                  priority
                  sizes="(max-width: 768px) 260px, 520px"
                  className="h-auto w-[260px] md:w-[520px] mix-blend-multiply"
                />
              </Link>
            </div>
            <div className="text-sm hidden md:block text-right">
                <span>32°C</span><br/><span>New Delhi, India</span>
            </div>
        </div>
      </div>
      <div className="border-t border-b-2 border-black bg-white">
        <div className="container mx-auto px-4 md:px-6">
            <nav className="flex justify-center items-center h-12">
              <ul className="flex items-center gap-x-6 text-sm font-semibold overflow-x-auto">
                {mainCategories.map(item => (
                  <li key={item.name} className="flex-shrink-0">
                    <Link
                      href={item.href}
                      className={pathname === item.href ? 'underline underline-offset-4' : 'hover:underline'}
                      aria-current={pathname === item.href ? 'page' : undefined}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
                <li className="flex-shrink-0">
                  <DropdownMenu>
                    <DropdownMenuTrigger className="flex items-center gap-1 font-semibold text-sm hover:underline focus:outline-none">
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
    </header>
  );
}
