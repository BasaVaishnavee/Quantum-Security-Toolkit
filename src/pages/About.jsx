import React from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { 
  Info, 
  Cpu, 
  Github, 
  Globe, 
  Mail, 
  Layers,
  Terminal
} from 'lucide-react';

export default function About() {
  const techStack = [
    { name: "React 18", desc: "Core frontend view layer using hooks and virtual DOM mechanics." },
    { name: "Vite 5", desc: "High-performance build tool and hot module replacement dev server." },
    { name: "Tailwind CSS v3", desc: "Utility-first framework configured with custom dark cyber theme tokens." },
    { name: "Framer Motion", desc: "Fluid hardware-accelerated micro-animations and route transitions." },
    { name: "Recharts", desc: "Declarative SVG charting components rendering QBER error thresholds." },
    { name: "Lucide React", desc: "Sleek vector icons denoting system operations and security logs." },
    { name: "Axios", desc: "Configured API layer ready for backend integration." }
  ];

  return (
    <div className="flex flex-col gap-6 w-full text-left animate-fade-in font-sans text-slate-400">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-900 pb-4 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-sans text-white tracking-wider flex items-center gap-2 m-0 uppercase">
            <Info className="w-6 h-6 text-cyber-secondary animate-pulse-purple" />
            About the Toolkit
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            System architectural overview, design specs, and technological stack components.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Architecture & Stack list (2/3 width) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          <Card title="Technological Integration Stack" variant="blue" glowOnHover={false}>
            <div className="flex flex-col gap-4">
              <p className="text-xs leading-relaxed">
                The Quantum Security Toolkit is built entirely using React 18, compiled via Vite, and styled with premium glassmorphism themes utilizing Tailwind CSS.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {techStack.map((tech, idx) => (
                  <div key={idx} className="bg-slate-950/65 border border-slate-900 p-3 rounded-lg flex flex-col gap-1">
                    <span className="text-xs text-cyber-accent font-bold font-mono uppercase tracking-wide">
                      {tech.name}
                    </span>
                    <p className="text-[11px] text-slate-400 leading-normal">
                      {tech.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card title="Clean Architecture Design" variant="purple" glowOnHover={false}>
            <div className="flex flex-col gap-3.5 text-xs leading-relaxed">
              <p>
                The project follows **Clean Architecture** patterns, isolating logic layers:
              </p>
              <div className="flex flex-col gap-2 font-mono text-[11px]">
                <div className="flex gap-2">
                  <span className="text-cyber-accent font-bold">1. UI Layer (Components & Pages):</span>
                  <span>Modular cards, layouts, tables, and stepper pages.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-cyber-secondary font-bold">2. Math Logic Layer (Utils):</span>
                  <span>Pure mathematical simulations of quantum basis measurements under `src/utils/bb84.js`.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-white font-bold">3. Network Layer (API/Axios):</span>
                  <span>Isolated Axios configurations under `src/api/` representing clean api hooks.</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-slate-500 font-bold">4. Data Layer (Mock):</span>
                  <span>Static database arrays under `src/mock/mockData.js`.</span>
                </div>
              </div>
            </div>
          </Card>

        </div>

        {/* Contact/Developer Info Card (1/3 width) */}
        <div className="lg:col-span-1 flex flex-col gap-5">
          <Card title="Developer Node" variant="cyan" glowOnHover={false}>
            <div className="flex flex-col gap-4 font-mono text-xs">
              <div className="flex items-center justify-center p-4 bg-slate-950/80 rounded-xl border border-slate-850">
                <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-cyber-primary via-cyber-secondary to-cyber-accent flex items-center justify-center shadow-cyan-glow">
                  <Terminal className="w-8 h-8 text-white animate-pulse" />
                </div>
              </div>

              <div className="flex flex-col gap-2.5">
                <div className="flex justify-between border-b border-slate-900 pb-2">
                  <span className="text-slate-500">Security Node:</span>
                  <span className="text-white font-semibold">QSec-Local-01</span>
                </div>
                <div className="flex justify-between border-b border-slate-900 pb-2">
                  <span className="text-slate-500">License:</span>
                  <span className="text-emerald-400 font-bold">MIT Open Source</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Main Author:</span>
                  <span className="text-white">Fullstack Quantum Architect</span>
                </div>
              </div>

              <div className="flex flex-col gap-2 mt-2">
                <Button variant="outline" className="w-full flex items-center justify-center gap-2" size="sm">
                  <Github className="w-4 h-4" />
                  GitHub Repository
                </Button>
                <Button variant="outline" className="w-full flex items-center justify-center gap-2" size="sm">
                  <Globe className="w-4 h-4" />
                  Documentation Hub
                </Button>
              </div>
            </div>
          </Card>
        </div>

      </div>

    </div>
  );
}
