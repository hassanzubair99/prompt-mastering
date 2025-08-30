"use client";

import { useState } from "react";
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
  DialogDescription,
} from "@/components/ui/dialog";
import { PromptCard } from "./prompt-card";
import { Lightbulb, Image as ImageIcon, Shuffle, Wand2, Loader2 } from "lucide-react";
import { suggestPromptsBasedOnPreferences } from "@/ai/flows/suggest-prompts-based-on-preferences";
import type { SuggestPromptsBasedOnPreferencesInput, SuggestPromptsBasedOnPreferencesOutput } from "@/ai/flows/suggest-prompts-based-on-preferences";

interface PromptDisplayProps {
  webPrompts: string[];
  imagePrompts: string[];
}

type TabValue = "web" | "image";

export function PromptDisplay({ webPrompts, imagePrompts }: PromptDisplayProps) {
  const [activeTab, setActiveTab] = useState<TabValue>("web");
  const [randomPrompt, setRandomPrompt] = useState<string | null>(null);
  const [isRandomDialogOpen, setRandomDialogOpen] = useState(false);
  const [copiedPrompts, setCopiedPrompts] = useState<string[]>([]);
  
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isSuggestionLoading, setSuggestionLoading] = useState(false);
  const [isSuggestionDialogOpen, setSuggestionDialogOpen] = useState(false);


  const handleCopyToPreferences = (prompt: string) => {
    if (!copiedPrompts.includes(prompt)) {
      setCopiedPrompts(prev => [...prev, prompt].slice(-10)); // keep last 10
    }
  };

  const handleRandomPrompt = () => {
    const currentList = activeTab === "web" ? webPrompts : imagePrompts;
    if (currentList.length > 0) {
      const randomIndex = Math.floor(Math.random() * currentList.length);
      setRandomPrompt(currentList[randomIndex]);
      setRandomDialogOpen(true);
    }
  };

  const handleGetSuggestions = async () => {
    if (copiedPrompts.length === 0) {
      // If no preferences, get a few random ones from the current tab list as suggestions
      const currentList = activeTab === 'web' ? webPrompts : imagePrompts;
      const randomSuggestions = [...currentList].sort(() => 0.5 - Math.random()).slice(0, 3);
      setSuggestions(randomSuggestions);
      setSuggestionDialogOpen(true);
      return;
    }
    
    setSuggestionLoading(true);
    setSuggestionDialogOpen(true);
    setSuggestions([]);

    const input: SuggestPromptsBasedOnPreferencesInput = {
      userPreferences: copiedPrompts.join("\n"),
      promptType: activeTab,
      numberOfPrompts: 3,
    };
    
    try {
      const result: SuggestPromptsBasedOnPreferencesOutput = await suggestPromptsBasedOnPreferences(input);
      setSuggestions(result.prompts || []);
    } catch (error) {
      console.error("Failed to get suggestions:", error);
      setSuggestions(["Sorry, we couldn't generate suggestions at this time."]);
    } finally {
      setSuggestionLoading(false);
    }
  };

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
                <Button onClick={handleGetSuggestions} className="w-full sm:w-auto">
                    <Wand2 className="mr-2 h-4 w-4" /> Get Suggestions
                </Button>
            </div>
        </div>

        <TabsContent value="web">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {webPrompts.map((prompt, index) => (
              <PromptCard key={`web-${index}`} prompt={prompt} onCopy={handleCopyToPreferences} />
            ))}
          </div>
        </TabsContent>
        <TabsContent value="image">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {imagePrompts.map((prompt, index) => (
              <PromptCard key={`image-${index}`} prompt={prompt} onCopy={handleCopyToPreferences} />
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
               <PromptCard prompt={randomPrompt} onCopy={handleCopyToPreferences} />
            </div>
          )}
        </DialogContent>
      </Dialog>
      
      {/* AI Suggestions Dialog */}
      <Dialog open={isSuggestionDialogOpen} onOpenChange={setSuggestionDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Personalized Suggestions</DialogTitle>
            <DialogDescription>
                {copiedPrompts.length > 0 
                    ? "Based on your recently copied prompts, here are a few ideas you might like."
                    : "Here are some popular prompts to get you started. Copy some prompts to get personalized suggestions!"}
            </DialogDescription>
          </DialogHeader>
          <div className="mt-4 space-y-4">
            {isSuggestionLoading ? (
              <div className="flex justify-center items-center h-24">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              suggestions.map((prompt, index) => (
                <PromptCard key={`suggestion-${index}`} prompt={prompt} onCopy={handleCopyToPreferences} />
              ))
            )}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
