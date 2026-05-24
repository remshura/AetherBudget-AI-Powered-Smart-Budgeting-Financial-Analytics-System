import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, ArrowLeftRight, PiggyBank, Target,
  BarChart3, Calendar, Settings, LogOut, ChevronLeft, Sparkles, X
} from 'lucide-react';
import useAuthStore from '../../store/useAuthStore';
import useUIStore from '../../store/useUIStore';

const navItems = [
  { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { path: '/transactions', icon: ArrowLeftRight, label: 'Transactions' },
  { path: '/budgets', icon: PiggyBank, label: 'Budgets' },
  { path: '/savings', icon: Target, label: 'Savings' },
  { path: '/analytics', icon: BarChart3, label: 'Analytics' },
  { path: '/calendar', icon: Calendar, label: 'Calendar' },
  { path: '/settings', icon: Settings, label: 'Settings' }
];

export default function Sidebar() {
  const { logout } = useAuthStore();
  const { sidebarOpen, toggleSidebar, mobileSidebarOpen, closeMobileSidebar } = useUIStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const SidebarContent = ({ isMobile = false }) => (
    <div className="flex flex-col h-full">
      <div className="flex items-center gap-3 px-4 py-6">
        <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-neon">
          <Sparkles size={22} className="text-white" />
        </div>
        {(sidebarOpen || isMobile) && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1">
            <h1 className="font-display font-bold text-lg text-surface-900 dark:text-white">FinanceAI</h1>
            <p className="text-xs text-surface-500">Smart Money Manager</p>
          </motion.div>
        )}
        {isMobile && (
          <button onClick={closeMobileSidebar} className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-700">
            <X size={20} />
          </button>
        )}
        {!isMobile && (
          <button onClick={toggleSidebar} className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-700 transition-colors">
            <motion.div animate={{ rotate: sidebarOpen ? 0 : 180 }}>
              <ChevronLeft size={18} />
            </motion.div>
          </button>
        )}
      </div>

      <nav className="flex-1 px-3 space-y-1">
        {navItems.map(({ path, icon: Icon, label }) => (
          <NavLink
            key={path}
            to={path}
            onClick={isMobile ? closeMobileSidebar : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 group ${
                isActive
                  ? 'gradient-primary text-white shadow-neon'
                  : 'text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-white'
              }`
            }
          >
            <Icon size={20} className="shrink-0" />
            {(sidebarOpen || isMobile) && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-medium text-sm">
                {label}
              </motion.span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="p-3 mt-auto">
        {(sidebarOpen || isMobile) && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="p-4 rounded-xl bg-gradient-to-br from-primary-500/10 to-accent-500/10 border border-primary-500/20 mb-3"
          >
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={16} className="text-primary-500" />
              <span className="text-sm font-semibold text-surface-900 dark:text-white">AI Insights</span>
            </div>
            <p className="text-xs text-surface-500 dark:text-surface-400">Get personalized spending advice powered by AI analysis.</p>
          </motion.div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
        >
          <LogOut size={20} className="shrink-0" />
          {(sidebarOpen || isMobile) && <span className="font-medium text-sm">Logout</span>}
        </button>
        {(sidebarOpen || isMobile) && (
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[10px] text-surface-400 text-center mt-3 pb-1">
            Made by <span className="font-semibold text-gradient">Rembelle Dilag</span>
          </motion.p>
        )}
      </div>
    </div>
  );

  return (
    <>
      <motion.aside
        animate={{ width: sidebarOpen ? 260 : 72 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="hidden lg:flex flex-col h-screen sticky top-0 glass border-r border-white/10 z-30"
      >
        <SidebarContent />
      </motion.aside>

      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              onClick={closeMobileSidebar}
            />
            <motion.aside
              initial={{ x: -300 }}
              animate={{ x: 0 }}
              exit={{ x: -300 }}
              transition={{ type: 'spring', damping: 25 }}
              className="fixed left-0 top-0 bottom-0 w-72 glass z-50 lg:hidden"
            >
              <SidebarContent isMobile />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
