'use client';

import { useRef, useState } from 'react';
import { Play } from 'lucide-react';
import { cn } from '@/lib/utils';

export type Video = { src: string; title: string };

/** Main player with a big play button, plus a playlist that swaps the video in place. */
export function VideoStage({ videos }: { videos: Video[] }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [started, setStarted] = useState(false);
  const active = videos[activeIndex];

  const start = () => {
    setStarted(true);
    videoRef.current?.play().catch(() => undefined);
    videoRef.current?.focus();
  };

  const select = (index: number) => {
    if (index === activeIndex) return start();
    setActiveIndex(index);
    setStarted(true);
  };

  return (
    <div>
      <div className="group relative overflow-hidden bg-black ring-1 ring-border">
        <video
          key={active.src}
          ref={videoRef}
          className="aspect-video w-full object-contain"
          aria-label={active.title}
          controls={started}
          autoPlay={started}
          preload="metadata"
          playsInline
        >
          <source src={active.src} type="video/mp4" />
        </video>
        {!started && (
          <button
            type="button"
            onClick={start}
            aria-label={`Play video: ${active.title}`}
            className="absolute inset-0 flex flex-col items-start justify-end bg-gradient-to-t from-black/90 via-black/10 to-transparent p-5 text-left text-white focus-visible:outline focus-visible:outline-4 focus-visible:-outline-offset-4 focus-visible:outline-white"
          >
            <span className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-brand transition-transform duration-300 motion-safe:group-hover:scale-110">
              <Play className="ml-1 h-9 w-9 fill-current" aria-hidden />
            </span>
            <span className="text-xs font-bold uppercase tracking-wide">Watch</span>
            <span className="font-headline text-2xl font-extrabold">{active.title}</span>
          </button>
        )}
      </div>

      {videos.length > 1 && (
        <ul aria-label="Videos" className="mt-3 grid grid-cols-2 gap-3">
          {videos.map((video, index) => {
            const isActive = index === activeIndex;
            return (
              <li key={video.src}>
                <button
                  type="button"
                  onClick={() => select(index)}
                  aria-current={isActive || undefined}
                  className={cn(
                    'flex w-full items-center gap-3 border-l-4 bg-card p-2 text-left transition-colors hover:bg-accent',
                    isActive ? 'border-brand' : 'border-transparent',
                  )}
                >
                  <video
                    aria-hidden
                    tabIndex={-1}
                    muted
                    playsInline
                    preload="metadata"
                    src={`${video.src}#t=1`}
                    className="aspect-video w-20 flex-shrink-0 bg-black object-cover max-sm:w-14"
                  />
                  <span className="min-w-0">
                    <span className="block text-xs text-muted-foreground">{isActive ? 'On screen' : 'Watch'}</span>
                    <span className="block text-sm font-bold leading-tight">{video.title}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
