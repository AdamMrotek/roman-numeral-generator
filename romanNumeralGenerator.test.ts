import { test } from "node:test";
import assert from "node:assert/strict";
import { romanNumeralGenerator } from "./romanNumeralGenerator.ts";

test("examples from the brief", () => {
  assert.equal(romanNumeralGenerator(1), "I");
  assert.equal(romanNumeralGenerator(5), "V");
  assert.equal(romanNumeralGenerator(10), "X");
  assert.equal(romanNumeralGenerator(20), "XX");
  assert.equal(romanNumeralGenerator(3999), "MMMCMXCIX");
});

test("subtractive notation", () => {
  assert.equal(romanNumeralGenerator(4), "IV");
  assert.equal(romanNumeralGenerator(9), "IX");
  assert.equal(romanNumeralGenerator(40), "XL");
  assert.equal(romanNumeralGenerator(90), "XC");
  assert.equal(romanNumeralGenerator(400), "CD");
  assert.equal(romanNumeralGenerator(900), "CM");
  assert.equal(romanNumeralGenerator(1994), "MCMXCIV");
});

test("numbers with zeros in middle places", () => {
  assert.equal(romanNumeralGenerator(101), "CI");
  assert.equal(romanNumeralGenerator(3030), "MMMXXX");
  assert.equal(romanNumeralGenerator(2009), "MMIX");
});


test("numbers outside 1–3999 throw a RangeError", () => {
  for (const n of [0, -1, 4000]) {
    assert.throws(() => romanNumeralGenerator(n), RangeError);
  }
});

test("anything that is not an integer throws a TypeError", () => {
  // JavaScript callers are not held to the type signature, so check the wrong types too.
  for (const value of [1.5, NaN, Infinity, "10", null, undefined]) {
    assert.throws(() => romanNumeralGenerator(value as number), TypeError);
  }
});
