import { generateWebIdeaPrompts } from '@/ai/flows/generate-web-idea-prompts';
import { generateImageGenerationPrompts } from '@/ai/flows/generate-image-generation-prompts';
import { PromptDisplay } from '@/components/prompt-display';
import { Header } from '@/components/header';

export default async function Home() {
  const webPromptsData = await generateWebIdeaPrompts();
  const imagePromptsData = await generateImageGenerationPrompts({});
  
  const webPrompts = webPromptsData.prompts || [];
  const imagePrompts = imagePromptsData || [];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <PromptDisplay webPrompts={webPrompts} imagePrompts={imagePrompts} />
      </main>
    </div>
  );
}
