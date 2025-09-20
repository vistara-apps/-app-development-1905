import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Pause, Stop, DollarSign, TrendingUp, Target, AlertTriangle } from 'lucide-react';

const MonetizationTesting = () => {
  const [activeTests, setActiveTests] = useState([
    {
      id: 1,
      name: 'Premium Tier Pricing',
      status: 'running',
      startDate: '2024-01-15',
      duration: 14,
      daysLeft: 8,
      variants: [
        { name: 'Control ($29/mo)', conversion: 3.2, revenue: 8640 },
        { name: 'Variant A ($39/mo)', conversion: 2.8, revenue: 10920 },
        { name: 'Variant B ($24/mo)', conversion: 4.1, revenue: 9840 }
      ],
      confidence: 87,
      recommendation: 'Variant A showing 26% revenue increase'
    },
    {
      id: 2,
      name: 'Freemium Feature Gate',
      status: 'completed',
      startDate: '2024-01-01',
      duration: 21,
      daysLeft: 0,
      variants: [
        { name: 'Current Gate', conversion: 2.1, revenue: 5670 },
        { name: 'Earlier Gate', conversion: 3.8, revenue: 10260 },
        { name: 'Later Gate', conversion: 1.6, revenue: 4320 }
      ],
      confidence: 95,
      recommendation: 'Implement earlier feature gate - 81% revenue lift'
    }
  ]);

  const [newTest, setNewTest] = useState({
    name: '',
    type: 'pricing',
    duration: 14,
    variants: [
      { name: 'Control', price: '', description: '' },
      { name: 'Variant A', price: '', description: '' }
    ]
  });

  const testTypes = [
    { id: 'pricing', label: 'Pricing Model', icon: DollarSign },
    { id: 'features', label: 'Feature Bundling', icon: Target },
    { id: 'trial', label: 'Trial Length', icon: TrendingUp }
  ];

  const handleTestAction = (testId, action) => {
    setActiveTests(prev => 
      prev.map(test => 
        test.id === testId 
          ? { ...test, status: action === 'pause' ? 'paused' : action === 'stop' ? 'stopped' : 'running' }
          : test
      )
    );
  };

  const addVariant = () => {
    setNewTest(prev => ({
      ...prev,
      variants: [
        ...prev.variants,
        { name: `Variant ${String.fromCharCode(65 + prev.variants.length - 1)}`, price: '', description: '' }
      ]
    }));
  };

  const updateVariant = (index, field, value) => {
    setNewTest(prev => ({
      ...prev,
      variants: prev.variants.map((variant, i) => 
        i === index ? { ...variant, [field]: value } : variant
      )
    }));
  };

  const startNewTest = () => {
    if (!newTest.name || newTest.variants.some(v => !v.price)) return;
    
    const test = {
      id: Date.now(),
      ...newTest,
      status: 'running',
      startDate: new Date().toISOString().split('T')[0],
      daysLeft: newTest.duration,
      variants: newTest.variants.map(v => ({
        ...v,
        conversion: 0,
        revenue: 0
      })),
      confidence: 0,
      recommendation: 'Test starting...'
    };
    
    setActiveTests(prev => [test, ...prev]);
    setNewTest({
      name: '',
      type: 'pricing',
      duration: 14,
      variants: [
        { name: 'Control', price: '', description: '' },
        { name: 'Variant A', price: '', description: '' }
      ]
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'running': return 'text-accent';
      case 'paused': return 'text-yellow-400';
      case 'completed': return 'text-green-400';
      case 'stopped': return 'text-red-400';
      default: return 'text-text-secondary';
    }
  };

  const getStatusBg = (status) => {
    switch (status) {
      case 'running': return 'bg-accent/20';
      case 'paused': return 'bg-yellow-500/20';
      case 'completed': return 'bg-green-500/20';
      case 'stopped': return 'bg-red-500/20';
      default: return 'bg-surface-light';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">Monetization Testing</h2>
          <p className="text-text-secondary">A/B test pricing models and revenue strategies</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Create New Test */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-effect rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-text-primary mb-6">Create New Test</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Test Name
              </label>
              <input
                type="text"
                value={newTest.name}
                onChange={(e) => setNewTest(prev => ({ ...prev, name: e.target.value }))}
                placeholder="e.g., Premium Plan Pricing Test"
                className="w-full p-3 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Test Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {testTypes.map((type) => {
                  const Icon = type.icon;
                  const isSelected = newTest.type === type.id;
                  
                  return (
                    <button
                      key={type.id}
                      onClick={() => setNewTest(prev => ({ ...prev, type: type.id }))}
                      className={`p-3 rounded-lg border transition-all duration-200 ${
                        isSelected
                          ? 'border-primary bg-primary/10 text-primary'
                          : 'border-border bg-surface text-text-secondary hover:border-primary/50'
                      }`}
                    >
                      <Icon className="w-5 h-5 mx-auto mb-1" />
                      <div className="text-xs font-medium">{type.label}</div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Test Duration (days)
              </label>
              <select
                value={newTest.duration}
                onChange={(e) => setNewTest(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                className="w-full p-3 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value={7}>7 days</option>
                <option value={14}>14 days</option>
                <option value={21}>21 days</option>
                <option value={30}>30 days</option>
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="block text-sm font-medium text-text-secondary">
                  Test Variants
                </label>
                <button
                  onClick={addVariant}
                  className="text-sm text-primary hover:text-primary/80 transition-colors"
                >
                  + Add Variant
                </button>
              </div>
              
              <div className="space-y-3">
                {newTest.variants.map((variant, index) => (
                  <div key={index} className="p-3 bg-surface-light rounded-lg">
                    <div className="grid grid-cols-2 gap-3 mb-2">
                      <input
                        type="text"
                        value={variant.name}
                        onChange={(e) => updateVariant(index, 'name', e.target.value)}
                        placeholder="Variant name"
                        className="p-2 bg-surface border border-border rounded text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                      <input
                        type="text"
                        value={variant.price}
                        onChange={(e) => updateVariant(index, 'price', e.target.value)}
                        placeholder="Price (e.g., $29/mo)"
                        className="p-2 bg-surface border border-border rounded text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                    <textarea
                      value={variant.description}
                      onChange={(e) => updateVariant(index, 'description', e.target.value)}
                      placeholder="Description of changes..."
                      rows="2"
                      className="w-full p-2 bg-surface border border-border rounded text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-primary resize-none"
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={startNewTest}
              disabled={!newTest.name || newTest.variants.some(v => !v.price)}
              className="w-full flex items-center justify-center gap-2 p-3 bg-primary text-white rounded-lg hover:bg-primary/80 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <Play className="w-4 h-4" />
              Start A/B Test
            </button>
          </div>
        </motion.div>

        {/* Test Results Overview */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-effect rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-text-primary mb-6">Testing Overview</h3>
          
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="text-center p-4 bg-surface-light rounded-lg">
              <div className="text-2xl font-bold text-accent">
                {activeTests.filter(t => t.status === 'running').length}
              </div>
              <p className="text-sm text-text-secondary">Active Tests</p>
            </div>
            <div className="text-center p-4 bg-surface-light rounded-lg">
              <div className="text-2xl font-bold text-text-primary">
                {activeTests.filter(t => t.status === 'completed').length}
              </div>
              <p className="text-sm text-text-secondary">Completed</p>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-medium text-text-primary">Recent Insights</h4>
            
            <div className="space-y-3">
              <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                <div className="flex items-start gap-2">
                  <TrendingUp className="w-4 h-4 text-green-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-green-300 font-medium">
                      Revenue optimization identified
                    </p>
                    <p className="text-xs text-green-400 mt-1">
                      Earlier feature gating increased conversion by 81%
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                <div className="flex items-start gap-2">
                  <Target className="w-4 h-4 text-blue-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-blue-300 font-medium">
                      Price sensitivity analysis
                    </p>
                    <p className="text-xs text-blue-400 mt-1">
                      $39/mo tier showing strong acceptance despite lower conversion
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-yellow-400 mt-0.5" />
                  <div>
                    <p className="text-sm text-yellow-300 font-medium">
                      Sample size recommendation
                    </p>
                    <p className="text-xs text-yellow-400 mt-1">
                      Current test needs 3 more days for statistical significance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Active Tests */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-4"
      >
        <h3 className="text-lg font-semibold text-text-primary">Active & Recent Tests</h3>
        
        {activeTests.map((test) => (
          <motion.div
            key={test.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-effect rounded-lg p-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-lg font-semibold text-text-primary">{test.name}</h4>
                  <span className={`px-2 py-1 text-xs font-medium rounded ${getStatusBg(test.status)} ${getStatusColor(test.status)}`}>
                    {test.status.charAt(0).toUpperCase() + test.status.slice(1)}
                  </span>
                </div>
                <div className="flex items-center gap-4 text-sm text-text-secondary">
                  <span>Started: {test.startDate}</span>
                  <span>Duration: {test.duration} days</span>
                  {test.status === 'running' && (
                    <span className="text-accent">{test.daysLeft} days left</span>
                  )}
                </div>
              </div>
              
              {test.status === 'running' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleTestAction(test.id, 'pause')}
                    className="p-2 text-text-secondary hover:text-yellow-400 transition-colors"
                    title="Pause Test"
                  >
                    <Pause className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleTestAction(test.id, 'stop')}
                    className="p-2 text-text-secondary hover:text-red-400 transition-colors"
                    title="Stop Test"
                  >
                    <Stop className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
              {test.variants.map((variant, index) => (
                <div
                  key={index}
                  className={`p-4 rounded-lg border ${
                    index === 0 ? 'border-border bg-surface-light' : 'border-primary/30 bg-primary/5'
                  }`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-medium text-text-primary">{variant.name}</span>
                    {index === 0 && (
                      <span className="text-xs px-2 py-1 bg-surface border border-border rounded text-text-secondary">
                        Control
                      </span>
                    )}
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-text-secondary">Conversion</span>
                      <span className="text-sm font-medium text-text-primary">{variant.conversion}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-text-secondary">Revenue</span>
                      <span className="text-sm font-medium text-text-primary">${variant.revenue.toLocaleString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-4 bg-surface-light rounded-lg">
              <div>
                <p className="text-sm font-medium text-text-primary">{test.recommendation}</p>
                <p className="text-xs text-text-secondary mt-1">
                  Confidence: {test.confidence}%
                </p>
              </div>
              
              {test.status === 'completed' && (
                <button className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/80 transition-colors text-sm">
                  Implement Winner
                </button>
              )}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default MonetizationTesting;