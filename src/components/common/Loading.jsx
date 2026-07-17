import React from 'react';
import { motion } from 'framer-motion';

export const Loading = ({
  variant = 'quantum', // quantum, spinner, pulse
  size = 'md', // sm, md, lg
  text = "Analyzing quantum state..."
}) => {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-12 h-12",
    lg: "w-18 h-18"
  };

  return (
    <div className="flex flex-col items-center justify-center p-6 text-center">
      {variant === 'quantum' && (
        <div className="relative flex items-center justify-center mb-4">
          {/* Outer ring */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
            className={`absolute border border-dashed border-cyber-primary/45 rounded-full ${
              size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-24 h-24' : 'w-16 h-16'
            }`}
          />
          {/* Inner diagonal ring */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
            className={`absolute border border-dotted border-cyber-secondary/55 rounded-full ${
              size === 'sm' ? 'w-10 h-10' : size === 'lg' ? 'w-28 h-28' : 'w-20 h-20'
            }`}
          />
          {/* Center core */}
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
            className={`bg-cyber-accent rounded-full shadow-cyan-glow ${
              size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-8 h-8' : 'w-5 h-5'
            }`}
          />
        </div>
      )}

      {variant === 'spinner' && (
        <div className="relative mb-4">
          <div className={`border-2 border-slate-800 rounded-full ${sizeClasses[size]}`} />
          <div className={`absolute top-0 border-t-2 border-r-2 border-cyber-accent rounded-full animate-spin ${sizeClasses[size]}`} />
        </div>
      )}

      {variant === 'pulse' && (
        <div className="flex items-center justify-center gap-1.5 mb-4 h-6">
          {[0, 1, 2].map((idx) => (
            <motion.div
              key={idx}
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 1, delay: idx * 0.15, ease: "easeInOut" }}
              className="w-2.5 h-2.5 bg-cyber-primary rounded-full shadow-blue-glow"
            />
          ))}
        </div>
      )}

      {text && (
        <span className="text-xs font-mono tracking-widest text-slate-400 mt-2 uppercase animate-pulse-slow">
          {text}
        </span>
      )}
    </div>
  );
};
