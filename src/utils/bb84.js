/**
 * Core BB84 Quantum Key Distribution Simulation Library
 * 
 * Alice sends qubits polarized in Rectilinear (+) or Diagonal (x) bases.
 * Eve can eavesdrop with a given probability (Intercept-Resend).
 * Bob measures the qubits in Rectilinear (+) or Diagonal (x) bases.
 */

// Helper to get random item from array
const randomChoice = (arr) => arr[Math.floor(Math.random() * arr.length)];

// Polarizations: 
// Rectilinear (+): 0 -> Horizontal (H / →), 1 -> Vertical (V / ↑)
// Diagonal (x):   0 -> Diagonal-45 (D / ↗), 1 -> Diagonal-135 (A / ↖)
export const BASES = {
  RECTILINEAR: '+',
  DIAGONAL: 'x'
};

export const STATES = {
  HORIZONTAL: '→', // Rectilinear 0
  VERTICAL: '↑',   // Rectilinear 1
  DIAGONAL_45: '↗', // Diagonal 0
  DIAGONAL_135: '↖' // Diagonal 1
};

/**
 * Generate Alice's raw bits
 */
export const generateAliceBits = (length) => {
  return Array.from({ length }, () => Math.round(Math.random()));
};

/**
 * Generate Alice's bases
 */
export const generateAliceBases = (length) => {
  return Array.from({ length }, () => randomChoice([BASES.RECTILINEAR, BASES.DIAGONAL]));
};

/**
 * Get visual polarization state symbol
 */
export const getPolarization = (bit, basis) => {
  if (basis === BASES.RECTILINEAR) {
    return bit === 0 ? STATES.HORIZONTAL : STATES.VERTICAL;
  } else {
    return bit === 0 ? STATES.DIAGONAL_45 : STATES.DIAGONAL_135;
  }
};

/**
 * Simulate Eve's Eavesdropping (Intercept-Resend Attack)
 */
export const simulateEve = (aliceBits, aliceBases, eavesdropProbability) => {
  const length = aliceBits.length;
  const eveBases = [];
  const eveBits = [];
  const intercepted = [];

  for (let i = 0; i < length; i++) {
    const shouldIntercept = Math.random() < eavesdropProbability;
    intercepted.push(shouldIntercept);

    if (shouldIntercept) {
      // Eve picks a random basis
      const eveBasis = randomChoice([BASES.RECTILINEAR, BASES.DIAGONAL]);
      eveBases.push(eveBasis);

      // Eve measures Alice's bit
      if (eveBasis === aliceBases[i]) {
        // Bases match, Eve measures Alice's bit perfectly
        eveBits.push(aliceBits[i]);
      } else {
        // Bases mismatch, Eve measures a random bit
        eveBits.push(Math.round(Math.random()));
      }
    } else {
      // Eve does not touch the photon
      eveBases.push(null);
      eveBits.push(null);
    }
  }

  return { eveBases, eveBits, intercepted };
};

/**
 * Simulate Bob's Measurements
 */
export const simulateBob = (aliceBits, aliceBases, eveBases, eveBits, intercepted) => {
  const length = aliceBits.length;
  const bobBases = Array.from({ length }, () => randomChoice([BASES.RECTILINEAR, BASES.DIAGONAL]));
  const bobBits = [];

  for (let i = 0; i < length; i++) {
    const bobBasis = bobBases[i];
    const isIntercepted = intercepted[i];

    if (isIntercepted) {
      // Bob measures the photon sent by Eve
      const eveBasis = eveBases[i];
      const eveBit = eveBits[i];

      if (bobBasis === eveBasis) {
        // Bob and Eve matched bases, Bob measures Eve's bit perfectly
        bobBits.push(eveBit);
      } else {
        // Bob and Eve mismatched bases, Bob measures a random bit
        bobBits.push(Math.round(Math.random()));
      }
    } else {
      // Bob measures Alice's original photon
      if (bobBasis === aliceBases[i]) {
        // Bases match, Bob measures Alice's bit perfectly
        bobBits.push(aliceBits[i]);
      } else {
        // Bases mismatch, Bob measures a random bit
        bobBits.push(Math.round(Math.random()));
      }
    }
  }

  return { bobBases, bobBits };
};

/**
 * Sift keys by comparing Alice's and Bob's bases
 */
export const siftKeys = (aliceBits, aliceBases, bobBases, bobBits) => {
  const siftedIndices = [];
  const aliceSiftedKey = [];
  const bobSiftedKey = [];

  for (let i = 0; i < aliceBits.length; i++) {
    if (aliceBases[i] === bobBases[i]) {
      siftedIndices.push(i);
      aliceSiftedKey.push(aliceBits[i]);
      bobSiftedKey.push(bobBits[i]);
    }
  }

  return { siftedIndices, aliceSiftedKey, bobSiftedKey };
};

/**
 * Calculate Quantum Bit Error Rate (QBER)
 */
export const calculateQber = (aliceSiftedKey, bobSiftedKey) => {
  if (aliceSiftedKey.length === 0) return 0;
  
  let errors = 0;
  for (let i = 0; i < aliceSiftedKey.length; i++) {
    if (aliceSiftedKey[i] !== bobSiftedKey[i]) {
      errors++;
    }
  }
  return errors / aliceSiftedKey.length;
};

/**
 * Perform Mock Privacy Amplification (Compression)
 * Shortens the sifted key based on estimated QBER
 */
export const performPrivacyAmplification = (key, qber) => {
  if (qber >= 0.11) return []; // Abort if QBER is at or above 11%
  
  // Yield compression ratio: (1 - 2 * H(qber)) roughly, or linear drop
  const compressionFactor = Math.max(0.1, 1 - (qber * 6));
  const newLength = Math.floor(key.length * compressionFactor);
  
  // Deterministic sub-selection (hash simulation)
  return key.slice(0, newLength);
};
