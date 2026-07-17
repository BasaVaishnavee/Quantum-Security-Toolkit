import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import BB84Simulation from './pages/BB84Simulation';
import AttackSimulation from './pages/AttackSimulation';
import DetectionResults from './pages/DetectionResults';
import Graphs from './pages/Graphs';
import Documentation from './pages/Documentation';
import About from './pages/About';

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />
      <Route path="/simulation/bb84" element={<BB84Simulation />} />
      <Route path="/simulation/attack" element={<AttackSimulation />} />
      <Route path="/detection" element={<DetectionResults />} />
      <Route path="/graphs" element={<Graphs />} />
      <Route path="/documentation" element={<Documentation />} />
      <Route path="/about" element={<About />} />
      {/* Fallback to Dashboard */}
      <Route path="*" element={<Dashboard />} />
    </Routes>
  );
}
