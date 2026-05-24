import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center gradient-mesh p-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-md"
      >
        <motion.div
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 3, ease: 'easeInOut' }}
          className="text-[120px] font-display font-black text-gradient leading-none mb-4"
        >
          404
        </motion.div>
        <h1 className="text-2xl font-display font-bold text-surface-900 dark:text-white mb-3">Page not found</h1>
        <p className="text-surface-500 mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <div className="flex gap-3 justify-center">
          <button onClick={() => navigate(-1)} className="btn-secondary flex items-center gap-2">
            <ArrowLeft size={16} /> Go Back
          </button>
          <button onClick={() => navigate('/dashboard')} className="btn-primary flex items-center gap-2">
            <Home size={16} /> Dashboard
          </button>
        </div>
        <p className="text-xs text-surface-400 mt-8">Made by <span className="font-semibold text-gradient">Rembelle Dilag</span></p>
      </motion.div>
    </div>
  );
}
