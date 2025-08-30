import { Sparkles } from "lucide-react";
import { ThemeSwitcher } from "./theme-switcher";

export function Header() {
  return (
    <header className="py-6 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center justify-center gap-2">
            <Sparkles className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold tracking-tight text-primary sm:text-5xl lg:text-6xl">
            Promptopia
            </h1>
        </div>
        <div className="flex items-center gap-4">
          <p className="mt-3 max-w-2xl mx-auto text-lg text-foreground/80 sm:text-xl hidden md:block">
            Your source for endless AI-powered creative prompts.
          </p>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
