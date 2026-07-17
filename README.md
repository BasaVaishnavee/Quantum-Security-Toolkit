# Quantum Security Toolkit - Next-Gen QKD Suite

A production-grade, full-stack quantum key distribution (QKD) simulation and threat intelligence diagnostics platform. Developed specifically for college mini-projects, research demonstrations, and educational auditing.

This suite features a React 18 frontend styled with premium cyber-navy glassmorphism animations, connected to a Python 3.12 Flask backend leveraging **Qiskit** and **Qiskit Aer** to run true intermediate measurement quantum circuit simulations on local matrices.

---

## 📂 Project Folder Structure

The project follows clean architecture principles, separating the UI view layer, network service hooks, and quantum mathematical logic layers:

```
Quantum Security Toolkit/
├── .gitignore (Excludes build artifacts and virtualenvs)
├── package.json (Frontend dependencies: react-router-dom, recharts, framer-motion)
├── tailwind.config.js (Custom dark theme colors & cyan/purple glow configs)
├── postcss.config.js (Tailwind PostCSS bindings)
├── index.html (Main entry HTML template with Outfit/Inter fonts)
├── src/
│   ├── main.jsx (React mounting core)
│   ├── App.jsx (Root layout routing aggregator)
│   ├── index.css (Custom CSS animations, scrolls, and glassmorphism classes)
│   ├── routes.jsx (Client-side page routes map)
│   ├── api/
│   │   └── axios.js (Configured Axios instance pointed to localhost:5000)
│   ├── services/
│   │   └── api.js (Async/await request wrapper services with retries)
│   ├── utils/
│   │   └── bb84.js (Fallback simulation mathematical formulas)
│   ├── mock/
│   │   └── mockData.js (Database runs, diagnostics, and timeline seeds)
│   ├── components/
│   │   ├── common/
│   │   │   ├── Button.jsx (Glowing cyberpunk buttons with hover effects)
│   │   │   ├── Card.jsx (Glassmorphic cards with gradient borders)
│   │   │   ├── Table.jsx (Filtered and sorted telemetry spreadsheets)
│   │   │   ├── Modal.jsx (Framer Motion popup auditing overlays)
│   │   │   └── Loading.jsx (Orbital quantum photon spinners)
│   │   └── layout/
│   │       ├── Navbar.jsx (Branded sticky navigation header with secure status badge)
│   │       ├── Sidebar.jsx (Collapsible operational drawer)
│   │       ├── Footer.jsx (Terminal status status bar)
│   │       └── Layout.jsx (Grid background layout wrapper)
│   └── pages/
│       ├── Dashboard.jsx (Animated charts grid and vertical timeline feed)
│       ├── BB84Simulation.jsx (Visual step-by-step photon sifting modulator)
│       ├── AttackSimulation.jsx (Eavesdrop slider with intermediate measurement indicators)
│       ├── DetectionResults.jsx (Incident auditing reports database)
│       ├── Graphs.jsx (Real-time Matplotlib plots of QBER limits)
│       ├── Documentation.jsx (Mathematical guide of Shor-Preskill bounds)
│       └── About.jsx (Technology integration specifications)
└── backend/
    ├── requirements.txt (Dependencies: flask, flask-cors, qiskit, qiskit-aer, matplotlib)
    ├── app.py (Flask HTTP server routing, JSON handlers, CORS)
    ├── bb84.py (Optimized multi-qubit single-shot Qiskit simulation builder)
    ├── attack.py (Intercept-Resend circuit simulator with intermediate registers)
    ├── detect.py (QBER compliance checker, threat analyzer)
    ├── graph.py (Agg Matplotlib graphs generator streaming base64 images)
    ├── utils.py (Bits arrays generation helpers)
    └── README.md (Backend setup guides)
```

---

## 📡 REST API Documentation

The backend server runs locally on `http://127.0.0.1:5000` and serves the following endpoints:

### 1. Welcome Index
- **URL:** `GET /`
- **Response:** JSON list of active endpoints and API status metadata.

### 2. Health & Dependency Auditor
- **URL:** `GET /health`
- **Response:** Health status of imports, local runtime, and installed Qiskit library version.

### 3. Bitstream Generator
- **URL:** `POST /generate`
- **Body:** `{ "length": 16 }`
- **Response:** Generated random binary bits and bases arrays:
  ```json
  { "length": 16, "bits": [1,0,1,...], "bases": ["+", "x", "+",...] }
  ```

### 4. BB84 Simulator Run
- **URL:** `POST /bb84`
- **Body:** `{ "length": 16, "alice_bits": [...], "alice_bases": [...] }`
- **Response:** Bob's bases, Bob's bits measured, matching indices, and sifted keys.

### 5. Intercept-Resend Attack Run
- **URL:** `POST /attack`
- **Body:** `{ "length": 64, "eve_rate": 0.35, "channel_noise": 0.02, "alice_bits": [...], "alice_bases": [...] }`
- **Response:** Eve's bases, Eve's bits, interception mask, Bob's bits, sifting results, and final compressed key list.

### 6. Security Diagnostics Audit
- **URL:** `POST /detect`
- **Body:** `{ "alice_sifted_key": [...], "bob_sifted_key": [...] }`
- **Response:** Calculated QBER percentage, error counts, security status (SECURE/WARNING/COMPROMISED), threat level (LOW/MODERATE/CRITICAL), accept/reject key boolean flags, and diagnostic text logs.

### 7. Analytical Matplotlib Plots
- **URL:** `GET /graphs`
- **Query:** `?noise_rate=0.01`
- **Response:** base64 encoded string PNG figures of QBER vs. Intrusion rates and key yield rate collapse:
  ```json
  { "qber_chart": "data:image/png;base64,iVBORw...", "key_rate_chart": "..." }
  ```

---

## 🚀 Setup & Execution Guide (Windows)

Ensure you have **Python 3.12** and **Node.js** installed on your system.

### 🐍 Window 1: Run Python Qiskit Backend
1. Open Windows PowerShell and navigate to the `backend` folder:
   ```powershell
   cd backend
   ```
2. Enable execution policies for this terminal process session:
   ```powershell
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   ```
3. Activate the pre-configured virtual environment:
   ```powershell
   .\venv\Scripts\Activate.ps1
   ```
4. Install requirements:
   ```bash
   pip install -r requirements.txt
   ```
5. Run the server:
   ```bash
   python app.py
   ```
   *(Server starts up on `http://127.0.0.1:5000`)*

### 💻 Window 2: Run React Vite Frontend
1. Open a second PowerShell terminal at the project root directory.
2. Load environment path variables and start the server:
   ```powershell
   $env:PATH += ";C:\Program Files\nodejs"
   npm.cmd run dev
   ```
   *(UI opens up on `http://localhost:5173`)*

---

## 🎓 College Mini-Project Demonstration Walkthrough
To present a seamless demonstration to evaluators:
1. **Show Dashboard Telemetry:** Present the responsive charts showing sifting sifting ratios and Qiskit latency bounds. Showcase the vertical timeline feed representing logs.
2. **Execute BB84 Step-by-Step:** Enter the Simulator, generate 16 qubits, show Alice polarizing photons, show Bob measuring in mismatched bases, sift keys publicly, and compress secure keys via privacy amplification.
3. **Initiate Interception Attack:** Go to the Attack Simulation, set Eve's rate to `35%`, and show how QBER spikes above `11.0%`, triggering the critical compromise warning card and aborting key distillation.
4. **Demonstrate Noise Influence:** Go to the Graphs page, drag the thermal noise slider, and regenerate the Matplotlib plots live. Explain the Shor-Preskill security proofs.

---

## 🔮 Future Scope
- **Alternative Protocols:** Implement E91 entanglement-based key distribution and B92 protocols using Qiskit Bell states.
- **Decoy-State Protection:** Model multi-photon laser pulse leaks and decoy-state checks protecting against photon-number-splitting (PNS) attacks.
- **Real IBM Quantum Execution:** Integrate IBM Quantum Experience API keys to execute sifting circuits on real physical superconducting transmon qubits.
