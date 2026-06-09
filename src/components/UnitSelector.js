import React from 'react';

function UnitSelector({ label, value, onUnitChange, units = ['celsius', 'fahrenheit', 'kelvin'] }) {
  const unitLabels = {
    celsius: 'Celsius (°C)',
    fahrenheit: 'Fahrenheit (°F)',
    kelvin: 'Kelvin (K)'
  };

  return (
    <div className="unit-selector">
      <label>{label}</label>
      <select value={value} onChange={(e) => onUnitChange(e.target.value)}>
        {units.map(unit => (
          <option key={unit} value={unit}>
            {unitLabels[unit]}
          </option>
        ))}
      </select>
    </div>
  );
}

export default UnitSelector;