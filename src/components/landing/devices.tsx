import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

export function Devices() {
  const devices = [
    { src: "https://picsum.photos/600/400?random=1", alt: "Smartphone", hint: "smartphone payment" },
    { src: "https://picsum.photos/600/400?random=2", alt: "Tablet", hint: "tablet app" },
    { src: "https://picsum.photos/600/400?random=3", alt: "Laptop", hint: "laptop dashboard" },
    { src: "https://picsum.photos/600/400?random=4", alt: "Desktop", hint: "desktop interface" },
    { src: "https://picsum.photos/600/400?random=5", alt: "POS Terminal", hint: "pos terminal" },
  ];

  return (
    <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-accent fade-in-on-scroll">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Works on All Your Devices</h2>
            <p className="max-w-[900px] text-accent-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Whether you're on your phone, tablet, or computer, Statill provides a consistent and powerful experience.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-5xl py-12">
            <Carousel opts={{ align: "start", loop: true, }} className="w-full">
              <CarouselContent>
                {devices.map((device, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Card>
                        <CardContent className="flex aspect-video items-center justify-center p-0 overflow-hidden rounded-lg">
                          <Image
                            src={device.src}
                            alt={device.alt}
                            width={600}
                            height={400}
                            className="object-cover w-full h-full"
                            data-ai-hint={device.hint}
                          />
                        </CardContent>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
        </div>
      </div>
    </section>
  );
}
