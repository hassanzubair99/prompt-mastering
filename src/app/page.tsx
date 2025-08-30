import { PromptDisplay } from '@/components/prompt-display';
import { Header } from '@/components/header';

export default function Home() {
  const webPrompts = [
    "Build a professional SaaS landing page using Next.js + Tailwind CSS with a hero section, features grid, 3 pricing tiers, testimonial carousel, and a responsive contact form.",
    "Develop an AI Agent Marketplace web app where users can browse, search, and purchase AI agents. Include profile pages, categories, live demo option, and Stripe payment integration.",
    "Create a sleek business portfolio site with an about section, services showcase, client logos, interactive case studies, and a modern responsive design.",
    "Build a CRM dashboard web app with login/signup, client management, tasks tracker, Kanban board, and analytics charts using Next.js, Node.js, and MongoDB.",
    "Develop an HR management website with employee profiles, attendance, leave requests, payroll calculations, and admin dashboard with analytics."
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
