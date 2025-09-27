'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting relevant tags for content using AI.
 *
 * - suggestTagsForContent - A function that suggests tags for given content.
 * - SuggestTagsForContentInput - The input type for the suggestTagsForContent function.
 * - SuggestTagsForContentOutput - The return type for the suggestTagsForContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTagsForContentInputSchema = z.object({
  content: z
    .string()
    .describe('The content for which tags need to be suggested.'),
});
export type SuggestTagsForContentInput = z.infer<typeof SuggestTagsForContentInputSchema>;

const SuggestTagsForContentOutputSchema = z.object({
  tags: z
    .array(z.string())
    .describe('An array of suggested tags for the content.'),
});
export type SuggestTagsForContentOutput = z.infer<typeof SuggestTagsForContentOutputSchema>;

export async function suggestTagsForContent(
  input: SuggestTagsForContentInput
): Promise<SuggestTagsForContentOutput> {
  return suggestTagsForContentFlow(input);
}

const suggestTagsForContentPrompt = ai.definePrompt({
  name: 'suggestTagsForContentPrompt',
  input: {schema: SuggestTagsForContentInputSchema},
  output: {schema: SuggestTagsForContentOutputSchema},
  prompt: `You are an AI assistant that suggests relevant tags for user content. Given the following content, please suggest a list of tags that the user can use to organize it.

Content: {{{content}}}

Tags:`,
});

const suggestTagsForContentFlow = ai.defineFlow(
  {
    name: 'suggestTagsForContentFlow',
    inputSchema: SuggestTagsForContentInputSchema,
    outputSchema: SuggestTagsForContentOutputSchema,
  },
  async input => {
    const {output} = await suggestTagsForContentPrompt(input);
    return output!;
  }
);
