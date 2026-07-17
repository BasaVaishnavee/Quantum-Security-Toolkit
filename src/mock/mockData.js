// Mock data for the Quantum Security Toolkit

export const historicalRuns = [
  {
    id: "QKD-RUN-9021",
    timestamp: "2026-07-17 16:30:12",
    protocol: "BB84",
    rawKeyLength: 1024,
    siftedKeyLength: 512,
    finalKeyLength: 384,
    eveRate: 0.0,
    qber: 0.012, // 1.2% (Natural thermal noise)
    status: "SECURE",
    disturbance: "Low",
    logs: [
      "Photon generation complete. 1024 qubits sent.",
      "Bob measured all qubits. Raw bases compared.",
      "Sifting complete: 512 bits matched bases.",
      "Error estimation: QBER measured at 1.2%.",
      "Error correction (Cascade) and Privacy Amplification run successfully.",
      "Final secure key of 384 bits generated."
    ]
  },
  {
    id: "QKD-RUN-9020",
    timestamp: "2026-07-17 15:45:00",
    protocol: "BB84",
    rawKeyLength: 2048,
    siftedKeyLength: 1026,
    finalKeyLength: 0,
    eveRate: 0.35, // 35% eavesdropping
    qber: 0.185, // 18.5% QBER (Threshold is 11%)
    status: "COMPROMISED",
    disturbance: "High (Eavesdropping Detected)",
    logs: [
      "Photon generation complete. 2048 qubits sent.",
      "Eve intercepted channels with 35% probability.",
      "Bob measured qubits. Bases compared.",
      "Sifting complete: 1026 bits matched.",
      "Error estimation: QBER measured at 18.5%.",
      "WARNING: QBER exceeds security threshold (11.0%). Eavesdropper suspected!",
      "Key exchange aborted. Secure key could not be established."
    ]
  },
  {
    id: "QKD-RUN-9019",
    timestamp: "2026-07-17 14:12:35",
    protocol: "BB84",
    rawKeyLength: 512,
    siftedKeyLength: 250,
    finalKeyLength: 120,
    eveRate: 0.12, // 12% eavesdropping
    qber: 0.071, // 7.1% QBER (Below threshold)
    status: "WARNING",
    disturbance: "Moderate (Noise or Weak Attack)",
    logs: [
      "Photon generation complete. 512 qubits sent.",
      "Eve intercepted channels with 12% probability.",
      "Bob measured qubits. Bases compared.",
      "Sifting complete: 250 bits matched.",
      "Error estimation: QBER measured at 7.1%.",
      "WARNING: QBER is elevated (7.1%) but below threshold. Proceeding with extreme caution.",
      "Error correction completed. High privacy amplification compression applied.",
      "Final secure key of 120 bits generated."
    ]
  },
  {
    id: "QKD-RUN-9018",
    timestamp: "2026-07-16 18:22:11",
    protocol: "BB84",
    rawKeyLength: 1024,
    siftedKeyLength: 508,
    finalKeyLength: 372,
    eveRate: 0.0,
    qber: 0.009, // 0.9% QBER
    status: "SECURE",
    disturbance: "Low",
    logs: [
      "Photon generation complete. 1024 qubits sent.",
      "Sifting complete: 508 bits matched.",
      "QBER at 0.9%. Casade error correction applied.",
      "Secure key established."
    ]
  },
  {
    id: "QKD-RUN-9017",
    timestamp: "2026-07-16 11:05:43",
    protocol: "BB84",
    rawKeyLength: 1024,
    siftedKeyLength: 498,
    finalKeyLength: 0,
    eveRate: 0.50, // 50% eavesdropping
    qber: 0.258, // 25.8% QBER
    status: "COMPROMISED",
    disturbance: "Critical (Intercept-Resend Attack)",
    logs: [
      "Photon generation complete. 1024 qubits sent.",
      "Eve intercepted channels with 50% probability.",
      "Bob measured qubits. Bases compared.",
      "Sifting complete: 498 bits matched.",
      "Error estimation: QBER measured at 25.8%.",
      "CRITICAL: Key compromised by high-rate Intercept-Resend attack.",
      "Key session terminated."
    ]
  }
];

export const projectStats = {
  totalSimulations: 142,
  secureRunsCount: 98,
  warningRunsCount: 16,
  compromisedRunsCount: 28,
  avgQberSecure: 0.011, // 1.1%
  avgQberCompromised: 0.214, // 21.4%
  optimalKeyRate: 0.38, // 38% yield
  securityThreshold: 0.11 // 11% (BB84 theoretical security limit)
};

// Data showing QBER and Key Yield as Eve's Eavesdropping Probability increases (0 to 100%)
// Derived from theoretical BB84 models where: QBER = EveRate * 0.25 + Noise
export const qberVsIntrusionData = [
  { eveRate: 0, qber: 1.0, keyYield: 38.0 },
  { eveRate: 10, qber: 3.5, keyYield: 34.2 },
  { eveRate: 20, qber: 6.0, keyYield: 28.5 },
  { eveRate: 30, qber: 8.5, keyYield: 21.0 },
  { eveRate: 40, qber: 11.0, keyYield: 11.5 }, // Security threshold crossing
  { eveRate: 50, qber: 13.5, keyYield: 0.0 },
  { eveRate: 60, qber: 16.0, keyYield: 0.0 },
  { eveRate: 70, qber: 18.5, keyYield: 0.0 },
  { eveRate: 80, qber: 21.0, keyYield: 0.0 },
  { eveRate: 90, qber: 23.5, keyYield: 0.0 },
  { eveRate: 100, qber: 26.0, keyYield: 0.0 }
];

// Data for historical QBER logs over time (last 10 runs)
export const historicalQberTimeline = [
  { run: "RUN-9012", qber: 1.1, limit: 11 },
  { run: "RUN-9013", qber: 1.3, limit: 11 },
  { run: "RUN-9014", qber: 24.8, limit: 11 },
  { run: "RUN-9015", qber: 1.0, limit: 11 },
  { run: "RUN-9016", qber: 7.8, limit: 11 },
  { run: "RUN-9017", qber: 25.8, limit: 11 },
  { run: "RUN-9018", qber: 0.9, limit: 11 },
  { run: "RUN-9019", qber: 7.1, limit: 11 },
  { run: "RUN-9020", qber: 18.5, limit: 11 },
  { run: "RUN-9021", qber: 1.2, limit: 11 }
];

// Alert logs
export const alertLogs = [
  {
    id: "ALT-803",
    timestamp: "2026-07-17 15:45:00",
    runId: "QKD-RUN-9020",
    severity: "HIGH",
    message: "QBER spike detected (18.5%). Eavesdropper suspect: Intercept-Resend attack detected with ~35% rate."
  },
  {
    id: "ALT-802",
    timestamp: "2026-07-16 11:05:43",
    runId: "QKD-RUN-9017",
    severity: "CRITICAL",
    message: "Security violation! QBER reached 25.8% (Maximum Intercept-Resend disturbance)."
  },
  {
    id: "ALT-801",
    timestamp: "2026-07-15 09:14:22",
    runId: "QKD-RUN-9011",
    severity: "HIGH",
    message: "Channel disturbance above 11% threshold. Auto-terminating session QKD-RUN-9011."
  }
];
