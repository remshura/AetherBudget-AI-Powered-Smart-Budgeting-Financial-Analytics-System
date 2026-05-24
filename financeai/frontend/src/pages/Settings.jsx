import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Globe, Bell, Shield, Download } from 'lucide-react';
import toast from 'react-hot-toast';
import Header from '../components/layout/Header';
import useAuthStore from '../store/useAuthStore';
import { CURRENCIES } from '../utils/constants';

export default function Settings() {
  const { user, updateProfile } = useAuthStore();
  const [name, setName] = useState(user?.name || '');
  const [currency, setCurrency] = useState(user?.currency || 'USD');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      await updateProfile({ name, currency });
      toast.success('Settings saved');
    } catch (err) {
      toast.error(err.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const sections = [
    {
      icon: User,
      title: 'Profile',
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Display Name</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" />
          </div>
          <div>
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Email</label>
            <input type="email" value={user?.email || ''} disabled className="input-field opacity-60 cursor-not-allowed" />
          </div>
        </div>
      )
    },
    {
      icon: Globe,
      title: 'Currency',
      content: (
        <div>
          <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1">Default Currency</label>
          <select value={currency} onChange={(e) => setCurrency(e.target.value)} className="input-field">
            {CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.symbol} {c.name} ({c.code})</option>)}
          </select>
        </div>
      )
    },
    {
      icon: Bell,
      title: 'Notifications',
      content: (
        <div className="space-y-3">
          {['Budget alerts', 'Weekly summary', 'Savings milestones', 'Unusual spending'].map(item => (
            <label key={item} className="flex items-center justify-between cursor-pointer">
              <span className="text-sm text-surface-700 dark:text-surface-300">{item}</span>
              <div className="relative">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-10 h-6 bg-surface-200 dark:bg-surface-700 rounded-full peer-checked:bg-primary-500 transition-colors" />
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full peer-checked:translate-x-4 transition-transform" />
              </div>
            </label>
          ))}
        </div>
      )
    },
    {
      icon: Download,
      title: 'Export Data',
      content: (
        <div className="space-y-3">
          <p className="text-sm text-surface-500">Download your financial data in various formats.</p>
          <div className="flex gap-3">
            <button onClick={() => toast.success('CSV export started')} className="btn-secondary flex items-center gap-2 text-sm">
              <Download size={14} /> Export CSV
            </button>
            <button onClick={() => toast.success('PDF report generating')} className="btn-secondary flex items-center gap-2 text-sm">
              <Download size={14} /> Export PDF
            </button>
          </div>
        </div>
      )
    },
    {
      icon: Shield,
      title: 'Security',
      content: (
        <div className="space-y-3">
          <p className="text-sm text-surface-500">Manage your account security.</p>
          <button className="btn-secondary text-sm">Change Password</button>
        </div>
      )
    }
  ];

  return (
    <>
      <Header title="Settings" subtitle="Manage your account preferences" />
      <div className="p-4 lg:p-8 max-w-3xl space-y-4">
        {sections.map(({ icon: Icon, title, content }, i) => (
          <motion.div
            key={title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="glass-card-static"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center">
                <Icon size={18} className="text-white" />
              </div>
              <h3 className="font-display font-bold text-surface-900 dark:text-white">{title}</h3>
            </div>
            {content}
          </motion.div>
        ))}

        <div className="flex justify-end pt-2">
          <button onClick={handleSave} disabled={saving} className="btn-primary">
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>
    </>
  );
}
