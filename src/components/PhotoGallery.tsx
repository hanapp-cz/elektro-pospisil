import * as React from "react";

import Image from "next/image";

import { cn } from "@/utils/cn";

import photo1 from "../../public/images/photo1.jpg";
import photo2 from "../../public/images/photo2.jpg";
import photo3 from "../../public/images/photo3.jpg";
import photo5 from "../../public/images/photo5.jpg";
import photo6 from "../../public/images/photo6.jpg";

type TProps = NoChildren;

type TPhoto = {
  src: typeof photo1;
  alt: string;
  isFeatured?: boolean;
  className?: string;
};

// One featured and four small photos fill the grid without gaps, both
// on desktop (4 × 2 cells) and on mobile (2 × 4).
const photos: TPhoto[] = [
  {
    src: photo6,
    alt: "Elektrikář zapojuje venkovní rozvaděč",
    isFeatured: true,
  },
  { src: photo1, alt: "Elektrikář osazuje krabice ve zdi" },
  { src: photo3, alt: "Elektrikář vede kabely pod stropem" },
  { src: photo5, alt: "Zapojená řídicí deska" },
  {
    src: photo2,
    alt: "Měřicí přístroj s naměřenou hodnotou",
    // keeps the whole device in the square crop
    className: "object-right",
  },
];

export const PhotoGallery: React.FC<TProps> = () => (
  <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
    {photos.map(({ src, alt, isFeatured, className }) => (
      <li
        key={src.src}
        className={cn(
          "relative aspect-square overflow-hidden rounded-lg",
          isFeatured && "col-span-2 row-span-2"
        )}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={
            isFeatured
              ? "(min-width: 1300px) 600px, (min-width: 768px) 50vw, 100vw"
              : "(min-width: 1300px) 300px, (min-width: 768px) 25vw, 50vw"
          }
          className={cn("object-cover", className)}
        />
      </li>
    ))}
  </ul>
);
