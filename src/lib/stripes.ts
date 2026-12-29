/* The seven Firehose stripes, top to bottom, and the angle they fly at.
   From src/lib/firehose-film.ts in the okthink-dot-co repository. */
export const LANES = ['#20d8ff', '#3054f6', '#4133e9', '#8a18eb', '#f72baa', '#ff6768', '#ffd846'].map((color) => ({ color }));
export const SLOPE = (-11 * Math.PI) / 180;
export const clamp = (value: number, low = 0, high = 1) => Math.min(high, Math.max(low, value));
