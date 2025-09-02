import { Button } from "@/components/ui/button";
import Image from "next/image";

export function Hero() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32 fade-in-on-scroll">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
          <div className="flex flex-col justify-center space-y-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                The Future of Payments is Here
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl">
                Statill offers a seamless, secure, and intuitive payment experience. Join us and revolutionize how you transact.
              </p>
            </div>
            <div className="flex flex-col gap-2 min-[400px]:flex-row">
              <Button size="lg">Get Started Now</Button>
              <Button size="lg" variant="secondary">Learn More</Button>
            </div>
          </div>
          <Image
            alt="Hero"
            className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
            height="550"
            src="https://picsum.photos/550/550"
            data-ai-hint="payment technology"
            width="550"
          />
        </div>
      </div>
    </section>
  );
}
