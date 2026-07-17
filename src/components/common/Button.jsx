import React from 'react';
import { motion } from 'framer-motion';

export const Button = ({
  children,
  onClick,
  variant = 'primary', // primary, secondary, danger, accent, outline
  size = 'md', // sm, md, lg
  type = 'button',
  disabled = false,
  className = '',
  icon: Icon
}) => {
  const baseStyle = "relative inline-flex items-center justify-center font-mono font-semibold tracking-wider uppercase transition-all duration-300 rounded border focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-cyber-bg disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden group";
  
  const sizeStyles = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-7 py-3 text-base"
  };

  const variantStyles = {
    primary: "bg-cyber-primary border-cyber-primary text-white shadow-blue-glow hover:bg-blue-600 focus:ring-cyber-primary",
    secondary: "bg-cyber-secondary border-cyber-secondary text-white shadow-purple-glow hover:bg-purple-600 focus:ring-cyber-secondary",
    accent: "bg-transparent border-cyber-accent text-cyber-accent hover:bg-cyber-accent hover:text-cyber-bg shadow-none hover:shadow-cyan-glow focus:ring-cyber-accent",
    danger: "bg-red-600 border-red-600 text-white shadow-lg hover:bg-red-700 hover:shadow-red-500/30 focus:ring-red-500",
    outline: "bg-transparent border-slate-700 text-slate-300 hover:border-slate-500 hover:text-white focus:ring-slate-500"
  };

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`${baseStyle} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {/* Glow highlight background lines */}
      <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out" />
      
      {Icon && <Icon className="w-4 h-4 mr-2" />}
      <span>{children}</span>
    </motion.button>
  );
};
