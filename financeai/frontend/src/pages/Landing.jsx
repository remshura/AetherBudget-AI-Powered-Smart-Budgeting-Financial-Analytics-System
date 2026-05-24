import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Sparkles, BarChart3, PiggyBank, Target, Shield, Zap,
  ArrowRight, Star, TrendingUp, Wallet, Globe, Lock
} from 'lucide-react';
import ThemeToggle from '../components/common/ThemeToggle';

const features = [
  { icon: BarChart3, title: 'Smart Analytics', desc: 'Interactive charts and heatmaps that reveal your spending patterns at a glance.', color: 'from-blue-500 to-cyan-500' },
  { icon: Sparkles, title: 'AI Insights', desc: 'Get personalized advice powered by intelligent analysis of your financial behavior.', color: 'from-purple-500 to-pink-500' },
  { icon: PiggyBank, title: 'Budget Tracking', desc: 'Set spending limits per category with real-time alerts when you approach your cap.', color: 'from-amber-500 to-orange-500' },
  { icon: Target, title: 'Savings Goals', desc: 'Visual progress tracking with milestone celebrations to keep you motivated.', color: 'from-emerald-500 to-teal-500' },
  { icon: Globe, title: 'Multi-Currency', desc: 'Support for 10+ currencies with automatic conversion and localized formatting.', color: 'from-indigo-500 to-violet-500' },
  { icon: Lock, title: 'Bank-Grade Security', desc: 'JWT authentication, encrypted data, and rate limiting keep your data safe.', color: 'from-rose-500 to-red-500' }
];

const stats = [
  { value: '50K+', label: 'Active Users' },
  { value: '$2.3B', label: 'Tracked' },
  { value: '99.9%', label: 'Uptime' },
  { value: '4.9', label: 'Rating', icon: Star }
];

export default function Landing() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 glass border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center shadow-neon">
              <Sparkles size={20} className="text-white" />
            </div>
            <span className="font-display font-bold text-lg text-surface-900 dark:text-white">FinanceAI</span>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle size="sm" />
            <Link to="/login" className="text-sm font-medium text-surface-600 dark:text-surface-300 hover:text-primary-500 transition-colors">Sign In</Link>
            <Link to="/register" className="btn-primary !py-2 !px-5 text-sm">Get Started</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-32 gradient-mesh overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div animate={{ y: [0, -20, 0], x: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }} className="absolute top-32 left-[10%] w-72 h-72 rounded-full bg-primary-500/10 blur-3xl" />
          <motion.div animate={{ y: [0, 20, 0], x: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 10, ease: 'easeInOut' }} className="absolute top-48 right-[15%] w-96 h-96 rounded-full bg-emerald-500/10 blur-3xl" />
          <motion.div animate={{ y: [0, 15, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }} className="absolute bottom-20 left-[30%] w-64 h-64 rounded-full bg-amber-500/10 blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium text-primary-500 mb-8">
                <Zap size={14} />
                <span>AI-Powered Finance Management</span>
              </div>
              <h1 className="text-5xl lg:text-7xl font-display font-black text-surface-900 dark:text-white leading-[1.1] mb-6">
                Your money,{' '}
                <span className="text-gradient">managed smarter</span>
              </h1>
              <p className="text-lg lg:text-xl text-surface-500 dark:text-surface-400 max-w-2xl mx-auto mb-10 leading-relaxed">
                FinanceAI combines beautiful design with intelligent analytics to give you complete control over your financial life. Track, budget, save, and grow.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link to="/register" className="btn-primary text-lg !py-4 !px-8 flex items-center justify-center gap-2">
                Start Free <ArrowRight size={20} />
              </Link>
              <Link to="/login" className="btn-secondary text-lg !py-4 !px-8">
                View Demo
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="relative"
            >
              <div className="glass rounded-2xl p-2 lg:p-3 shadow-2xl neon-border">
                <div className="bg-surface-900 rounded-xl overflow-hidden">
                  <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-amber-500" />
                      <div className="w-3 h-3 rounded-full bg-emerald-500" />
                    </div>
                    <span className="text-xs text-surface-500 ml-2">app.financeai.com/dashboard</span>
                  </div>
                  <div className="p-6 space-y-4">
                    <div className="grid grid-cols-4 gap-3">
                      {[
                        { label: 'Balance', val: '$24,580', color: 'text-white', trend: '+8.9%', trendColor: 'text-emerald-400' },
                        { label: 'Income', val: '$8,500', color: 'text-emerald-400', trend: '+12%', trendColor: 'text-emerald-400' },
                        { label: 'Expenses', val: '$4,320', color: 'text-rose-400', trend: '-3.2%', trendColor: 'text-emerald-400' },
                        { label: 'Savings', val: '49.2%', color: 'text-purple-400', trend: '+5.1%', trendColor: 'text-emerald-400' }
                      ].map((s, i) => (
                        <motion.div
                          key={s.label}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.8 + i * 0.1 }}
                          className="bg-white/5 rounded-xl p-3 border border-white/5"
                        >
                          <p className="text-[10px] text-surface-500 uppercase tracking-wider">{s.label}</p>
                          <p className={`text-lg font-bold ${s.color} mt-1`}>{s.val}</p>
                          <p className={`text-[10px] ${s.trendColor} mt-0.5`}>{s.trend}</p>
                        </motion.div>
                      ))}
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-2 bg-white/5 rounded-xl p-4 border border-white/5 h-32 flex items-end">
                        <div className="flex items-end gap-1 w-full">
                          {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 95, 68].map((h, i) => (
                            <motion.div
                              key={i}
                              initial={{ height: 0 }}
                              animate={{ height: `${h}%` }}
                              transition={{ delay: 1 + i * 0.05, duration: 0.5 }}
                              className="flex-1 bg-gradient-to-t from-primary-600 to-primary-400 rounded-t-sm"
                            />
                          ))}
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                        <p className="text-[10px] text-surface-500 uppercase tracking-wider mb-2">AI Insight</p>
                        <div className="flex items-center gap-2 mb-1">
                          <Sparkles size={12} className="text-primary-400" />
                          <span className="text-xs text-white font-medium">Spending Alert</span>
                        </div>
                        <p className="text-[10px] text-surface-500 leading-relaxed">Entertainment up 23% this month</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -inset-4 bg-gradient-to-t from-surface-50 dark:from-surface-900 to-transparent bottom-0 h-20 z-10 pointer-events-none" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 border-y border-surface-200 dark:border-surface-800">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-3xl lg:text-4xl font-display font-black text-surface-900 dark:text-white flex items-center justify-center gap-1">
                {s.value}
                {s.icon && <s.icon size={20} className="text-amber-500 fill-amber-500" />}
              </p>
              <p className="text-sm text-surface-500 mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl lg:text-5xl font-display font-black text-surface-900 dark:text-white mb-4">
              Everything you need to{' '}
              <span className="text-gradient">manage money</span>
            </h2>
            <p className="text-lg text-surface-500 max-w-2xl mx-auto">
              Powerful features wrapped in a beautiful interface. No complexity, just clarity.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className="glass-card-static group cursor-default"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.color} flex items-center justify-center mb-4 group-hover:shadow-lg transition-shadow`}>
                  <f.icon size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-display font-bold text-surface-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-surface-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-95" />
        <div className="absolute inset-0">
          <motion.div animate={{ y: [0, -20, 0] }} transition={{ repeat: Infinity, duration: 6 }} className="absolute top-10 left-[20%] w-40 h-40 rounded-full bg-white/5" />
          <motion.div animate={{ y: [0, 20, 0] }} transition={{ repeat: Infinity, duration: 8 }} className="absolute bottom-10 right-[20%] w-60 h-60 rounded-full bg-white/5" />
        </div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl lg:text-5xl font-display font-black text-white mb-6">Ready to transform your finances?</h2>
            <p className="text-xl text-white/70 mb-10 max-w-2xl mx-auto">Join thousands of users who have already taken control of their financial future with FinanceAI.</p>
            <Link to="/register" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary-600 rounded-xl font-bold text-lg hover:bg-white/90 hover:scale-105 active:scale-95 transition-all shadow-2xl">
              Get Started Free <ArrowRight size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-surface-200 dark:border-surface-800">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </div>
              <span className="font-display font-bold text-surface-900 dark:text-white">FinanceAI</span>
            </div>
            <div className="text-right">
              <p className="text-sm text-surface-400">&copy; 2026 FinanceAI. All rights reserved.</p>
              <p className="text-xs text-surface-500 mt-1">Made by <span className="font-semibold text-gradient">Rembelle Dilag</span></p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
