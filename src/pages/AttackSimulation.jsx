import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { simulateAttack } from '../services/api';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Loading } from '../components/common/Loading';
import { 
  Radio, 
  ShieldAlert, 
  ShieldCheck, 
  Terminal, 
  Flame, 
  Sliders,
  TrendingDown
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  ReferenceLine,
  ReferenceDot
} from 'recharts';

export default function AttackSimulation() {
  const [eveRate, setEveRate] = useState(0.25);
  const [channelNoise, setChannelNoise] = useState(0.02);
  const [qubitCount, setQubitCount] = useState(128);
  const [isRunning, setIsRunning] = useState(false);
  const [hasRun, setHasRun] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Simulation outputs
  const [computedQber, setComputedQber] = useState(0);
  const [siftedKeyLength, setSiftedKeyLength] = useState(0);
  const [eveInfoGain, setEveInfoGain] = useState(0);
  const [finalKeyLength, setFinalKeyLength] = useState(0);
  const [simulationLogs, setSimulationLogs] = useState([]);

  // Expected curve background data
  const chartReferenceData = Array.from({ length: 11 }, (_, i) => {
    const rate = i * 0.1;
    const qb = (rate * 0.25 + channelNoise) * 100;
    const ky = qb >= 11 ? 0 : Math.max(0, 50 * (1 - (qb / 11)));
    return {
      eveIntrusion: (rate * 100).toFixed(0),
      expectedQber: parseFloat(qb.toFixed(1)),
      expectedKeyRate: parseFloat(ky.toFixed(1))
    };
  });

  const handleRunAttackSimulation = async () => {
    setIsRunning(true);
    setErrorMsg("");
    try {
      const data = await simulateAttack(qubitCount, eveRate, channelNoise);
      
      setComputedQber(data.statistics.qber);
      setSiftedKeyLength(data.sifted_indices.length);
      setEveInfoGain(data.statistics.eve_info_gain_percentage);
      setFinalKeyLength(data.final_key_length);
      setSimulationLogs(data.attack_report);
      
      setHasRun(true);
    } catch (err) {
      setErrorMsg("Failed to simulate intercept attack: " + (err.response?.data?.error || err.message));
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-900 pb-4 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-sans text-white tracking-wider flex items-center gap-2 m-0 uppercase">
            <Radio className="w-6 h-6 text-cyber-secondary animate-pulse-purple" />
            Attack Simulation Console
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Simulate Intercept-Resend eavesdropping channels via backend Qiskit intermediate measurement registers.
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-950/20 border border-red-500/35 rounded-lg text-xs font-mono text-red-400 text-left flex items-center gap-2">
          <ShieldAlert className="w-4.5 h-4.5 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Sliders Panel */}
        <div className="flex flex-col gap-5">
          <Card title="Attack Variables" variant="purple" glowOnHover={false}>
            <div className="flex flex-col gap-5 font-mono text-xs">
              <div className="flex items-center gap-1.5 border-b border-slate-900 pb-2">
                <Sliders className="w-4 h-4 text-cyber-secondary" />
                <span className="text-[10px] text-slate-400 uppercase tracking-widest font-bold">
                  Attack Modulator
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Eve Intercept Rate:</span>
                  <span className="text-cyber-secondary font-bold">{(eveRate * 100).toFixed(0)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="1.0"
                  step="0.05"
                  value={eveRate}
                  onChange={(e) => setEveRate(parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyber-secondary"
                  disabled={isRunning}
                />
              </div>

              <div className="flex flex-col gap-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Line Thermal Noise:</span>
                  <span className="text-cyber-accent font-bold">{(channelNoise * 100).toFixed(1)}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="0.1"
                  step="0.005"
                  value={channelNoise}
                  onChange={(e) => setChannelNoise(parseFloat(e.target.value))}
                  className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyber-accent"
                  disabled={isRunning}
                />
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-slate-400">Qubit Sample Block:</span>
                <div className="flex gap-2">
                  {[64, 128, 256].map((size) => (
                    <button
                      key={size}
                      onClick={() => setQubitCount(size)}
                      className={`
                        flex-1 py-1.5 font-bold rounded border text-[11px]
                        ${qubitCount === size 
                          ? 'bg-cyber-secondary/15 border-cyber-secondary text-cyber-secondary' 
                          : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-white'}
                      `}
                      disabled={isRunning}
                    >
                      {size} Qubits
                    </button>
                  ))}
                </div>
              </div>

              <Button
                variant="secondary"
                className="w-full mt-2"
                onClick={handleRunAttackSimulation}
                disabled={isRunning}
                icon={Flame}
              >
                {isRunning ? "Running Qiskit..." : "Execute Intercept Attack"}
              </Button>
            </div>
          </Card>
        </div>

        {/* Outputs Interface */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          {isRunning ? (
            <div className="h-full min-h-[300px] flex items-center justify-center rounded-xl border border-slate-900 bg-slate-950/20">
              <Loading variant="quantum" text="Simulating eavesdropping circuit in backend..." />
            </div>
          ) : hasRun ? (
            <div className="flex flex-col gap-6">
              
              {/* Alert Card */}
              <div className={`
                border p-5 rounded-xl flex items-start gap-4 relative overflow-hidden text-left
                ${computedQber >= 0.11 ? 'bg-red-950/15 border-red-500/30' : 'bg-emerald-950/15 border-emerald-500/30'}
              `}>
                <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${computedQber >= 0.11 ? 'bg-red-500' : 'bg-emerald-500'}`} />
                {computedQber >= 0.11 ? (
                  <ShieldAlert className="w-10 h-10 text-red-500 flex-shrink-0 animate-bounce" />
                ) : (
                  <ShieldCheck className="w-10 h-10 text-emerald-400 flex-shrink-0" />
                )}
                <div className="flex flex-col gap-1 font-mono text-xs">
                  <h3 className={`text-base font-bold uppercase tracking-wider ${computedQber >= 0.11 ? 'text-red-500' : 'text-emerald-400'}`}>
                    {computedQber >= 0.11 ? "Channel Intended Intrusion" : "Safe Fiber Path"}
                  </h3>
                  <p className="text-xs text-slate-350 leading-relaxed font-sans">
                    {computedQber >= 0.11 
                      ? `QBER measured at ${(computedQber * 100).toFixed(1)}% (Threshold: 11.0%). Intercept-Resend attack successfully exposed. Sifted bits discarded.`
                      : `QBER measured at ${(computedQber * 100).toFixed(1)}%. Channel is secure. Privacy amplification executed.`}
                  </p>
                </div>
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="bg-slate-950/50 border border-slate-900 p-4 rounded-xl flex flex-col font-mono text-center">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold">Calculated QBER</span>
                  <span className={`text-xl font-bold mt-1 ${computedQber >= 0.11 ? 'text-red-500' : 'text-emerald-400'}`}>
                    {(computedQber * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="bg-slate-950/50 border border-slate-900 p-4 rounded-xl flex flex-col font-mono text-center">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold">Eve Info Leak</span>
                  <span className="text-xl font-bold text-cyber-secondary mt-1">
                    {eveInfoGain.toFixed(0)}%
                  </span>
                </div>
                <div className="bg-slate-950/50 border border-slate-900 p-4 rounded-xl flex flex-col font-mono text-center">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold">Sifted Key</span>
                  <span className="text-xl font-bold text-cyber-accent mt-1">
                    {siftedKeyLength} bits
                  </span>
                </div>
                <div className="bg-slate-950/50 border border-slate-900 p-4 rounded-xl flex flex-col font-mono text-center">
                  <span className="text-[10px] text-slate-500 uppercase font-semibold">Secret Key</span>
                  <span className="text-xl font-bold text-white mt-1">
                    {finalKeyLength} bits
                  </span>
                </div>
              </div>

              {/* Charts visualization */}
              <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5 backdrop-blur-md relative flex flex-col gap-4">
                <h3 className="text-sm font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
                  <TrendingDown className="w-4 h-4 text-cyber-accent" />
                  QBER Attack Curve Boundary
                </h3>

                <div className="h-56 w-full text-slate-400">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartReferenceData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <defs>
                        <linearGradient id="purpleGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.25}/>
                          <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#16223f" />
                      <XAxis dataKey="eveIntrusion" stroke="#64748b" tick={{ fontSize: 9, fontFamily: 'Fira Code' }} />
                      <YAxis stroke="#64748b" domain={[0, 30]} tick={{ fontSize: 9, fontFamily: 'Fira Code' }} unit="%" />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'rgba(5, 8, 22, 0.9)', borderColor: 'rgba(59, 130, 246, 0.3)', borderRadius: '8px' }}
                        labelStyle={{ color: '#8b5cf6', fontFamily: 'Fira Code', fontWeight: 'bold' }}
                        itemStyle={{ color: '#ffffff', fontFamily: 'Fira Code' }}
                      />
                      <ReferenceLine y={11} stroke="#ef4444" strokeDasharray="3 3" />
                      <Area type="monotone" dataKey="expectedQber" stroke="#8b5cf6" strokeWidth={2} fillOpacity={1} fill="url(#purpleGrad)" name="QBER (%)" />
                      <ReferenceDot 
                        x={(eveRate * 100).toFixed(0)} 
                        y={parseFloat((eveRate * 25 + channelNoise * 100).toFixed(1))} 
                        r={6} 
                        fill="#ef4444" 
                        stroke="#ffffff" 
                        strokeWidth={2} 
                        isFront={true}
                        label={{ value: `Run: ${(computedQber * 100).toFixed(1)}%`, fill: '#ffffff', fontSize: 9, fontFamily: 'Fira Code', position: 'top' }}
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Logs */}
              <div className="rounded-xl border border-slate-900 bg-slate-950 p-4 font-mono text-xs flex flex-col gap-2 text-left">
                <div className="flex justify-between items-center text-slate-500 pb-2 border-b border-slate-900">
                  <span className="flex items-center gap-1.5 uppercase font-bold text-[10px] text-slate-400">
                    <Terminal className="w-3.5 h-3.5 text-cyber-accent" />
                    Diagnostics Logs (Qiskit API)
                  </span>
                  <span>Scans Done</span>
                </div>
                <div className="flex flex-col gap-1.5 max-h-40 overflow-y-auto text-slate-400">
                  {simulationLogs.map((log, index) => (
                    <div key={index} className="flex gap-2">
                      <span className="text-slate-600">[{index + 1}]</span>
                      <span className={log.includes("CRITICAL") ? "text-red-500 font-bold" : log.includes("SUCCESS") ? "text-emerald-400 font-bold" : ""}>
                        {log}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <Card title="Attack Playground" variant="default" glowOnHover={false}>
              <p className="text-xs leading-relaxed text-slate-400">
                Setup Eve's intrusion probability using the sliders and run the attack scan. Qiskit intermediate registers will execute active measurements, showing real-time security breaches.
              </p>
            </Card>
          )}
        </div>

      </div>

    </div>
  );
}
