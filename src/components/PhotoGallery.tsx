import * as React from "react";

import Image from "next/image";

import { cn } from "@/utils/cn";

import photo1 from "../../public/images/photo1.jpg";
import photo3 from "../../public/images/photo3.jpg";
import photo5 from "../../public/images/photo5.jpg";
import photo6 from "../../public/images/photo6.jpg";
import photo7 from "../../public/images/photo7.jpg";

type TProps = NoChildren;

const photos = [
  {
    src: photo6,
    alt: "Elektrikář zapojuje venkovní rozvaděč",
    isFeatured: true,
  },
  { src: photo1, alt: "Elektrikář osazuje krabice ve zdi", isFeatured: false },
  { src: photo3, alt: "Elektrikář vede kabely pod stropem", isFeatured: false },
  { src: photo7, alt: "Měření v rozvaděči při revizi", isFeatured: false },
  { src: photo5, alt: "Zapojená řídicí deska", isFeatured: false },
];

export const PhotoGallery: React.FC<TProps> = () => (
  <ul className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
    {photos.map(({ src, alt, isFeatured }) => (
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
          className="object-cover"
        />
      </li>
    ))}
  </ul>
);
