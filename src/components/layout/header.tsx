import { Search, Menu } from 'lucide-react';
import Link from 'next/link';

export function Header() {
  const today = new Date();
  const date = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const categories = [
    { name: 'TOP NEWS', href: '/' },
    { name: 'INTERNATIONAL', href: '/category/world' },
    { name: 'NATIONAL', href: '/category/national' },
    { name: 'STATE', href: '/category/state' },
    { name: 'SPORTS', href: '/category/sports' },
    { name: 'BUSINESS', href: '/category/business' },
    { name: 'TECH', href: '/category/technology' },
    { name: 'FILM', href: '/category/film' },
    { name: 'LIFESTYLE', href: '/category/lifestyle' },
    { name: 'HEALTH', href: '/category/health' },
    { name: 'BUREAUCRACY', href: '/category/bureaucracy' },
    { name: 'IMP ORIGINAL', href: '/category/original' },
    { name: 'VIEWS AND ANALYSIS', href: '/category/opinion' },
    { name: 'ORIGINAL VIDEOS', href: '/' },
    { name: 'VIRAL VIDEOS', href: '/' },
  ];

  return (
    <header className="border-b">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between py-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <button><Menu className="h-5 w-5" /></button>
            <button><Search className="h-5 w-5" /></button>
          </div>
          <div className="hidden md:flex items-center gap-4">
            <Link href="/" className='hover:underline'>English</Link>
            <Link href="/" className='hover:underline'>Hindi</Link>
            <Link href="/" className='hover:underline'>International</Link>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between py-4">
            <div className="text-sm hidden md:block">{date}<br/>Today’s Paper</div>
            <div className="text-center order-first md:order-none">
                <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter">The Indian Mediapost</h1>
            </div>
            <div className="text-sm hidden md:block text-right">
                <span>32°C</span><br/><span>New Delhi, India</span>
            </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-4 md:px-6">
            <nav className="flex justify-center items-center h-12">
              <ul className="flex gap-x-6 text-sm font-semibold overflow-x-auto">
                {categories.map(item => (
                  <li key={item.name} className='flex-shrink-0'><Link href={item.href} className="hover:underline">{item.name}</Link></li>
                ))}
              </ul>
            </nav>
        </div>
      </div>
    </header>
  );
}
