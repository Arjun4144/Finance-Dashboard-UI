import React, { useMemo } from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { useFinance } from '../context/FinanceContext';
import { format, parseISO } from 'date-fns';

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#64748b'];

const DashboardCharts = () => {
  const { transactions } = useFinance();

  // Process data for charts
  const { trendData, categoryData } = useMemo(() => {
    const trendMap = {};
    const catMap = {};

    transactions.forEach(t => {
      const amount = parseFloat(t.amount);
      const dateKey = t.date; // Assuming YYYY-MM-DD format

      // Trend data (Balance mapped by date)
      if (!trendMap[dateKey]) trendMap[dateKey] = { date: dateKey, income: 0, expense: 0 };
      if (t.type === 'income') trendMap[dateKey].income += amount;
      else trendMap[dateKey].expense += amount;

      // Category data (Expenses only)
      if (t.type === 'expense') {
        if (!catMap[t.category]) catMap[t.category] = 0;
        catMap[t.category] += amount;
      }
    });

    // Sort trend data by date
    const sortedTrend = Object.values(trendMap).sort((a, b) => new Date(a.date) - new Date(b.date));
    
    // Format dates for display
    const formattedTrend = sortedTrend.map(item => ({
      ...item,
      displayDate: item.date ? format(parseISO(item.date), 'MMM dd') : ''
    }));

    const formattedCategory = Object.keys(catMap).map(key => ({
      name: key,
      value: catMap[key]
    })).sort((a, b) => b.value - a.value);

    return { trendData: formattedTrend, categoryData: formattedCategory };
  }, [transactions]);

  // CSS variables for recharts theming based on current simple string match 
  // Custom Tooltip style helps it look good in both dark and light modes
  const customTooltipStyle = {
    backgroundColor: 'var(--surface-color)',
    border: '1px solid var(--border-color)',
    borderRadius: '0.5rem',
    color: 'var(--text-primary)'
  };

  return (
    <div className="grid grid-cols-2" style={{ gap: '1.5rem', marginBottom: '2rem' }}>
      {/* Income & Expense Trend Line Chart */}
      <div className="surface">
        <h3 className="text-lg font-semibold mb-4">Cash Flow Trend</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={trendData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border-color)" vertical={false} />
              <XAxis dataKey="displayDate" stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="var(--text-secondary)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `$${val}`} />
              <Tooltip contentStyle={customTooltipStyle} />
              <Legend verticalAlign="top" height={36}/>
              <Line type="monotone" dataKey="income" name="Income" stroke="var(--success-color)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
              <Line type="monotone" dataKey="expense" name="Expense" stroke="var(--danger-color)" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Spending Breakdown Pie Chart */}
      <div className="surface">
        <h3 className="text-lg font-semibold mb-4">Spending Breakdown</h3>
        <div style={{ width: '100%', minHeight: 300 }}>
          {categoryData.length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Tooltip contentStyle={customTooltipStyle} formatter={(value) => `$${value}`} />
                <Legend verticalAlign="bottom" />
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="40%"
                  innerRadius={50}
                  outerRadius={80}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div style={{ height: 350, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)' }}>
              No expense data available.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DashboardCharts;
