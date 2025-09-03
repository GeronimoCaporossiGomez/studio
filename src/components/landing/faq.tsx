import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Faq() {
  const faqs = [
    {
      question: "¿Puedo usar Statill desde mi celular?",
      answer: "Sí, Statill está optimizado para funcionar en móviles, tablets y computadoras, sin necesidad de descargar una app."
    },
    {
      question: "¿Qué tan seguro es Statill?",
      answer: "Utilizamos encriptación y protocolos de seguridad estándar de la industria para proteger tus datos y transacciones. Tu seguridad es nuestra máxima prioridad."
    },
    {
      question: "¿Cuáles son las comisiones?",
      answer: "Ofrecemos comisiones por transacción competitivas. Visita nuestra página de precios para obtener información detallada sobre nuestra estructura de comisiones."
    },
    {
      question: "¿Cómo empiezo a usarlo?",
      answer: "¡Empezar es fácil! Simplemente haz clic en el botón 'Sign Up', crea una cuenta y podrás comenzar a aceptar pagos en minutos."
    }
  ];

  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-primary/90 text-primary-foreground fade-in-on-scroll">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-headline tracking-tighter sm:text-5xl">FAQ</h2>
          </div>
        </div>
        <div className="mx-auto max-w-3xl py-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={index} className="bg-secondary text-secondary-foreground rounded-lg mb-4 px-4 border-2 border-black shadow-[4px_4px_0px_#000]">
                <AccordionTrigger className="text-lg font-headline hover:no-underline">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base font-body">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
