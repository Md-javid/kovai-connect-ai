import React, { useState } from 'react';
import './index.css';
import Navigation from './components/Navigation';
import Feed from './pages/Feed';
import Dashboard from './pages/Dashboard';
import Network from './pages/Network';
import Messages from './pages/Messages';

export default function App() {
  const [activeTab, setActiveTab] = useState('feed');

  return (
    <div className="app-container">
      <header>
        <h1>Kovai Connect AI</h1>
        <p className="subtitle">Hyper-local talent & networking in Coimbatore</p>
      </header>

      {/* Dynamic Tab Rendering */}
      <main style={{width: '100%'}}>
        {activeTab === 'feed' && <Feed />}
        {activeTab === 'dashboard' && <Dashboard />}
        {activeTab === 'network' && <Network />}
        {activeTab === 'messages' && <Messages />}
      </main>

      <Navigation activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}
