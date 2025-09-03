import Image from "next/image";

export function Hero() {
  return (
    <section className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col justify-center space-y-4">
            <h1 className="text-4xl font-headline tracking-tighter sm:text-5xl xl:text-6xl/none underline decoration-primary decoration-4 underline-offset-8">
              Digitaliza tu Comercio Ahora.
            </h1>
            <div className="bg-primary text-primary-foreground p-6 rounded-lg border-2 border-black shadow-[6px_6px_0px_#000] max-w-md">
                <p className="text-xl font-body">
                    Somos una startup para gestión y organización de comercios. Además brindamos ventas desde nuestra aplicación.
                </p>
            </div>
          </div>
          <div className="relative flex justify-center items-center">
            <div className="absolute w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full border-[10px] border-primary" />
             <Image
                alt="Persona"
                className="rounded-full object-cover z-10"
                height="350"
                src="/images/imgPersona.png"
                data-ai-hint="person using app"
                width="350"
             />
          </div>
        </div>
      </div>
    </section>
  );
}
