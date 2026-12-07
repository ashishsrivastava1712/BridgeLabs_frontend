/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Selection Practice Problems - if / else (FS_JS_PP01)
 * Logic  : Computes min/max of random 3-digit values, validates a spring date window,
 *          checks Gregorian leap years, and simulates a coin toss.
 */

console.log('=== Selection Practice Problems (if / else) ===');

// 1. Find minimum and maximum among five random 3-digit numbers
const values = Array.from({ length: 5 }, () => Math.floor(Math.random() * 900) + 100);
let smallest = values[0];
let largest = values[0];
for (const val of values) {
  if (val < smallest) smallest = val;
  if (val > largest) largest = val;
}
console.log('1. 3-digit samples:', values, '| Min:', smallest, '| Max:', largest);

// 2. Check if given (day, month) falls between March 20 and June 20
const dayInput = parseInt(process.argv[2], 10) || 18;
const monthInput = parseInt(process.argv[3], 10) || 5;
let inSpringWindow = false;
if (monthInput === 3 && dayInput >= 20 && dayInput <= 31) {
  inSpringWindow = true;
} else if (monthInput === 4 && dayInput >= 1 && dayInput <= 30) {
  inSpringWindow = true;
} else if (monthInput === 5 && dayInput >= 1 && dayInput <= 31) {
  inSpringWindow = true;
} else if (monthInput === 6 && dayInput >= 1 && dayInput <= 20) {
  inSpringWindow = true;
}
console.log(`2. Date (${dayInput}/${monthInput}) within Mar 20 - Jun 20:`, inSpringWindow);

// 3. Leap year check for a 4-digit year
const yearInput = parseInt(process.argv[4], 10) || 2028;
if (yearInput >= 1000 && yearInput <= 9999) {
  const isLeap = (yearInput % 4 === 0 && yearInput % 100 !== 0) || yearInput % 400 === 0;
  console.log(`3. Year ${yearInput}: ${isLeap ? 'Leap Year' : 'Not a Leap Year'}`);
} else {
  console.log(`3. Year ${yearInput} is not a valid 4-digit year`);
}

// 4. Coin flip simulation
const tossOutcome = Math.floor(Math.random() * 2) === 0 ? 'Heads' : 'Tails';
console.log('4. Coin Toss Outcome:', tossOutcome);
