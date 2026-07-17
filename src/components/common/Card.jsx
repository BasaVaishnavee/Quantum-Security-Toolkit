import React from 'react';
import { motion } from 'framer-motion';

export const Card = ({
  children,
  title,
  subtitle,
  variant = 'blue', // blue, purple, cyan, default
  glowOnHover = true,
  className = '',
  headerAction,
  delay = 0 // animation delay
}) => {
  const borderColors = {
    blue: 'border-cyber-primary/20 hover:border-cyber-primary/40',
    purple: 'border-cyber-secondary/20 hover:border-cyber-secondary/40',
    cyan: 'border-cyber-accent/20 hover:border-cyber-accent/40',
    default: 'border-slate-800'
  };

  const glowStyles = {
    blue: 'hover:shadow-blue-glow',
    purple: 'hover:shadow-purple-glow',
    cyan: 'hover:shadow-cyan-glow',
    default: 'hover:shadow-slate-900/50'
  };

  const cardStyle = `
    glass-card 
    rounded-xl 
    p-5 
    transition-all 
    duration-300 
    overflow-hidden 
    border
    ${borderColors[variant]}
    ${glowOnHover ? glowStyles[variant] : ''}
    ${className}
  `;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: delay, ease: "easeOut" }}
      className={cardStyle}
    >
      {/* Decorative top border glow bar */}
      <div className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r ${
        variant === 'cyan' ? 'from-cyber-accent/40 via-cyber-accent to-transparent' :
        variant === 'purple' ? 'from-cyber-secondary/40 via-cyber-secondary to-transparent' :
        'from-cyber-primary/40 via-cyber-primary to-transparent'
      }`} />

      {/* Header */}
      {(title || subtitle || headerAction) && (
        <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800/80">
          <div>
            {title && (
              <h3 className="text-lg font-bold font-mono tracking-wide text-white font-sans flex items-center">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-xs text-slate-400 mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          {headerAction && <div>{headerAction}</div>}
        </div>
      )}

      {/* Content */}
      <div className="relative z-10 text-slate-300 text-sm leading-relaxed">
        {children}
      </div>
    </motion.div>
  );
};
