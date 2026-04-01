import React, { useState } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

// We pass children or dynamic components based on the activeTab
const Layout = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="app-container">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="main-content">
        <Header />
        <div className="content-inner fade-in">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
