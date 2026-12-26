export const siteName = 'The Indian Mediapost';

type SocialLink = { name: string; icon: string; href: string };

const allSocialLinks: SocialLink[] = [
  { name: 'Facebook', icon: '/branding/facebook.png', href: '' },
  { name: 'Instagram', icon: '/branding/instagram.png', href: '' },
  { name: 'X (Twitter)', icon: '/branding/twitter.png', href: '' },
  { name: 'YouTube', icon: '/branding/youtube.png', href: '' },
  { name: 'LinkedIn', icon: '/branding/linkedin.png', href: '' },
];

// Icons stay hidden until a profile URL is filled in above.
export const socialLinks = allSocialLinks.filter(link => link.href);
