import * as React from "react";

import Image from "next/image";

import { cn } from "@/utils/cn";

import photo1 from "../../public/images/photo1.jpg";
import photo2 from "../../public/images/photo2.jpg";
import photo3 from "../../public/images/photo3.jpg";
import photo4 from "../../public/images/photo4.jpg";
import photo5 from "../../public/images/photo5.jpg";
import photo6 from "../../public/images/photo6.jpg";
import photo7 from "../../public/images/photo7.jpg";
import photo8 from "../../public/images/photo8.jpg";

type TProps = NoChildren;

type TPhotoSize = "large" | "wide" | "small";

type TPhoto = {
  src: typeof photo1;
  alt: string;
  size: TPhotoSize;
};

// The sizes and order fill the grid without gaps: 4 × 3 cells on desktop,
// 2 × 6 on mobile. Adding or removing a photo means rebalancing them.
const photos: TPhoto[] = [
  { src: photo6, alt: "Elektrikář zapojuje venkovní rozvaděč", size: "large" },
  { src: photo1, alt: "Elektrikář osazuje krabice ve zdi", size: "small" },
  { src: photo3, alt: "Elektrikář vede kabely pod stropem", size: "small" },
  { src: photo7, alt: "Měření v rozvaděči při revizi", size: "small" },
  { src: photo5, alt: "Zapojená řídicí deska", size: "small" },
  { src: photo8, alt: "Elektronika s připojenou kabeláží", size: "wide" },
  { src: photo4, alt: "Reléový modul v instalační krabici", size: "small" },
  { src: photo2, alt: "Měřicí přístroj s naměřenou hodnotou", size: "small" },
];

const SIZE_STYLES: Record<TPhotoSize, string> = {
  large: "col-span-2 row-span-2 aspect-square",
  // on desktop the square photos in the same row set the height
  wide: "col-span-2 aspect-[2/1] md:aspect-auto",
  small: "aspect-square",
};

const TWO_COLUMNS = "(min-width: 1300px) 600px, (min-width: 768px) 50vw, 100vw";
const ONE_COLUMN = "(min-width: 1300px) 300px, (min-width: 768px) 25vw, 50vw";

export const PhotoGallery: React.FC<TProps> = () => (
  <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
    {photos.map(({ src, alt, size }) => (
      <li
        key={src.src}
        className={cn("relative overflow-hidden rounded-lg", SIZE_STYLES[size])}
      >
        <Image
          src={src}
          alt={alt}
          fill
          sizes={size === "small" ? ONE_COLUMN : TWO_COLUMNS}
          className="object-cover"
        />
      </li>
    ))}
  </ul>
);
