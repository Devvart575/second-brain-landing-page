import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export function Cta() {
  return (
    <section id="cta" className="bg-primary/5">
      <div className="container mx-auto max-w-4xl text-center">
        <h2 className="font-headline text-3xl font-bold tracking-tight text-primary-foreground sm:text-4xl" style={{color: 'hsl(var(--primary))'}}>
          Ready to Build Your Second Brain?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          Start for free and experience a new level of clarity and organization. No credit card required.
        </p>
        <div className="mt-8">
          <Button asChild size="lg">
            <Link href="#">
              Claim Your Free Account <ArrowRight />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
