"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

interface PromptCardProps {
  prompt: string;
  onCopy: (prompt: string) => void;
}

export function PromptCard({ prompt, onCopy }: PromptCardProps) {
  const [hasCopied, setHasCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(prompt);
    setHasCopied(true);
    onCopy(prompt);
    setTimeout(() => {
      setHasCopied(false);
    }, 2000);
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-transform duration-300 ease-in-out hover:-translate-y-1 hover:shadow-xl bg-card text-card-foreground">
      <CardContent className="p-6 flex-grow flex flex-col justify-between">
        <p className="text-card-foreground/90 mb-6 flex-grow">{prompt}</p>
        <Button
          onClick={handleCopy}
          variant="secondary"
          size="sm"
          className="w-full"
          aria-label={hasCopied ? "Prompt copied to clipboard" : "Copy prompt to clipboard"}
        >
          {hasCopied ? (
            <Check className="mr-2 h-4 w-4 text-green-500" />
          ) : (
            <Copy className="mr-2 h-4 w-4" />
          )}
          {hasCopied ? "Copied!" : "Copy Prompt"}
        </Button>
      </CardContent>
    </Card>
  );
}
