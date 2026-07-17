# Quantum Security Toolkit - Python Backend

A production-grade Python backend for QKD simulation using Qiskit. Features a Flask REST API that executes true quantum circuit simulations, performs active intercept-resend attack diagnostics, calculates QBER limits, and generates Matplotlib analytical visualization graphs.

---

## 🛠️ Technological Architecture
- **Flask**: Web framework for API endpoints routing.
- **Flask-CORS**: Cross-Origin Resource Sharing bindings to connect with Vite React.
- **Qiskit & Qiskit Aer**: Quantum circuit building blocks and local matrix simulator backend.
- **Matplotlib & NumPy**: Analytical curves generator (saving to base64 buffer buffers).

---

## 🚀 Setup & Run Instructions

### Prerequisites
- Python 3.12 (Recommended)
- pip (Python Package Installer)

### Installation (Windows PowerShell)

1. **Navigate to the Backend Directory**:
   ```bash
   cd backend
   ```

2. **Create a Virtual Environment**:
   ```bash
   py -3.12 -m venv venv
   ```

3. **Bypass Session Script Policies & Activate the Virtual Environment**:
   ```bash
   Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
   .\venv\Scripts\Activate.ps1
   ```

4. **Install Dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

5. **Start Flask Dev Server**:
   ```bash
   python app.py
   ```
   The backend will launch at `http://127.0.0.1:5000/`.

---

## 📡 REST API Summary

- **`GET /`**: Welcome banner showing API operational parameters.
- **`GET /health`**: Health status indicating Python version and Qiskit backend availability.
- **`POST /generate`**: Generates random Alice bits and bases (in JSON).
- **`POST /bb84`**: Runs the complete BB84 simulation step-by-step using Qiskit quantum circuits (inputs: qubit count, Alice bits, Alice bases).
- **`POST /attack`**: Runs the BB84 simulation under Eve's intercept-resend attack, utilizing intermediate Qiskit measurements (inputs: Alice bits, Alice bases, Eve rate, channel noise).
- **`POST /detect`**: Analyses keys and returns security status, QBER, key compression statistics, and compliance grades.
- **`GET /graphs`**: Generates and returns base64 encoded plots of QBER vs. Intrusion probability and Secret Key Yield using Matplotlib.
