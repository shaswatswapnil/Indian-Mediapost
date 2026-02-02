import { Search, Menu } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export function Header() {
  const today = new Date();
  const date = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const categories = [
    'TOP NEWS',
    'INTERNATIONAL',
    'NATIONAL',
    'STATE',
    'SPORTS',
    'BUSINESS',
    'TECH',
    'FILM',
    'LIFESTYLE',
    'HEALTH',
    'BUREAUCRACY',
    'IMP ORIGINAL',
    'VIEWS AND ANALYSIS',
    'ORIGINAL VIDEOS',
    'VIRAL VIDEOS',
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
            <Link href="#" className='hover:underline'>U.S.</Link>
            <Link href="#" className='hover:underline'>International</Link>
            <Link href="#" className='hover:underline'>Canada</Link>
            <Link href="#" className='hover:underline'>Español</Link>
            <Link href="#" className='hover:underline'>中文</Link>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="rounded-none h-auto py-1 px-3 border-2 border-primary text-primary font-bold">SUBSCRIBE</Button>
            <Button variant="outline" size="sm" className="rounded-none h-auto py-1 px-3 border-2 border-primary text-primary font-bold">LOG IN</Button>
          </div>
        </div>
        <div className="flex flex-col md:flex-row items-center justify-between py-4">
            <div className="text-sm hidden md:block">{date}<br/>Today’s Paper</div>
            <div className="text-center order-first md:order-none">
                <h1 className="font-headline text-5xl md:text-6xl font-black tracking-tighter">The Indian Mediapost</h1>
            </div>
            <div className="text-sm hidden md:block text-right">
                <span>72°F</span><br/><span>New York, N.Y.</span>
            </div>
        </div>
      </div>
      <div className="border-t">
        <div className="container mx-auto px-4 md:px-6">
            <nav className="flex justify-center items-center h-12">
              <ul className="flex gap-x-6 text-sm font-semibold overflow-x-auto">
                {categories.map(item => (
                  <li key={item} className='flex-shrink-0'><Link href="#" className="hover:underline">{item}</Link></li>
                ))}
              </ul>
            </nav>
        </div>
      </div>
    </header>
  );
}
