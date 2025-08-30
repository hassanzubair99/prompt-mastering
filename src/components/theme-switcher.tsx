"use client";

import * as React from "react";
import { Moon, Sun, Palette } from "lucide-react";
import { useTheme } from "next-themes";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuPortal,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";

export function ThemeSwitcher() {
  const { setTheme } = useTheme();

  return (
    <div className="flex items-center gap-2">
      <Button variant="outline" size="icon" onClick={() => {
          const currentTheme = document.documentElement.classList.contains('dark') ? 'light' : 'dark';
          setTheme(currentTheme);
      }}>
        <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        <span className="sr-only">Toggle theme</span>
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="outline" size="icon">
            <Palette className="h-[1.2rem] w-[1.2rem]" />
            <span className="sr-only">Select theme</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuItem onClick={() => setTheme("light")}>
            Default Light
          </DropdownMenuItem>
           <DropdownMenuItem onClick={() => setTheme("dark")}>
            Default Dark
          </DropdownMenuItem>
          <DropdownMenuSub>
            <DropdownMenuSubTrigger>
              <span>Color Themes</span>
            </DropdownMenuSubTrigger>
            <DropdownMenuPortal>
              <DropdownMenuSubContent>
                <DropdownMenuItem onClick={() => setTheme("theme-blue")}>
                  Blue
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("theme-green")}>
                  Green
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("theme-orange")}>
                  Orange
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("theme-rose")}>
                  Rose
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setTheme("theme-violet")}>
                  Violet
                </DropdownMenuItem>
              </DropdownMenuSubContent>
            </DropdownMenuPortal>
          </DropdownMenuSub>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
