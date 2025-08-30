"use client";

import { useState, useEffect } from "react";
import {
  Tabs,
  TabsContent,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PromptCard } from "./prompt-card";
import { Shuffle } from "lucide-react";

interface PromptDisplayProps {
  activeTab: TabValue;
  businessPrompts: string[];
  imagePrompts: string[];
  ecommercePrompts: string[];
  educationPrompts: string[];
  healthPrompts: string[];
  entertainmentPrompts: string[];
  socialPrompts: string[];
  innovativePrompts: string[];
}

export type TabValue = "business" | "image" | "ecommerce" | "education" | "health" | "entertainment" | "social" | "innovative";

export function PromptDisplay({ 
  activeTab,
  businessPrompts, 
  imagePrompts, 
  ecommercePrompts,
  educationPrompts,
  healthPrompts,
  entertainmentPrompts,
  socialPrompts,
  innovativePrompts
}: PromptDisplayProps) {
  const [randomPrompt, setRandomPrompt] = useState<string | null>(null);
  const [isRandomDialogOpen, setRandomDialogOpen] = useState(false);
  
  const [shuffledBusiness, setShuffledBusiness] = useState(businessPrompts);
  const [shuffledImage, setShuffledImage] = useState(imagePrompts);
  const [shuffledECommerce, setShuffledECommerce] = useState(ecommercePrompts);
  const [shuffledEducation, setShuffledEducation] = useState(educationPrompts);
  const [shuffledHealth, setShuffledHealth] = useState(healthPrompts);
  const [shuffledEntertainment, setShuffledEntertainment] = useState(entertainmentPrompts);
  const [shuffledSocial, setShuffledSocial] = useState(socialPrompts);
  const [shuffledInnovative, setShuffledInnovative] = useState(innovativePrompts);

  useEffect(() => {
    setShuffledBusiness(businessPrompts);
    setShuffledImage(imagePrompts);
    setShuffledECommerce(ecommercePrompts);
    setShuffledEducation(educationPrompts);
    setShuffledHealth(healthPrompts);
    setShuffledEntertainment(entertainmentPrompts);
    setShuffledSocial(socialPrompts);
    setShuffledInnovative(innovativePrompts);
  }, [businessPrompts, imagePrompts, ecommercePrompts, educationPrompts, healthPrompts, entertainmentPrompts, socialPrompts, innovativePrompts]);

  const handleRandomPrompt = () => {
    const prompts = promptsForTab(activeTab);
    if (prompts.length > 0) {
      const randomIndex = Math.floor(Math.random() * prompts.length);
      setRandomPrompt(prompts[randomIndex]);
      setRandomDialogOpen(true);
    }
  };

  const handleShuffle = () => {
    switch(activeTab) {
      case 'business': setShuffledBusiness(prev => [...prev].sort(() => 0.5 - Math.random())); break;
      case 'image': setShuffledImage(prev => [...prev].sort(() => 0.5 - Math.random())); break;
      case 'ecommerce': setShuffledECommerce(prev => [...prev].sort(() => 0.5 - Math.random())); break;
      case 'education': setShuffledEducation(prev => [...prev].sort(() => 0.5 - Math.random())); break;
      case 'health': setShuffledHealth(prev => [...prev].sort(() => 0.5 - Math.random())); break;
      case 'entertainment': setShuffledEntertainment(prev => [...prev].sort(() => 0.5 - Math.random())); break;
      case 'social': setShuffledSocial(prev => [...prev].sort(() => 0.5 - Math.random())); break;
      case 'innovative': setShuffledInnovative(prev => [...prev].sort(() => 0.5 - Math.random())); break;
    }
  }

  const promptsForTab = (tab: TabValue): string[] => {
    switch(tab) {
      case 'business': return shuffledBusiness;
      case 'image': return shuffledImage;
      case 'ecommerce': return shuffledECommerce;
      case 'education': return shuffledEducation;
      case 'health': return shuffledHealth;
      case 'entertainment': return shuffledEntertainment;
      case 'social': return shuffledSocial;
      case 'innovative': return shuffledInnovative;
      default: return [];
    }
  }

  const renderPromptCards = (tab: TabValue) => {
    const prompts = promptsForTab(tab);
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {prompts.map((prompt, index) => (
          <PromptCard key={`${tab}-${index}-${prompt}`} prompt={prompt} onCopy={() => {}} />
        ))}
      </div>
    );
  }

  return (
    <>
      <Tabs value={activeTab} className="w-full">
        <div className="flex flex-col sm:flex-row justify-end items-center gap-4 mb-8">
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
