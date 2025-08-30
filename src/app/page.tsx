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
  const eCommerceAndFinancePrompts = [
    "Build an Amazon-like e-commerce store with product listing, filtering, cart, checkout (Stripe/PayPal), and an admin panel for product uploads.",
    "Create a subscription-based website where users can subscribe to monthly boxes, manage their plan, and track orders via a customer dashboard.",
    "Build a crypto portfolio tracker with live API prices, portfolio analytics, and performance charts where users can add/remove coins.",
    "Develop a crowdfunding platform where users can create campaigns, donate via Stripe, track progress bars, and share campaigns on social media.",
    "Make an online auction site like eBay with product listings, live bidding, countdown timers, and user dashboards."
  ];


  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <PromptDisplay
          businessPrompts={webPrompts}
          imagePrompts={imagePrompts}
          ecommercePrompts={eCommerceAndFinancePrompts}
        />
      </main>
    </div>
  );
}
