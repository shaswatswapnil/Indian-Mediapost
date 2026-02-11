import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { PlaceHolderImages } from "./placeholder-images";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getImageData(imageId: string) {
    const imageData = PlaceHolderImages.find((img) => img.id === imageId);
    const fallbackUrl = `https://picsum.photos/seed/${imageId}/1200/900`;
    const imageUrl = imageData?.imageUrl;

    const safeUrl =
        imageUrl && imageUrl.includes('images.unsplash.com')
            ? fallbackUrl
            : imageUrl || fallbackUrl;
    return {
        url: safeUrl,
        hint: imageData?.imageHint || 'news article',
    };
}
