import Image from "next/image";

export function Payments() {
  const partners = [
    { name: "Partner 1", src: "/images/GC.png", hint: "commerce logo" },
    { name: "Partner 2", src: "/images/GC.png", hint: "commerce logo" },
    { name: "Partner 3", src: "/images/GC.png", hint: "commerce logo" },
    { name: "Partner 4", src: "/images/GC.png", hint: "commerce logo" },
  ];

  const paymentMethods = [
    { name: "Mercado Pago", src: "/images/image 3.png", hint: "mercadopago logo" },
    { name: "Uala", src: "/images/image 4.png", hint: "uala logo" },
  ];

  return (
    <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground fade-in-on-scroll">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-8 text-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-headline tracking-tighter sm:text-5xl">Trabajamos con Comercios Como:</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 w-full max-w-4xl">
            {partners.map((partner) => (
              <div key={partner.name} className="bg-yellow-200 h-24 rounded-lg border-2 border-black shadow-[4px_4px_0px_#000] flex items-center justify-center p-2">
                <Image
                  src={partner.src}
                  alt={partner.name}
                  width={150}
                  height={80}
                  data-ai-hint={partner.hint}
                  className="object-contain h-full w-auto"
                />
              </div>
            ))}
          </div>
          <div className="space-y-4 pt-12">
            <h2 className="text-3xl font-headline tracking-tighter sm:text-5xl">Tenemos los siguientes metodos de pago</h2>
          </div>
          <div className="flex gap-8 justify-center items-center">
            {paymentMethods.map((method) => (
              <div key={method.name} className="bg-white p-4 rounded-lg border-2 border-black shadow-[4px_4px_0px_#000]">
                <Image
                  src={method.src}
                  alt={method.name}
                  width={150}
                  height={50}
                  data-ai-hint={method.hint}
                  className="object-contain h-12 w-auto"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
