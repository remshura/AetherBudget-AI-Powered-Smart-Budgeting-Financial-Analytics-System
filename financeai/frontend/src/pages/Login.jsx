import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import LoginForm from '../components/auth/LoginForm';
import useAuthStore from '../store/useAuthStore';

export default function Login() {
  const { login, loading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (email, password) => {
    try {
      await login(email, password);
      navigate('/dashboard');
    } catch { /* error handled in store */ }
  };

  return (
    <div className="min-h-screen flex gradient-mesh">
      <div className="hidden lg:flex flex-1 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 gradient-primary opacity-90" />
        <div className="relative z-10 max-w-md text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                <Sparkles size={28} className="text-white" />
              </div>
              <h1 className="text-3xl font-display font-bold">FinanceAI</h1>
            </div>
            <h2 className="text-4xl font-display font-bold mb-4 leading-tight">Take control of your finances with AI</h2>
            <p className="text-white/70 text-lg">Smart budgeting, real-time insights, and beautiful analytics to help you make better financial decisions.</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: 'easeInOut' }}
            className="absolute -bottom-20 -right-20 w-64 h-64 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10"
          />
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }}
            className="absolute top-20 -right-10 w-32 h-32 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10"
          />
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="w-full max-w-md"
        >
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-neon">
              <Sparkles size={22} className="text-white" />
            </div>
            <h1 className="text-2xl font-display font-bold text-surface-900 dark:text-white">FinanceAI</h1>
          </div>

          <h2 className="text-2xl font-display font-bold text-surface-900 dark:text-white mb-2">Welcome back</h2>
          <p className="text-surface-500 mb-8">Sign in to your account to continue</p>

          <LoginForm onSubmit={handleSubmit} loading={loading} error={error} />

          <p className="text-center text-sm text-surface-500 mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-500 hover:text-primary-600 font-semibold">Sign up</Link>
          </p>
          <p className="text-center text-xs text-surface-400 mt-4">Made by <span className="font-semibold text-gradient">Rembelle Dilag</span></p>
        </motion.div>
      </div>
    </div>
  );
}
