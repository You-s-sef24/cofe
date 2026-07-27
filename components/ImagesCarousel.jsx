import * as React from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Image from "next/image";

export function ImagesCarousel({ images = [], altTexts = [] }) {
  if (!images || images.length === 0) return null;

  return (
    <div className="relative w-full px-4 md:px-8">
      {/* Wave clip path: top edge dips DOWN toward the center, bottom edge
          rises UP toward the center. Net effect: container is tallest at the
          left/right ends and shortest (pinched) in the middle. */}
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id="wave-banner-clip" clipPathUnits="objectBoundingBox">
            <path d="M0,0.06 Q0.5,0.22 1,0.06 L1,0.94 Q0.5,0.78 0,0.94 Z" />
          </clipPath>
        </defs>
      </svg>

      <Carousel
        opts={{
          loop: true,
          align: "start",
        }}
        className="w-full"
      >
        <div
          className="overflow-hidden"
          style={{ clipPath: "url(#wave-banner-clip)" }}
        >
          <CarouselContent className="ml-0">
            {images.map((image, i) => {
              const altText = altTexts[i] ?? `Product image ${i + 1}`;

              return (
                <CarouselItem
                  key={i}
                  className="basis-1/2 pl-0 md:basis-1/3 lg:basis-1/4"
                >
                  <div className="group relative h-[280px] w-full bg-gray-100 sm:h-[340px] md:h-[400px]">
                    <Image
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      src={image}
                      alt={altText}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                    />
                  </div>
                </CarouselItem>
              );
            })}
          </CarouselContent>
        </div>

        {images.length > 1 && (
          <>
            <CarouselPrevious className="-left-3 md:-left-5 h-10 w-10 border-gray-200 bg-white/90 backdrop-blur-sm hover:bg-white hover:scale-105 transition-all shadow-md text-gray-800" />
            <CarouselNext className="-right-3 md:-right-5 h-10 w-10 border-gray-200 bg-white/90 backdrop-blur-sm hover:bg-white hover:scale-105 transition-all shadow-md text-gray-800" />
          </>
        )}
      </Carousel>
    </div>
  );
}