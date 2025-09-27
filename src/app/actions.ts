'use server';
import { suggestTagsForContent, type SuggestTagsForContentInput } from '@/ai/flows/suggest-tags-for-content';

export async function getSuggestedTags(input: SuggestTagsForContentInput): Promise<{tags?: string[]; error?: string}> {
  try {
    const result = await suggestTagsForContent(input);
    return { tags: result.tags };
  } catch (error) {
    console.error('Error suggesting tags:', error);
    // In a real app, you might want to log this error to a monitoring service.
    return { error: 'Failed to generate tags. Our team has been notified.' };
  }
}
