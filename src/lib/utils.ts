import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { PlaceHolderImages } from "./placeholder-images";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getImageData(imageId: string) {
    const imageData = PlaceHolderImages.find((img) => img.id === imageId);
    return {
        url: imageData?.imageUrl || `https://picsum.photos/seed/${imageId}/800/600`,
        hint: imageData?.imageHint || 'news article',
    };
}
