import React, { useState } from 'react';
import { Sidebar } from './Sidebar';
import { Footer } from './Footer';
import { Menu } from 'lucide-react';

export const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-cyber-bg text-gray-100 flex flex-col relative overflow-hidden font-sans">
      {/* Decorative background grid overlay */}
      <div className="absolute inset-0 cyber-grid pointer-events-none z-0" />
      
      {/* Glow blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-cyber-primary/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyber-secondary/10 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Mobile Top Header (only visible on mobile screens) */}
      <div className="lg:hidden flex items-center justify-between p-4 border-b border-slate-900 bg-slate-950/80 backdrop-blur-md sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-slate-400 hover:text-white p-1 rounded-md transition-colors"
            aria-label="Open operational menu"
          >
            <Menu className="w-6 h-6" />
          </button>
          <span className="font-sans font-extrabold tracking-tight text-white text-sm uppercase">
            QUANTUM<span className="text-cyber-accent ml-1 font-semibold">SEC</span>
          </span>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-0.5 bg-slate-900 rounded-full border border-emerald-500/20 text-[9px] font-mono text-emerald-400 tracking-wider">
          ONLINE
        </div>
      </div>

      {/* Sidebar Drawer */}
      <Sidebar isOpen={sidebarOpen} setIsOpen={setSidebarOpen} />

      {/* Main Page Layout Wrapper */}
      <div className="flex flex-col flex-1 min-h-screen lg:pl-64 pt-0 z-10 relative">
        <main className="flex-1 p-4 lg:p-8 flex flex-col w-full max-w-7xl mx-auto">
          {children}
        </main>
        
        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};
