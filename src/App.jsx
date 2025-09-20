import React, { useState } from 'react';
import { motion } from 'framer-motion';
import AppShell from './components/AppShell';
import Dashboard from './components/Dashboard';
import ScenarioPlanning from './components/ScenarioPlanning';
import UserAcquisition from './components/UserAcquisition';
import MonetizationTesting from './components/MonetizationTesting';
import AgentChat from './components/AgentChat';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showChat, setShowChat] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'scenarios':
        return <ScenarioPlanning />;
      case 'acquisition':
        return <UserAcquisition />;
      case 'monetization':
        return <MonetizationTesting />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <AppShell activeTab={activeTab} setActiveTab={setActiveTab} onChatToggle={() => setShowChat(!showChat)}>
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="p-6"
        >
          {renderContent()}
        </motion.div>
      </AppShell>
      
      {showChat && (
        <AgentChat 
          isOpen={showChat} 
          onClose={() => setShowChat(false)}
          currentTab={activeTab}
        />
      )}
    </div>
  );
}

export default App;