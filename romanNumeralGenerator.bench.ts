/**
 * Compares the lookup table in romanNumeralGenerator with greedy subtraction
 */
import { romanNumeralGenerator } from "./romanNumeralGenerator.ts";

function greedyRomanNumeral(int: number): string {
  const pairs: [number, string][] = [
    [1000, "M"], [900, "CM"], [500, "D"], [400, "CD"],
    [100, "C"], [90, "XC"], [50, "L"], [40, "XL"],
    [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"],
  ];
  let result = "";
  for (const [value, symbol] of pairs) {
    while (int >= value) {
      result += symbol;
      int -= value;
    }
  }
  return result;
}

const CALLS = 1_000_000;

function measure(name: string, convert: (int: number) => string): void {
  const start = performance.now();
  for (let i = 0; i < CALLS; i++) convert((i % 3999) + 1); // cycles through 1–3999
  const ms = performance.now() - start;
  console.log(`${name}: ${CALLS.toLocaleString()} conversions in ${ms.toFixed(1)} ms`);
}

measure("Lookup table (this solution)", romanNumeralGenerator);
measure("Greedy subtraction          ", greedyRomanNumeral);
