import { useEffect, useState } from 'react';

export type ThemeName = 'light' | 'dark';

export interface ThemeMeta {
  id: ThemeName;
  label: string;
  /** short descriptor shown in the UI */
  hint: string;
  /** swatch dot */
  swatch: string;
  mode: 'dark' | 'light';
}

/** Two professional themes only — Fraytline Light (default) and Fraytline Dark. */
export const THEMES: ThemeMeta[] = [
  { id: 'light', label: 'Fraytline Light', hint: 'neutral grays · Fraytline blue', swatch: '#0F6CBD', mode: 'light' },
  { id: 'dark', label: 'Fraytline Dark', hint: 'blue-slate · azure action', swatch: '#3E8FE0', mode: 'dark' },
];

// v2 key: no migration — old 7-theme ids are dropped, everyone lands on the
// new Light default once; the toggle choice persists from then on.
const KEY = 'fraytline-theme-v2';
const EVENT = 'fraytline-theme';
const VALID = new Set<string>(THEMES.map((t) => t.id));

/** Read the active theme from <html data-theme>. Fraytline Light is the default. */
export function getTheme(): ThemeName {
  const v = document.documentElement.dataset.theme;
  return (v && VALID.has(v) ? v : 'light') as ThemeName;
}

/** Apply + persist a theme, then notify subscribers. */
export function setTheme(t: ThemeName) {
  document.documentElement.dataset.theme = t;
  try {
    localStorage.setItem(KEY, t);
  } catch {
    /* private mode — non-fatal */
  }
  window.dispatchEvent(new CustomEvent(EVENT));
}

/** Flip between the pair: Fraytline Light ↔ Fraytline Dark. */
export function toggleTheme() {
  setTheme(getTheme() === 'light' ? 'dark' : 'light');
}

/** Current value of a CSS custom property, e.g. cssVar('--teal') → '#4CC3D9'. */
export function cssVar(name: string): string {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

/**
 * rgba() string from an RGB-triplet custom property, for JS-driven
 * animation/canvas colors: trgb('--teal-rgb', 0.4) → 'rgba(76,195,217,0.4)'.
 */
export function trgb(name: string, alpha: number): string {
  return `rgba(${cssVar(name).replace(/\s+/g, ',')},${alpha})`;
}

/** React hook — re-renders the component when the theme changes. */
export function useTheme(): ThemeName {
  const [t, setT] = useState<ThemeName>(getTheme());
  useEffect(() => {
    const handler = () => setT(getTheme());
    window.addEventListener(EVENT, handler);
    return () => window.removeEventListener(EVENT, handler);
  }, []);
  return t;
}
