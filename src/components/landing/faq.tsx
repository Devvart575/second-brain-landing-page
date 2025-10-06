  import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
  } from "@/components/ui/accordion"

  const faqs = [
    {
      question: "What is a 'Second Brain'?",
      answer:
        "A 'Second Brain' is a digital system for capturing, organizing, and connecting your ideas, notes, and resources. It helps you offload information from your biological brain, freeing up mental space for creativity and deep thinking.",
    },
    {
      question: "How does the AI-powered tagging work?",
      answer:
        "Our AI, powered by Google's Genkit and Gemini models, analyzes the content you save. It understands the context, key topics, and themes, and then suggests a list of relevant tags to help you organize it. This happens securely on our servers, and your data is never used for training models.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Yes, absolutely. Security is our top priority. All your data is encrypted, and we use robust authentication to ensure only you can access your Second Brain. You have full control over what you share and with whom.",
    },
    {
      question: "What kind of content can I save?",
      answer:
        "You can save almost anything! This includes web articles, PDFs, images, code snippets, tweets, videos (as bookmarks), and your own personal notes. If you can see it on your screen, you can probably save it to your Second Brain.",
    },
  ];


  export function Faq() {
    return (
      <section id="faq" className="bg-secondary/50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
              Frequently Asked Questions
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Have questions? We have answers.
            </p>
          </div>
          <div className="mt-12">
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left font-semibold">{faq.question}</AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>
    )
  }
