'use server';
/**
 * @fileOverview Generates prompts for web application ideas using AI.
 *
 * - generateWebIdeaPrompts - A function that generates web idea prompts.
 * - GenerateWebIdeaPromptsInput - The input type for the generateWebIdeaPrompts function (currently empty).
 * - GenerateWebIdeaPromptsOutput - The return type for the generateWebIdeaPrompts function, containing an array of prompts.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateWebIdeaPromptsInputSchema = z.object({});
export type GenerateWebIdeaPromptsInput = z.infer<typeof GenerateWebIdeaPromptsInputSchema>;

const GenerateWebIdeaPromptsOutputSchema = z.object({
  prompts: z.array(z.string()).describe('An array of web application idea prompts.'),
});
export type GenerateWebIdeaPromptsOutput = z.infer<typeof GenerateWebIdeaPromptsOutputSchema>;

export async function generateWebIdeaPrompts(): Promise<GenerateWebIdeaPromptsOutput> {
  if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'YOUR_API_KEY_HERE') {
    return { prompts: ["Please add your Gemini API key to the .env file to generate web idea prompts."] };
  }
  return generateWebIdeaPromptsFlow({});
}

const prompt = ai.definePrompt({
  name: 'generateWebIdeaPromptsPrompt',
  input: {schema: GenerateWebIdeaPromptsInputSchema},
  output: {schema: GenerateWebIdeaPromptsOutputSchema},
  prompt: `You are an AI assistant designed to generate creative and innovative web application ideas.

  Generate a list of 50+ distinct and engaging prompts that can inspire the development of AI-powered web applications.  The prompts should be open-ended and encourage exploration of various AI technologies and their applications in different domains.

  Example Prompts:
  - "Design a web app that uses machine learning to predict optimal study schedules for students."
  - "Create a platform that employs AI to generate personalized travel itineraries based on user preferences and real-time data."
  - "Develop a web-based tool that helps users write compelling stories."

  Make sure that the output 'prompts' is an array of strings.
  `,
});

const generateWebIdeaPromptsFlow = ai.defineFlow(
  {
    name: 'generateWebIdeaPromptsFlow',
    inputSchema: GenerateWebIdeaPromptsInputSchema,
    outputSchema: GenerateWebIdeaPromptsOutputSchema,
  },
  async () => {
    const {output} = await prompt({});
    return output!;
  }
);
