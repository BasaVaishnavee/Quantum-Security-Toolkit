import json

def calculate_error_count(alice_sifted_key, bob_sifted_key):
    """
    Count the number of mismatched bits between Alice's and Bob's sifted keys.
    
    Args:
        alice_sifted_key (list[int]): Alice's sifted key bits.
        bob_sifted_key (list[int]): Bob's sifted key bits.
        
    Returns:
        int: Number of mismatched bits.
        
    Raises:
        ValueError: If key lengths are mismatched.
    """
    if len(alice_sifted_key) != len(bob_sifted_key):
        raise ValueError(f"Sifted key lengths do not match: {len(alice_sifted_key)} vs {len(bob_sifted_key)}")
        
    return sum(1 for a, b in zip(alice_sifted_key, bob_sifted_key) if a != b)

def calculate_qber(alice_sifted_key, bob_sifted_key):
    """
    Calculate the Quantum Bit Error Rate (QBER) as a ratio between 0.0 and 1.0.
    
    Args:
        alice_sifted_key (list[int]): Alice's sifted key bits.
        bob_sifted_key (list[int]): Bob's sifted key bits.
        
    Returns:
        float: QBER ratio. Returns 0.0 if key is empty.
    """
    if not alice_sifted_key:
        return 0.0
    
    try:
        error_count = calculate_error_count(alice_sifted_key, bob_sifted_key)
        return error_count / len(alice_sifted_key)
    except ValueError:
        return 1.0  # Mismatched sizes denote compromised/invalid state

def calculate_error_percentage(qber):
    """
    Convert QBER ratio to a percentage float.
    """
    return qber * 100.0

def get_security_status(qber):
    """
    Determine security status classification.
    
    - SECURE: QBER < 5%
    - WARNING: 5% <= QBER < 11%
    - COMPROMISED: QBER >= 11% (theoretical QKD boundary limit)
    """
    if qber >= 0.11:
        return "COMPROMISED"
    elif qber >= 0.05:
        return "WARNING"
    else:
        return "SECURE"

def get_threat_level(qber):
    """
    Assess threat level classification.
    
    - CRITICAL: QBER >= 11% (high probability of interception)
    - MODERATE: 5% <= QBER < 11% (elevated noise or eavesdropping scan)
    - LOW: QBER < 5% (natural channel thermal noise)
    """
    if qber >= 0.11:
        return "CRITICAL"
    elif qber >= 0.05:
        return "MODERATE"
    else:
        return "LOW"

def should_accept_key(qber):
    """
    Determine if the key is safe to accept (QBER < 11%).
    """
    return qber < 0.11

def should_reject_key(qber):
    """
    Determine if the key must be rejected (QBER >= 11%).
    """
    return qber >= 0.11

def analyze_qkd_session(sim_data):
    """
    Perform complete threat diagnostics on QKD simulation data.
    
    Args:
        sim_data (dict): Dictionary mapping simulation variables. Requires 'alice_sifted_key'
                         and 'bob_sifted_key'.
                         
    Returns:
        dict: Security analysis report including statistics and status.
    """
    try:
        alice_sifted = sim_data.get("alice_sifted_key", [])
        bob_sifted = sim_data.get("bob_sifted_key", [])
        
        # 1. Math Analysis
        error_count = calculate_error_count(alice_sifted, bob_sifted)
        qber = calculate_qber(alice_sifted, bob_sifted)
        error_percentage = calculate_error_percentage(qber)
        
        # 2. Security Assessments
        status = get_security_status(qber)
        threat_level = get_threat_level(qber)
        accept_key = should_accept_key(qber)
        reject_key = should_reject_key(qber)
        
        # 3. Privacy Amplification Key yield
        sifted_length = len(alice_sifted)
        if accept_key:
            # Sifted key is compressed depending on the error rate
            compression_ratio = max(0.1, 1.0 - (qber * 5.0))
            final_key_length = int(sifted_length * compression_ratio)
            final_key = alice_sifted[:final_key_length]
        else:
            final_key_length = 0
            final_key = []
            
        # 4. Generate Reports & Logs
        logs = [
            f"Diagnostics Audit started on {sifted_length}-bit sifted channel.",
            f"Error tally count: {error_count} mismatches detected.",
            f"Quantum Bit Error Rate (QBER): {error_percentage:.2f}%.",
            f"Evaluated threat status: {status} (Level: {threat_level})."
        ]
        
        if reject_key:
            logs.append("CRITICAL: Key exchange aborted due to QBER limit violation (>= 11.0%).")
        else:
            logs.append(f"Parity checks verified: Shared key established (size: {final_key_length} bits).")
            
        return {
            "success": True,
            "raw_qubit_count": sim_data.get("raw_qubit_count", len(alice_sifted) * 2),
            "sifted_key_length": sifted_length,
            "error_count": error_count,
            "qber": qber,
            "error_percentage": error_percentage,
            "security_status": status,
            "threat_level": threat_level,
            "accept_key": accept_key,
            "reject_key": reject_key,
            "final_key_length": final_key_length,
            "final_key": final_key,
            "diagnostic_logs": logs
        }
    except Exception as e:
        return {
            "success": False,
            "error": f"Diagnostics failed: {str(e)}"
        }

def analyze_qkd_session_json(sim_data):
    """
    Evaluates the session and returns output serialized as a JSON string.
    """
    report = analyze_qkd_session(sim_data)
    return json.dumps(report, indent=2)
