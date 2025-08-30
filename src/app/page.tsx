"use client";
import { PromptDisplay } from '@/components/prompt-display';
import PillNav, { type PillNavItem } from '@/components/pill-nav';
import { useState } from 'react';
import type { TabValue } from '@/components/prompt-display';
import { ThemeSwitcher } from '@/components/theme-switcher';
import { Input } from '@/components/ui/input';

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabValue>("business");
  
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
  const educationPrompts = [
    "Develop a university portal with courses catalog, student dashboards, video lectures, progress tracking, and a payment gateway.",
    "Build a quiz and flashcard web app with multiple-choice quizzes, flashcard flip animation, scoreboards, and progress tracking.",
    "Create an interactive kids’ learning site with alphabet games, colorful animations, puzzles, and audio-based learning.",
    "Develop a virtual classroom site with live video integration (WebRTC/Zoom API), chat, shared notes, and teacher dashboards."
  ];
  const healthPrompts = [
    "Build a doctor appointment booking website with doctor profiles, availability calendar, booking forms, and payment system.",
    "Create a fitness tracker where users can log workouts, track progress with charts, set goals, and earn achievement badges.",
    "Develop a mental health support website with anonymous chat rooms, meditation resources, daily check-ins, and emergency helplines."
  ];
  const entertainmentPrompts = [
    "Build a Netflix-like movie streaming app with user authentication, movie cards, watchlist, categories, and video player integration.",
    "Create a music streaming web app with playlists, search, play controls, user profiles, and responsive design.",
    "Develop a multiplayer escape game where two players solve puzzles, unlock doors, and chat live to escape within a time limit.",
    "Build an online trivia quiz game with categories, leaderboards, multiplayer mode, and score sharing on social media."
  ];
  const socialPrompts = [
    "Develop a job board site where companies post jobs, candidates apply, and admins manage listings with filters by role and location.",
    "Create a Fiverr-like freelancing marketplace with service listings, profiles, reviews, and secure payment flow.",
    "Build a dating site with user profiles, swiping/match system, AI compatibility score, and private messaging.",
    "Develop a Q\&A site where users post questions, answer, upvote, comment, and follow topics.",
    "Create an event booking website with event listings, RSVP system, payment for tickets, and calendar integration."
  ];
  const innovativePrompts = [
    "Build a recipe sharing site with categories, step-by-step instructions, ingredient images, and AI recipe suggestions.",
    "Create a travel planning site with trip itineraries, hotel booking integration, maps, and weather forecasts.",
    "Develop a real estate site with property listings, filters (price, location, size), map view, and agent contact forms.",
    "Build a virtual interior design website where users can drag \& drop furniture into rooms, save designs, and share images.",
    "Create a fashion e-commerce site where users can upload a photo and virtually try on clothes using AR.",
    "Develop a speed test site with download/upload latency tests, history logs, and responsive graphs.",
    "Build a charity donation website with cause categories, fundraising progress bars, secure payments, and volunteer sign-ups."
  ];
  
  const navItems: PillNavItem[] = [
    { label: 'Business', value: 'business' },
    { label: 'Image', value: 'image' },
    { label: 'E-Commerce', value: 'ecommerce' },
    { label: 'Education', value: 'education' },
    { label: 'Health', value: 'health' },
    { label: 'Entertainment', value: 'entertainment' },
    { label: 'Social', value: 'social' },
    { label: 'Innovative', value: 'innovative' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4">
        <PillNav
            items={navItems}
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            baseColor="#000"
            pillColor="#fff"
            hoveredPillTextColor="#060010"
        />
      </header>
      <main className="flex-grow container mx-auto px-4 py-8 mt-24">
        <div className="flex justify-between items-center mb-8">
            <div className="relative w-full max-w-xs">
                <Input type="search" placeholder="Search here..." className="pr-10" />
            </div>
            <ThemeSwitcher />
        </div>
        <PromptDisplay
          activeTab={activeTab}
          businessPrompts={webPrompts}
          imagePrompts={imagePrompts}
          ecommercePrompts={eCommerceAndFinancePrompts}
          educationPrompts={educationPrompts}
          healthPrompts={healthPrompts}
          entertainmentPrompts={entertainmentPrompts}
          socialPrompts={socialPrompts}
          innovativePrompts={innovativePrompts}
        />
      </main>
    </div>
  );
}
