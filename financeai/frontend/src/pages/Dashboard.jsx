import { useState, useEffect } from 'react';
import { Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import Header from '../components/layout/Header';
import StatCard from '../components/dashboard/StatCard';
import OverviewChart from '../components/dashboard/OverviewChart';
import RecentTransactions from '../components/dashboard/RecentTransactions';
import BudgetProgress from '../components/dashboard/BudgetProgress';
import SavingsWidget from '../components/dashboard/SavingsWidget';
import AIInsights from '../components/dashboard/AIInsights';
import CategoryBreakdown from '../components/analytics/CategoryBreakdown';
import { DashboardSkeleton } from '../components/common/LoadingSkeleton';
import { mockOverview, mockTrends, mockTransactions, mockBudgets, mockInsights, mockSavingsGoals, mockCategoryBreakdown } from '../utils/mockData';
import api from '../utils/api';

export default function Dashboard() {
  const [overview, setOverview] = useState(null);
  const [trends, setTrends] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [budgets, setBudgets] = useState([]);
  const [insights, setInsights] = useState([]);
  const [goals, setGoals] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [overviewRes, trendsRes, txRes, budgetRes, insightsRes, goalsRes, catRes] = await Promise.allSettled([
          api.get('/analytics/overview'),
          api.get('/analytics/trends'),
          api.get('/transactions', { params: { limit: 8, sort: '-date' } }),
          api.get('/budgets'),
          api.get('/ai/insights'),
          api.get('/savings-goals'),
          api.get('/analytics/categories')
        ]);

        setOverview(overviewRes.status === 'fulfilled' ? overviewRes.value.data.data : mockOverview);
        setTrends(trendsRes.status === 'fulfilled' ? trendsRes.value.data.data : mockTrends);
        setTransactions(txRes.status === 'fulfilled' ? txRes.value.data.data : mockTransactions);
        setBudgets(budgetRes.status === 'fulfilled' ? budgetRes.value.data.data : mockBudgets);
        setInsights(insightsRes.status === 'fulfilled' ? insightsRes.value.data.data : mockInsights);
        setGoals(goalsRes.status === 'fulfilled' ? goalsRes.value.data.data : mockSavingsGoals);
        setCategories(catRes.status === 'fulfilled' ? catRes.value.data.data : mockCategoryBreakdown);
      } catch {
        setOverview(mockOverview);
        setTrends(mockTrends);
        setTransactions(mockTransactions);
        setBudgets(mockBudgets);
        setInsights(mockInsights);
        setGoals(mockSavingsGoals);
        setCategories(mockCategoryBreakdown);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) {
    return (
      <>
        <Header title="Dashboard" subtitle="Loading your financial overview..." />
        <div className="p-4 lg:p-8"><DashboardSkeleton /></div>
      </>
    );
  }

  const o = overview || mockOverview;

  return (
    <>
      <Header title="Dashboard" subtitle="Your financial overview at a glance" />
      <div className="p-4 lg:p-8 space-y-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Balance" value={o.balance} icon={Wallet} color="primary" change={o.changes?.income} delay={0} />
          <StatCard title="Monthly Income" value={o.currentMonth?.income || 0} icon={TrendingUp} color="green" change={o.changes?.income} delay={1} />
          <StatCard title="Monthly Expenses" value={o.currentMonth?.expense || 0} icon={TrendingDown} color="rose" change={o.changes?.expense} delay={2} />
          <StatCard title="Savings Rate" value={o.savingsRate || 0} prefix="" suffix="%" icon={PiggyBank} color="purple" delay={3} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <OverviewChart data={trends} />
          </div>
          <AIInsights insights={insights} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecentTransactions transactions={transactions} />
          </div>
          <CategoryBreakdown data={categories} />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <BudgetProgress budgets={budgets} />
          <SavingsWidget goals={goals} />
        </div>
      </div>
    </>
  );
}
