import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import RegisterForm from '../components/auth/RegisterForm';
import useAuthStore from '../store/useAuthStore';

export default function Register() {
  const { register, loading, error } = useAuthStore();
  const navigate = useNavigate();

  const handleSubmit = async (name, email, password) => {
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch { /* error handled in store */ }
  };

  return (
    <div className="min-h-screen flex gradient-mesh">
      <div className="hidden lg:flex flex-1 items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-600 to-primary-700 opacity-90" />
        <div className="relative z-10 max-w-md text-white">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur flex items-center justify-center">
                <Sparkles size={28} />
              </div>
              <h1 className="text-3xl font-display font-bold">FinanceAI</h1>
            </div>
            <h2 className="text-4xl font-display font-bold mb-4 leading-tight">Start your financial journey</h2>
            <p className="text-white/70 text-lg">Join thousands of users who trust FinanceAI to manage their money smarter.</p>
          </motion.div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6">
        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shadow-neon">
              <Sparkles size={22} className="text-white" />
            </div>
            <h1 className="text-2xl font-display font-bold text-surface-900 dark:text-white">FinanceAI</h1>
          </div>

          <h2 className="text-2xl font-display font-bold text-surface-900 dark:text-white mb-2">Create your account</h2>
          <p className="text-surface-500 mb-8">Get started with FinanceAI in seconds</p>

          <RegisterForm onSubmit={handleSubmit} loading={loading} error={error} />

          <p className="text-center text-sm text-surface-500 mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-500 hover:text-primary-600 font-semibold">Sign in</Link>
          </p>
          <p className="text-center text-xs text-surface-400 mt-4">Made by <span className="font-semibold text-gradient">Rembelle Dilag</span></p>
        </motion.div>
      </div>
    </div>
  );
}
