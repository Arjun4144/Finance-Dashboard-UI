import React, { useMemo } from 'react';
import SummaryCards from './SummaryCards';
import DashboardCharts from './DashboardCharts';
import { useFinance } from '../context/FinanceContext';
import { AlertCircle, TrendingUp, Award } from 'lucide-react';

const Dashboard = () => {
  const { transactions } = useFinance();

  // Calculate simple insights
  const { topCategory, largestTransaction, monthlyChange } = useMemo(() => {
    let catMap = {};
    let maxTrans = null;
    let thisMonthExp = 0, lastMonthExp = 0;
    
    const now = new Date();
    const currentMonth = now.getMonth();
    const lastMonth = currentMonth === 0 ? 11 : currentMonth - 1;

    transactions.forEach(t => {
      const amount = parseFloat(t.amount);
      const tDate = new Date(t.date);

      if (t.type === 'expense') {
        // Highest category
        catMap[t.category] = (catMap[t.category] || 0) + amount;
        
        // Largest Transaction
        if (!maxTrans || amount > maxTrans.amount) {
          maxTrans = { ...t, amount };
        }
        
        // Monthly comparison
        if (tDate.getMonth() === currentMonth) thisMonthExp += amount;
        if (tDate.getMonth() === lastMonth) lastMonthExp += amount;
      }
    });

    // Determine top category
    let topCat = { name: 'None', amount: 0 };
    Object.keys(catMap).forEach(key => {
      if (catMap[key] > topCat.amount) {
        topCat = { name: key, amount: catMap[key] };
      }
    });

    // Calculate generic trend (Decrease or Increase in expenses)
    let mChangeMsg = "Not enough data for comparison";
    if (lastMonthExp > 0) {
      const diff = thisMonthExp - lastMonthExp;
      const pct = (Math.abs(diff) / lastMonthExp) * 100;
      mChangeMsg = diff > 0 
        ? `Expenses are up ${pct.toFixed(1)}% compared to last month.` 
        : `Expenses are down ${pct.toFixed(1)}% compared to last month!`;
    } else if (thisMonthExp > 0) {
      mChangeMsg = `Current month expenses: $${thisMonthExp.toFixed(2)}.`;
    }

    return { topCategory: topCat, largestTransaction: maxTrans, monthlyChange: mChangeMsg };
  }, [transactions]);

  return (
    <div className="fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.5rem' }}>
        <h1 className="text-3xl font-bold">Overview</h1>
        <div className="text-sm text-muted">
          Showing data dynamically updated from your transactions
        </div>
      </div>

      <SummaryCards />
      <DashboardCharts />

      {/* Basic Insights Section */}
      <h3 className="text-xl font-semibold mb-4">Quick Insights</h3>
      <div className="grid grid-cols-3" style={{ gap: '1.5rem' }}>
        <div className="surface" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', color: 'var(--warning-color)' }}>
            <AlertCircle size={20} />
            <h4 className="font-semibold">Top Spending Category</h4>
          </div>
          <p className="text-lg">
            {topCategory.name}: <span className="font-bold">${topCategory.amount.toFixed(2)}</span>
          </p>
        </div>
        
        <div className="surface" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', color: 'var(--primary-color)' }}>
            <TrendingUp size={20} />
            <h4 className="font-semibold">Monthly Breakdown</h4>
          </div>
          <p className="text-base text-muted">{monthlyChange}</p>
        </div>

        <div className="surface" style={{ padding: '1.25rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem', color: 'var(--success-color)' }}>
            <Award size={20} />
            <h4 className="font-semibold">Largest Expense</h4>
          </div>
          {largestTransaction ? (
            <div>
              <p className="text-base font-semibold">{largestTransaction.description}</p>
              <p className="text-sm text-muted">${largestTransaction.amount.toFixed(2)} on {largestTransaction.date}</p>
            </div>
          ) : (
            <p className="text-muted">No expenses yet.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
