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
import { Lightbulb, Image as ImageIcon, Shuffle } from "lucide-react";

interface PromptDisplayProps {
  webPrompts: string[];
  imagePrompts: string[];
}

type TabValue = "web" | "image";

export function PromptDisplay({ webPrompts, imagePrompts }: PromptDisplayProps) {
  const [activeTab, setActiveTab] = useState<TabValue>("web");
  const [randomPrompt, setRandomPrompt] = useState<string | null>(null);
  const [isRandomDialogOpen, setRandomDialogOpen] = useState(false);
  const [currentPrompts, setCurrentPrompts] = useState(webPrompts);

  useEffect(() => {
    setCurrentPrompts(activeTab === "web" ? webPrompts : imagePrompts);
  }, [activeTab, webPrompts, imagePrompts]);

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

  return (
    <>
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as TabValue)} className="w-full">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8">
            <TabsList className="grid w-full sm:w-auto grid-cols-2">
            <TabsTrigger value="web">
                <Lightbulb className="mr-2 h-4 w-4" /> Web Ideas
            </TabsTrigger>
            <TabsTrigger value="image">
                <ImageIcon className="mr-2 h-4 w-4" /> Image Ideas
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

        <TabsContent value="web">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentPrompts.map((prompt, index) => (
              <PromptCard key={`web-${index}`} prompt={prompt} onCopy={() => {}} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="image">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {currentPrompts.map((prompt, index) => (
              <PromptCard key={`image-${index}`} prompt={prompt} onCopy={() => {}} />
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
