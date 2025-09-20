import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, CheckCircle, Info } from 'lucide-react';

const InsightBubble = ({ type, message, timestamp }) => {
  const getIcon = () => {
    switch (type) {
      case 'positive':
        return CheckCircle;
      case 'negative':
        return AlertCircle;
      default:
        return Info;
    }
  };

  const getColors = () => {
    switch (type) {
      case 'positive':
        return {
          bg: 'bg-green-500/10',
          border: 'border-green-500/30',
          icon: 'text-green-400',
          text: 'text-green-300'
        };
      case 'negative':
        return {
          bg: 'bg-red-500/10',
          border: 'border-red-500/30',
          icon: 'text-red-400',
          text: 'text-red-300'
        };
      default:
        return {
          bg: 'bg-blue-500/10',
          border: 'border-blue-500/30',
          icon: 'text-blue-400',
          text: 'text-blue-300'
        };
    }
  };

  const Icon = getIcon();
  const colors = getColors();

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`p-4 rounded-lg border ${colors.bg} ${colors.border} transition-all duration-200`}
    >
      <div className="flex items-start gap-3">
        <Icon className={`w-5 h-5 ${colors.icon} flex-shrink-0 mt-0.5`} />
        <div className="flex-1">
          <p className="text-text-primary text-sm leading-relaxed">{message}</p>
          <p className={`text-xs mt-2 ${colors.text}`}>{timestamp}</p>
        </div>
      </div>
    </motion.div>
  );
};

export default InsightBubble;