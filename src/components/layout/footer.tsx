import Link from "next/link";
import { Separator } from "../ui/separator";

export function Footer() {
  const sections = [
    { name: "NEWS", items: ["Home Page", "World", "U.S.", "Politics", "New York", "Business", "Tech", "Science", "Sports", "Obituaries", "Today's Paper", "Corrections"] },
    { name: "OPINION", items: ["Today's Opinion", "Columnists", "Editorials", "Guest Essays", "Letters", "Sunday Opinion"] },
    { name: "ARTS", items: ["Today's Arts", "Art & Design", "Books", "Dance", "Movies", "Music", "Pop Culture", "Television", "Theater", "Video: Arts"] },
    { name: "LIVING", items: ["At Home", "Automotive", "Games", "Education", "Food", "Health", "Jobs", "Love", "Magazine", "Parenting", "Real Estate", "Style", "T Magazine", "Travel", "Wellness"] },
    { name: "MORE", items: ["Reader Center", "The Athletic", "Wirecutter", "Cooking", "Headway", "Live Events", "The Learning Network", "Tools & Services", "Podcasts", "Multimedia", "Photography", "Video", "TimesMachine"] },
    { name: "SUBSCRIBE", items: ["Home Delivery", "Digital Subscriptions", "Games", "Cooking", "Email Newsletters", "Corporate Subscriptions", "Education Rate"] },
  ];

  return (
    <footer className="mt-12 border-t bg-secondary/50">
      <div className="container mx-auto px-4 py-8 md:px-6">
        <div className="text-center mb-6 border-b pb-6">
          <Link href="/" className="font-headline text-3xl font-black tracking-tighter">
            The Indian Mediapost
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-sm mb-8">
            {sections.map(section => (
                <div key={section.name}>
                    <h3 className="font-bold mb-2">{section.name}</h3>
                    <ul className="space-y-2 text-muted-foreground">
                        {section.items.map(item => (
                            <li key={item}><Link href="/" className="hover:underline">{item}</Link></li>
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
