import random

def generate_random_bits(length):
    """Generate a list of random bits (0 or 1)."""
    return [random.randint(0, 1) for _ in range(length)]

def generate_random_bases(length):
    """Generate a list of random bases ('+' or 'x')."""
    return [random.choice(['+', 'x']) for _ in range(length)]

def bits_to_string(bits):
    """Convert a list of bits [0, 1, 0] to string '010'."""
    return "".join(map(str, bits))

def string_to_bits(bit_str):
    """Convert a binary string '010' to list of integers [0, 1, 0]."""
    return [int(char) for char in bit_str if char in ('0', '1')]
