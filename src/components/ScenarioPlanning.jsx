import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Save, Share, Brain, Target, DollarSign } from 'lucide-react';

const ScenarioPlanning = () => {
  const [scenarios, setScenarios] = useState([]);
  const [currentScenario, setCurrentScenario] = useState({
    name: '',
    type: 'growth',
    targetMarket: '',
    marketingBudget: '',
    features: '',
    timeline: '3',
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [results, setResults] = useState(null);

  const scenarioTypes = [
    { id: 'growth', label: 'Growth Strategy', icon: Target, color: 'accent' },
    { id: 'retention', label: 'User Retention', icon: Brain, color: 'primary' },
    { id: 'monetization', label: 'Revenue Model', icon: DollarSign, color: 'yellow-500' },
  ];

  const handleInputChange = (field, value) => {
    setCurrentScenario(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generateScenario = async () => {
    if (!currentScenario.name || !currentScenario.targetMarket) return;
    
    setIsGenerating(true);
    
    // Simulate AI processing
    setTimeout(() => {
      const mockResults = {
        successProbability: Math.floor(Math.random() * 30) + 60,
        estimatedRevenue: '$' + (Math.floor(Math.random() * 50) + 20) + 'K',
        timeToBreakeven: Math.floor(Math.random() * 8) + 4 + ' months',
        riskFactors: [
          'Market saturation in target segment',
          'Competitor response time',
          'User acquisition cost volatility'
        ],
        opportunities: [
          'Untapped market segment identified',
          'Strong product-market fit indicators',
          'Favorable timing for launch'
        ],
        keyMetrics: {
          userGrowth: '+' + (Math.floor(Math.random() * 40) + 20) + '%',
          retention: (Math.floor(Math.random() * 20) + 70) + '%',
          conversion: (Math.floor(Math.random() * 5) + 3) + '%'
        }
      };
      
      setResults(mockResults);
      setIsGenerating(false);
      
      // Add to scenarios list
      const newScenario = {
        id: Date.now(),
        ...currentScenario,
        results: mockResults,
        createdAt: new Date().toLocaleDateString()
      };
      setScenarios(prev => [newScenario, ...prev]);
    }, 3000);
  };

  const saveScenario = () => {
    if (results) {
      alert('Scenario saved successfully!');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-text-primary">AI Scenario Planning</h2>
          <p className="text-text-secondary">Simulate and analyze strategic outcomes</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Scenario Builder */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-effect rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-text-primary mb-6">Create New Scenario</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Scenario Name
              </label>
              <input
                type="text"
                value={currentScenario.name}
                onChange={(e) => handleInputChange('name', e.target.value)}
                placeholder="e.g., Q3 Mobile App Launch"
                className="w-full p-3 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Strategy Type
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {scenarioTypes.map((type) => {
                  const Icon = type.icon;
                  const isSelected = currentScenario.type === type.id;
                  
                  return (
                    <button
                      key={type.id}
                      onClick={() => handleInputChange('type', type.id)}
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
                Target Market
              </label>
              <input
                type="text"
                value={currentScenario.targetMarket}
                onChange={(e) => handleInputChange('targetMarket', e.target.value)}
                placeholder="e.g., SaaS companies 50-200 employees"
                className="w-full p-3 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Marketing Budget
              </label>
              <input
                type="text"
                value={currentScenario.marketingBudget}
                onChange={(e) => handleInputChange('marketingBudget', e.target.value)}
                placeholder="e.g., $50,000/month"
                className="w-full p-3 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Key Features
              </label>
              <textarea
                value={currentScenario.features}
                onChange={(e) => handleInputChange('features', e.target.value)}
                placeholder="List main features and differentiators..."
                rows="3"
                className="w-full p-3 bg-surface border border-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary resize-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-text-secondary mb-2">
                Timeline (months)
              </label>
              <select
                value={currentScenario.timeline}
                onChange={(e) => handleInputChange('timeline', e.target.value)}
                className="w-full p-3 bg-surface border border-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-primary"
              >
                <option value="1">1 month</option>
                <option value="3">3 months</option>
                <option value="6">6 months</option>
                <option value="12">12 months</option>
              </select>
            </div>

            <button
              onClick={generateScenario}
              disabled={isGenerating || !currentScenario.name || !currentScenario.targetMarket}
              className="w-full flex items-center justify-center gap-2 p-3 bg-primary text-white rounded-lg hover:bg-primary/80 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              {isGenerating ? (
                <>
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Generating Scenario...
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Run AI Simulation
                </>
              )}
            </button>
          </div>
        </motion.div>

        {/* Results Panel */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="glass-effect rounded-lg p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-text-primary">Simulation Results</h3>
            {results && (
              <div className="flex gap-2">
                <button
                  onClick={saveScenario}
                  className="p-2 text-text-secondary hover:text-accent transition-colors"
                  title="Save Scenario"
                >
                  <Save className="w-4 h-4" />
                </button>
                <button
                  className="p-2 text-text-secondary hover:text-accent transition-colors"
                  title="Share Scenario"
                >
                  <Share className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {results ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Success Probability */}
              <div className="text-center">
                <div className="text-3xl font-bold text-accent mb-2">
                  {results.successProbability}%
                </div>
                <p className="text-text-secondary">Success Probability</p>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-3 bg-surface-light rounded-lg">
                  <div className="text-xl font-semibold text-text-primary">
                    {results.estimatedRevenue}
                  </div>
                  <p className="text-sm text-text-secondary">Est. Revenue</p>
                </div>
                <div className="text-center p-3 bg-surface-light rounded-lg">
                  <div className="text-xl font-semibold text-text-primary">
                    {results.timeToBreakeven}
                  </div>
                  <p className="text-sm text-text-secondary">Breakeven</p>
                </div>
              </div>

              {/* Performance Metrics */}
              <div>
                <h4 className="text-sm font-medium text-text-secondary mb-3">Key Metrics</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-text-secondary">User Growth</span>
                    <span className="text-accent font-medium">{results.keyMetrics.userGrowth}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Retention Rate</span>
                    <span className="text-text-primary font-medium">{results.keyMetrics.retention}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-text-secondary">Conversion Rate</span>
                    <span className="text-text-primary font-medium">{results.keyMetrics.conversion}</span>
                  </div>
                </div>
              </div>

              {/* Risk Factors */}
              <div>
                <h4 className="text-sm font-medium text-text-secondary mb-3">Risk Factors</h4>
                <div className="space-y-2">
                  {results.riskFactors.map((risk, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-text-secondary">{risk}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Opportunities */}
              <div>
                <h4 className="text-sm font-medium text-text-secondary mb-3">Opportunities</h4>
                <div className="space-y-2">
                  {results.opportunities.map((opportunity, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                      <span className="text-sm text-text-secondary">{opportunity}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="flex items-center justify-center h-64 text-text-secondary">
              <div className="text-center">
                <Brain className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>Run a simulation to see AI-powered results</p>
              </div>
            </div>
          )}
        </motion.div>
      </div>

      {/* Previous Scenarios */}
      {scenarios.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-effect rounded-lg p-6"
        >
          <h3 className="text-lg font-semibold text-text-primary mb-4">Previous Scenarios</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {scenarios.map((scenario) => (
              <div key={scenario.id} className="p-4 bg-surface-light rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-text-primary">{scenario.name}</h4>
                  <span className="text-xs text-text-secondary">{scenario.createdAt}</span>
                </div>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs px-2 py-1 bg-primary/20 text-primary rounded">
                    {scenario.type}
                  </span>
                  <span className="text-accent font-medium">
                    {scenario.results.successProbability}%
                  </span>
                </div>
                <p className="text-sm text-text-secondary">{scenario.targetMarket}</p>
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
};

export default ScenarioPlanning;