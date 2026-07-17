import React from 'react';
import { Terminal, Shield, Network } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-950/90 border-t border-slate-900/80 px-6 py-4 flex flex-col md:flex-row items-center justify-between text-xs font-mono text-slate-500 gap-4 mt-auto">
      {/* Platform Info */}
      <div className="flex items-center gap-2">
        <Shield className="w-3.5 h-3.5 text-cyber-primary" />
        <span>
          Quantum Security Toolkit v1.0.0 (Vite)
        </span>
      </div>

      {/* Network simulator info */}
      <div className="flex items-center gap-3">
        <div className="flex items-center gap-1.5">
          <Network className="w-3.5 h-3.5 text-cyber-accent" />
          <span>Status:</span>
          <span className="text-cyber-accent uppercase tracking-wider font-semibold">
            Simulation-Ready
          </span>
        </div>
        <span className="text-slate-700">|</span>
        <div className="flex items-center gap-1.5">
          <Terminal className="w-3.5 h-3.5 text-cyber-secondary" />
          <span>Latency:</span>
          <span className="text-cyber-secondary">0 ms (local)</span>
        </div>
      </div>

      {/* Copyright */}
      <div>
        <span>
          &copy; {new Date().getFullYear()} QuantumSec Inc. Open-Source Cryptography Initiative.
        </span>
      </div>
    </footer>
  );
};
