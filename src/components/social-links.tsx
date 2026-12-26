import Image from 'next/image';
import { cn } from '@/lib/utils';
import { socialLinks } from '@/lib/site';

const linkClass = 'inline-flex h-6 w-6 items-center justify-center';

export function SocialLinks({ className }: { className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <a href="tel:+911112223333" aria-label="Call" className={linkClass}>
        <Image src="/branding/telephone.png" alt="" width={20} height={20} className="h-5 w-5" />
      </a>
      <a href="mailto:info@indianmediapost.com" aria-label="Email" className={linkClass}>
        <Image src="/branding/email.png" alt="" width={20} height={20} className="h-5 w-5" />
      </a>
      {socialLinks.map(link => (
        <a
          key={link.name}
          href={link.href}
          aria-label={link.name}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          <Image src={link.icon} alt="" width={20} height={20} className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}
