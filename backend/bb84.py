import json
import random
from qiskit import QuantumCircuit
from qiskit_aer import AerSimulator

# Core Symbols for QKD
BASIS_RECTILINEAR = '+'
BASIS_DIAGONAL = 'x'

SYMBOL_HORIZONTAL = '→'  # Rectilinear 0
SYMBOL_VERTICAL = '↑'    # Rectilinear 1
SYMBOL_DIAGONAL_45 = '↗'  # Diagonal 0
SYMBOL_DIAGONAL_135 = '↖' # Diagonal 1

def simulate_bb84_qubit(bit, alice_basis, bob_basis):
    """
    Simulate a single BB84 qubit transmission using a Qiskit quantum circuit.
    
    Args:
        bit (int): Bit value to encode (0 or 1).
        alice_basis (str): Alice's basis ('+' or 'x').
        bob_basis (str): Bob's basis ('+' or 'x').
        
    Returns:
        int: Bob's measured bit value.
    """
    qc = QuantumCircuit(1, 1)
    
    # Alice encodes:
    if alice_basis == BASIS_RECTILINEAR:
        if bit == 1:
            qc.x(0)
    elif alice_basis == BASIS_DIAGONAL:
        if bit == 0:
            qc.h(0)
        else:
            qc.x(0)
            qc.h(0)
            
    # Bob measures:
    if bob_basis == BASIS_RECTILINEAR:
        qc.measure(0, 0)
    elif bob_basis == BASIS_DIAGONAL:
        qc.h(0)
        qc.measure(0, 0)
        
    simulator = AerSimulator()
    result = simulator.run(qc, shots=1).result()
    counts = result.get_counts()
    measured_bit = int(list(counts.keys())[0])
    return measured_bit

def generate_random_bits(length):
    """
    Generate a list of random binary bits (0 or 1).
    
    Args:
        length (int): Number of random bits to generate.
        
    Returns:
        list[int]: Generated random bit list.
    """
    return [random.randint(0, 1) for _ in range(length)]

def generate_random_bases(length):
    """
    Generate a list of random bases ('+' for Rectilinear, 'x' for Diagonal).
    
    Args:
        length (int): Number of bases to generate.
        
    Returns:
        list[str]: Generated random bases choice list.
    """
    return [random.choice([BASIS_RECTILINEAR, BASIS_DIAGONAL]) for _ in range(length)]

def encode_qubits(qc, bits, bases):
    """
    Apply quantum gates to encode classical bits in selected bases.
    Modifies the QuantumCircuit in-place.
    
    Args:
        qc (QuantumCircuit): The quantum circuit to apply gates to.
        bits (list[int]): Classical bits to encode.
        bases (list[str]): Bases choices used for polarization.
    """
    for i, (bit, basis) in enumerate(zip(bits, bases)):
        # Z-basis encoding (Rectilinear +)
        if basis == BASIS_RECTILINEAR:
            if bit == 1:
                qc.x(i)  # |0> -> |1>
            # bit 0 stays |0>
            
        # X-basis encoding (Diagonal x)
        elif basis == BASIS_DIAGONAL:
            if bit == 0:
                qc.h(i)  # |0> -> |+>
            else:
                qc.x(i)
                qc.h(i)  # |0> -> |1> -> |->

def measure_qubits(qc, bases):
    """
    Apply rotation gates and measure qubits in Bob's chosen bases.
    Modifies the QuantumCircuit in-place.
    
    Args:
        qc (QuantumCircuit): The quantum circuit to apply measurements to.
        bases (list[str]): Bob's bases choices for measurement.
    """
    for i, basis in enumerate(bases):
        # Diagonal measurements require rotating back with an H gate before Z-measurement
        if basis == BASIS_DIAGONAL:
            qc.h(i)
        qc.measure(i, i)

def compare_bases(alice_bases, bob_bases):
    """
    Compare Alice's and Bob's bases to extract indices of matching bases.
    
    Args:
        alice_bases (list[str]): Alice's bases choice array.
        bob_bases (list[str]): Bob's bases choice array.
        
    Returns:
        list[int]: Indices where bases match.
    """
    return [i for i, (a, b) in enumerate(zip(alice_bases, bob_bases)) if a == b]

def generate_secret_key(bits, sifted_indices):
    """
    Extract key bits at matched bases indices.
    
    Args:
        bits (list[int]): Bits array (Alice's or Bob's).
        sifted_indices (list[int]): Matched bases indices.
        
    Returns:
        list[int]: Secret key subset.
    """
    return [bits[i] for i in sifted_indices]

def get_polarization_symbols(bits, bases):
    """
    Convert bit/basis configurations to visual polarization symbols.
    """
    symbols = []
    for bit, basis in zip(bits, bases):
        if basis == BASIS_RECTILINEAR:
            symbols.append(SYMBOL_HORIZONTAL if bit == 0 else SYMBOL_VERTICAL)
        else:
            symbols.append(SYMBOL_DIAGONAL_45 if bit == 0 else SYMBOL_DIAGONAL_135)
    return symbols

def simulate_bb84(length, alice_bits=None, alice_bases=None, bob_bases=None):
    """
    Runs the complete BB84 QKD simulation flow in a single optimized Qiskit circuit execution.
    
    Args:
        length (int): Number of qubits to simulate.
        alice_bits (list[int], optional): Custom private bits. Generated randomly if None.
        alice_bases (list[str], optional): Custom private bases. Generated randomly if None.
        bob_bases (list[str], optional): Custom measurement bases. Generated randomly if None.
        
    Returns:
        dict: Complete dictionary containing all variables of the execution.
    """
    # 1. Parameter Initialization
    if alice_bits is None:
        alice_bits = generate_random_bits(length)
    if alice_bases is None:
        alice_bases = generate_random_bases(length)
    if bob_bases is None:
        bob_bases = generate_random_bases(length)
        
    # 2. Build Multi-Qubit Circuit (Optimized to run in a single simulator shot)
    qc = QuantumCircuit(length, length)
    
    # Encode Alice's states
    encode_qubits(qc, alice_bits, alice_bases)
    
    # Measure in Bob's bases
    measure_qubits(qc, bob_bases)
    
    # 3. Execute Quantum Simulation
    simulator = AerSimulator()
    result = simulator.run(qc, shots=1).result()
    counts = result.get_counts()
    
    # Qiskit registers bits in reverse order (MSB to LSB).
    # E.g., outcome '1010' has qubit 0 at index 3. Reverse string to match indexing.
    outcome_str = list(counts.keys())[0]
    bob_bits = [int(char) for char in reversed(outcome_str)]
    
    # 4. Compare bases and sift secret keys
    sifted_indices = compare_bases(alice_bases, bob_bases)
    alice_key = generate_secret_key(alice_bits, sifted_indices)
    bob_key = generate_secret_key(bob_bits, sifted_indices)
    
    # Visual polarizations
    alice_polarizations = get_polarization_symbols(alice_bits, alice_bases)
    
    # 5. Compile simulation metadata output
    return {
        "raw_qubit_count": length,
        "alice_bits": alice_bits,
        "alice_bases": alice_bases,
        "alice_polarizations": alice_polarizations,
        "bob_bases": bob_bases,
        "bob_bits": bob_bits,
        "sifted_indices": sifted_indices,
        "alice_sifted_key": alice_key,
        "bob_sifted_key": bob_key
    }

def simulate_bb84_json(length, alice_bits=None, alice_bases=None, bob_bases=None):
    """
    Wraps the simulation flow and returns raw results compiled as a JSON string.
    """
    sim_data = simulate_bb84(length, alice_bits, alice_bases, bob_bases)
    return json.dumps(sim_data, indent=2)
