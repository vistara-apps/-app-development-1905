import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, change, trend, icon: Icon }) => {
  const isPositive = trend === 'up';
  const TrendIcon = isPositive ? TrendingUp : TrendingDown;

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass-effect rounded-lg p-6 hover:shadow-glow transition-all duration-300"
    >
      <div className="flex items-center justify-between mb-4">
        <div className={`p-2 rounded-lg ${isPositive ? 'bg-accent/20' : 'bg-red-500/20'}`}>
          <Icon className={`w-5 h-5 ${isPositive ? 'text-accent' : 'text-red-400'}`} />
        </div>
        <div className={`flex items-center gap-1 text-sm ${
          isPositive ? 'text-accent' : 'text-red-400'
        }`}>
          <TrendIcon className="w-4 h-4" />
          <span>{change}</span>
        </div>
      </div>
      
      <div>
        <h3 className="text-text-secondary text-sm font-medium">{title}</h3>
        <p className="text-text-primary text-2xl font-bold mt-1">{value}</p>
      </div>
    </motion.div>
  );
};

export default StatCard;