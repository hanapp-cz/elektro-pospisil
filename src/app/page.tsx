import type { Metadata } from 'next';

import { About } from '@/components/About';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { Services } from '@/components/Services';
import { StructuredData } from '@/components/StructuredData';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

export default function Home() {
  return (
    <main className="min-h-full">
      <StructuredData />
      <Header />
      <Hero />

      <Services />
      <About />
      <Contact />

      <Footer />
    </main>
  );
}
