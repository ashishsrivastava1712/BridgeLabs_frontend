/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Sequence Practice Problems (FS_JS_PP01)
 * Logic  : Demonstrates Math.random ranges, aggregate sum/average calculations,
 *          and imperial-to-metric unit conversions.
 */

console.log('=== Sequence Practice Problems ===');

// 1. Random single digit in range [0, 9]
const randomDigit = Math.floor(Math.random() * 10);
console.log('1. Random single digit:', randomDigit);

// 2. Random dice face in range [1, 6]
const rollOne = Math.floor(Math.random() * 6) + 1;
console.log('2. First dice roll (1-6):', rollOne);

// 3. Sum of two dice rolls
const rollTwo = Math.floor(Math.random() * 6) + 1;
console.log(`3. Sum of two rolls (${rollOne} + ${rollTwo}):`, rollOne + rollTwo);

// 4. Five random 2-digit numbers [10, 99] with sum and average
const samples = Array.from({ length: 5 }, () => Math.floor(Math.random() * 90) + 10);
const totalSum = samples.reduce((acc, value) => acc + value, 0);
const meanValue = totalSum / samples.length;
console.log('4. 2-digit values:', samples, '| Sum:', totalSum, '| Average:', meanValue.toFixed(2));

// 5. Unit conversions
const inchLength = 42;
console.log(`5a. ${inchLength} in = ${(inchLength / 12).toFixed(2)} ft`);

const FEET_TO_METERS = 0.3048;
const plotLengthM = 60 * FEET_TO_METERS;
const plotWidthM = 40 * FEET_TO_METERS;
const plotAreaSqM = plotLengthM * plotWidthM;
console.log(
  `5b. 60ft x 40ft plot = ${plotLengthM.toFixed(2)}m x ${plotWidthM.toFixed(2)}m (${plotAreaSqM.toFixed(2)} sq.m)`
);

const totalPlotsSqFt = 60 * 40 * 25;
const totalAcres = totalPlotsSqFt / 43560;
console.log(`5c. Area of 25 plots = ${totalAcres.toFixed(4)} acres`);
