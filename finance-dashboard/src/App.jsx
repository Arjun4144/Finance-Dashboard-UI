import React, { useState } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import Transactions from './components/Transactions';

const InsightsSection = () => <div className="surface"><h2 className="text-2xl font-bold">Insights Section</h2><p className="text-muted mt-2">Coming in Phase 4...</p></div>;

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Render active view based on selected tab
  const renderView = () => {
    switch (activeTab) {
      case 'dashboard':
      case 'insights': // Both handled by Dashboard for now
        return <Dashboard />;
      case 'transactions':
        return <Transactions />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderView()}
    </Layout>
  );
}

export default App;
