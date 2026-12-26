'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { cn } from '@/lib/utils';

const SEEN_KEY = 'logo-intro-seen';

function shouldPlayIntro() {
  const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
  if (connection?.saveData) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  // The clip has a white background, so it only suits the light theme.
  if (document.documentElement.classList.contains('dark')) return false;
  try {
    return !sessionStorage.getItem(SEEN_KEY);
  } catch {
    return false;
  }
}

/**
 * The site logo. Once per visit a pen draws it in place, then the normal logo returns.
 * The normal logo stays up until the clip is really playing, so nothing breaks if it cannot.
 */
export function MastheadLogo() {
  const [introLoaded, setIntroLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setIntroLoaded(shouldPlayIntro());
  }, []);

  const handlePlaying = () => {
    setPlaying(true);
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      // Storage can be blocked; the intro has already started, so carry on.
    }
  };

  return (
    <span className="relative block">
      <Image
        src="/branding/logo-light.png"
        alt="The Indian Mediapost"
        width={792}
        height={242}
        priority
        sizes="(max-width: 768px) 150px, 270px"
        className={cn(
          'h-auto w-[150px] transition-opacity duration-300 md:w-[270px] dark:hidden',
          playing && 'opacity-0',
        )}
      />
      <Image
        src="/branding/logo-dark.png"
        alt="The Indian Mediapost"
        width={792}
        height={242}
        sizes="(max-width: 768px) 150px, 270px"
        className="hidden h-auto w-[150px] md:w-[270px] dark:block"
      />
      {introLoaded && (
        // Size and offsets line the clip's final frame up with the logo image above.
        // clip-path trims stray specks from the empty left and top edges of the clip.
        <video
          aria-hidden
          tabIndex={-1}
          src="/video/logo-intro.mp4"
          autoPlay
          muted
          playsInline
          onPlaying={handlePlaying}
          onEnded={() => setPlaying(false)}
          onError={() => setIntroLoaded(false)}
          onTransitionEnd={() => !playing && setIntroLoaded(false)}
          className={cn(
            'pointer-events-none absolute left-[-26.4%] top-[-102.5%] w-[156%] max-w-none mix-blend-multiply [clip-path:inset(33%_0_0_15%)] transition-opacity duration-300 dark:hidden',
            playing ? 'opacity-100' : 'opacity-0',
          )}
        />
      )}
    </span>
  );
}
