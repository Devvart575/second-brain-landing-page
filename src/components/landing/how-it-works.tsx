const steps = [
  {
    step: 1,
    title: 'Capture Everything',
    description: 'Use our browser extension or app to save anything that sparks your interest. From articles to fleeting thoughts, it all goes into your brain.',
  },
  {
    step: 2,
    title: 'Organize Instantly',
    description: 'AI automatically suggests tags and categories. Spend less time organizing and more time learning and creating.',
  },
  {
    step: 3,
    title: 'Find & Share with Ease',
    description: 'Instantly retrieve any piece of information with a powerful search. Share your curated collections with colleagues or the world.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-secondary/50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Get Started in 3 Simple Steps
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Transforming your digital chaos into organized clarity has never been easier.
          </p>
        </div>
        <div className="relative mt-16">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 top-10 hidden h-2 bg-primary/10 lg:block"
          />
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-3 lg:gap-8">
            {steps.map((step) => (
              <div key={step.step} className="relative flex flex-col items-center text-center">
                <div className="flex h-20 w-20 items-center justify-center rounded-full border-4 border-primary/10 bg-primary text-3xl font-bold text-primary-foreground">
                  {step.step}
                </div>
                <h3 className="mt-6 text-xl font-bold">{step.title}</h3>
                <p className="mt-2 text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
