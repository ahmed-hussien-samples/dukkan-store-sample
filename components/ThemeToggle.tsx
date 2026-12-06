'use client';

import { useEffect, useState } from 'react';

const KEY = 'duk-theme';

export function ThemeToggle({ labels }: { labels: { dark: string; light: string } }) {
  const [mode, setMode] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    const stored = window.localStorage.getItem(KEY);
    const initial =
      stored === 'dark' || stored === 'light'
        ? stored
        : document.documentElement.classList.contains('dark') ||
            window.matchMedia('(prefers-color-scheme: dark)').matches
          ? 'dark'
          : 'light';
    setMode(initial);
    document.documentElement.classList.toggle('dark', initial === 'dark');
  }, []);

  function toggle() {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    try {
      window.localStorage.setItem(KEY, next);
    } catch {
      /* ignore */
    }
  }

  return (
    <button type="button" className="tool" onClick={toggle} aria-label="Toggle colour theme">
      {mode === 'dark' ? labels.light : labels.dark}
    </button>
  );
}
