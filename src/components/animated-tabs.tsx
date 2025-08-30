"use client";
import { useState } from 'react';
import type { TabValue } from './prompt-display';
import { Lightbulb, Image as ImageIcon, ShoppingCart, BookOpen, HeartPulse, Gamepad2, Users, Sparkles } from "lucide-react";

interface AnimatedTabsProps {
    activeTab: TabValue;
    setActiveTab: (tab: TabValue) => void;
}

const tabs: { value: TabValue; label: string; icon: React.ElementType }[] = [
    { value: 'business', label: 'Business', icon: Lightbulb },
    { value: 'image', label: 'Image', icon: ImageIcon },
    { value: 'ecommerce', label: 'E-Commerce', icon: ShoppingCart },
    { value: 'education', label: 'Education', icon: BookOpen },
    { value: 'health', label: 'Health', icon: HeartPulse },
    { value: 'entertainment', label: 'Entertainment', icon: Gamepad2 },
    { value: 'social', label: 'Social', icon: Users },
    { value: 'innovative', label: 'Innovative', icon: Sparkles },
];

export function AnimatedTabs({ activeTab, setActiveTab }: AnimatedTabsProps) {
    const [hoveredTab, setHoveredTab] = useState<TabValue | null>(null);

    return (
        <div 
            className="relative flex items-center justify-start sm:justify-center border border-border rounded-full p-1 bg-muted/50 overflow-x-auto"
            onMouseLeave={() => setHoveredTab(null)}
        >
            {tabs.map((tab) => {
                const isActive = activeTab === tab.value;
                const isHovered = hoveredTab === tab.value;

                return (
                    <button
                        key={tab.value}
                        onClick={() => setActiveTab(tab.value)}
                        onMouseEnter={() => setHoveredTab(tab.value)}
                        className={`relative px-4 py-2 rounded-full text-sm font-medium transition-colors duration-300 z-10 whitespace-nowrap flex items-center gap-2
                            ${isActive ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`
                        }
                    >
                        <tab.icon className={`w-4 h-4 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} />
                        {tab.label}
                    </button>
                )
            })}
            <div 
                className="absolute top-1 bottom-1 bg-primary rounded-full transition-all duration-300 ease-in-out z-0"
                style={{
                    left: `${tabs.findIndex(t => t.value === activeTab) * (100 / tabs.length)}%`,
                    width: `${100 / tabs.length}%`,
                    transform: `translateX(${tabs.findIndex(t => t.value === hoveredTab) * 100}%)`,
                }}
            />
        </div>
    );
}
