import { config } from 'dotenv';
config();

import '@/ai/flows/generate-web-idea-prompts.ts';
import '@/ai/flows/generate-image-generation-prompts.ts';
import '@/ai/flows/suggest-prompts-based-on-preferences.ts';