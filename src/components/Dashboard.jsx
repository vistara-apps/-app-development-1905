import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import StatCard from './StatCard';
import InsightBubble from './InsightBubble';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { TrendingUp, Users, DollarSign, Target, AlertCircle, CheckCircle } from 'lucide-react';

const Dashboard = () => {
  const [insights, setInsights] = useState([]);

  // Mock data
  const growthData = [
    { month: 'Jan', users: 1200, revenue: 15000 },
    { month: 'Feb', users: 1800, revenue: 22000 },
    { month: 'Mar', users: 2400, revenue: 28000 },
    { month: 'Apr', users: 3200, revenue: 35000 },
    { month: 'May', users: 4100, revenue: 42000 },
    { month: 'Jun', users: 5200, revenue: 58000 },
  ];

  const channelData = [
    { name: 'Organic Search', value: 35, color: '#00D2AA' },
    { name: 'Social Media', value: 25, color: '#6366F1' },
    { name: 'Direct', value: 20, color: '#8B5CF6' },
    { name: 'Referral', value: 12, color: '#06B6D4' },
    { name: 'Paid Ads', value: 8, color: '#F59E0B' },
  ];

  useEffect(() => {
    // Simulate loading insights
    setTimeout(() => {
      setInsights([
        {
          id: 1,
          type: 'positive',
          message: 'User retention increased by 23% this month',
          timestamp: new Date().toLocaleTimeString(),
        },
        {
          id: 2,
          type: 'neutral',
          message: 'Consider A/B testing new onboarding flow',
          timestamp: new Date().toLocaleTimeString(),
        },
        {
          id: 3,
          type: 'negative',
          message: 'CAC increased 15% - optimize ad spend',
          timestamp: new Date().toLocaleTimeString(),
        },
      ]);
    }, 1000);
  }, []);

  const stats = [
    {
      title: 'Monthly Users',
      value: '5.2K',
      change: '+12.5%',
      trend: 'up',
      icon: Users,
    },
    {
      title: 'Revenue',
      value: '$58K',
      change: '+38.2%',
      trend: 'up',
      icon: DollarSign,
    },
    {
      title: 'Conversion Rate',
      value: '3.8%',
      change: '-2.1%',
      trend: 'down',
      icon: Target,
    },
    {
      title: 'Growth Rate',
      value: '27%',
      change: '+5.4%',
      trend: 'up',
      icon: TrendingUp,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Strategy Dashboard</h2>
          <p className="text-text-secondary">AI-powered insights for your product strategy</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-surface-light border border-border rounded-lg text-text-secondary hover:text-text-primary transition-colors">
            Export Data
          </button>
          <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors">
            Generate Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <StatCard {...stat} />
          </motion.div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Growth Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-effect rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-text-primary mb-4">Growth Trajectory</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={growthData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="month" stroke="#64748B" />
              <YAxis stroke="#64748B" />
              <Area
                type="monotone"
                dataKey="users"
                stroke="#00D2AA"
                fill="url(#userGradient)"
                strokeWidth={2}
              />
              <defs>
                <linearGradient id="userGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#00D2AA" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#00D2AA" stopOpacity={0} />
                </linearGradient>
              </defs>
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Channel Distribution */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-effect rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-text-primary mb-4">Acquisition Channels</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={channelData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                dataKey="value"
              >
                {channelData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {channelData.map((channel) => (
              <div key={channel.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: channel.color }}
                  />
                  <span className="text-sm text-text-secondary">{channel.name}</span>
                </div>
                <span className="text-sm font-medium text-text-primary">{channel.value}%</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* AI Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="glass-effect rounded-lg p-6"
      >
        <div className="flex items-center gap-2 mb-4">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse-glow" />
          <h3 className="text-lg font-semibold text-text-primary">Live AI Insights</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {insights.map((insight) => (
            <motion.div
              key={insight.id}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: insight.id * 0.1 }}
            >
              <InsightBubble {...insight} />
            </motion.div>
          ))}
        </div>

        {insights.length === 0 && (
          <div className="flex items-center justify-center py-8 text-text-secondary">
            <div className="animate-spin w-6 h-6 border-2 border-accent border-t-transparent rounded-full mr-3" />
            Generating AI insights...
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default Dashboard;