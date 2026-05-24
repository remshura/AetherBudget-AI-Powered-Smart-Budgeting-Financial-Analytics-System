import { useState, useEffect } from 'react';
import Header from '../components/layout/Header';
import OverviewChart from '../components/dashboard/OverviewChart';
import CategoryBreakdown from '../components/analytics/CategoryBreakdown';
import SpendingChart from '../components/analytics/SpendingChart';
import TrendChart from '../components/analytics/TrendChart';
import HeatmapCalendar from '../components/analytics/HeatmapCalendar';
import { DashboardSkeleton } from '../components/common/LoadingSkeleton';
import { mockTrends, mockCategoryBreakdown, mockDailySpending } from '../utils/mockData';
import api from '../utils/api';

export default function Analytics() {
  const [trends, setTrends] = useState([]);
  const [categories, setCategories] = useState([]);
  const [daily, setDaily] = useState([]);
  const [loading, setLoading] = useState(true);
  const [period, setPeriod] = useState('month');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [trendsRes, catRes, dailyRes] = await Promise.allSettled([
          api.get('/analytics/trends'),
          api.get('/analytics/categories', { params: { period } }),
          api.get('/analytics/daily')
        ]);

        setTrends(trendsRes.status === 'fulfilled' ? trendsRes.value.data.data : mockTrends);
        setCategories(catRes.status === 'fulfilled' ? catRes.value.data.data : mockCategoryBreakdown);
        setDaily(dailyRes.status === 'fulfilled' ? dailyRes.value.data.data : mockDailySpending);
      } catch {
        setTrends(mockTrends);
        setCategories(mockCategoryBreakdown);
        setDaily(mockDailySpending);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [period]);

  if (loading) {
    return (
      <>
        <Header title="Analytics" subtitle="Loading..." />
        <div className="p-4 lg:p-8"><DashboardSkeleton /></div>
      </>
    );
  }

  return (
    <>
      <Header title="Analytics" subtitle="Deep dive into your financial data" />
      <div className="p-4 lg:p-8 space-y-6">
        <OverviewChart data={trends} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <div className="flex gap-2 mb-4">
              {['week', 'month', 'year', 'all'].map(p => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
                    period === p ? 'gradient-primary text-white shadow-neon' : 'glass text-surface-500 hover:text-surface-900 dark:hover:text-white'
                  }`}
                >
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>
              ))}
            </div>
            <CategoryBreakdown data={categories} />
          </div>
          <SpendingChart data={daily} title="Daily Spending (30 Days)" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <TrendChart data={trends} />
          <HeatmapCalendar data={daily} />
        </div>
      </div>
    </>
  );
}
