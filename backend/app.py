import sys
from flask import Flask, request, jsonify
from flask_cors import CORS
from utils import generate_random_bits, generate_random_bases
from bb84 import simulate_bb84
from attack import simulate_attack
from detect import analyze_qkd_session
from graph import generate_qber_plot, generate_key_rate_plot

app = Flask(__name__)
# Enable CORS for frontend connections (from standard localhost origins)
CORS(app, resources={r"/*": {"origins": "*"}})

@app.route('/', methods=['GET'])
def index():
    """
    Root Welcome Endpoint
    """
    return jsonify({
        "status": "active",
        "service": "Quantum Security Diagnostics API Suite",
        "version": "1.0.0",
        "endpoints": [
            "GET /health",
            "POST /generate",
            "POST /bb84",
            "POST /attack",
            "POST /detect",
            "GET /graphs"
        ]
    }), 200

@app.route('/health', methods=['GET'])
def health():
    """
    Health check indicating Python environment and Qiskit libraries availability.
    """
    try:
        import qiskit
        import qiskit_aer
        qiskit_status = "operational"
        qiskit_version = qiskit.__version__ if hasattr(qiskit, '__version__') else "1.x"
    except ImportError as e:
        qiskit_status = "unavailable"
        qiskit_version = str(e)
        
    return jsonify({
        "status": "healthy" if qiskit_status == "operational" else "degraded",
        "python_version": sys.version,
        "qiskit_library": {
            "status": qiskit_status,
            "version": qiskit_version
        }
    }), 200

@app.route('/generate', methods=['POST'])
def generate():
    """
    Generate random Alice bits and bases.
    Expects JSON: { "length": int } (default: 16)
    """
    try:
        data = request.get_json(silent=True) or {}
        length = int(data.get("length", 16))
        
        if length <= 0 or length > 512:
            return jsonify({"error": "Qubit block length must be between 1 and 512"}), 400
            
        bits = generate_random_bits(length)
        bases = generate_random_bases(length)
        
        return jsonify({
            "length": length,
            "bits": bits,
            "bases": bases
        }), 200
    except Exception as e:
        return jsonify({"error": f"Failed to generate bits: {str(e)}"}), 500

@app.route('/bb84', methods=['POST'])
def bb84_sim():
    """
    Execute ideal BB84 key exchange using Qiskit.
    Expects JSON: {
        "length": int,
        "alice_bits": list (optional),
        "alice_bases": list (optional),
        "bob_bases": list (optional)
    }
    """
    try:
        data = request.get_json(silent=True) or {}
        length = int(data.get("length", 16))
        
        if length <= 0 or length > 512:
            return jsonify({"error": "Qubit block length must be between 1 and 512"}), 400
            
        alice_bits = data.get("alice_bits")
        alice_bases = data.get("alice_bases")
        bob_bases = data.get("bob_bases")
        
        # Validation if lists are provided
        if alice_bits and len(alice_bits) != length:
            return jsonify({"error": f"alice_bits length mismatch. Expected {length}"}), 400
        if alice_bases and len(alice_bases) != length:
            return jsonify({"error": f"alice_bases length mismatch. Expected {length}"}), 400
        if bob_bases and len(bob_bases) != length:
            return jsonify({"error": f"bob_bases length mismatch. Expected {length}"}), 400
            
        # Run simulation
        result = simulate_bb84(length, alice_bits, alice_bases, bob_bases)
        return jsonify(result), 200
        
    except ValueError as ve:
        return jsonify({"error": f"Invalid type parameters: {str(ve)}"}), 400
    except Exception as e:
        return jsonify({"error": f"BB84 Simulation execution crash: {str(e)}"}), 500

@app.route('/attack', methods=['POST'])
def attack_sim():
    """
    Execute BB84 simulation under Intercept-Resend eavesdropping attack using Qiskit.
    Expects JSON: {
        "length": int,
        "eve_rate": float (0.0 - 1.0),
        "channel_noise": float (0.0 - 0.15),
        "alice_bits": list (optional),
        "alice_bases": list (optional),
        "bob_bases": list (optional)
    }
    """
    try:
        data = request.get_json(silent=True) or {}
        length = int(data.get("length", 16))
        eve_rate = float(data.get("eve_rate", 0.0))
        channel_noise = float(data.get("channel_noise", 0.0))
        
        if length <= 0 or length > 512:
            return jsonify({"error": "Qubit block length must be between 1 and 512"}), 400
        if not (0.0 <= eve_rate <= 1.0):
            return jsonify({"error": "eve_rate must be between 0.0 and 1.0"}), 400
        if not (0.0 <= channel_noise <= 0.2):
            return jsonify({"error": "channel_noise must be between 0.0 and 0.2"}), 400
            
        alice_bits = data.get("alice_bits")
        alice_bases = data.get("alice_bases")
        bob_bases = data.get("bob_bases")
        
        # Validation checks
        if alice_bits and len(alice_bits) != length:
            return jsonify({"error": f"alice_bits length mismatch. Expected {length}"}), 400
        if alice_bases and len(alice_bases) != length:
            return jsonify({"error": f"alice_bases length mismatch. Expected {length}"}), 400
        if bob_bases and len(bob_bases) != length:
            return jsonify({"error": f"bob_bases length mismatch. Expected {length}"}), 400
            
        # Run simulation
        result = simulate_attack(length, eve_rate, channel_noise, alice_bits, alice_bases, bob_bases)
        return jsonify(result), 200
        
    except ValueError as ve:
        return jsonify({"error": f"Invalid type parameters: {str(ve)}"}), 400
    except Exception as e:
        return jsonify({"error": f"Attack Simulation execution crash: {str(e)}"}), 500

@app.route('/detect', methods=['POST'])
def detect():
    """
    Perform intrusion diagnostic parsing on completed session details.
    Expects JSON: {
        "raw_qubit_count": int,
        "alice_sifted_key": list,
        "bob_sifted_key": list,
        "eve_rate": float (optional),
        "channel_noise": float (optional),
        "intercepted": list (optional)
    }
    """
    try:
        data = request.get_json(silent=True)
        if not data or "alice_sifted_key" not in data or "bob_sifted_key" not in data:
            return jsonify({"error": "Missing required fields: alice_sifted_key, bob_sifted_key"}), 400
            
        # Analyze details
        audit_results = analyze_qkd_session(data)
        return jsonify(audit_results), 200
        
    except Exception as e:
        return jsonify({"error": f"Session diagnostics auditing crash: {str(e)}"}), 500

@app.route('/graphs', methods=['GET'])
def get_graphs():
    """
    Get base64 encoded graph visualizations.
    Optional query parameter: ?noise_rate=0.01 (0.0 - 0.1)
    """
    try:
        noise_rate = float(request.args.get("noise_rate", 0.01))
        if not (0.0 <= noise_rate <= 0.1):
            return jsonify({"error": "noise_rate parameter must be between 0.0 and 0.1"}), 400
            
        qber_chart = generate_qber_plot(noise_rate)
        key_rate_chart = generate_key_rate_plot(noise_rate)
        
        return jsonify({
            "noise_rate": noise_rate,
            "qber_chart": qber_chart,
            "key_rate_chart": key_rate_chart
        }), 200
        
    except ValueError:
        return jsonify({"error": "noise_rate parameter must be a float number"}), 400
    except Exception as e:
        return jsonify({"error": f"Graph creation failed: {str(e)}"}), 500

# Error Handlers
@app.errorhandler(404)
def not_found(e):
    return jsonify({"error": "Endpoint not found"}), 404

@app.errorhandler(405)
def method_not_allowed(e):
    return jsonify({"error": "HTTP Method not allowed"}), 405

if __name__ == '__main__':
    # Run dev server on standard port 5000
    app.run(host='127.0.0.1', port=5000, debug=True)
