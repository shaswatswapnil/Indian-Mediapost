'use client';

import { Headphones, Square } from 'lucide-react';
import { useSpeech } from '@/hooks/use-speech';

export function ListenButton({ text }: { text: string }) {
  const { supported, speaking, speak, stop } = useSpeech();
  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={() => (speaking ? stop() : speak([text]))}
      className="inline-flex h-10 items-center gap-2 bg-brand px-4 text-sm font-bold text-white hover:bg-foreground hover:text-background"
    >
      {speaking ? <Square className="h-4 w-4 fill-current" aria-hidden /> : <Headphones className="h-4 w-4" aria-hidden />}
      {speaking ? 'Stop' : 'Listen'}
    </button>
  );
}
