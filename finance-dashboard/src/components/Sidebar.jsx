import React from 'react';
import { LayoutDashboard, ArrowLeftRight, PieChart, Settings, Wallet } from 'lucide-react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'transactions', label: 'Transactions', icon: ArrowLeftRight },
    { id: 'insights', label: 'Insights', icon: PieChart },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Wallet color="var(--primary-color)" size={28} />
        FinDash
      </div>
      <nav className="sidebar-nav">
        {tabs.map(tab => (
          <a
            key={tab.id}
            className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <tab.icon size={20} />
            {tab.label}
          </a>
        ))}
        
        <div style={{ flexGrow: 1 }} />
        
        {/* Optional settings/footer area */}
        <a className="nav-item">
          <Settings size={20} />
          Settings
        </a>
      </nav>
    </aside>
  );
};

export default Sidebar;
