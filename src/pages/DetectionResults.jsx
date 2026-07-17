import React, { useState } from 'react';
import { Card } from '../components/common/Card';
import { Table } from '../components/common/Table';
import { Modal } from '../components/common/Modal';
import { Button } from '../components/common/Button';
import { historicalRuns, alertLogs } from '../mock/mockData';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Terminal, 
  Search,
  Filter,
  FileDown,
  Info
} from 'lucide-react';

export default function DetectionResults() {
  const [selectedRun, setSelectedRun] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Filter runs based on active status selection
  const filteredRuns = historicalRuns.filter(run => {
    if (statusFilter === "ALL") return true;
    return run.status === statusFilter;
  });

  const handleRowClick = (row) => {
    setSelectedRun(row);
    setIsModalOpen(true);
  };

  // Columns for the audit runs table
  const auditColumns = [
    { 
      header: "Session ID", 
      accessor: "id",
      sortable: true,
      render: (row) => <span className="text-cyber-accent font-bold font-mono">{row.id}</span>
    },
    { 
      header: "Scan Date", 
      accessor: "timestamp",
      sortable: true 
    },
    { 
      header: "QBER Rate", 
      accessor: "qber",
      sortable: true,
      render: (row) => {
        const percent = (row.qber * 100).toFixed(1);
        return (
          <span className={`font-semibold ${row.qber >= 0.11 ? 'text-red-500' : row.qber > 0.05 ? 'text-amber-400' : 'text-emerald-400'}`}>
            {percent}%
          </span>
        );
      }
    },
    { 
      header: "Intrusion Rate", 
      accessor: "eveRate",
      sortable: true,
      render: (row) => `${(row.eveRate * 100).toFixed(0)}%`
    },
    { 
      header: "Security Grade", 
      accessor: "status",
      sortable: true,
      render: (row) => {
        const statuses = {
          SECURE: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/35",
          WARNING: "bg-amber-500/10 text-amber-400 border border-amber-500/35",
          COMPROMISED: "bg-red-500/10 text-red-400 border border-red-500/35"
        };
        return (
          <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-mono tracking-wider ${statuses[row.status]}`}>
            {row.status}
          </span>
        );
      }
    },
    {
      header: "Actions",
      accessor: "id",
      render: (row) => (
        <Button variant="outline" size="sm" onClick={() => handleRowClick(row)}>
          Details
        </Button>
      )
    }
  ];

  return (
    <div className="flex flex-col gap-6 w-full animate-fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-900 pb-4 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-sans text-white tracking-wider flex items-center gap-2 m-0 uppercase">
            <ShieldAlert className="w-6 h-6 text-cyber-accent" />
            Security Detections & Incident Auditing
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Logs of all simulated Quantum Key exchanges, status bounds, and intrusion metrics.
          </p>
        </div>
      </div>

      {/* Alerts Overview Cards */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        
        {/* Total Alerts raised */}
        <div className="rounded-xl border border-red-500/20 bg-red-950/10 p-5 backdrop-blur-md relative flex gap-4">
          <ShieldAlert className="w-10 h-10 text-red-500 flex-shrink-0 animate-pulse" />
          <div className="flex flex-col text-left font-mono">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Active Intrusion Alerts</span>
            <span className="text-2xl font-extrabold text-white mt-1">{alertLogs.length} Scans Triggered</span>
            <span className="text-[10px] text-red-400 mt-1">Intrusion rate exceeding 11.0% limit</span>
          </div>
        </div>

        {/* Security Compliance status */}
        <div className="rounded-xl border border-emerald-500/20 bg-emerald-950/10 p-5 backdrop-blur-md relative flex gap-4">
          <ShieldCheck className="w-10 h-10 text-emerald-400 flex-shrink-0" />
          <div className="flex flex-col text-left font-mono">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Security Compliance Status</span>
            <span className="text-2xl font-extrabold text-emerald-400 text-glow-cyan mt-1">Operational</span>
            <span className="text-[10px] text-slate-400 mt-1">Cascade corrections & PA functioning</span>
          </div>
        </div>

        {/* Diagnostic logs stats */}
        <div className="rounded-xl border border-slate-800/80 bg-slate-950/40 p-5 backdrop-blur-md relative flex gap-4">
          <Terminal className="w-10 h-10 text-cyber-accent flex-shrink-0" />
          <div className="flex flex-col text-left font-mono">
            <span className="text-[10px] text-slate-400 uppercase font-semibold">Database Buffer Size</span>
            <span className="text-2xl font-extrabold text-white mt-1">{historicalRuns.length} Runs Retained</span>
            <span className="text-[10px] text-slate-500 mt-1">Local session cache (mock db)</span>
          </div>
        </div>

      </section>

      {/* Main logs workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left filter widget (1/4 width) */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <Card title="Quick Filters" variant="default" glowOnHover={false}>
            <div className="flex flex-col gap-3 font-mono text-xs text-left">
              <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold flex items-center gap-1.5 pb-2 border-b border-slate-900">
                <Filter className="w-3.5 h-3.5" />
                Filter by Status
              </span>
              
              {[
                { filter: "ALL", label: "All Runs", color: "text-slate-350" },
                { filter: "SECURE", label: "Secure (QBER < 11%)", color: "text-emerald-400" },
                { filter: "WARNING", label: "Warning (QBER Elevated)", color: "text-amber-400" },
                { filter: "COMPROMISED", label: "Compromised (Aborted)", color: "text-red-500" }
              ].map((btn, index) => (
                <button
                  key={index}
                  onClick={() => setStatusFilter(btn.filter)}
                  className={`
                    w-full text-left py-2.5 px-3 rounded-lg border text-xs font-bold transition-all duration-150
                    ${statusFilter === btn.filter
                      ? 'bg-cyber-primary/10 border-cyber-accent text-white font-bold'
                      : 'bg-slate-950/40 border-slate-850 hover:bg-slate-900 text-slate-400 hover:text-white'}
                  `}
                >
                  <span className={btn.color}>{btn.label}</span>
                </button>
              ))}
            </div>
          </Card>

          {/* Alert Logs widget */}
          <Card title="Critical Incidents List" variant="purple" glowOnHover={false}>
            <div className="flex flex-col gap-3.5 font-mono text-[11px] text-left">
              {alertLogs.map((alert, index) => (
                <div key={index} className="p-2.5 rounded bg-red-950/10 border border-red-950/50 flex flex-col gap-1">
                  <div className="flex justify-between items-center text-red-400 font-bold text-[9px]">
                    <span>{alert.id}</span>
                    <span>{alert.severity}</span>
                  </div>
                  <p className="text-slate-300 text-[10px] leading-relaxed mt-0.5">
                    {alert.message}
                  </p>
                  <span className="text-slate-500 text-[9px] text-right mt-1">
                    {alert.timestamp.split(" ")[1]}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right table logs (3/4 width) */}
        <div className="lg:col-span-3">
          <Card title="Incidents & Runs Diagnostic History" variant="blue" glowOnHover={false}>
            <Table
              columns={auditColumns}
              data={filteredRuns}
              searchField="id"
              searchPlaceholder="Filter by Session ID..."
              onRowClick={handleRowClick}
            />
          </Card>
        </div>

      </div>

      {/* Row detail modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={selectedRun ? `Session Diagnostic Audit: ${selectedRun.id}` : "Audit detail"}
        size="lg"
        footerActions={
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setIsModalOpen(false)}>
              Close
            </Button>
            <Button 
              variant="accent" 
              size="sm" 
              icon={FileDown}
              onClick={() => {
                alert(`Mock key file generated! Key Length: ${selectedRun?.finalKeyLength || 0} bits`);
                setIsModalOpen(false);
              }}
              disabled={selectedRun?.status === "COMPROMISED"}
            >
              Export Secure Key
            </Button>
          </div>
        }
      >
        {selectedRun && (
          <div className="flex flex-col gap-5 font-mono text-xs text-left">
            {/* Base info summary */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-b border-slate-800 pb-4">
              <div className="flex flex-col">
                <span className="text-slate-500 text-[10px] uppercase font-semibold">Timestamp</span>
                <span className="text-white mt-0.5">{selectedRun.timestamp}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-[10px] uppercase font-semibold">Channel QBER</span>
                <span className={`mt-0.5 font-bold ${(selectedRun.qber * 100) >= 11 ? 'text-red-500' : 'text-emerald-400'}`}>
                  {(selectedRun.qber * 100).toFixed(2)}%
                </span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-[10px] uppercase font-semibold">Eve Intrusion</span>
                <span className="text-cyber-secondary mt-0.5">{(selectedRun.eveRate * 100).toFixed(0)}%</span>
              </div>
              <div className="flex flex-col">
                <span className="text-slate-500 text-[10px] uppercase font-semibold">Final Secret Key</span>
                <span className="text-cyber-accent font-bold mt-0.5">{selectedRun.finalKeyLength} bits</span>
              </div>
            </div>

            {/* Run specific details */}
            <div className="flex flex-col gap-2">
              <h4 className="text-[10px] text-slate-400 uppercase font-bold tracking-widest flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-cyber-accent" />
                Physical Channel Hardware Configuration
              </h4>
              <div className="grid grid-cols-2 gap-4 bg-slate-950/60 p-3 rounded-lg border border-slate-900">
                <div className="flex justify-between">
                  <span className="text-slate-500">Raw Bits Fired:</span>
                  <span className="text-slate-300">{selectedRun.rawKeyLength}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Sifted Bits Matched:</span>
                  <span className="text-slate-350">{selectedRun.siftedKeyLength}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Channel Noise Base:</span>
                  <span className="text-slate-350">1.2% base</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Protocol:</span>
                  <span className="text-slate-300">BB84 QKD</span>
                </div>
              </div>
            </div>

            {/* Simulation step-by-step console logging */}
            <div className="flex flex-col gap-2">
              <h4 className="text-[10px] text-slate-400 uppercase font-bold tracking-widest flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyber-primary" />
                Console Debug Logs
              </h4>
              <div className="bg-slate-950 border border-slate-900 rounded-lg p-3 max-h-56 overflow-y-auto flex flex-col gap-1.5">
                {selectedRun.logs.map((log, index) => (
                  <div key={index} className="flex gap-2 text-slate-350">
                    <span className="text-slate-600">[{index + 1}]</span>
                    <span className={log.includes("WARNING") || log.includes("SUSPECTED") || log.includes("CRITICAL") ? "text-amber-500 font-bold" : log.includes("aborted") ? "text-red-500" : ""}>
                      {log}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Key files visualizer */}
            {selectedRun.status !== "COMPROMISED" && (
              <div className="flex flex-col gap-2">
                <h4 className="text-[10px] text-slate-400 uppercase font-bold tracking-widest">
                  Secure Shared Cryptographic Key (Cascade Output)
                </h4>
                <div className="bg-slate-950/60 p-3 rounded-lg border border-slate-900 select-all cursor-pointer font-bold tracking-wider text-emerald-400 text-glow-cyan text-[10px] break-all leading-normal text-center">
                  011010101011001110100101010111001100101011110001011010101011001110100101010111001100101011110001011010101011001110100101010111001100101011110001011010101011001110100101010111001100101011110001
                </div>
                <span className="text-[9px] text-slate-500">
                  Double-click text area to copy raw binary buffer file key.
                </span>
              </div>
            )}
          </div>
        )}
      </Modal>

    </div>
  );
}
