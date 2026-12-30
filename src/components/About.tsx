import * as React from 'react';

import { bindShortWords } from '@/utils/bindShortWords';

import { PhotoGallery } from './PhotoGallery';
import { Section } from './Section';

type TProps = NoChildren;

const PARAGRAPHS = [
  "Jsme dva elektrikáři, oba s více než dvacetiletou praxí. Zabýváme se montáží a revizemi zabezpečovacích systémů a elektroinstalací.",
  "Nabízíme instalace zabezpečovacích a kamerových systémů a dalších slaboproudých technologií jako jsou datové a televizní sítě, požární signalizace, komunikační a identifikační systémy. Provádíme také klasické elektroinstalace domů, bytů i komerčních objektů, včetně hromosvodů.",
  "Umíme pro vás připravit návrh podle projektové dokumentace či vašich požadavků a na hotové dílo poskytnout revizi.",
  "Působíme nejčastěji v okolí Brna a Vyškova, ale neváhejte nás kontaktovat i pokud jste odjinud.",
];

export const About: React.FC<TProps> = () => {
  return (
    <Section
      sectionKey="about"
      titleColor="text-neutral-200"
      className="bg-secondary text-white"
    >
      <div className="flex flex-col gap-12">
        <div className="mx-auto max-w-[60ch] lg:max-w-none lg:columns-2 lg:gap-12 leading-[1.7] text-pretty [&>p]:not-last:pb-4 [&>p]:break-inside-avoid">
          {PARAGRAPHS.map((paragraph) => (
            <p key={paragraph}>{bindShortWords(paragraph)}</p>
          ))}
        </div>

        <PhotoGallery />
      </div>
    </Section>
  );
};
