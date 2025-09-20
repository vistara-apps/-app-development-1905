import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, LineChart, Line } from 'recharts';
import { TrendingUp, Users, Target, DollarSign, Zap } from 'lucide-react';

const UserAcquisition = () => {
  const [selectedChannel, setSelectedChannel] = useState('all');
  const [timeframe, setTimeframe] = useState('7d');

  const channelData = [
    {
      name: 'Organic Search',
      users: 1250,
      cost: 0,
      cac: 0,
      conversion: 4.2,
      trend: 'up',
      color: '#00D2AA'
    },
    {
      name: 'Social Media',
      users: 890,
      cost: 2500,
      cac: 2.81,
      conversion: 3.8,
      trend: 'up',
      color: '#6366F1'
    },
    {
      name: 'Paid Search',
      users: 650,
      cost: 3200,
      cac: 4.92,
      conversion: 2.1,
      trend: 'down',
      color: '#8B5CF6'
    },
    {
      name: 'Email Marketing',
      users: 520,
      cost: 800,
      cac: 1.54,
      conversion: 6.2,
      trend: 'up',
      color: '#06B6D4'
    },
    {
      name: 'Referral',
      users: 380,
      cost: 1200,
      cac: 3.16,
      conversion: 8.1,
      trend: 'up',
      color: '#F59E0B'
    }
  ];

  const trendData = [
    { day: 'Mon', organic: 180, paid: 120, social: 95, email: 75 },
    { day: 'Tue', organic: 195, paid: 110, social: 105, email: 80 },
    { day: 'Wed', organic: 210, paid: 130, social: 115, email: 85 },
    { day: 'Thu', organic: 185, paid: 95, social: 125, email: 90 },
    { day: 'Fri', organic: 220, paid: 140, social: 135, email: 95 },
    { day: 'Sat', organic: 165, paid: 85, social: 155, email: 70 },
    { day: 'Sun', organic: 145, paid: 75, social: 160, email: 65 }
  ];

  const recommendations = [
    {
      channel: 'Organic Search',
      action: 'Increase content production',
      impact: 'High',
      priority: 'Immediate',
      description: 'SEO momentum is strong. Double down on content to capture more organic traffic.',
      type: 'opportunity'
    },
    {
      channel: 'Paid Search',
      action: 'Optimize ad targeting',
      impact: 'Medium',
      priority: 'This Week',
      description: 'CAC is above target. Refine audience targeting and pause underperforming keywords.',
      type: 'warning'
    },
    {
      channel: 'Referral',
      action: 'Launch referral program',
      impact: 'High',
      priority: 'Next Sprint',
      description: 'High conversion rate indicates strong product-market fit. Implement incentive program.',
      type: 'opportunity'
    }
  ];

  const formatCurrency = (value) => `$${value.toFixed(2)}`;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">User Acquisition Intelligence</h2>
          <p className="text-text-secondary">AI-powered channel optimization and growth insights</p>
        </div>
        
        <div className="flex gap-2">
          <select
            value={timeframe}
            onChange={(e) => setTimeframe(e.target.value)}
            className="px-3 py-2 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/80 transition-colors">
            Generate Report
          </button>
        </div>
      </div>

      {/* Channel Performance Overview */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Channel Metrics */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-effect rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-text-primary mb-6">Channel Performance</h3>
          
          <div className="space-y-4">
            {channelData.map((channel, index) => {
              const TrendIcon = channel.trend === 'up' ? TrendingUp : TrendingUp;
              const trendColor = channel.trend === 'up' ? 'text-accent' : 'text-red-400';
              
              return (
                <motion.div
                  key={channel.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 bg-surface-light rounded-lg hover:bg-surface transition-colors cursor-pointer"
                  onClick={() => setSelectedChannel(channel.name)}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: channel.color }}
                      />
                      <span className="font-medium text-text-primary">{channel.name}</span>
                    </div>
                    <TrendIcon className={`w-4 h-4 ${trendColor}`} />
                  </div>
                  
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <p className="text-text-secondary">Users</p>
                      <p className="font-semibold text-text-primary">{channel.users.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-text-secondary">CAC</p>
                      <p className="font-semibold text-text-primary">
                        {channel.cac ? formatCurrency(channel.cac) : 'Free'}
                      </p>
                    </div>
                    <div>
                      <p className="text-text-secondary">Conv. Rate</p>
                      <p className="font-semibold text-text-primary">{channel.conversion}%</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Trend Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-effect rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-text-primary mb-6">Daily Acquisition Trends</h3>
          
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={trendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#64748B" />
              <YAxis stroke="#64748B" />
              <Line 
                type="monotone" 
                dataKey="organic" 
                stroke="#00D2AA" 
                strokeWidth={2}
                dot={{ fill: '#00D2AA', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="paid" 
                stroke="#8B5CF6" 
                strokeWidth={2}
                dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="social" 
                stroke="#6366F1" 
                strokeWidth={2}
                dot={{ fill: '#6366F1', strokeWidth: 2, r: 4 }}
              />
              <Line 
                type="monotone" 
                dataKey="email" 
                stroke="#06B6D4" 
                strokeWidth={2}
                dot={{ fill: '#06B6D4', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
          
          <div className="flex flex-wrap gap-4 mt-4">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-accent rounded-full" />
              <span className="text-sm text-text-secondary">Organic</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full" />
              <span className="text-sm text-text-secondary">Paid</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full" />
              <span className="text-sm text-text-secondary">Social</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-cyan-500 rounded-full" />
              <span className="text-sm text-text-secondary">Email</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* AI Recommendations */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-lg p-6"
      >
        <div className="flex items-center gap-2 mb-6">
          <Zap className="w-5 h-5 text-accent" />
          <h3 className="text-lg font-semibold text-text-primary">AI-Powered Recommendations</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {recommendations.map((rec, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-lg border-l-4 ${
                rec.type === 'opportunity' 
                  ? 'border-accent bg-accent/5' 
                  : 'border-yellow-500 bg-yellow-500/5'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-text-primary">{rec.channel}</span>
                <span className={`text-xs px-2 py-1 rounded ${
                  rec.priority === 'Immediate' 
                    ? 'bg-red-500/20 text-red-400'
                    : rec.priority === 'This Week'
                    ? 'bg-yellow-500/20 text-yellow-400'
                    : 'bg-green-500/20 text-green-400'
                }`}>
                  {rec.priority}
                </span>
              </div>
              
              <h4 className="font-semibold text-text-primary mb-2">{rec.action}</h4>
              <p className="text-sm text-text-secondary mb-3">{rec.description}</p>
              
              <div className="flex items-center justify-between">
                <span className={`text-xs font-medium ${
                  rec.impact === 'High' ? 'text-accent' : 'text-yellow-400'
                }`}>
                  {rec.impact} Impact
                </span>
                <button className="text-xs text-primary hover:text-primary/80 transition-colors">
                  Apply →
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Channel Deep Dive */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-effect rounded-lg p-6"
      >
        <h3 className="text-lg font-semibold text-text-primary mb-6">Channel ROI Analysis</h3>
        
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={channelData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
            <XAxis 
              dataKey="name" 
              stroke="#64748B"
              tick={{ fontSize: 12 }}
              angle={-45}
              textAnchor="end"
              height={80}
            />
            <YAxis stroke="#64748B" />
            <Bar 
              dataKey="users" 
              fill="#00D2AA"
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
        
        <div className="mt-6 p-4 bg-surface-light rounded-lg">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">
                {channelData.reduce((sum, ch) => sum + ch.users, 0).toLocaleString()}
              </p>
              <p className="text-sm text-text-secondary">Total Users</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-text-primary">
                ${channelData.reduce((sum, ch) => sum + ch.cost, 0).toLocaleString()}
              </p>
              <p className="text-sm text-text-secondary">Total Spend</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-text-primary">
                $2.85
              </p>
              <p className="text-sm text-text-secondary">Avg CAC</p>
            </div>
            <div className="text-center">
              <p className="text-2xl font-bold text-accent">
                4.2%
              </p>
              <p className="text-sm text-text-secondary">Avg Conversion</p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default UserAcquisition;