import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Faq() {
  const faqs = [
    {
      question: "Is Statill secure?",
      answer: "Yes, we use industry-standard encryption and security protocols to protect your data and transactions. Your security is our top priority."
    },
    {
      question: "What are the fees?",
      answer: "We offer competitive transaction fees. Please visit our pricing page for detailed information on our fee structure."
    },
    {
      question: "Can I use Statill for international payments?",
      answer: "Absolutely! Statill supports payments in multiple currencies, making it easy to send and receive money across borders."
    },
    {
      question: "Is there a mobile app?",
      answer: "Yes, the Statill app is available for both iOS and Android devices, offering a full-featured experience on the go."
    },
    {
      question: "How do I get started?",
      answer: "Getting started is easy! Just click the 'Get Started' button, create an account, and you can begin accepting payments in minutes."
    }
  ];

  return (
    <section id="faq" className="w-full py-12 md:py-24 lg:py-32 bg-secondary fade-in-on-scroll">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Frequently Asked Questions</h2>
            <p className="max-w-[900px] text-secondary-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Have questions? We've got answers. If you don't see your question here, feel free to contact us.
            </p>
          </div>
        </div>
        <div className="mx-auto max-w-3xl py-12">
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem value={`item-${index}`} key={index}>
                <AccordionTrigger className="text-lg font-medium text-left">{faq.question}</AccordionTrigger>
                <AccordionContent className="text-base text-muted-foreground">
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
