export const MIN_ROMAN_VALUE = 1;
export const MAX_ROMAN_VALUE = 3999;

/**
  Observation:
  Each number is % 10 and x, y, z combination
  for 1-9 is I,V, X, for tens is X, L, C and for Hundreds is C,D,M

  Table lookup is quicker than generating algorithmically, 
  and is easier to read and maintain.
 */

const Place = {
  Units: 1,
  Tens: 10,
  Hundreds: 100,
  Thousands: 1000,
} as const;

/** One of the values above: 1 | 10 | 100 | 1000. */
type Place = (typeof Place)[keyof typeof Place];

/** The Roman numeral for each digit at each place: ROMAN_TABLE[place][digit]. */
const ROMAN_TABLE: Record<Place, readonly string[]> = {
  [Place.Units]: ["", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX"],
  [Place.Tens]: ["", "X", "XX", "XXX", "XL", "L", "LX", "LXX", "LXXX", "XC"],
  [Place.Hundreds]: ["", "C", "CC", "CCC", "CD", "D", "DC", "DCC", "DCCC", "CM"],
  [Place.Thousands]: ["", "M", "MM", "MMM"],
};

/** The digit of `int` at the given place, e.g. digitAt(1994, Place.Hundreds) is 9. */
function digitAt(int: number, place: Place): number {
  return Math.floor(int / place) % 10;
}

/**
 * Converts an integer between 1 and 3999 (inclusive) into a Roman numeral.
 *
 * @example
 * romanNumeralGenerator(1);    // "I"
 * romanNumeralGenerator(3999); // "MMMCMXCIX"
 *
 * @throws {TypeError} if the input is not an integer.
 * @throws {RangeError} if the input is outside 1–3999.
 */
export function romanNumeralGenerator(int: number): string {
  if (typeof int !== "number" || !Number.isInteger(int)) {
    throw new TypeError("Expected an integer");
  }
  if (int < MIN_ROMAN_VALUE || int > MAX_ROMAN_VALUE) {
    throw new RangeError(
      `Expected an integer between ${MIN_ROMAN_VALUE} and ${MAX_ROMAN_VALUE}, received ${int}`,
    );
  }

  return (
    ROMAN_TABLE[Place.Thousands][digitAt(int, Place.Thousands)] +
    ROMAN_TABLE[Place.Hundreds][digitAt(int, Place.Hundreds)] +
    ROMAN_TABLE[Place.Tens][digitAt(int, Place.Tens)] +
    ROMAN_TABLE[Place.Units][digitAt(int, Place.Units)]
  );
}
