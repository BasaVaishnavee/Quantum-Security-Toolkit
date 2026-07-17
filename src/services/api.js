import api from '../api/axios';

/**
 * Helper to execute API requests with optional retry parameters
 */
const executeWithRetry = async (fn, retries = 2, delayMs = 1000) => {
  try {
    return await fn();
  } catch (error) {
    if (retries > 0) {
      console.warn(`API execution failed. Retrying... (${retries} left)`);
      await new Promise(res => setTimeout(res, delayMs));
      return executeWithRetry(fn, retries - 1, delayMs * 1.5);
    }
    throw error;
  }
};

/**
 * POST /generate
 * Generates random Alice bits and bases
 */
export const generateQubits = async (length) => {
  return executeWithRetry(async () => {
    const response = await api.post('/generate', { length });
    return response.data;
  });
};

/**
 * POST /bb84
 * Runs the Qiskit quantum simulation of ideal BB84 sifting
 */
export const simulateBB84 = async (length, aliceBits = null, aliceBases = null, bobBases = null) => {
  return executeWithRetry(async () => {
    const response = await api.post('/bb84', {
      length,
      alice_bits: aliceBits,
      alice_bases: aliceBases,
      bob_bases: bobBases
    });
    return response.data;
  });
};

/**
 * POST /attack
 * Runs the Qiskit simulation under intermediate measurement Intercept-Resend attack
 */
export const simulateAttack = async (length, eveRate, channelNoise, aliceBits = null, aliceBases = null, bobBases = null) => {
  return executeWithRetry(async () => {
    const response = await api.post('/attack', {
      length,
      eve_rate: eveRate,
      channel_noise: channelNoise,
      alice_bits: aliceBits,
      alice_bases: aliceBases,
      bob_bases: bobBases
    });
    return response.data;
  });
};

/**
 * POST /detect
 * Performs full intrusion audit scan on sifted results
 */
export const detectIntrusion = async (siftedData) => {
  return executeWithRetry(async () => {
    const response = await api.post('/detect', siftedData);
    return response.data;
  });
};

/**
 * GET /graphs
 * Fetches base64 Matplotlib analytical plots
 */
export const getAnalyticsGraphs = async (noiseRate = 0.01) => {
  return executeWithRetry(async () => {
    const response = await api.get(`/graphs?noise_rate=${noiseRate}`);
    return response.data;
  });
};

/**
 * GET /health
 * Verifies backend online status and Qiskit libraries health
 */
export const checkBackendHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    return { status: "offline", error: error.message };
  }
};
