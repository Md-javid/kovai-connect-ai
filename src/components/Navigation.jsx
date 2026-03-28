import React from 'react';
import { Globe, Users, LayoutDashboard, MessageSquare } from 'lucide-react';

export default function Navigation({ activeTab, setActiveTab }) {
  const tabs = [
    { id: 'feed', icon: <Globe size={20} />, label: 'Feed' },
    { id: 'network', icon: <Users size={20} />, label: 'Network' },
    { id: 'dashboard', icon: <LayoutDashboard size={20} />, label: 'Dashboard' },
    { id: 'messages', icon: <MessageSquare size={20} />, label: 'Messages' },
  ];

  return (
    <nav className="glass-nav">
      {tabs.map(tab => (
        <button 
          key={tab.id}
          className={`nav-item ${activeTab === tab.id ? 'active' : ''}`}
          onClick={() => setActiveTab(tab.id)}
        >
          <span className="nav-icon" style={{ display: 'flex' }}>{tab.icon}</span>
          <span className="nav-label">{tab.label}</span>
        </button>
      ))}
    </nav>
  );
}
