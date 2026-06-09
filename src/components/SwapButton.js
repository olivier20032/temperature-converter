import React from 'react';

function SwapButton({ onSwap, disabled = false }) {
  return (
    <button 
      className="swap-button" 
      onClick={onSwap}
      disabled={disabled}
      aria-label="Swap units"
    >
      ⇄ Swap Units
    </button>
  );
}

export default SwapButton;