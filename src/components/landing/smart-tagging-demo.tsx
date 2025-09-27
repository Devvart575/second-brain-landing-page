'use client';

import * as React from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { getSuggestedTags } from '@/app/actions';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Wand2, Loader2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  content: z.string().min(50, {
    message: 'Please enter at least 50 characters to get accurate tags.',
  }),
});

export function SmartTaggingDemo() {
  const [suggestedTags, setSuggestedTags] = React.useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      content: "Genkit is an open source framework from Google that helps you build, deploy, and monitor production-grade AI-powered apps. It's written in Go and TypeScript and integrates with the existing services and tools you know and love, like Firebase, and frameworks like Next.js.",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    setSuggestedTags([]);
    const result = await getSuggestedTags(values);
    setIsSubmitting(false);

    if (result.error) {
      toast({
        variant: "destructive",
        title: "An error occurred",
        description: result.error,
      });
    } else if (result.tags) {
      setSuggestedTags(result.tags);
    }
  }

  return (
    <section id="demo" className="bg-background">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">
            See the Magic in Action
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Paste any text below and watch our AI instantly suggest relevant tags.
          </p>
        </div>

        <Card className="mt-16 w-full shadow-lg">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <CardHeader>
                <CardTitle>AI-Powered Tagging</CardTitle>
                <CardDescription>
                  Enter a snippet of text from an article, a tweet, or your notes.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <FormField
                  control={form.control}
                  name="content"
                  render={({ field }) => (
                    <FormItem>
                      <FormControl>
                        <Textarea
                          placeholder="Type or paste your content here..."
                          className="min-h-[150px] resize-y"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                {suggestedTags.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-semibold text-sm mb-3">Suggested Tags:</h4>
                    <div className="flex flex-wrap gap-2">
                      {suggestedTags.map((tag) => (
                        <Badge key={tag} variant="secondary" className="text-sm">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
              <CardFooter>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="animate-spin" />
                  ) : (
                    <Wand2 />
                  )}
                  Suggest Tags
                </Button>
              </CardFooter>
            </form>
          </Form>
        </Card>
      </div>
    </section>
  );
}
