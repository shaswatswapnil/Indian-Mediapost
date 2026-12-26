import Image from 'next/image';
import type { Article } from '@/lib/types';
import { cn, getImageData } from '@/lib/utils';

type StoryImageProps = { article: Article; sizes: string; priority?: boolean; className?: string };

/** Fills its positioned parent with the story photo, or a branded tile when there is none. */
export function StoryImage({ article, sizes, priority, className }: StoryImageProps) {
  const image = getImageData(article.imageId);

  if (!image) {
    return <span aria-hidden className={cn('brand-arcs absolute inset-0', className)} />;
  }

  return (
    <Image
      src={image.url}
      alt=""
      fill
      priority={priority}
      sizes={sizes}
      data-ai-hint={image.hint}
      className={cn('object-cover', className)}
    />
  );
}
