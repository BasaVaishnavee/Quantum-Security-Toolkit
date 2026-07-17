import React, { useState, useEffect } from 'react';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Loading } from '../components/common/Loading';
import { getAnalyticsGraphs } from '../services/api';
import { 
  LineChart as ChartIcon, 
  Terminal, 
  Zap, 
  ShieldAlert, 
  Activity,
  Sliders,
  ShieldCheck
} from 'lucide-react';

export default function Graphs() {
  const [noiseRate, setNoiseRate] = useState(0.01);
  const [qberChart, setQberChart] = useState("");
  const [keyRateChart, setKeyRateChart] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  // Fetch graphs dynamically from Flask Matplotlib backend
  const fetchGraphs = async (noiseVal) => {
    setIsLoading(true);
    setErrorMsg("");
    try {
      const data = await getAnalyticsGraphs(noiseVal);
      setQberChart(data.qber_chart);
      setKeyRateChart(data.key_rate_chart);
    } catch (err) {
      setErrorMsg("Failed to retrieve Matplotlib plots from backend: " + (err.response?.data?.error || err.message));
    } finally {
      setIsLoading(false);
    }
  };

  // Initial load
  useEffect(() => {
    fetchGraphs(noiseRate);
  }, []);

  const handleNoiseChange = (e) => {
    const val = parseFloat(e.target.value);
    setNoiseRate(val);
  };

  const handleUpdatePlots = () => {
    fetchGraphs(noiseRate);
  };

  return (
    <div className="flex flex-col gap-6 w-full text-left animate-fade-in font-sans text-slate-400">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-900 pb-4 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-sans text-white tracking-wider flex items-center gap-2 m-0 uppercase">
            <ChartIcon className="w-6 h-6 text-cyber-accent animate-pulse" />
            Security Analytics & Matplotlib Plots
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Dynamic analytical curves generated in Matplotlib and streamed via base64 JSON responses.
          </p>
        </div>
      </div>

      {errorMsg && (
        <div className="p-3 bg-red-950/20 border border-red-500/35 rounded-lg text-xs font-mono text-red-400 text-left flex items-center gap-2">
          <ShieldAlert className="w-4.5 h-4.5 flex-shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Controller bar */}
      <Card title="Hardware Noise Modulator" variant="cyan" glowOnHover={false}>
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 font-mono text-xs">
          <div className="flex-1 flex flex-col gap-2 w-full">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Natural Fiber Depolarization Loss:</span>
              <span className="text-cyber-accent font-bold">{(noiseRate * 100).toFixed(1)}% Noise</span>
            </div>
            <input
              type="range"
              min="0"
              max="0.1"
              step="0.005"
              value={noiseRate}
              onChange={handleNoiseChange}
              className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-cyber-accent"
              disabled={isLoading}
            />
          </div>
          <Button variant="accent" size="sm" onClick={handleUpdatePlots} disabled={isLoading} icon={Sliders}>
            Regenerate Plots
          </Button>
        </div>
      </Card>

      {/* Overview Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-slate-950/40 border border-slate-800/80 p-5 rounded-xl flex items-center gap-4 relative overflow-hidden">
          <div className="p-3 bg-cyber-primary/10 rounded-lg border border-cyber-primary/20">
            <Zap className="w-5 h-5 text-cyber-accent" />
          </div>
          <div className="flex flex-col text-left font-mono">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Shannon Entropy Bound</span>
            <span className="text-sm font-bold text-white mt-0.5">H(e) = -e log2(e)</span>
            <span className="text-[9px] text-slate-500">Mutual info limit coefficient</span>
          </div>
        </div>

        <div className="bg-slate-950/40 border border-slate-800/80 p-5 rounded-xl flex items-center gap-4 relative overflow-hidden">
          <div className="p-3 bg-cyber-secondary/10 rounded-lg border border-cyber-secondary/20">
            <ShieldAlert className="w-5 h-5 text-cyber-secondary" />
          </div>
          <div className="flex flex-col text-left font-mono">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Shor-Preskill Bound</span>
            <span className="text-sm font-bold text-white mt-0.5">QBER &lt; 11.0%</span>
            <span className="text-[9px] text-red-400">Abort state threshold limit</span>
          </div>
        </div>

        <div className="bg-slate-950/40 border border-slate-800/80 p-5 rounded-xl flex items-center gap-4 relative overflow-hidden">
          <div className="p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
            <Activity className="w-5 h-5 text-emerald-400" />
          </div>
          <div className="flex flex-col text-left font-mono">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Optimal Raw Key Yield</span>
            <span className="text-sm font-bold text-white mt-0.5">50% sifting rate</span>
            <span className="text-[9px] text-emerald-400">Theoretical base efficiency</span>
          </div>
        </div>
      </div>

      {/* Analytics Plots Grid */}
      {isLoading ? (
        <div className="min-h-[300px] flex items-center justify-center border border-slate-900 bg-slate-950/20 rounded-xl">
          <Loading variant="quantum" text="Rendering Matplotlib figures in backend..." />
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Plot 1: QBER Curve */}
          <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5 backdrop-blur-md relative flex flex-col gap-4">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-primary/45 to-transparent" />
            <h3 className="text-sm font-bold font-mono tracking-wider text-white uppercase border-b border-slate-900 pb-2 flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyber-primary" />
              Quantum Bit Error Rate (QBER) Curves
            </h3>
            {qberChart ? (
              <img src={qberChart} alt="QBER vs Intercept" className="w-full rounded-lg border border-slate-900 bg-[#050816]" />
            ) : (
              <span className="text-xs text-slate-600 font-mono py-12 text-center">No image buffer loaded.</span>
            )}
            <p className="text-[11px] text-slate-500 font-mono text-left leading-relaxed">
              * Expected linear curve of the QBER values as Eve's interception rates progress from 0% to 100%. Safety margin is set at 11%.
            </p>
          </div>

          {/* Plot 2: Key rate curve */}
          <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5 backdrop-blur-md relative flex flex-col gap-4">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyber-accent/45 to-transparent" />
            <h3 className="text-sm font-bold font-mono tracking-wider text-white uppercase border-b border-slate-900 pb-2 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-cyber-accent" />
              Secret Key Yield Rate Limits
            </h3>
            {keyRateChart ? (
              <img src={keyRateChart} alt="Key Yield vs Intercept" className="w-full rounded-lg border border-slate-900 bg-[#050816]" />
            ) : (
              <span className="text-xs text-slate-600 font-mono py-12 text-center">No image buffer loaded.</span>
            )}
            <p className="text-[11px] text-slate-500 font-mono text-left leading-relaxed">
              * Secure shared key rate yield collapses to 0% as Eve's intrusion probability exceeds ~40% (yielding error rates exceeding 11%).
            </p>
          </div>

        </div>
      )}

      {/* Analysis Details */}
      <section className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5 backdrop-blur-md text-left flex flex-col gap-4 font-sans text-slate-400">
        <h3 className="text-sm font-bold font-mono tracking-widest text-white uppercase border-l-2 border-cyber-accent pl-3">
          Quantum Cryptographic Security Bounds
        </h3>
        <p className="text-xs leading-relaxed">
          The Matplotlib curves above are generated using standard cascading parity models and Shannon information theory limits. When the QBER reaches $11.0\%$, the mutual information shared between Alice and Bob $I(A;B)$ becomes strictly less than the information leaked to Eve $I(A;E)$, meaning that privacy amplification hashes cannot successfully distill a secure secret key.
        </p>
      </section>

    </div>
  );
}
