'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/** Reads passages aloud with the browser's own voice. `current` is the passage being read. */
export function useSpeech() {
  const [supported, setSupported] = useState(false);
  const [current, setCurrent] = useState<number | null>(null);
  const runRef = useRef(0);

  const stop = useCallback(() => {
    runRef.current += 1;
    window.speechSynthesis?.cancel();
    setCurrent(null);
  }, []);

  useEffect(() => {
    setSupported('speechSynthesis' in window);
    return () => {
      runRef.current += 1;
      window.speechSynthesis?.cancel();
    };
  }, []);

  const speak = (passages: string[]) => {
    stop();
    const run = runRef.current;

    // One utterance per sentence: some browsers cut off long ones part way through.
    const queue = passages.flatMap((passage, index) =>
      (passage.match(/[^.!?]+[.!?]*["'”’]?\s*/g) ?? [passage]).map(text => ({ text, index })),
    );

    queue.forEach(({ text, index }, position) => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-IN';
      utterance.onstart = () => run === runRef.current && setCurrent(index);
      utterance.onend = () => run === runRef.current && position === queue.length - 1 && setCurrent(null);
      utterance.onerror = () => run === runRef.current && stop();
      window.speechSynthesis.speak(utterance);
    });
    setCurrent(0);
  };

  return { supported, current, speaking: current !== null, speak, stop };
}
