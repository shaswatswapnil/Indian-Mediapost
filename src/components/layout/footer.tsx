import Link from "next/link";
import Image from "next/image";
import { Separator } from "../ui/separator";
import { SocialLinks } from "../social-links";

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
        { name: 'Original Videos', href: '/#videos' },
        { name: 'Viral Videos', href: '/#videos' },
      ] 
    },
  ];

  return (
    <footer className="dark mt-16 border-t-4 border-brand bg-background text-foreground">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="text-center mb-6 border-b pb-6">
          <Link href="/" className="inline-flex items-center justify-center">
            <Image
              src="/branding/logo-dark.png"
              alt="The Indian Mediapost"
              width={792}
              height={242}
              sizes="(max-width: 768px) 220px, 320px"
              className="h-auto w-[220px] md:w-[320px]"
            />
          </Link>
          <SocialLinks className="mt-4 flex-wrap justify-center" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 text-sm mb-8">
            {sections.map(section => (
                <div key={section.name}>
                    <h3 className="mb-3 font-headline text-base font-extrabold">{section.name}</h3>
                    <ul className="space-y-2 text-muted-foreground">
                        {section.items.map(item => (
                            <li key={item.name}><Link href={item.href} className="hover:underline">{item.name}</Link></li>
                        ))}
                    </ul>
                </div>
            ))}
        </div>
        <Separator />
        <div className="pt-4 text-xs text-muted-foreground">
          <div className="flex justify-end">
            <span>&copy; {new Date().getFullYear()} The Indian Mediapost Company</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
