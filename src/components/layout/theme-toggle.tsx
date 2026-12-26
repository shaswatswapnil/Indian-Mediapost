'use client';

import { Moon, Sun } from 'lucide-react';

export function ThemeToggle() {
  const toggle = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Storage can be blocked; the theme still changes for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Switch between light and dark theme"
      className="flex h-11 w-11 items-center justify-center hover:text-primary"
    >
      <Moon className="h-5 w-5 [html.dark_&]:hidden" aria-hidden />
      <Sun className="hidden h-5 w-5 [html.dark_&]:block" aria-hidden />
    </button>
  );
}
