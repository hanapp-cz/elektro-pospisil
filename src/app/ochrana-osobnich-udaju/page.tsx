import type { Metadata } from "next";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PhoneLink } from "@/components/PhoneLink";
import {
  ADDRESS,
  COMPANY_ID,
  EMAIL,
  NAME,
  PRIVACY_PATH,
} from "@/config/config";

export const metadata: Metadata = {
  title: "Ochrana osobních údajů",
  description:
    "Jaké osobní údaje zpracováváme, když nám napíšete přes formulář, a jaká máte práva.",
  alternates: { canonical: PRIVACY_PATH },
};

export default function PrivacyPage() {
  return (
    <main className="min-h-full">
      <Header />

      <article className="content py-16">
        <div className="mx-auto max-w-[60ch] flex flex-col gap-4 leading-[1.7] text-pretty [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:mt-6 [&_ul]:list-disc [&_ul]:pl-6 [&_a]:underline">
          <h1 className="text-[1.75rem]/tight md:text-4xl/tight font-semibold mb-4">
            Ochrana osobních údajů
          </h1>

          <h2>Kdo údaje zpracovává</h2>
          <p>
            Správcem údajů je {NAME}, IČ {COMPANY_ID}, {ADDRESS}. Napsat
            můžete na <a href={`mailto:${EMAIL}`}>{EMAIL}</a> nebo zavolat na{" "}
            <PhoneLink withPrefix />.
          </p>

          <h2>Jaké údaje a proč</h2>
          <p>
            Když nám pošlete zprávu přes formulář, zpracujeme váš e-mail, text
            zprávy a jméno a telefon, pokud je vyplníte. Používáme je jen
            k tomu, abychom vám odpověděli a připravili nabídku. Právním
            základem je jednání o smlouvě na vaši žádost (čl. 6 odst. 1 písm. b
            GDPR).
          </p>

          <h2>Jak dlouho je uchováváme</h2>
          <p>
            Po dobu potřebnou k vyřízení vaší poptávky. Pokud z ní vznikne
            zakázka, uchováme údaje po dobu, kterou vyžadují právní předpisy.
          </p>

          <h2>Kdo se k údajům dostane</h2>
          <ul>
            <li>Forpsi, které provozuje naši e-mailovou schránku.</li>
            <li>Vercel, na jehož serverech web běží.</li>
            <li>
              Google, jehož služba reCAPTCHA chrání formulář před spamem.
              Načte se, až když začnete formulář používat. Google při tom
              získá například vaši IP adresu a údaje o prohlížeči a může
              použít cookies. Podrobnosti popisují{" "}
              <a href="https://policies.google.com/privacy?hl=cs">
                zásady ochrany soukromí společnosti Google
              </a>
              .
            </li>
          </ul>
          <p>Vercel a Google mohou údaje zpracovávat i mimo Evropskou unii.</p>

          <h2>Cookies</h2>
          <p>
            Web sám žádné cookies neukládá a návštěvnost neměříme. Cookies může
            uložit jen reCAPTCHA při použití formuláře.
          </p>

          <h2>Vaše práva</h2>
          <p>
            Můžete požádat o přístup ke svým údajům, jejich opravu, výmaz,
            omezení zpracování nebo přenos. Stačí nám napsat. Se stížností se
            můžete obrátit na{" "}
            <a href="https://uoou.gov.cz">
              Úřad pro ochranu osobních údajů
            </a>
            .
          </p>
        </div>
      </article>

      <Footer />
    </main>
  );
}
