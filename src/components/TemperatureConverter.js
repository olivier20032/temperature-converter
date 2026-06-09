import React, { useState, useEffect } from 'react';
import { convertTemperature, formatTemperature } from '../utils/convertTemperature';
import InputField from './InputField';
import UnitSelector from './UnitSelector';
import SwapButton from './SwapButton';

function TemperatureConverter() {
  // State management
  const [value, setValue] = useState('');
  const [sourceUnit, setSourceUnit] = useState('celsius');
  const [targetUnit, setTargetUnit] = useState('fahrenheit');
  const [convertedValue, setConvertedValue] = useState(null);
  const [animation, setAnimation] = useState(false);

  // Load saved data from localStorage (Bonus feature)
  useEffect(() => {
    const savedData = localStorage.getItem('temperatureConverter');
    if (savedData) {
      try {
        const { value, sourceUnit, targetUnit } = JSON.parse(savedData);
        setValue(value || '');
        setSourceUnit(sourceUnit || 'celsius');
        setTargetUnit(targetUnit || 'fahrenheit');
      } catch (error) {
        console.error('Failed to load saved data:', error);
      }
    }
  }, []);

  // Save to localStorage whenever data changes
  useEffect(() => {
    const dataToSave = {
      value: value,
      sourceUnit: sourceUnit,
      targetUnit: targetUnit
    };
    localStorage.setItem('temperatureConverter', JSON.stringify(dataToSave));
  }, [value, sourceUnit, targetUnit]);

  // Perform conversion when inputs change
  useEffect(() => {
    if (value !== '' && !isNaN(parseFloat(value))) {
      const result = convertTemperature(parseFloat(value), sourceUnit, targetUnit);
      setConvertedValue(result);
      // Trigger animation
      setAnimation(true);
      setTimeout(() => setAnimation(false), 300);
    } else {
      setConvertedValue(null);
    }
  }, [value, sourceUnit, targetUnit]);

  // Swap source and target units
  const handleSwapUnits = () => {
    setSourceUnit(targetUnit);
    setTargetUnit(sourceUnit);
    // Optional: Also swap the values? 
    // For better UX, we keep the original value and just swap units
  };

  // Clear all inputs
  const handleClear = () => {
    setValue('');
    setConvertedValue(null);
  };

  return (
    <div className="converter-container">
      <div className="converter-card">
        <h1>🌡️ Temperature Converter</h1>
        
        <div className="input-section">
          <InputField 
            value={value} 
            onValueChange={setValue}
            placeholder="Enter temperature..."
          />
        </div>

        <div className="units-section">
          <div className="unit-group">
            <UnitSelector
              label="From:"
              value={sourceUnit}
              onUnitChange={setSourceUnit}
            />
          </div>

          <div className="swap-section">
            <SwapButton onSwap={handleSwapUnits} />
          </div>

          <div className="unit-group">
            <UnitSelector
              label="To:"
              value={targetUnit}
              onUnitChange={setTargetUnit}
            />
          </div>
        </div>

        <div className={`result-section ${animation ? 'animate' : ''}`}>
          <div className="result-label">Converted Temperature:</div>
          <div className="result-value">
            {convertedValue !== null 
              ? formatTemperature(convertedValue, targetUnit)
              : '—'
            }
          </div>
        </div>

        {value !== '' && (
          <button className="clear-button" onClick={handleClear}>
            Clear
          </button>
        )}

        <div className="info-section">
          <small>
            💡 Tip: You can enter negative numbers and decimals
          </small>
        </div>
      </div>
    </div>
  );
}

export default TemperatureConverter;