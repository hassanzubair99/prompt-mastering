'use server';
/**
 * @fileOverview Generates image generation prompts.
 *
 * - generateImageGenerationPrompts - A function that generates a list of prompts for image generation.
 * - GenerateImageGenerationPromptsInput - The input type for the generateImageGenerationPrompts function (currently empty).
 * - GenerateImageGenerationPromptsOutput - The return type for the generateImageGenerationPrompts function, which is an array of strings.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateImageGenerationPromptsInputSchema = z.object({});
export type GenerateImageGenerationPromptsInput = z.infer<typeof GenerateImageGenerationPromptsInputSchema>;

const GenerateImageGenerationPromptsOutputSchema = z.array(z.string());
export type GenerateImageGenerationPromptsOutput = z.infer<typeof GenerateImageGenerationPromptsOutputSchema>;

export async function generateImageGenerationPrompts(
  input: GenerateImageGenerationPromptsInput
): Promise<GenerateImageGenerationPromptsOutput> {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
    return ["Please add your Gemini API key to the .env file to generate image prompts."];
  }
  return generateImageGenerationPromptsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateImageGenerationPromptsPrompt',
  input: {schema: GenerateImageGenerationPromptsInputSchema},
  output: {schema: GenerateImageGenerationPromptsOutputSchema},
  prompt: `You are an AI prompt generator expert. Generate 50+ diverse and creative prompts for image generation, suitable for various AI models. The prompts should inspire a wide range of visual styles, subjects, and artistic techniques. Focus on prompts that are imaginative and can lead to unique and compelling AI-generated art. The prompts should be of varying length and complexity. Here are some examples:

- A surreal cityscape at dusk with neon lights reflecting in the water.
- A portrait of a cyborg with a melancholic expression.
- An abstract landscape made of geometric shapes and vibrant colors.
- A photorealistic image of a futuristic vehicle.
- A fantasy creature in a magical forest.

Ensure that the generated prompts are unique, varied, and optimized to produce visually interesting results.

Output the result as a JSON array of strings.`,
});

const generateImageGenerationPromptsFlow = ai.defineFlow(
  {
    name: 'generateImageGenerationPromptsFlow',
    inputSchema: GenerateImageGenerationPromptsInputSchema,
    outputSchema: GenerateImageGenerationPromptsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
