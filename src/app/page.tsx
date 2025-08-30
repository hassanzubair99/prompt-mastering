import { PromptDisplay } from '@/components/prompt-display';
import { Header } from '@/components/header';

export default function Home() {
  const webPrompts = [
    "Build a web app that helps users track their personal carbon footprint.",
    "Create a platform for local artists to showcase and sell their work.",
    "Design a language learning app that uses storytelling to teach vocabulary.",
    "Develop a recipe suggestion app based on ingredients you already have.",
    "A web app that generates personalized workout plans.",
    "A platform for users to find and book local experiences.",
  ];
  const imagePrompts = [
    "A futuristic city skyline at sunset.",
    "A close-up of a fantastical creature's eye.",
    "A tranquil forest scene with a hidden waterfall.",
    "An abstract representation of sound waves.",
    "A steampunk-inspired airship flying through the clouds.",
    "A surreal portrait of a person made of flowers.",
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <PromptDisplay webPrompts={webPrompts} imagePrompts={imagePrompts} />
      </main>
    </div>
  );
}
