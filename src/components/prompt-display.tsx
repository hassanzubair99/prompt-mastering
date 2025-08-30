"use client";

import { useState, useEffect } from "react";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PromptCard } from "./prompt-card";
import { Lightbulb, Image as ImageIcon, Shuffle, ShoppingCart, BookOpen, HeartPulse, Gamepad2, Users, Sparkles } from "lucide-react";

interface PromptDisplayProps {
  businessPrompts: string[];
  imagePrompts: string[];
  ecommercePrompts: string[];
  educationPrompts: string[];
  healthPrompts: string[];
  entertainmentPrompts: string[];
  socialPrompts: string[];
  innovativePrompts: string[];
}

type TabValue = "business" | "image" | "ecommerce" | "education" | "health" | "entertainment" | "social" | "innovative";

export function PromptDisplay({ 
  businessPrompts, 
  imagePrompts, 
  ecommercePrompts,
  educationPrompts,
  healthPrompts,
  entertainmentPrompts,
  socialPrompts,
  innovativePrompts
}: PromptDisplayProps) {
  const [activeTab, setActiveTab] = useState<TabValue>("business");
  const [randomPrompt, setRandomPrompt] = useState<string | null>(null);
  const [isRandomDialogOpen, setRandomDialogOpen] = useState(false);
  const [currentPrompts, setCurrentPrompts] = useState(businessPrompts);

  useEffect(() => {
    setCurrentPrompts(promptsForTab(activeTab));
  }, [activeTab, businessPrompts, imagePrompts, ecommercePrompts, educationPrompts, healthPrompts, entertainmentPrompts, socialPrompts, innovativePrompts]);

  const handleRandomPrompt = () => {
    const prompts = promptsForTab(activeTab);
    if (prompts.length > 0) {
      const randomIndex = Math.floor(Math.random() * prompts.length);
      setRandomPrompt(prompts[randomIndex]);
      setRandomDialogOpen(true);
    }
  };

  const handleShuffle = () => {
    setCurrentPrompts(prev => [...prev].sort(() => 0.5 - Math.random()));
  }

  const promptsForTab = (tab: TabValue): string[] => {
    switch(tab) {
      case 'business': return businessPrompts;
      case 'image': return imagePrompts;
      case 'ecommerce': return ecommercePrompts;
      case 'education': return educationPrompts;
      case 'health': return healthPrompts;
      case 'entertainment': return entertainmentPrompts;
      case 'social': return socialPrompts;
      case 'innovative': return innovativePrompts;
      default: return [];
    }
  }

  const renderPromptCards = (tab: TabValue) => {
    const prompts = promptsForTab(tab);
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {prompts.map((prompt, index) => (
          <PromptCard key={`${tab}-${index}`} prompt={prompt} onCopy={() => {}} />
        ))}
      </div>
    );
  }

  return (
    <>
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabValue)} className="w-full">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
            <TabsList className="grid w-full sm:w-auto grid-cols-2 sm:grid-cols-4 lg:grid-cols-8">
              <TabsTrigger value="business"><Lightbulb className="mr-2 h-4 w-4" /> Business</TabsTrigger>
              <TabsTrigger value="image"><ImageIcon className="mr-2 h-4 w-4" /> Image</TabsTrigger>
              <TabsTrigger value="ecommerce"><ShoppingCart className="mr-2 h-4 w-4" /> E-Commerce</TabsTrigger>
              <TabsTrigger value="education"><BookOpen className="mr-2 h-4 w-4" /> Education</TabsTrigger>
              <TabsTrigger value="health"><HeartPulse className="mr-2 h-4 w-4" /> Health</TabsTrigger>
              <TabsTrigger value="entertainment"><Gamepad2 className="mr-2 h-4 w-4" /> Entertainment</TabsTrigger>
              <TabsTrigger value="social"><Users className="mr-2 h-4 w-4" /> Social</TabsTrigger>
              <TabsTrigger value="innovative"><Sparkles className="mr-2 h-4 w-4" /> Innovative</TabsTrigger>
            </TabsList>
            <div className="flex items-center gap-2 w-full sm:w-auto">
                <Button variant="outline" onClick={handleRandomPrompt} className="w-full sm:w-auto">
                    <Shuffle className="mr-2 h-4 w-4" /> Random
                </Button>
                <Button onClick={handleShuffle} className="w-full sm:w-auto">
                    <Shuffle className="mr-2 h-4 w-4" /> Shuffle
                </Button>
            </div>
        </div>

        <TabsContent value="business">{renderPromptCards('business')}</TabsContent>
        <TabsContent value="image">{renderPromptCards('image')}</TabsContent>
        <TabsContent value="ecommerce">{renderPromptCards('ecommerce')}</TabsContent>
        <TabsContent value="education">{renderPromptCards('education')}</TabsContent>
        <TabsContent value="health">{renderPromptCards('health')}</TabsContent>
        <TabsContent value="entertainment">{renderPromptCards('entertainment')}</TabsContent>
        <TabsContent value="social">{renderPromptCards('social')}</TabsContent>
        <TabsContent value="innovative">{renderPromptCards('innovative')}</TabsContent>
      </Tabs>
      
      {/* Random Prompt Dialog */}
      <Dialog open={isRandomDialogOpen} onOpenChange={setRandomDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Here's a random prompt for you!</DialogTitle>
          </DialogHeader>
          {randomPrompt && (
            <div className="mt-4">
               <PromptCard prompt={randomPrompt} onCopy={() => {}} />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
