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
    "Develop an HR management website with employee profiles, attendance, leave requests, payroll calculations, and admin dashboard with analytics.",
    "Create a project management tool like Trello with draggable cards, lists, and real-time collaboration features.",
    "Build a professional invoicing application for freelancers with client management, invoice creation (PDF), and payment tracking.",
    "Develop a booking system for a small business (e.g., a salon or a consultant) with calendar integration and automated reminders.",
    "Create a startup launch page with an email signup form, a countdown timer, and a brief overview of the product.",
    "Build a content management system (CMS) for a blog with a rich text editor, user roles, and post scheduling.",
    "Develop a lead generation website with multiple forms, lead tracking, and integration with a marketing automation platform.",
    "Create an online survey tool like SurveyMonkey with various question types, response collection, and basic analytics.",
    "Build a website for a co-working space with membership plans, booking for meeting rooms, and a community events calendar.",
    "Develop a customer support portal with a knowledge base, ticketing system, and live chat functionality.",
    "Create an analytics dashboard that visualizes business data from various sources using charts and graphs."
  ];
  const imagePrompts = [
    "A futuristic city skyline at sunset.",
    "A close-up of a fantastical creature's eye.",
    "A tranquil forest scene with a hidden waterfall.",
    "An abstract representation of sound waves.",
    "A steampunk-inspired airship flying through the clouds.",
    "A surreal portrait of a person made of flowers.",
    "A majestic dragon perched atop a snowy mountain peak.",
    "An enchanted library with floating books and glowing shelves.",
    "A cyberpunk alleyway at night, drenched in neon lights and rain.",
    "A fleet of alien spaceships descending upon a desert landscape.",
    "A whimsical illustration of animals having a tea party in a meadow.",
    "A photorealistic image of a vintage car from the 1950s in mint condition.",
    "A minimalist black and white photograph of a spiral staircase.",
    "A vibrant and chaotic paint splash, captured in mid-air.",
    "A serene underwater scene with coral reefs and exotic fish."
  ];
  const eCommerceAndFinancePrompts = [
    "Build an Amazon-like e-commerce store with product listing, filtering, cart, checkout (Stripe/PayPal), and an admin panel for product uploads.",
    "Create a subscription-based website where users can subscribe to monthly boxes, manage their plan, and track orders via a customer dashboard.",
    "Build a crypto portfolio tracker with live API prices, portfolio analytics, and performance charts where users can add/remove coins.",
    "Develop a crowdfunding platform where users can create campaigns, donate via Stripe, track progress bars, and share campaigns on social media.",
    "Make an online auction site like eBay with product listings, live bidding, countdown timers, and user dashboards.",
    "Create a marketplace for digital products like ebooks and templates with user uploads and Stripe Connect for payouts.",
    "Build a personal finance dashboard that connects to bank accounts (using Plaid) and visualizes spending habits.",
    "Develop a stock trading simulator where users can practice trading with virtual money based on real market data.",
    "Create a niche e-commerce store for a specific product type (e.g., handmade jewelry) with a strong brand identity.",
    "Build a dropshipping-ready e-commerce site integrated with a platform like Oberlo or Printful.",
    "Develop a peer-to-peer lending platform where users can borrow and lend money with defined interest rates and repayment schedules.",
    "Create a financial news aggregator that pulls articles from various sources and categorizes them.",
    "Build a tool for comparing financial products like loans or credit cards from different providers.",
    "Develop a system for managing and splitting bills among a group of people, similar to Splitwise.",
    "Create an e-commerce store with a 'product customization' feature, allowing users to design their own items (e.g., t-shirts, mugs)."
  ];
  const educationPrompts = [
    "Develop a university portal with courses catalog, student dashboards, video lectures, progress tracking, and a payment gateway.",
    "Build a quiz and flashcard web app with multiple-choice quizzes, flashcard flip animation, scoreboards, and progress tracking.",
    "Create an interactive kids’ learning site with alphabet games, colorful animations, puzzles, and audio-based learning.",
    "Develop a virtual classroom site with live video integration (WebRTC/Zoom API), chat, shared notes, and teacher dashboards.",
    "Build a language learning app like Duolingo with interactive exercises, vocabulary builders, and pronunciation checks.",
    "Create an online course marketplace like Udemy where instructors can create and sell courses.",
    "Develop a platform for students to find and connect with tutors for various subjects.",
    "Build a 'code playground' website like CodePen or JSFiddle for front-end development.",
    "Create a historical timeline web app that interactively displays major world events.",
    "Develop a music theory and practice website with interactive lessons on scales, chords, and ear training.",
    "Build a platform for hosting and participating in online workshops and bootcamps.",
    "Create a 'study buddy' finder app that connects students with similar interests and study goals.",
    "Develop a digital library system for a school or community with book checkout and return features.",
    "Build a 'skill tree' based learning path application for a specific domain like programming or design.",
    "Create a tool for teachers to generate and grade assignments and quizzes automatically."
  ];
  const healthPrompts = [
    "Build a doctor appointment booking website with doctor profiles, availability calendar, booking forms, and payment system.",
    "Create a fitness tracker where users can log workouts, track progress with charts, set goals, and earn achievement badges.",
    "Develop a mental health support website with anonymous chat rooms, meditation resources, daily check-ins, and emergency helplines.",
    "Build a recipe and meal planning app focused on specific dietary needs (e.g., keto, vegan, gluten-free).",
    "Create a calorie and nutrition tracking application to help users monitor their daily intake.",
    "Develop a telemedicine platform for virtual consultations with doctors via video call.",
    "Build a 'symptom checker' application that provides potential diagnoses based on user input.",
    "Create a yoga and meditation app with guided video sessions and progress tracking.",
    "Develop a platform for finding and reviewing local gyms, fitness classes, and personal trainers.",
    "Build a water intake reminder and tracking application to promote hydration.",
    "Create a 'quit smoking' support app with progress tracking, milestones, and a community forum.",
    "Develop a pregnancy tracker app for expectant mothers with weekly updates and tips.",
    "Build an application for managing and reminding users about their medication schedules.",
    "Create a platform for online therapy sessions with licensed professionals.",
    "Develop a 'digital detox' app that helps users track and limit their screen time."
  ];
  const entertainmentPrompts = [
    "Build a Netflix-like movie streaming app with user authentication, movie cards, watchlist, categories, and video player integration.",
    "Create a music streaming web app with playlists, search, play controls, user profiles, and responsive design.",
    "Develop a multiplayer escape game where two players solve puzzles, unlock doors, and chat live to escape within a time limit.",
    "Build an online trivia quiz game with categories, leaderboards, multiplayer mode, and score sharing on social media.",
    "Create a 'choose your own adventure' interactive story website where user choices affect the outcome.",
    "Develop a platform for discovering and sharing user-generated comics and webtoons.",
    "Build a simple 2D platformer game using a JavaScript game engine like Phaser.",
    "Create a karaoke web application that displays lyrics synced with music videos.",
    "Develop a 'movie night' planning app that helps groups of friends decide on a movie to watch together.",
    "Build a fantasy sports league application for a sport like football or basketball.",
    "Create a 'guess the song' music quiz game with different genres and decades.",
    "Develop a platform for local bands and artists to share their music and upcoming gigs.",
    "Build a 'board game cafe' website with a library of available games and table booking.",
    "Create a 'virtual tour' website for a museum or art gallery with high-resolution images and descriptions.",
    "Develop a podcast listening and discovery application with user ratings and reviews."
  ];
  const socialPrompts = [
    "Develop a job board site where companies post jobs, candidates apply, and admins manage listings with filters by role and location.",
    "Create a Fiverr-like freelancing marketplace with service listings, profiles, reviews, and secure payment flow.",
    "Build a dating site with user profiles, swiping/match system, AI compatibility score, and private messaging.",
    "Develop a Q&A site where users post questions, answer, upvote, comment, and follow topics.",
    "Create an event booking website with event listings, RSVP system, payment for tickets, and calendar integration.",
    "Build a social media platform for a specific hobby or interest, like hiking or photography.",
    "Develop a 'book club' application where users can create or join clubs, discuss books, and schedule meetings.",
    "Create a platform for neighbors to share tools, skills, and recommendations within their community.",
    "Build a 'pen pal' matching website that connects users from different parts of the world.",
    "Develop a 'skill swap' platform where users can trade services with each other (e.g., 'I'll teach you guitar if you teach me to cook').",
    "Create a social network for pet owners to share photos, tips, and arrange playdates.",
    "Build a forum or discussion board for a specific online community or fandom.",
    "Develop a platform for organizing and finding volunteers for local charity events.",
    "Create a 'missed connections' style website for a specific city or university campus.",
    "Build a collaborative storytelling platform where users can contribute to a shared narrative."
  ];
  const innovativePrompts = [
    "Build a recipe sharing site with categories, step-by-step instructions, ingredient images, and AI recipe suggestions.",
    "Create a travel planner site with trip itineraries, hotel booking integration, maps, and weather forecasts.",
    "Develop a real estate site with property listings, filters (price, location, size), map view, and agent contact forms.",
    "Build a virtual interior design website where users can drag & drop furniture into rooms, save designs, and share images.",
    "Create a fashion e-commerce site where users can upload a photo and virtually try on clothes using AR.",
    "Develop a speed test site with download/upload latency tests, history logs, and responsive graphs.",
    "Build a charity donation website with cause categories, fundraising progress bars, secure payments, and volunteer sign-ups.",
    "Create a personal 'digital garden' or public notebook for sharing ideas and notes in a non-linear way.",
    "Develop a 'dream journal' application with features for tagging, searching, and analyzing dream patterns.",
    "Build a tool that generates color palettes from an uploaded image.",
    "Create a 'personal CRM' to help users keep track of their relationships and conversations with friends and family.",
    "Develop a web application that uses AI to summarize long articles or research papers.",
    "Build a 'habit tracker' that uses gamification and social accountability to motivate users.",
    "Create a 'time capsule' website where users can write messages to be delivered to themselves or others in the future.",
    "Develop a platform for creating and sharing interactive data visualizations."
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
            hoveredPillTextColor="#fff"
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
