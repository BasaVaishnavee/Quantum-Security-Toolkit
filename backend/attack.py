import json
import random
from qiskit import QuantumCircuit, ClassicalRegister, QuantumRegister
from qiskit_aer import AerSimulator
from bb84 import BASIS_RECTILINEAR, BASIS_DIAGONAL, compare_bases, generate_secret_key, get_polarization_symbols
from detect import calculate_qber

def generate_eve_parameters(length, eve_rate):
    """
    Decide which qubits Eve intercepts and generate her measurement bases.
    
    Args:
        length (int): Total qubits sent.
        eve_rate (float): Probability of interception.
        
    Returns:
        tuple(list[bool], list[str]): A tuple of (intercepted list, eve_bases list).
    """
    intercepted = []
    eve_bases = []
    
    for _ in range(length):
        should_intercept = random.random() < eve_rate
        intercepted.append(should_intercept)
        
        if should_intercept:
            # Eve chooses random basis
            eve_bases.append(random.choice([BASIS_RECTILINEAR, BASIS_DIAGONAL]))
        else:
            eve_bases.append(None)
            
    return intercepted, eve_bases

def run_quantum_attack_circuit(length, alice_bits, alice_bases, bob_bases, intercepted, eve_bases):
    """
    Build and execute a single optimized quantum circuit simulating Alice, Eve, and Bob.
    Uses intermediate measurements in Qiskit to model Eve's Intercept-Resend attack.
    
    Args:
        length (int): Qubit block size.
        alice_bits (list[int]): Bits encoded by Alice.
        alice_bases (list[str]): Bases selected by Alice.
        bob_bases (list[str]): Measurement bases selected by Bob.
        intercepted (list[bool]): Boolean mask of Eve's interceptions.
        eve_bases (list[str]): Measurement bases selected by Eve.
        
    Returns:
        tuple(list[int], list[int]): (Bob's measured bits, Eve's measured bits).
    """
    # Create registers
    qr = QuantumRegister(length, 'qubit')
    cr_bob = ClassicalRegister(length, 'bob')
    cr_eve = ClassicalRegister(length, 'eve')
    qc = QuantumCircuit(qr, cr_bob, cr_eve)
    
    # 1. Alice prepares and encodes the qubits
    for i in range(length):
        bit = alice_bits[i]
        basis = alice_bases[i]
        
        if basis == BASIS_RECTILINEAR:
            if bit == 1:
                qc.x(qr[i])
        elif basis == BASIS_DIAGONAL:
            if bit == 0:
                qc.h(qr[i])
            else:
                qc.x(qr[i])
                qc.h(qr[i])
                
    # 2. Eve's Interception & Measurement (wavefunction collapse)
    for i in range(length):
        if intercepted[i]:
            basis = eve_bases[i]
            
            if basis == BASIS_RECTILINEAR:
                qc.measure(qr[i], cr_eve[i])
                # Qubit collapses to |0> or |1>, matching Eve's measured state.
                # It is ready to be resent to Bob as-is.
                
            elif basis == BASIS_DIAGONAL:
                qc.h(qr[i])  # rotate to Z-basis
                qc.measure(qr[i], cr_eve[i])
                qc.h(qr[i])  # rotate back to X-basis (resend diagonal state)
                
    # 3. Bob measures the received qubits
    for i in range(length):
        basis = bob_bases[i]
        if basis == BASIS_DIAGONAL:
            qc.h(qr[i])
        qc.measure(qr[i], cr_bob[i])
        
    # 4. Execute single quantum shot simulation
    simulator = AerSimulator()
    result = simulator.run(qc, shots=1).result()
    counts = result.get_counts()
    
    # Extract outcomes. Qiskit returns a combined string like "bob_str eve_str"
    outcome_str = list(counts.keys())[0]
    bob_raw, eve_raw = outcome_str.split(" ")
    
    # Reverse string order to match indexing where qubit i corresponds to index i
    bob_bits = [int(char) for char in reversed(bob_raw)]
    eve_bits_raw = [int(char) for char in reversed(eve_raw)]
    
    # Filter Eve's bits so that we only keep values where Eve actually intercepted
    eve_bits = [eve_bits_raw[i] if intercepted[i] else None for i in range(length)]
    
    return bob_bits, eve_bits

def calculate_attack_statistics(alice_sifted, bob_sifted, intercepted, length, eve_rate):
    """
    Compute error rates and mutual information coefficients.
    """
    qber = calculate_qber(alice_sifted, bob_sifted)
    total_intercepted = sum(intercepted)
    
    # Eve information gain: 50% probability of matching basis on intercepted channels
    eve_info_gain = eve_rate * 0.5 * 100
    
    # Key rate yield
    sifted_key_yield = (len(alice_sifted) / length) * 100
    
    return {
        "total_intercepted": total_intercepted,
        "qber": qber,
        "qber_percentage": qber * 100,
        "eve_info_gain_percentage": eve_info_gain,
        "sifted_key_yield_percentage": sifted_key_yield
    }

def compile_attack_report(qber, total_intercepted, length, final_key_length, channel_noise):
    """
    Generate chronological logs detailing diagnostic observations.
    """
    is_compromised = qber >= 0.11
    
    logs = [
        f"Quantum key distribution session initialized with {length} qubits.",
        f"Channel noise background verified at {channel_noise * 100:.1f}%.",
        f"Eve interception rate evaluated: {total_intercepted} qubits intercepted."
    ]
    
    if total_intercepted > 0:
        logs.append(f"Eve executed an Intercept-Resend attack on {total_intercepted} active channels.")
    else:
        logs.append("No active eavesdropping detected on optical paths.")
        
    logs.append(f"QBER calculated from public sifting: {qber * 100:.2f}%.")
    
    if is_compromised:
        logs.append(f"CRITICAL: QBER exceeds security boundary limit (11.0%).")
        logs.append("Intruder detection alarm: Session aborted. Secret key size is 0 bits.")
    else:
        logs.append(f"SUCCESS: QBER within safety thresholds. Sifted key compressed to {final_key_length} bits.")
        
    return logs

def simulate_attack(length, eve_rate, channel_noise, alice_bits=None, alice_bases=None, bob_bases=None):
    """
    Simulate Alice, Bob, and Eve (Intercept-Resend) inside a unified quantum workspace.
    
    Args:
        length (int): Qubit block size.
        eve_rate (float): Interception probability (0.0 to 1.0).
        channel_noise (float): Thermal noise rate (0.0 to 0.15).
        alice_bits (list[int], optional): Alice's bits.
        alice_bases (list[str], optional): Alice's bases.
        bob_bases (list[str], optional): Bob's bases.
        
    Returns:
        dict: Simulation results and analytics report.
    """
    # 1. Parameter Initialization
    if alice_bits is None:
        alice_bits = [random.randint(0, 1) for _ in range(length)]
    if alice_bases is None:
        alice_bases = [random.choice([BASIS_RECTILINEAR, BASIS_DIAGONAL]) for _ in range(length)]
    if bob_bases is None:
        bob_bases = [random.choice([BASIS_RECTILINEAR, BASIS_DIAGONAL]) for _ in range(length)]
        
    # 2. Interception Mask
    intercepted, eve_bases = generate_eve_parameters(length, eve_rate)
    
    # 3. Quantum Circuit Run
    bob_bits, eve_bits = run_quantum_attack_circuit(
        length, 
        alice_bits, 
        alice_bases, 
        bob_bases, 
        intercepted, 
        eve_bases
    )
    
    # 4. Apply Channel Noise (Thermal disturbance)
    for i in range(length):
        if random.random() < channel_noise:
            bob_bits[i] = 1 - bob_bits[i]
            
    # 5. public Sifting
    sifted_indices = compare_bases(alice_bases, bob_bases)
    alice_sifted = generate_secret_key(alice_bits, sifted_indices)
    bob_sifted = generate_secret_key(bob_bits, sifted_indices)
    
    # 6. Statistics & Reports
    stats = calculate_attack_statistics(alice_sifted, bob_sifted, intercepted, length, eve_rate)
    qber = stats["qber"]
    
    # Privacy Amplification compression
    if qber >= 0.11:
        final_key_length = 0
        final_key = []
    else:
        compression = max(0.1, 1.0 - (qber * 5.0))
        final_key_length = int(len(alice_sifted) * compression)
        final_key = alice_sifted[:final_key_length]
        
    report = compile_attack_report(qber, stats["total_intercepted"], length, final_key_length, channel_noise)
    alice_polarizations = get_polarization_symbols(alice_bits, alice_bases)
    
    return {
        "raw_qubit_count": length,
        "eve_rate": eve_rate,
        "channel_noise": channel_noise,
        "alice_bits": alice_bits,
        "alice_bases": alice_bases,
        "alice_polarizations": alice_polarizations,
        "bob_bases": bob_bases,
        "bob_bits": bob_bits,
        "eve_bases": eve_bases,
        "eve_bits": eve_bits,
        "intercepted": intercepted,
        "sifted_indices": sifted_indices,
        "alice_sifted_key": alice_sifted,
        "bob_sifted_key": bob_sifted,
        "final_key_length": final_key_length,
        "final_key": final_key,
        "statistics": stats,
        "attack_report": report
    }

def simulate_attack_json(length, eve_rate, channel_noise, alice_bits=None, alice_bases=None, bob_bases=None):
    """
    Runs the attack simulation and returns results formatted as a JSON string.
    """
    res = simulate_attack(length, eve_rate, channel_noise, alice_bits, alice_bases, bob_bases)
    return json.dumps(res, indent=2)
