import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const testimonials = [
  {
    id: 'testimonial-1',
    name: 'Sarah L.',
    title: 'Productivity Guru',
    quote: "This is the 'aha!' tool I've been waiting for. My digital clutter is gone, and I can finally find my notes when I need them. The AI tagging is pure magic.",
  },
  {
    id: 'testimonial-2',
    name: 'Mike P.',
    title: 'Software Developer',
    quote: "As a developer, I'm constantly saving code snippets and articles. Second Brain's ability to capture and organize everything has supercharged my workflow.",
  },
  {
    id: 'testimonial-3',
    name: 'Jane D.',
    title: 'PhD Student',
    quote: 'Juggling research papers, notes, and sources was a nightmare. Second Brain has become my indispensable research partner. Sharing curated collections with my advisor is a huge plus.',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-secondary/50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Loved by Thinkers and Creators
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Don't just take our word for it. Here's what our users have to say.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => {
            const image = PlaceHolderImages.find((img) => img.id === testimonial.id);
            return (
              <Card key={testimonial.id} className="flex flex-col">
                <CardContent className="flex-1 pt-6">
                  <p className="italic text-muted-foreground">"{testimonial.quote}"</p>
                </CardContent>
                <CardHeader className="flex-row items-center gap-4">
                  <Avatar>
                    {image && <AvatarImage src={image.imageUrl} alt={testimonial.name} data-ai-hint={image.imageHint} />}
                    <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
