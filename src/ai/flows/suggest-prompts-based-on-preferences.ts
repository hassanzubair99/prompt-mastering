'use server';

/**
 * @fileOverview A flow for suggesting prompts based on user preferences.
 *
 * This file exports:
 * - `suggestPromptsBasedOnPreferences` - An async function that suggests prompts based on user preferences.
 * - `SuggestPromptsBasedOnPreferencesInput` - The input type for the `suggestPromptsBasedOnPreferences` function.
 * - `SuggestPromptsBasedOnPreferencesOutput` - The output type for the `suggestPromptsBasedOnPreferences` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestPromptsBasedOnPreferencesInputSchema = z.object({
  userPreferences: z
    .string()
    .describe(
      'A description of the user preferences, including past interactions and interests.'
    ),
  promptType: z
    .enum(['web', 'image'])
    .describe('The type of prompt to suggest (web or image).'),
  numberOfPrompts: z
    .number()
    .default(3)
    .describe('The number of prompts to generate.'),
});
export type SuggestPromptsBasedOnPreferencesInput = z.infer<
  typeof SuggestPromptsBasedOnPreferencesInputSchema
>;

const SuggestPromptsBasedOnPreferencesOutputSchema = z.object({
  prompts: z
    .array(z.string())
    .describe('An array of suggested prompts based on user preferences.'),
});
export type SuggestPromptsBasedOnPreferencesOutput = z.infer<
  typeof SuggestPromptsBasedOnPreferencesOutputSchema
>;

export async function suggestPromptsBasedOnPreferences(
  input: SuggestPromptsBasedOnPreferencesInput
): Promise<SuggestPromptsBasedOnPreferencesOutput> {
  return suggestPromptsBasedOnPreferencesFlow(input);
}

const suggestPromptsBasedOnPreferencesPrompt = ai.definePrompt({
  name: 'suggestPromptsBasedOnPreferencesPrompt',
  input: {schema: SuggestPromptsBasedOnPreferencesInputSchema},
  output: {schema: SuggestPromptsBasedOnPreferencesOutputSchema},
  prompt: `You are an AI prompt generator. You will generate prompts based on user preferences.

  The user is interested in the following type of prompts: {{{promptType}}}.
  The user has the following preferences: {{{userPreferences}}}.

  Generate {{{numberOfPrompts}}} prompts based on the user preferences.

  The prompts should be creative and engaging, and should be tailored to the user's interests.

  Here are the prompts:
  {{#each prompts}}{{{this}}}\n{{/each}}`,
});

const suggestPromptsBasedOnPreferencesFlow = ai.defineFlow(
  {
    name: 'suggestPromptsBasedOnPreferencesFlow',
    inputSchema: SuggestPromptsBasedOnPreferencesInputSchema,
    outputSchema: SuggestPromptsBasedOnPreferencesOutputSchema,
  },
  async input => {
    const {output} = await suggestPromptsBasedOnPreferencesPrompt({
      ...input,
      prompts: [],
    });
    // Split the prompts into an array of strings
    if (output?.prompts) {
      output.prompts = output.prompts[0].split('\n');
    }
    return output!;
  }
);
