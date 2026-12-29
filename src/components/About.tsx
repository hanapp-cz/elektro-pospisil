import * as React from 'react';

import { PhotoGallery } from './PhotoGallery';
import { Section } from './Section';

type TProps = NoChildren;

export const About: React.FC<TProps> = () => {
  return (
    <Section
      sectionKey="about"
      titleColor="text-neutral-200"
      className="bg-secondary text-white"
    >
      <div className="flex flex-col gap-12">
        <div className="mx-auto max-w-[60ch] flex flex-col gap-4 leading-[1.7] text-pretty">
          <p>
            Jsme dva elektrikáři, oba s více než dvacetiletou praxí. Zabýváme se
            montáží a revizemi zabezpečovacích systémů a elektroinstalací.
          </p>
          <p>
            Nabízíme instalace zabezpečovacích a kamerových systémů a dalších
            slaboproudých technologií jako jsou datové a televizní sítě, požární
            signalizace, komunikační a identifikační systémy. Provádíme také
            klasické elektroinstalace domů, bytů i komerčních objektů, včetně
            hromosvodů.
          </p>
          <p>
            Umíme pro vás připravit návrh podle projektové dokumentace či vašich
            požadavků a na hotové dílo poskytnout revizi.
          </p>
          <p>
            Působíme nejčastěji v okolí Brna a Vyškova, ale neváhejte nás
            kontaktovat i pokud jste odjinud.
          </p>
        </div>

        <PhotoGallery />
      </div>
    </Section>
  );
};
