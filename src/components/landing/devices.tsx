import Image from 'next/image';

export function Devices() {
  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-accent fade-in-on-scroll">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-8 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline tracking-tighter sm:text-5xl">Estamos en estos dispositivos:</h2>
          </div>
          <Image
            src="/images/Devices.png"
            alt="Dispositivos"
            width={800}
            height={450}
          />
          <div className="flex flex-col sm:flex-row items-center gap-4">
             <Image src="/images/apple-store-badge 1.png" alt="App Store" width={160} height={48} data-ai-hint="app store" />
             <Image src="/images/play-store-badge 1.png" alt="Google Play" width={160} height={48} data-ai-hint="google play" />
          </div>
        </div>
      </div>
    </section>
  );
}
