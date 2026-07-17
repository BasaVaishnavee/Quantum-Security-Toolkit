import React from 'react';
import { Card } from '../components/common/Card';
import { 
  BookOpen, 
  Terminal, 
  Cpu, 
  Settings, 
  ShieldCheck, 
  HelpCircle,
  Hash,
  Lightbulb
} from 'lucide-react';

export default function Documentation() {
  return (
    <div className="flex flex-col gap-6 w-full text-left animate-fade-in font-sans text-slate-400">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-900 pb-4 gap-4">
        <div>
          <h1 className="text-2xl font-extrabold font-sans text-white tracking-wider flex items-center gap-2 m-0 uppercase">
            <BookOpen className="w-6 h-6 text-cyber-primary" />
            Toolkit Documentation
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-1">
            Learn the science, mathematics, and operational instructions of Quantum Key Distribution.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left menu index (1/3 width) */}
        <div className="lg:col-span-1 flex flex-col gap-5">
          <Card title="Quick Guides" variant="blue" glowOnHover={false}>
            <div className="flex flex-col gap-3 font-mono text-xs">
              <a href="#bb84-protocol" className="text-cyber-accent hover:text-white transition-colors flex items-center gap-2 py-1.5 border-b border-slate-900">
                <Hash className="w-3.5 h-3.5" />
                BB84 Protocol Flow
              </a>
              <a href="#quantum-bases" className="text-cyber-accent hover:text-white transition-colors flex items-center gap-2 py-1.5 border-b border-slate-900">
                <Lightbulb className="w-3.5 h-3.5" />
                Polarization Bases Table
              </a>
              <a href="#security-limits" className="text-cyber-accent hover:text-white transition-colors flex items-center gap-2 py-1.5 border-b border-slate-900">
                <ShieldCheck className="w-3.5 h-3.5" />
                Shor-Preskill Security Bound
              </a>
              <a href="#eavesdropping-math" className="text-cyber-accent hover:text-white transition-colors flex items-center gap-2 py-1.5">
                <Cpu className="w-3.5 h-3.5" />
                Intercept-Resend Math
              </a>
            </div>
          </Card>

          <Card title="Toolkit Features" variant="cyan" glowOnHover={false}>
            <div className="flex flex-col gap-3 text-xs leading-relaxed">
              <div>
                <strong className="text-white block font-mono">1. Interactive BB84 Simulation</strong>
                Step-by-step photon modulator illustrating polarization state generation, transmission, basis choices, sifting, and final keys.
              </div>
              <div>
                <strong className="text-white block font-mono">2. Active Intercept Simulator</strong>
                Sliders adjusting Eve's interception rate and natural thermal noise, demonstrating the strict collapse of keys at 11% QBER.
              </div>
              <div>
                <strong className="text-white block font-mono">3. Diagnostic Log Auditing</strong>
                Full list of completed runs showing detailed logs, statistics, error estimations, and options to export mock key buffers.
              </div>
            </div>
          </Card>
        </div>

        {/* Right documentation content (2/3 width) */}
        <div className="lg:col-span-2 flex flex-col gap-6">
          
          {/* Section 1 */}
          <section id="bb84-protocol" className="bg-slate-950/40 border border-slate-800/80 p-5 rounded-xl flex flex-col gap-4 relative">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyber-primary" />
            <h3 className="text-base font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
              <Settings className="w-4.5 h-4.5 text-cyber-primary" />
              BB84 Protocol Walkthrough
            </h3>
            <p className="text-xs leading-relaxed">
              The BB84 protocol uses quantum mechanics to establish a shared random secret key between Alice (transmitter) and Bob (receiver). It depends on the fundamental principles of quantum states:
            </p>
            <ul className="list-disc pl-5 text-xs flex flex-col gap-1.5">
              <li>
                <strong className="text-slate-200">State Superposition:</strong> Photons can be prepared in superposition states.
              </li>
              <li>
                <strong className="text-slate-200">No-Cloning Theorem:</strong> An eavesdropper (Eve) cannot clone or duplicate an unknown quantum state without disturbing it.
              </li>
              <li>
                <strong className="text-slate-200">Wavefunction Collapse:</strong> Measuring a quantum particle in a mismatched basis collapses its state, introducing irreversible errors.
              </li>
            </ul>
          </section>

          {/* Section 2 */}
          <section id="quantum-bases" className="bg-slate-950/40 border border-slate-800/80 p-5 rounded-xl flex flex-col gap-4 relative">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyber-accent" />
            <h3 className="text-base font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
              <Lightbulb className="w-4.5 h-4.5 text-cyber-accent" />
              Qubit Polarization Bases
            </h3>
            <p className="text-xs leading-relaxed">
              Alice encodes bits using two bases. Each basis has two orthogonal states representing 0 and 1:
            </p>

            <div className="overflow-x-auto rounded-lg border border-slate-900 bg-slate-950/70">
              <table className="w-full text-left text-xs font-mono">
                <thead>
                  <tr className="border-b border-slate-900 bg-slate-900/60 text-slate-400 font-mono text-[10px]">
                    <th className="py-2.5 px-3">Basis Type</th>
                    <th className="py-2.5 px-3">Bit = 0</th>
                    <th className="py-2.5 px-3">Bit = 1</th>
                    <th className="py-2.5 px-3">Symbols</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-900/60 text-slate-300">
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-cyber-primary">Rectilinear (+)</td>
                    <td className="py-2.5 px-3">Horizontal (0°)</td>
                    <td className="py-2.5 px-3">Vertical (90°)</td>
                    <td className="py-2.5 px-3">→ , ↑</td>
                  </tr>
                  <tr>
                    <td className="py-2.5 px-3 font-semibold text-cyber-secondary">Diagonal (x)</td>
                    <td className="py-2.5 px-3">Diagonal (45°)</td>
                    <td className="py-2.5 px-3">Anti-Diagonal (135°)</td>
                    <td className="py-2.5 px-3">↗ , ↖</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500">
              If Bob measures a Rectilinear photon in the Diagonal basis, the probability of measuring 0 or 1 is exactly 50% (totally random), destroying Alice's original information.
            </p>
          </section>

          {/* Section 3 */}
          <section id="security-limits" className="bg-slate-950/40 border border-slate-800/80 p-5 rounded-xl flex flex-col gap-4 relative">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-cyber-secondary" />
            <h3 className="text-base font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
              <ShieldCheck className="w-4.5 h-4.5 text-cyber-secondary" />
              Shor-Preskill Security Bound & QBER
            </h3>
            <p className="text-xs leading-relaxed">
              The Quantum Bit Error Rate (QBER) measures the ratio of incorrect bits in the sifted key.
            </p>
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-900 text-center font-mono text-white text-xs">
              QBER = E_bits_failed / (E_bits_passed + E_bits_failed)
            </div>
            <p className="text-xs leading-relaxed">
              The theoretical maximum QBER threshold is **11.0%** (the Shor-Preskill security bound). If QBER remains below 11.0%, Alice and Bob can isolate Eve's information completely using **Privacy Amplification** (hashing). If QBER exceeds 11.0%, Eve's information exceeds the channel correction threshold, rendering key exchange insecure.
            </p>
          </section>

          {/* Section 4 */}
          <section id="eavesdropping-math" className="bg-slate-950/40 border border-slate-800/80 p-5 rounded-xl flex flex-col gap-4 relative">
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-slate-800" />
            <h3 className="text-base font-bold font-mono tracking-wider text-white uppercase flex items-center gap-2">
              <Terminal className="w-4.5 h-4.5 text-slate-400" />
              Intercept-Resend Mathematics
            </h3>
            <p className="text-xs leading-relaxed">
              In an Intercept-Resend attack, Eve measures Alice's photons and resends her outcomes to Bob.
            </p>
            <ul className="list-disc pl-5 text-xs flex flex-col gap-1.5">
              <li>
                Eve chooses the correct basis with a 50% probability, measuring Alice's bit perfectly.
              </li>
              <li>
                Eve chooses the wrong basis with a 50% probability, randomize the state. Bob has a 50% chance of making an incorrect measurement.
              </li>
              <li>
                Therefore, for each qubit Eve intercepts, the probability that Bob measures an error is:
                <div className="font-mono text-center text-white my-1 p-2 bg-slate-950 rounded">
                  P_error = 0.5 * 0.5 = 25% (0.25)
                </div>
              </li>
              <li>
                If Eve intercepts a fraction <strong className="text-cyber-accent">d</strong> of the qubits, the expected QBER is:
                <div className="font-mono text-center text-white my-1 p-2 bg-slate-950 rounded">
                  Expected QBER = d * 25% + noise
                </div>
              </li>
            </ul>
          </section>

        </div>

      </div>

    </div>
  );
}
