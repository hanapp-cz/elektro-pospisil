import * as React from "react";

import Image from "next/image";

import { SECTIONS } from "@/config/config";
import { bindShortWords } from "@/utils/bindShortWords";
import { cn } from "@/utils/cn";

import electrician from "../../public/images/electrician.png";
import { ButtonLink } from "./ButtonLink";
import styles from "./Hero.module.css";

type TProps = NoChildren;

export const Hero: React.FC<TProps> = () => {
  return (
    <section className={cn(styles.hero, "relative pattern", "lg:min-h-[80vh]")}>
      <div
        className={cn(
          "content",
          "flex flex-col gap-y-12 md:flex-row items-center",
          "py-16 md:py-20"
        )}
      >
        <div
          className={cn(
            "flex flex-col items-center md:items-start",
            "text-center md:text-left",
            "md:-translate-y-16"
          )}
        >
          <h1 className="text-[clamp(2rem,10vw,2.25rem)]/[1.1] md:text-[6.5vw]/[1.2] lg:text-7xl font-bold mb-4 md:max-w-[12ch]">
            Alarmy, revize, elektroinstalace
          </h1>
          <p className="mb-6 text-lg text-balance">
            {bindShortWords("Zkušení elektrikáři v Brně, Vyškově a okolí.")}
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <ButtonLink href={`#${SECTIONS.contact.id}`}>
              Nezávazně poptat
            </ButtonLink>
            <ButtonLink
              href={`#${SECTIONS.services.id}`}
              className="bg-transparent hover:bg-secondary/10 text-secondary border border-secondary"
            >
              Naše služby
            </ButtonLink>
          </div>
        </div>

        <div
          className={cn(
            "absolute inset-0 bg-primary-dark/50", //
            styles.polygon1
          )}
        />
        <div
          className={cn(
            "absolute inset-0 bg-primary-light/50", //
            styles.polygon2
          )}
        />

        <div className={`relative flex flex-1 justify-center`}>
          <Image
            src={electrician}
            alt="" // decorative
            priority
            className="w-full h-auto max-w-[200px] md:max-w-[300px] lg:max-w-[400px]"
          />
        </div>
      </div>
    </section>
  );
};
