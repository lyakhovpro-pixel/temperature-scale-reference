import assert from 'node:assert/strict';
import { convertTemperature } from './temperature.js';

const checks = [
  [0, 'C', 'K', 273.15],
  [100, 'C', 'F', 212],
  [32, 'F', 'C', 0],
  [68, 'F', 'C', 20],
  [273.15, 'K', 'R', 491.67],
  [0, 'R', 'K', 0],
  [-40, 'C', 'F', -40],
  [-273.15, 'C', 'K', 0]
];

for (const [value, from, to, expected] of checks) {
  const actual = convertTemperature(value, from, to);
  assert.ok(Math.abs(actual - expected) < 1e-10, `${value} ${from} -> ${to}: ${actual}`);
}

for (const scale of ['C', 'F', 'K', 'R']) {
  for (const value of [-100, -40, 0, 20, 100, 500]) {
    const kelvin = convertTemperature(value, scale, 'K');
    const roundTrip = convertTemperature(kelvin, 'K', scale);
    assert.ok(Math.abs(roundTrip - value) < 1e-10, `${scale} round trip failed for ${value}`);
  }
}

console.log(`${checks.length + 24} temperature checks passed`);
