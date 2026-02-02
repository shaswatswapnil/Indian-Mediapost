'use client';

import { useActionState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { getSummaryAction } from '@/lib/actions';
import { Loader2, Sparkles } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

type ArticleSummaryProps = {
  articleContent: string;
};

export function ArticleSummary({ articleContent }: ArticleSummaryProps) {
  const [state, formAction, isPending] = useActionState(getSummaryAction, {
    summary: null,
    error: null,
  });
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Summarization Error',
        description: state.error,
      });
    }
  }, [state.error, toast]);

  if (state.summary) {
    return (
      <Card className="mt-4 bg-secondary/50">
        <CardHeader className="flex-row items-center gap-2 space-y-0 pb-2 pt-4">
          <Sparkles className="h-5 w-5 text-primary" />
          <CardTitle className="font-headline text-lg">AI Summary</CardTitle>
        </CardHeader>
        <CardContent className="pb-4">
          <p className="text-sm text-muted-foreground">{state.summary}</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <form action={formAction}>
      <input type="hidden" name="articleContent" value={articleContent} />
      <Button type="submit" variant="ghost" size="sm" disabled={isPending} className="text-accent hover:bg-accent/10 hover:text-accent">
        {isPending ? (
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        ) : (
          <Sparkles className="mr-2 h-4 w-4" />
        )}
        {isPending ? 'Generating...' : 'Generate Summary'}
      </Button>
    </form>
  );
}
