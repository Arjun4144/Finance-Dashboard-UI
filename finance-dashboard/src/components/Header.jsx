import React from 'react';
import { Sun, Moon, Shield, ShieldAlert } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';

const Header = () => {
  const { theme, toggleTheme, role, switchRole } = useFinance();

  return (
    <header className="top-header">
      <div className="header-title">
        <h2 className="text-xl font-bold">Finance Dashboard</h2>
      </div>
      
      <div className="header-actions">
        {/* Role Switcher */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginRight: '1rem' }}>
          <span className="text-sm text-muted">Role:</span>
          <select 
            className="input-control" 
            style={{ width: 'auto', padding: '0.25rem 2rem 0.25rem 0.75rem', fontSize: '0.875rem' }}
            value={role}
            onChange={(e) => switchRole(e.target.value)}
          >
            <option value="Viewer">Viewer</option>
            <option value="Admin">Admin</option>
          </select>
          {role === 'Admin' ? <ShieldAlert size={18} className="text-danger" /> : <Shield size={18} className="text-success" />}
        </div>

        {/* Theme Toggler */}
        <button onClick={toggleTheme} className="btn-icon" aria-label="Toggle Theme">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
        
        {/* User Avatar Placeholder */}
        <div style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--primary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontWeight: 'bold' }}>
          JS
        </div>
      </div>
    </header>
  );
};

export default Header;
