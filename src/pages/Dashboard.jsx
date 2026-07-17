import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Activity, 
  ShieldAlert, 
  Cpu, 
  Radio, 
  Percent, 
  TrendingUp, 
  Terminal, 
  ArrowRight,
  ShieldCheck,
  Clock,
  KeyRound,
  AlertTriangle,
  History
} from 'lucide-react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Table } from '../components/common/Table';
import { historicalRuns, projectStats, qberVsIntrusionData, historicalQberTimeline } from '../mock/mockData';
import { 
  LineChart, Line, 
  AreaChart, Area, 
  BarChart, Bar, 
  PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine 
} from 'recharts';

export default function Dashboard() {
  const navigate = useNavigate();

  // 1. Data Definitions for Recharts
  const statusDistribution = [
    { name: 'Secure (QBER < 5%)', value: projectStats.secureRunsCount, color: '#10B981' }, // Emerald
    { name: 'Warning (5-11% QBER)', value: projectStats.warningRunsCount, color: '#F59E0B' }, // Amber
    { name: 'Compromised (>= 11%)', value: projectStats.compromisedRunsCount, color: '#EF4444' } // Red
  ];

  const keyLengthVsEve = [
    { name: '0% Eve', keyLength: 384, qber: 1.2, executionTime: 14 },
    { name: '10% Eve', keyLength: 342, qber: 3.5, executionTime: 16 },
    { name: '20% Eve', keyLength: 285, qber: 6.0, executionTime: 15 },
    { name: '30% Eve', keyLength: 210, qber: 8.5, executionTime: 18 },
    { name: '40% Eve', keyLength: 115, qber: 11.0, executionTime: 19 },
    { name: '50% Eve', keyLength: 0, qber: 13.5, executionTime: 12 }
  ];

  // 2. Vertical Timeline Items
  const timelineEvents = [
    {
      time: "16:30:12",
      runId: "QKD-RUN-9021",
      type: "SECURE",
      title: "Secure Key Established",
      desc: "QBER: 1.2% | Final key size: 384 bits. Transmitted successfully.",
      color: "border-emerald-500",
      iconColor: "bg-emerald-500"
    },
    {
      time: "15:45:00",
      runId: "QKD-RUN-9020",
      type: "CRITICAL",
      title: "Eavesdropping Intercept Alarm",
      desc: "QBER: 18.5% (Limit: 11.0%). Interception rate: 35%. Session aborted.",
      color: "border-red-500",
      iconColor: "bg-red-500"
    },
    {
      time: "14:12:35",
      runId: "QKD-RUN-9019",
      type: "WARNING",
      title: "Elevated Noise Level Detected",
      desc: "QBER: 7.1%. Privacy amplification applied. Final key: 120 bits.",
      color: "border-amber-500",
      iconColor: "bg-amber-500"
    },
    {
      time: "11:05:43",
      runId: "QKD-RUN-9017",
      type: "CRITICAL",
      title: "Critical Channel Disturbance",
      desc: "QBER: 25.8%. Active Intercept-Resend attack detected with 50% rate.",
      color: "border-red-500",
      iconColor: "bg-red-500"
    }
  ];

  // Columns for recent runs preview
  const recentRunsColumns = [
    { 
      header: "Run ID", 
      accessor: "id",
      render: (row) => <span className="text-cyber-accent font-bold font-mono">{row.id}</span>
    },
    { 
      header: "Timestamp", 
      accessor: "timestamp" 
    },
    { 
      header: "Protocol", 
      accessor: "protocol" 
    },
    { 
      header: "QBER", 
      accessor: "qber",
      render: (row) => {
        const percentage = (row.qber * 100).toFixed(1);
        return (
          <span className={row.qber >= 0.11 ? "text-red-500 font-semibold" : "text-emerald-400"}>
            {percentage}%
          </span>
        );
      }
    },
    { 
      header: "Status", 
      accessor: "status",
      render: (row) => {
        const styles = {
          SECURE: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/35",
          WARNING: "bg-amber-500/10 text-amber-400 border border-amber-500/35",
          COMPROMISED: "bg-red-500/10 text-red-400 border border-red-500/35"
        };
        return (
          <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-mono tracking-widest ${styles[row.status] || ''}`}>
            {row.status}
          </span>
        );
      }
    }
  ];

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in text-left">
      
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden rounded-2xl glass-panel border border-cyber-primary/20 p-6 lg:p-10 flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
        <div className="flex-1 flex flex-col gap-3.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-cyber-primary/10 rounded-full border border-cyber-accent/30 w-fit">
            <ShieldCheck className="w-3.5 h-3.5 text-cyber-accent" />
            <span className="text-[10px] font-mono text-cyber-accent uppercase tracking-widest font-semibold">
              Diagnostics Operational & Channel Secure
            </span>
          </div>
          <h1 className="text-3xl lg:text-5xl font-extrabold font-sans text-white tracking-tight leading-tight m-0">
            Quantum Analytics <span className="text-cyber-accent text-glow-cyan">& Diagnostics</span> Panel
          </h1>
          <p className="text-sm lg:text-base text-slate-400 font-sans leading-relaxed">
            Real-time telemetry diagnostics of simulated Shor-Preskill bounds, Qiskit execution latency, sifting key rates, and intercept threat calculations.
          </p>
          <div className="flex flex-wrap gap-3.5 mt-2">
            <Button variant="primary" size="md" onClick={() => navigate('/simulation/bb84')} icon={Activity}>
              Launch BB84 Sim
            </Button>
            <Button variant="accent" size="md" onClick={() => navigate('/simulation/attack')} icon={Radio}>
              Test Attacks
            </Button>
          </div>
        </div>

        {/* Core quantum animation block */}
        <div className="relative w-44 h-44 flex items-center justify-center border border-slate-800 rounded-xl bg-slate-950/40 p-4 shadow-inner">
          <div className="absolute inset-0 cyber-grid opacity-30 rounded-xl" />
          <div className="absolute w-36 h-36 border border-cyber-primary/20 rounded-full animate-spin-slow" />
          <div className="absolute w-28 h-28 border border-dashed border-cyber-accent/35 rounded-full animate-spin" style={{ animationDirection: 'reverse', animationDuration: '6s' }} />
          <div className="w-16 h-16 bg-gradient-to-tr from-cyber-primary to-cyber-secondary rounded-full flex items-center justify-center animate-pulse-slow shadow-blue-glow">
            <Cpu className="w-8 h-8 text-white" />
          </div>
        </div>
      </section>

      {/* 2. Diagnostics Statistics Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <Card title="Qiskit Runs Logs" subtitle="Historical quantum jobs" variant="blue" delay={0.05}>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-extrabold font-sans text-white">{projectStats.totalSimulations}</span>
            <Activity className="w-6 h-6 text-cyber-primary animate-pulse" />
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-2 flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-cyber-primary" />
            <span>Avg Latency: 18.2 ms</span>
          </div>
        </Card>

        <Card title="Average Key Yield" subtitle="Cascade secure length" variant="cyan" delay={0.1}>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-extrabold font-sans text-cyber-accent text-glow-cyan">384 bits</span>
            <KeyRound className="w-6 h-6 text-cyber-accent" />
          </div>
          <div className="text-[11px] text-emerald-500 font-mono mt-2">
            37.5% Raw-to-Secure extraction rate
          </div>
        </Card>

        <Card title="Average QBER" subtitle="Channel disturbance ratio" variant="purple" delay={0.15}>
          <div className="flex items-baseline justify-between mt-2">
            <div>
              <span className="text-2xl font-bold font-sans text-emerald-400">1.1%</span>
              <span className="text-slate-500 text-xs mx-1">/</span>
              <span className="text-2xl font-bold font-sans text-red-500">21.4%</span>
            </div>
            <Percent className="w-6 h-6 text-cyber-secondary" />
          </div>
          <div className="text-[11px] text-slate-500 font-mono mt-2">
            Secure vs. Compromised paths
          </div>
        </Card>

        <Card title="Incidents Logged" subtitle="Suspected active intrusion alerts" variant="default" delay={0.2}>
          <div className="flex items-baseline justify-between mt-2">
            <span className="text-3xl font-extrabold font-sans text-red-500">{projectStats.compromisedRunsCount}</span>
            <ShieldAlert className="w-6 h-6 text-red-500" />
          </div>
          <div className="text-[11px] text-red-400 font-mono mt-2">
            QBER threshold limits exceeded (11%)
          </div>
        </Card>
      </section>

      {/* 3. Charts Grid (Line & Area) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Line Graph: QBER Telemetry Timeline */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5 backdrop-blur-md relative flex flex-col justify-between min-h-[350px]">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-primary/30 via-cyber-primary to-transparent" />
          
          <div className="flex justify-between items-center mb-4 border-b border-slate-900 pb-3">
            <div>
              <h3 className="text-base font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
                <Terminal className="w-4 h-4 text-cyber-accent" />
                Line Graph: QBER Telemetry Logs
              </h3>
              <p className="text-xs text-slate-400">Monitoring disturbances across recent simulation runs</p>
            </div>
          </div>

          <div className="h-56 w-full text-slate-350">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={historicalQberTimeline} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#16223f" />
                <XAxis dataKey="run" stroke="#64748b" tick={{ fontSize: 9, fontFamily: 'Fira Code' }} />
                <YAxis stroke="#64748b" domain={[0, 30]} tick={{ fontSize: 9, fontFamily: 'Fira Code' }} unit="%" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(5, 8, 22, 0.9)', borderColor: 'rgba(59, 130, 246, 0.3)', borderRadius: '8px' }}
                  labelStyle={{ color: '#22d3ee', fontFamily: 'Fira Code', fontWeight: 'bold' }}
                  itemStyle={{ color: '#ffffff', fontFamily: 'Fira Code' }}
                />
                <ReferenceLine y={11} stroke="#ef4444" strokeDasharray="5 5" label={{ value: '11% Security limit', fill: '#ef4444', fontSize: 8, fontFamily: 'Fira Code', position: 'top' }} />
                <Line type="monotone" dataKey="qber" stroke="#3b82f6" strokeWidth={2} isAnimationActive={true} activeDot={{ r: 6 }} dot={{ r: 3, stroke: '#3b82f6', fill: '#050816' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Area Chart: Key Yield vs Interception */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5 backdrop-blur-md relative flex flex-col justify-between min-h-[350px]">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-accent/30 via-cyber-accent to-transparent" />
          
          <div className="flex justify-between items-center mb-4 border-b border-slate-900 pb-3">
            <div>
              <h3 className="text-base font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-cyber-accent" />
                Area Chart: Key Yield vs Eavesdrop Interference
              </h3>
              <p className="text-xs text-slate-400">Secret key extraction bounds under general coherent attacks</p>
            </div>
          </div>

          <div className="h-56 w-full text-slate-350">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={qberVsIntrusionData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="areaGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#22D3EE" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#16223f" />
                <XAxis dataKey="eveRate" stroke="#64748b" tick={{ fontSize: 9, fontFamily: 'Fira Code' }} name="Eve Intercept (%)" unit="%" />
                <YAxis stroke="#64748b" domain={[0, 40]} tick={{ fontSize: 9, fontFamily: 'Fira Code' }} unit="%" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(5, 8, 22, 0.9)', borderColor: 'rgba(59, 130, 246, 0.3)', borderRadius: '8px' }}
                  labelStyle={{ color: '#22d3ee', fontFamily: 'Fira Code', fontWeight: 'bold' }}
                  itemStyle={{ color: '#ffffff', fontFamily: 'Fira Code' }}
                />
                <ReferenceLine x={40} stroke="#ef4444" strokeDasharray="3 3" />
                <Area type="monotone" dataKey="keyYield" stroke="#22d3ee" strokeWidth={2} fillOpacity={1} fill="url(#areaGlow)" isAnimationActive={true} name="Key Yield (%)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* 4. Charts Grid (Pie & Bar) */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Pie Chart: Status Distribution */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5 backdrop-blur-md relative flex flex-col justify-between min-h-[350px]">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-secondary/30 via-cyber-secondary to-transparent" />
          
          <div className="flex justify-between items-center mb-4 border-b border-slate-900 pb-3">
            <div>
              <h3 className="text-base font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyber-secondary" />
                Pie Chart: Security Compliance Distribution
              </h3>
              <p className="text-xs text-slate-400">Status classifications of overall database scan buffers</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 items-center gap-4 h-56 w-full text-slate-350">
            <div className="h-full w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={statusDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={4}
                    dataKey="value"
                    isAnimationActive={true}
                  >
                    {statusDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{ backgroundColor: 'rgba(5, 8, 22, 0.9)', borderColor: 'rgba(59, 130, 246, 0.3)', borderRadius: '8px' }}
                    itemStyle={{ color: '#ffffff', fontFamily: 'Fira Code' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="flex flex-col gap-3 text-xs font-mono text-left pl-4">
              {statusDistribution.map((entry, index) => (
                <div key={index} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="text-slate-300">{entry.name}:</span>
                  <strong className="text-white">{entry.value} runs</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bar Chart: Key Length vs Eve Rates */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5 backdrop-blur-md relative flex flex-col justify-between min-h-[350px]">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-slate-700 via-slate-500 to-transparent" />
          
          <div className="flex justify-between items-center mb-4 border-b border-slate-900 pb-3">
            <div>
              <h3 className="text-base font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
                <Terminal className="w-4 h-4 text-slate-400" />
                Bar Chart: Key Yield and Qiskit Latency
              </h3>
              <p className="text-xs text-slate-400">Shrinkage of key length and Qiskit execution latency</p>
            </div>
          </div>

          <div className="h-56 w-full text-slate-350">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={keyLengthVsEve} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#16223f" />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 9, fontFamily: 'Fira Code' }} />
                <YAxis stroke="#64748b" tick={{ fontSize: 9, fontFamily: 'Fira Code' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(5, 8, 22, 0.9)', borderColor: 'rgba(59, 130, 246, 0.3)', borderRadius: '8px' }}
                  labelStyle={{ color: '#ffffff', fontFamily: 'Fira Code', fontWeight: 'bold' }}
                  itemStyle={{ color: '#ffffff', fontFamily: 'Fira Code' }}
                />
                <Legend wrapperStyle={{ fontSize: 9, fontFamily: 'Fira Code' }} />
                <Bar dataKey="keyLength" fill="#3b82f6" name="Secret Key Length (bits)" radius={[4, 4, 0, 0]} isAnimationActive={true} />
                <Bar dataKey="executionTime" fill="#8b5cf6" name="Execution Latency (ms)" radius={[4, 4, 0, 0]} isAnimationActive={true} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* 5. Custom Security Operational Timeline */}
      <section className="grid grid-cols-1 gap-6">
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5 backdrop-blur-md relative flex flex-col gap-4">
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-accent/40 via-cyber-primary/40 to-transparent" />
          
          <h3 className="text-base font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2 border-b border-slate-900 pb-3">
            <History className="w-4.5 h-4.5 text-cyber-accent animate-pulse" />
            Security Operational Timeline Feed
          </h3>

          <div className="flex flex-col relative pl-6 border-l border-slate-800 gap-6 mt-2 font-mono">
            {timelineEvents.map((evt, idx) => (
              <div key={idx} className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                
                {/* Visual timeline bullet dots */}
                <div className={`absolute -left-[30px] top-1.5 w-4 h-4 rounded-full border border-slate-950 flex items-center justify-center ${evt.iconColor}`}>
                  <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
                </div>

                <div className="flex flex-col gap-1 text-left flex-1">
                  <div className="flex items-center gap-2.5">
                    <span className="text-[10px] text-slate-500 font-semibold">{evt.time}</span>
                    <span className="px-1.5 py-0.5 bg-slate-900 border border-slate-850 rounded text-[9px] font-bold text-cyber-accent">
                      {evt.runId}
                    </span>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wide">
                      {evt.title}
                    </h4>
                  </div>
                  <p className="text-[11px] text-slate-400 font-sans leading-relaxed">
                    {evt.desc}
                  </p>
                </div>

                <span className={`w-fit px-2 py-0.5 text-[9px] font-bold rounded uppercase tracking-wider ${
                  evt.type === 'SECURE' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                  evt.type === 'WARNING' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' :
                  'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>
                  {evt.type}
                </span>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Recent Scan Runs Table */}
      <section className="flex flex-col gap-4">
        <div className="flex justify-between items-center border-l-2 border-cyber-accent pl-3">
          <h3 className="text-lg font-bold font-mono tracking-widest text-white uppercase">
            Incidents & Scans Registry
          </h3>
          <Button variant="outline" size="sm" onClick={() => navigate('/detection')}>
            View All Scans
          </Button>
        </div>

        <Table
          columns={recentRunsColumns}
          data={historicalRuns.slice(0, 3)}
          searchField=""
          onRowClick={(row) => navigate('/detection')}
        />
      </section>

    </div>
  );
}
