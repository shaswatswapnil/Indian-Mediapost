import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { PlaceHolderImages } from "./placeholder-images";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Photo for a story, or null when there is no working one. */
export function getImageData(imageId: string) {
  const image = PlaceHolderImages.find(img => img.id === imageId);
  if (!image) return null;

  return {
    url: image.imageUrl,
    hint: image.imageHint,
    caption: image.caption,
    credit: image.credit,
    creditUrl: image.creditUrl,
  };
}
