import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Activity,
  ShieldAlert,
  Radio,
  LineChart,
  BookOpen,
  Info,
  ChevronLeft,
  Terminal,
  Cpu
} from 'lucide-react';

export const Sidebar = ({ isOpen, setIsOpen }) => {
  const links = [
    { path: "/", label: "Dashboard", icon: LayoutDashboard },
    { path: "/simulation/bb84", label: "BB84 Simulation", icon: Activity },
    { path: "/simulation/attack", label: "Attack Simulation", icon: Radio },
    { path: "/detection", label: "Detection Logs", icon: ShieldAlert },
    { path: "/graphs", label: "Analytics & Graphs", icon: LineChart },
    { path: "/documentation", label: "Documentation", icon: BookOpen },
    { path: "/about", label: "About Toolkit", icon: Info }
  ];

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between py-6 px-4 bg-slate-950/95 border-r border-slate-800/80">
      {/* Sidebar Navigation */}
      <div className="flex flex-col gap-6">
        {/* Branding Logo inside Sidebar */}
        <div className="flex items-center justify-between px-3 pb-4 border-b border-slate-900">
          <NavLink to="/" className="flex items-center gap-2.5 group">
            <div className="relative p-1.5 bg-cyber-primary/10 rounded-lg border border-cyber-primary/20 group-hover:border-cyber-accent/40 transition-colors">
              <Cpu className="w-4 h-4 text-cyber-accent" />
            </div>
            <span className="font-sans font-extrabold tracking-tight text-white text-sm">
              QUANTUM<span className="text-cyber-accent ml-1 font-semibold text-glow-cyan">SEC</span>
            </span>
          </NavLink>

          <button
            onClick={() => setIsOpen(false)}
            className="lg:hidden text-slate-500 hover:text-white"
            aria-label="Close sidebar"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </div>

        <div className="px-3 flex items-center justify-between">
          <span className="text-[10px] font-mono tracking-widest text-slate-500 uppercase font-semibold">
            Operational Menu
          </span>
        </div>

        <nav className="flex flex-col gap-1 font-mono text-sm">
          {links.map((link, idx) => {
            const Icon = link.icon;
            return (
              <NavLink
                key={idx}
                to={link.path}
                onClick={() => {
                  if (window.innerWidth < 1024) {
                    setIsOpen(false);
                  }
                }}
                className={({ isActive }) => `
                  flex items-center gap-3.5 px-3 py-2.5 rounded-lg transition-all duration-200 border
                  ${isActive
                    ? 'bg-gradient-to-r from-cyber-primary/15 to-cyber-secondary/5 text-white border-cyber-primary/30 shadow-sm shadow-blue-glow/10'
                    : 'text-slate-400 border-transparent hover:text-white hover:bg-slate-900/40'}
                `}
              >
                {({ isActive }) => (
                  <>
                    <Icon className={`w-4 h-4 ${isActive ? 'text-cyber-accent' : 'text-slate-500'}`} />
                    <span>{link.label}</span>
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Terminal Footer Panel inside Sidebar */}
      <div className="p-3 bg-slate-900/40 border border-slate-850 rounded-lg flex flex-col gap-1">
        <div className="flex items-center gap-1.5 text-slate-400">
          <Terminal className="w-3.5 h-3.5 text-cyber-accent" />
          <span className="text-[10px] font-mono tracking-wide uppercase font-semibold">
            Local Node IP
          </span>
        </div>
        <span className="text-[11px] font-mono text-slate-500">
          127.0.0.1:4096 (Vite)
        </span>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Drawer Slide - Backdrop */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-30 lg:hidden bg-slate-950/70 backdrop-blur-sm"
          />
        )}
      </AnimatePresence>

      <aside className={`
        fixed top-0 bottom-0 left-0 z-40 w-64 transition-transform duration-300 lg:translate-x-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:block
      `}>
        {sidebarContent}
      </aside>
    </>
  );
};
