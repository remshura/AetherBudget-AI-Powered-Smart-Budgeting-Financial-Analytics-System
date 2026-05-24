import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';
import useThemeStore from '../../store/useThemeStore';

export default function ThemeToggle({ size = 'md' }) {
  const { theme, toggleTheme } = useThemeStore();
  const isDark = theme === 'dark';
  const s = size === 'sm' ? 16 : 20;

  return (
    <button
      onClick={toggleTheme}
      className="relative p-2.5 rounded-xl glass hover:scale-105 active:scale-95 transition-all duration-200"
      aria-label="Toggle theme"
    >
      <motion.div
        initial={false}
        animate={{ rotate: isDark ? 0 : 180, scale: [1, 0.8, 1] }}
        transition={{ duration: 0.3 }}
      >
        {isDark ? <Moon size={s} className="text-primary-400" /> : <Sun size={s} className="text-amber-500" />}
      </motion.div>
    </button>
  );
}
