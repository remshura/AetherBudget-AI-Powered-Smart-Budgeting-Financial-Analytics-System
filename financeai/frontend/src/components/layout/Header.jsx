import { motion } from 'framer-motion';
import { Menu, Bell, Search, User } from 'lucide-react';
import { useState } from 'react';
import ThemeToggle from '../common/ThemeToggle';
import useAuthStore from '../../store/useAuthStore';
import useUIStore from '../../store/useUIStore';

export default function Header({ title, subtitle }) {
  const { user } = useAuthStore();
  const { toggleMobileSidebar } = useUIStore();
  const [showSearch, setShowSearch] = useState(false);

  return (
    <header className="sticky top-0 z-20 glass border-b border-white/10">
      <div className="flex items-center justify-between px-4 lg:px-8 py-4">
        <div className="flex items-center gap-4">
          <button
            onClick={toggleMobileSidebar}
            className="lg:hidden p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors"
          >
            <Menu size={22} />
          </button>
          <div>
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xl lg:text-2xl font-display font-bold text-surface-900 dark:text-white"
            >
              {title}
            </motion.h1>
            {subtitle && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
                className="text-sm text-surface-500 dark:text-surface-400"
              >
                {subtitle}
              </motion.p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          {showSearch && (
            <motion.div initial={{ width: 0, opacity: 0 }} animate={{ width: 200, opacity: 1 }} className="hidden sm:block">
              <input
                type="text"
                placeholder="Search..."
                className="input-field !py-2 text-sm"
                autoFocus
                onBlur={() => setShowSearch(false)}
              />
            </motion.div>
          )}
          <button
            onClick={() => setShowSearch(!showSearch)}
            className="hidden sm:flex p-2.5 rounded-xl glass hover:scale-105 active:scale-95 transition-all"
          >
            <Search size={18} />
          </button>

          <div className="relative">
            <button className="p-2.5 rounded-xl glass hover:scale-105 active:scale-95 transition-all">
              <Bell size={18} />
            </button>
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold">
              3
            </span>
          </div>

          <ThemeToggle />

          <div className="flex items-center gap-3 pl-2 ml-2 border-l border-surface-200 dark:border-surface-700">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold text-surface-900 dark:text-white">{user?.name || 'User'}</p>
              <p className="text-xs text-surface-500">{user?.email || ''}</p>
            </div>
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
              <User size={18} className="text-white" />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
