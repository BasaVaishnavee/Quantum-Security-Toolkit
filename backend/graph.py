import io
import base64
import numpy as np
import matplotlib
# Crucial: Use non-interactive Agg backend to prevent crashes on headless servers
matplotlib.use('Agg')
import matplotlib.pyplot as plt

def generate_qber_plot(noise_rate=0.01):
    """
    Generate QBER vs. Eve Interception Rate plot and return it as a base64 PNG string.
    """
    eve_rates = np.linspace(0.0, 1.0, 50)
    # Expected QBER = EveRate * 0.25 + Noise
    qber = (eve_rates * 0.25 + noise_rate) * 100
    
    plt.style.use('dark_background')
    fig, ax = plt.subplots(figsize=(6, 3.8))
    
    # Customize plot styling for Dark Cyber theme
    fig.patch.set_facecolor('#050816')
    ax.set_facecolor('#0d1527')
    
    # Plot curve
    ax.plot(eve_rates * 100, qber, color='#8B5CF6', linewidth=2.5, label='Theoretical QBER')
    ax.fill_between(eve_rates * 100, qber, color='#8B5CF6', alpha=0.15)
    
    # Safety boundary line at 11%
    ax.axhline(y=11, color='#ef4444', linestyle='--', linewidth=1.5, label='Security Bound (11%)')
    
    # Styling
    ax.set_title('Quantum Bit Error Rate (QBER)', fontsize=12, fontweight='bold', pad=12, color='#ffffff')
    ax.set_xlabel("Eve Interception Rate (%)", fontsize=10, color='#94a3b8')
    ax.set_ylabel("QBER (%)", fontsize=10, color='#94a3b8')
    ax.tick_params(colors='#64748b', labelsize=8)
    
    for spine in ax.spines.values():
        spine.set_color('#1e293b')
        
    ax.grid(True, color='#16223f', linestyle=':', alpha=0.5)
    ax.legend(facecolor='#050816', edgecolor='#1e293b', fontsize=8, loc='upper left')
    
    # Save to buffer
    buf = io.BytesIO()
    plt.savefig(buf, format='png', dpi=100, bbox_inches='tight', facecolor=fig.get_facecolor())
    buf.seek(0)
    image_base64 = base64.b64encode(buf.read()).decode('utf-8')
    plt.close(fig)
    
    return f"data:image/png;base64,{image_base64}"

def generate_key_rate_plot(noise_rate=0.01):
    """
    Generate Secret Key Yield Rate vs. Eve Interception Rate plot and return it as a base64 PNG string.
    """
    eve_rates = np.linspace(0.0, 1.0, 50)
    qber = eve_rates * 0.25 + noise_rate
    
    # Key yield is sifting base (50%) times compression factor (1 - 2*H(qber))
    # For simulation, we drop it to zero once QBER exceeds 11%
    key_yield = []
    for q in qber:
        if q >= 0.11:
            key_yield.append(0.0)
        else:
            # Drop from 38% yield at q=0 to 0% at q=0.11
            yield_rate = max(0, 38.0 * (1.0 - (q / 0.11)))
            key_yield.append(yield_rate)
            
    plt.style.use('dark_background')
    fig, ax = plt.subplots(figsize=(6, 3.8))
    
    fig.patch.set_facecolor('#050816')
    ax.set_facecolor('#0d1527')
    
    # Plot curve
    ax.plot(eve_rates * 100, key_yield, color='#22D3EE', linewidth=2.5, label='Secret Key Yield')
    ax.fill_between(eve_rates * 100, key_yield, color='#22D3EE', alpha=0.15)
    
    # Security limit marker
    ax.axvline(x=40, color='#ef4444', linestyle='--', linewidth=1.5, label='Collapse Threshold (Eve Rate ~40%)')
    
    # Styling
    ax.set_title('Secret Key Yield Rate', fontsize=12, fontweight='bold', pad=12, color='#ffffff')
    ax.set_xlabel("Eve Interception Rate (%)", fontsize=10, color='#94a3b8')
    ax.set_ylabel("Key Yield Rate (%)", fontsize=10, color='#94a3b8')
    ax.tick_params(colors='#64748b', labelsize=8)
    
    for spine in ax.spines.values():
        spine.set_color('#1e293b')
        
    ax.grid(True, color='#16223f', linestyle=':', alpha=0.5)
    ax.legend(facecolor='#050816', edgecolor='#1e293b', fontsize=8, loc='upper right')
    
    # Save to buffer
    buf = io.BytesIO()
    plt.savefig(buf, format='png', dpi=100, bbox_inches='tight', facecolor=fig.get_facecolor())
    buf.seek(0)
    image_base64 = base64.b64encode(buf.read()).decode('utf-8')
    plt.close(fig)
    
    return f"data:image/png;base64,{image_base64}"
