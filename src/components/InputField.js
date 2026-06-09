import React from 'react';

function InputField({ value, onValueChange, placeholder = 'Enter temperature' }) {
  const handleChange = (e) => {
    const newValue = e.target.value;
    // Only allow numbers, decimal point, and empty string
    if (newValue === '' || /^-?\d*\.?\d*$/.test(newValue)) {
      onValueChange(newValue);
    }
  };

  return (
    <div className="input-field">
      <input
        type="text"
        value={value}
        onChange={handleChange}
        placeholder={placeholder}
        aria-label="Temperature input"
      />
    </div>
  );
}

export default InputField;