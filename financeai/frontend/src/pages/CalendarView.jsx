import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import Header from '../components/layout/Header';
import { formatCurrency } from '../utils/formatters';
import api from '../utils/api';

export default function CalendarView() {
  const [year, setYear] = useState(new Date().getFullYear());
  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [data, setData] = useState({});
  const [selectedDay, setSelectedDay] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data: res } = await api.get('/analytics/calendar', { params: { year, month } });
        setData(res.data);
      } catch {
        setData({});
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [year, month]);

  const monthName = new Date(year, month - 1).toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const daysInMonth = new Date(year, month, 0).getDate();
  const firstDayOfWeek = new Date(year, month - 1, 1).getDay();

  const navigate = (dir) => {
    if (dir === 'prev') {
      if (month === 1) { setMonth(12); setYear(y => y - 1); }
      else setMonth(m => m - 1);
    } else {
      if (month === 12) { setMonth(1); setYear(y => y + 1); }
      else setMonth(m => m + 1);
    }
    setSelectedDay(null);
  };

  const days = [];
  for (let i = 0; i < firstDayOfWeek; i++) days.push(null);
  for (let d = 1; d <= daysInMonth; d++) days.push(d);

  const selectedData = selectedDay ? data[selectedDay] : null;

  return (
    <>
      <Header title="Calendar" subtitle="View expenses by date" />
      <div className="p-4 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 glass-card-static">
            <div className="flex items-center justify-between mb-6">
              <button onClick={() => navigate('prev')} className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors">
                <ChevronLeft size={20} />
              </button>
              <h2 className="text-xl font-display font-bold text-surface-900 dark:text-white">{monthName}</h2>
              <button onClick={() => navigate('next')} className="p-2 rounded-xl hover:bg-surface-100 dark:hover:bg-surface-800 transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>

            <div className="grid grid-cols-7 gap-1">
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
                <div key={d} className="text-center text-xs font-semibold text-surface-400 py-2">{d}</div>
              ))}
              {days.map((day, i) => {
                if (!day) return <div key={`empty-${i}`} />;
                const dayData = data[day];
                const hasData = dayData && (dayData.income > 0 || dayData.expense > 0);
                const isToday = day === new Date().getDate() && month === new Date().getMonth() + 1 && year === new Date().getFullYear();
                const isSelected = day === selectedDay;

                return (
                  <motion.button
                    key={day}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setSelectedDay(day === selectedDay ? null : day)}
                    className={`aspect-square rounded-xl p-1 flex flex-col items-center justify-center gap-0.5 transition-all text-sm ${
                      isSelected ? 'gradient-primary text-white shadow-neon' :
                      isToday ? 'ring-2 ring-primary-500' :
                      hasData ? 'bg-surface-50 dark:bg-surface-800/50 hover:bg-surface-100 dark:hover:bg-surface-800' :
                      'hover:bg-surface-50 dark:hover:bg-surface-800/30'
                    }`}
                  >
                    <span className={`font-medium ${isSelected ? 'text-white' : ''}`}>{day}</span>
                    {hasData && !isSelected && (
                      <div className="flex gap-0.5">
                        {dayData.income > 0 && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                        {dayData.expense > 0 && <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />}
                      </div>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </div>

          <div className="glass-card-static">
            <h3 className="text-lg font-display font-bold text-surface-900 dark:text-white mb-4">
              {selectedDay ? `${monthName.split(' ')[0]} ${selectedDay}` : 'Select a day'}
            </h3>
            {selectedData ? (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-emerald-500/10">
                    <p className="text-xs text-emerald-500 font-medium">Income</p>
                    <p className="text-lg font-bold text-emerald-500">{formatCurrency(selectedData.income)}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-rose-500/10">
                    <p className="text-xs text-rose-500 font-medium">Expense</p>
                    <p className="text-lg font-bold text-rose-500">{formatCurrency(selectedData.expense)}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  {selectedData.transactions?.map((t, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-surface-50 dark:bg-surface-800/50">
                      {t.type === 'income' ? <ArrowDownRight size={14} className="text-emerald-500" /> : <ArrowUpRight size={14} className="text-rose-500" />}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{t.description}</p>
                        <p className="text-xs text-surface-400">{t.category}</p>
                      </div>
                      <span className={`text-sm font-bold ${t.type === 'income' ? 'text-emerald-500' : ''}`}>
                        {formatCurrency(t.amount)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <p className="text-sm text-surface-400 text-center py-8">Click a day to see transactions</p>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
