'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'makkahali-theme';

export default function DarkModeToggle() {
  const [mode, setMode] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY) as 'dark' | 'light' | null;
    const initial = saved || 'dark';
    setMode(initial);
    document.documentElement.classList.toggle('light', initial === 'light');
  }, []);

  function toggleMode() {
    const next = mode === 'dark' ? 'light' : 'dark';
    setMode(next);
    window.localStorage.setItem(STORAGE_KEY, next);
    document.documentElement.classList.toggle('light', next === 'light');
  }

  return (
    <button type="button" onClick={toggleMode} className="rounded-full border border-white/10 bg-slate-900/80 px-4 py-2 text-sm font-semibold text-slate-100 transition hover:bg-slate-800">
      {mode === 'dark' ? 'وضع الفاتح' : 'وضع الداكن'}
    </button>
  );
}
