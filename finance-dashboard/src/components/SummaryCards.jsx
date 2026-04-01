import React, { useMemo } from 'react';
import { useFinance } from '../context/FinanceContext';
import { ArrowUpRight, ArrowDownRight, DollarSign } from 'lucide-react';

const SummaryCards = () => {
  const { transactions } = useFinance();

  const { income, expense, balance } = useMemo(() => {
    let inc = 0, exp = 0;
    transactions.forEach(t => {
      // Amount might be stored as string, parse it to float just in case
      const amount = parseFloat(t.amount);
      if (t.type === 'income') inc += amount;
      if (t.type === 'expense') exp += amount;
    });
    return { income: inc, expense: exp, balance: inc - exp };
  }, [transactions]);

  const cards = [
    { title: 'Total Balance', amount: balance, icon: DollarSign, color: 'var(--primary-color)', bg: 'rgba(79, 70, 229, 0.1)' },
    { title: 'Total Income', amount: income, icon: ArrowUpRight, color: 'var(--success-color)', bg: 'var(--success-bg)' },
    { title: 'Total Expenses', amount: expense, icon: ArrowDownRight, color: 'var(--danger-color)', bg: 'var(--danger-bg)' },
  ];

  return (
    <div className="grid grid-cols-3" style={{ marginBottom: '2rem' }}>
      {cards.map((card, index) => (
        <div key={index} className="surface" style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div style={{ padding: '1rem', borderRadius: '50%', backgroundColor: card.bg, color: card.color }}>
            <card.icon size={28} />
          </div>
          <div>
            <p className="text-sm font-medium text-muted">{card.title}</p>
            <h3 className="text-2xl font-bold mt-1">${card.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</h3>
          </div>
        </div>
      ))}
    </div>
  );
};

export default SummaryCards;
