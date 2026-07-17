import React from 'react';
import { NavLink } from 'react-router-dom';
import { ShieldAlert, Cpu, Menu, X, Terminal } from 'lucide-react';

export const Navbar = ({ sidebarOpen, setSidebarOpen }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-4 py-3 flex items-center justify-between">
      {/* Brand Logo */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="lg:hidden text-slate-400 hover:text-white p-1 rounded-md transition-colors"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
        
        <NavLink to="/" className="flex items-center gap-2.5 group">
          <div className="relative p-2 bg-cyber-primary/10 rounded-lg border border-cyber-primary/20 group-hover:border-cyber-accent/40 transition-colors">
            <Cpu className="w-5 h-5 text-cyber-accent group-hover:animate-pulse" />
            <div className="absolute inset-0 bg-cyber-accent/15 blur-sm opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="font-sans font-extrabold tracking-tight text-white text-base lg:text-lg">
            QUANTUM<span className="text-cyber-accent ml-1 font-semibold text-glow-cyan">SEC</span>
          </span>
        </NavLink>
      </div>


      {/* Right Cyber Status Indicator */}
      <div className="flex items-center gap-4">
        {/* Terminal status badge */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-slate-900/80 rounded-full border border-emerald-500/20 shadow-inner">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
          </span>
          <span className="text-[10px] font-mono text-emerald-400 uppercase tracking-widest">
            Channel Secure
          </span>
        </div>

        {/* Console logs toggle (decorational button) */}
        <NavLink
          to="/about"
          className="p-1.5 text-slate-400 hover:text-white rounded-lg bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 transition-colors"
          title="About toolkit"
        >
          <Terminal className="w-4.5 h-4.5 text-cyber-accent" />
        </NavLink>
      </div>
    </nav>
  );
};
