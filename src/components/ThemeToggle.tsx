import { motion } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import { toggleTheme, useTheme } from '@/lib/theme';

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

/**
 * Theme flip — single button toggling Fraytline Light (default) ↔ Fraytline
 * Dark. Selection persists via localStorage (fraytline-theme-v2).
 */
export default function ThemeToggle() {
  const theme = useTheme();
  const dark = theme === 'dark';

  return (
    <button
      onClick={toggleTheme}
      className="relative flex items-center gap-1.5 rounded-chip p-2 text-text-2 transition-colors hover:text-text-1"
      title={dark ? 'Switch to light theme' : 'Switch to dark theme'}
      aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'}
    >
      <motion.span
        key={theme}
        initial={{ rotate: -40, opacity: 0, scale: 0.7 }}
        animate={{ rotate: 0, opacity: 1, scale: 1 }}
        transition={{ duration: 0.25, ease: EASE }}
        className="flex"
      >
        {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      </motion.span>
    </button>
  );
}
