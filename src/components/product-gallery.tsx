'use client';

import * as React from 'react';
import Image from 'next/image';
import type { PlaceHolderImage } from '@/lib/definitions';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';

type ProductGalleryProps = {
  images: PlaceHolderImage[];
};

export default function ProductGallery({ images }: ProductGalleryProps) {
  const [mainImage, setMainImage] = React.useState(images[0]);

  React.useEffect(() => {
    if (images.length > 0) {
        setMainImage(images[0]);
    }
  }, [images]);

  if (!mainImage) {
    return <div className="aspect-square w-full rounded-lg bg-muted animate-pulse" />;
  }

  return (
    <div className="space-y-4">
      <div className="aspect-square w-full overflow-hidden rounded-lg border">
        <Image
          src={mainImage.imageUrl}
          alt={mainImage.description}
          width={800}
          height={800}
          className="h-full w-full object-cover object-center"
          priority
          data-ai-hint={mainImage.imageHint}
        />
      </div>
      {images.length > 1 && (
        <Carousel opts={{ align: 'start', loop: false }}>
          <CarouselContent className="-ml-2">
            {images.map((image, index) => (
              <CarouselItem key={index} className="basis-1/4 pl-2">
                <button
                  onClick={() => setMainImage(image)}
                  className={`block aspect-square w-full overflow-hidden rounded-md border-2 transition-colors ${
                    mainImage.id === image.id ? 'border-primary' : 'border-transparent hover:border-muted-foreground/50'
                  }`}
                >
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={200}
                    height={200}
                    className="h-full w-full object-cover object-center"
                    data-ai-hint={image.imageHint}
                  />
                  <span className="sr-only">View image {index + 1}</span>
                </button>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="left-2" />
          <CarouselNext className="right-2" />
        </Carousel>
      )}
    </div>
  );
}
