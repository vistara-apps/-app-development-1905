import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  Brain, 
  Users, 
  DollarSign, 
  MessageSquare,
  Sparkles 
} from 'lucide-react';

const AppShell = ({ children, activeTab, setActiveTab, onChatToggle }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'scenarios', label: 'AI Scenarios', icon: Brain },
    { id: 'acquisition', label: 'User Growth', icon: Users },
    { id: 'monetization', label: 'Revenue', icon: DollarSign },
  ];

  return (
    <div className="flex flex-col h-screen">
      {/* Header */}
      <header className="glass-effect border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent to-primary flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold gradient-text">DeciSmart AI</h1>
          </div>
          
          <button
            onClick={onChatToggle}
            className="flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/80 transition-all duration-200"
          >
            <MessageSquare className="w-4 h-4" />
            <span className="hidden sm:inline">AI Assistant</span>
          </button>
        </div>
      </header>

      {/* Navigation */}
      <nav className="glass-effect border-b border-border p-4">
        <div className="flex gap-2 overflow-x-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <motion.button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all duration-200 whitespace-nowrap ${
                  isActive
                    ? 'bg-primary text-white shadow-glow'
                    : 'text-text-secondary hover:text-text-primary hover:bg-surface-light'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{item.label}</span>
              </motion.button>
            );
          })}
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-auto">
        {children}
      </main>
    </div>
  );
};

export default AppShell;