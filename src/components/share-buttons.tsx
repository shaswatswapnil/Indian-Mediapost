'use client';

import { useState } from 'react';
import { Check, Link2 } from 'lucide-react';

const shareTargets = [
  { name: 'WhatsApp', getUrl: (url: string, title: string) => `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}` },
  { name: 'Facebook', getUrl: (url: string) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}` },
  { name: 'X', getUrl: (url: string, title: string) => `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title)}` },
];

const buttonClass =
  'inline-flex h-10 items-center gap-2 border border-border px-3 text-sm font-semibold hover:bg-accent';

export function ShareButtons({ title }: { title: string }) {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('failed');
    }
    window.setTimeout(() => setCopyStatus('idle'), 2500);
  };

  const copyLabel = { idle: 'Copy link', copied: 'Link copied', failed: 'Could not copy' }[copyStatus];

  return (
    <div role="group" aria-label="Share this story" className="flex flex-wrap items-center gap-2">
      {shareTargets.map(target => (
        <button
          key={target.name}
          type="button"
          aria-label={`Share on ${target.name}`}
          className={buttonClass}
          onClick={() => window.open(target.getUrl(window.location.href, title), '_blank', 'noopener,noreferrer')}
        >
          {target.name}
        </button>
      ))}
      <button type="button" onClick={copyLink} className={buttonClass}>
        {copyStatus === 'copied' ? <Check className="h-4 w-4" aria-hidden /> : <Link2 className="h-4 w-4" aria-hidden />}
        <span aria-live="polite">{copyLabel}</span>
      </button>
    </div>
  );
}
