import { Header } from '@/components/landing/header';
import { Hero } from '@/components/landing/hero';
import { Devices } from '@/components/landing/devices';
import { Payments } from '@/components/landing/payments';
import { Faq } from '@/components/landing/faq';
import { Footer } from '@/components/landing/footer';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh">
      <Header />
      <main className="flex-1">
        <Hero />
        <Devices />
        <Payments />
        <Faq />
      </main>
      <Footer />
    </div>
  );
}
