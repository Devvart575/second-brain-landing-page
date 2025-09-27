import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Save, Tags, ShieldCheck, Share2 } from 'lucide-react';

const features = [
  {
    icon: <Save className="h-8 w-8 text-primary" />,
    title: 'Universal Content Saving',
    description: 'Save any content from the web — articles, tweets, videos, and documents — into one centralized and organized space.',
  },
  {
    icon: <Tags className="h-8 w-8 text-primary" />,
    title: 'AI-Powered Smart Tagging',
    description: 'Our AI analyzes your content and suggests relevant tags, making organization effortless and search more powerful than ever.',
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-primary" />,
    title: 'Secure by Design',
    description: 'With robust authentication and access controls, your second brain is your private and secure digital sanctuary.',
  },
  {
    icon: <Share2 className="h-8 w-8 text-primary" />,
    title: 'Share Your Brain',
    description: 'Curate and share parts of your brain with others through a unique, secure link. Perfect for collaboration and knowledge sharing.',
  },
];

export function Features() {
  return (
    <section id="features" className="bg-background">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            Everything You Need to Organize Your World
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A powerful suite of tools designed to help you think better.
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-2">
          {features.map((feature, index) => (
            <Card key={index} className="flex flex-col items-center text-center p-6 transition-transform duration-300 hover:scale-105 hover:shadow-xl">
              <CardHeader>
                {feature.icon}
                <CardTitle className="mt-4">{feature.title}</CardTitle>
              </CardHeader>
              <CardDescription>{feature.description}</CardDescription>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
