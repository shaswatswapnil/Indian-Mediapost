import type { Article } from './types';

const WORDS_PER_MINUTE = 200;

// First sentence: at least 40 characters, followed by the start of another sentence.
const LEAD_SENTENCE = /^([\s\S]{40,}?[.!?]["'”’]?)\s+(?=["'“‘A-Z0-9])/;

/** Uses the article's own summary, or lifts the opening sentence out of the body. */
export function getSummaryAndBody(article: Article): { summary: string | null; body: string } {
  if (article.summary) return { summary: article.summary, body: article.content };

  const match = article.content.match(LEAD_SENTENCE);
  if (!match) return { summary: null, body: article.content };

  return { summary: match[1], body: article.content.slice(match[0].length) };
}

export function getReadingMinutes(content: string): number {
  return Math.max(1, Math.round(content.trim().split(/\s+/).length / WORDS_PER_MINUTE));
}

export function formatShortDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
