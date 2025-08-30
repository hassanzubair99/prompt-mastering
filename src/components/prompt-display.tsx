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
import { Lightbulb, Image as ImageIcon, Shuffle, ShoppingCart, Banknote } from "lucide-react";

interface PromptDisplayProps {
  businessPrompts: string[];
  imagePrompts: string[];
  ecommercePrompts: string[];
}

type TabValue = "business" | "image" | "ecommerce";

export function PromptDisplay({ businessPrompts, imagePrompts, ecommercePrompts }: PromptDisplayProps) {
  const [activeTab, setActiveTab] = useState<TabValue>("business");
  const [randomPrompt, setRandomPrompt] = useState<string | null>(null);
  const [isRandomDialogOpen, setRandomDialogOpen] = useState(false);
  const [currentPrompts, setCurrentPrompts] = useState(businessPrompts);

  useEffect(() => {
    switch(activeTab) {
      case 'business':
        setCurrentPrompts(businessPrompts);
        break;
      case 'image':
        setCurrentPrompts(imagePrompts);
        break;
      case 'ecommerce':
        setCurrentPrompts(ecommercePrompts);
        break;
      default:
        setCurrentPrompts(businessPrompts);
    }
  }, [activeTab, businessPrompts, imagePrompts, ecommercePrompts]);

  const handleRandomPrompt = () => {
    if (currentPrompts.length > 0) {
      const randomIndex = Math.floor(Math.random() * currentPrompts.length);
      setRandomPrompt(currentPrompts[randomIndex]);
      setRandomDialogOpen(true);
    }
  };

  const handleShuffle = () => {
    setCurrentPrompts(prev => [...prev].sort(() => 0.5 - Math.random()));
  }

  const promptsForTab = (tab: TabValue) => {
    switch(tab) {
      case 'business': return businessPrompts;
      case 'image': return imagePrompts;
      case 'ecommerce': return ecommercePrompts;
    }
  }

  return (
    <>
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabValue)} className="w-full">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
            <TabsList className="grid w-full sm:w-auto grid-cols-3">
            <TabsTrigger value="business">
                <Lightbulb className="mr-2 h-4 w-4" /> Business & Startup
            </TabsTrigger>
            <TabsTrigger value="image">
                <ImageIcon className="mr-2 h-4 w-4" /> Image Ideas
            </TabsTrigger>
            <TabsTrigger value="ecommerce">
                <ShoppingCart className="mr-2 h-4 w-4" /> E-Commerce & Finance
            </TabsTrigger>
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

        <TabsContent value="business">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promptsForTab('business').map((prompt, index) => (
              <PromptCard key={`business-${index}`} prompt={prompt} onCopy={() => {}} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="image">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promptsForTab('image').map((prompt, index) => (
              <PromptCard key={`image-${index}`} prompt={prompt} onCopy={() => {}} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="ecommerce">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promptsForTab('ecommerce').map((prompt, index) => (
              <PromptCard key={`ecommerce-${index}`} prompt={prompt} onCopy={() => {}} />
            ))}
          </div>
        </TabsContent>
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
