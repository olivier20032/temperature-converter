export function convertTemperature(value, from, to) {
  let result = value;

  if (from === to) return value;

  if (from === 'celsius' && to === 'fahrenheit') {
    result = (value * 9) / 5 + 32;
  } else if (from === 'fahrenheit' && to === 'celsius') {
    result = ((value - 32) * 5) / 9;
  }

  return result;
}

export function formatTemperature(value, unit) {
  const symbol =
    unit === 'celsius' ? '°C' :
    unit === 'fahrenheit' ? '°F' :
    'K';

  return `${value.toFixed(2)} ${symbol}`;
}