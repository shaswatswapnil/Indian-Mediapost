import Link from "next/link";
import Image from "next/image";
import { Separator } from "../ui/separator";

export function Footer() {
  const sections = [
    { 
      name: "News", 
      items: [
        { name: 'Top News', href: '/' },
        { name: 'International', href: '/category/world' },
        { name: 'National', href: '/category/national' },
        { name: 'State', href: '/category/state' },
        { name: 'Politics', href: '/category/politics' },
      ]
    },
    {
      name: "Opinion",
      items: [
        { name: 'Views and Analysis', href: '/category/opinion' },
      ]
    },
    { 
      name: "Business & Tech", 
      items: [
        { name: 'Business', href: '/category/business' },
        { name: 'Technology', href: '/category/technology' },
      ] 
    },
    { 
      name: "Life & Arts", 
      items: [
        { name: 'Sports', href: '/category/sports' },
        { name: 'Film', href: '/category/film' },
        { name: 'Lifestyle', href: '/category/lifestyle' },
        { name: 'Health', href: '/category/health' },
      ] 
    },
    { 
      name: "More", 
      items: [
        { name: 'Bureaucracy', href: '/category/bureaucracy' },
        { name: 'IMP Original', href: '/category/original' },
        { name: 'Original Videos', href: '/' },
        { name: 'Viral Videos', href: '/' },
      ] 
    },
  ];

  return (
    <footer className="mt-12 border-t bg-white">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="text-center mb-6 border-b pb-6">
          <Link href="/" className="font-headline text-3xl font-black tracking-tighter">
            The Indian Mediapost
          </Link>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-muted-foreground">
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-sm mb-8">
            {sections.map(section => (
                <div key={section.name}>
                    <h3 className="font-bold mb-2 uppercase">{section.name}</h3>
                    <ul className="space-y-2 text-muted-foreground">
                        {section.items.map(item => (
                            <li key={item.name}><Link href={item.href} className="hover:underline">{item.name}</Link></li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
        <Separator />
        <div className="pt-4 text-center text-xs text-muted-foreground">
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2">
            <span>&copy; {new Date().getFullYear()} The Indian Mediapost Company</span>
            <Link href="/" className="hover:underline">NYTCo</Link>
            <Link href="/" className="hover:underline">Contact Us</Link>
            <Link href="/" className="hover:underline">Accessibility</Link>
            <Link href="/" className="hover:underline">Work with us</Link>
            <Link href="/" className="hover:underline">Advertise</Link>
            <Link href="/" className="hover:underline">T Brand Studio</Link>
            <Link href="/" className="hover:underline">Your Ad Choices</Link>
            <Link href="/" className="hover:underline">Privacy Policy</Link>
            <Link href="/" className="hover:underline">Terms of Service</Link>
            <Link href="/" className="hover:underline">Terms of Sale</Link>
            <Link href="/" className="hover:underline">Site Map</Link>
            <Link href="/" className="hover:underline">Help</Link>
            <Link href="/" className="hover:underline">Subscriptions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
