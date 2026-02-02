'use server';

import { summarizeArticle } from '@/ai/flows/summarize-articles';
import { z } from 'zod';

const schema = z.object({
  articleContent: z.string().min(1, { message: 'Article content is required.' }),
});

type State = {
  summary: string | null;
  error: string | null;
};

export async function getSummaryAction(
  prevState: State,
  formData: FormData
): Promise<State> {
  const validatedFields = schema.safeParse({
    articleContent: formData.get('articleContent'),
  });

  if (!validatedFields.success) {
    return {
      summary: null,
      error: 'Invalid input.',
    };
  }

  try {
    const result = await summarizeArticle({
      articleContent: validatedFields.data.articleContent,
    });
    if (!result.summary) {
        throw new Error("The AI failed to produce a summary.");
    }
    return {
      summary: result.summary,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      summary: null,
      error: 'Failed to generate summary. Please try again later.',
    };
  }
}
