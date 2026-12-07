/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Selection Practice Problems - if / else if / else (FS_JS_PP01)
 * Logic  : Converts digits to words, maps 1-7 to weekdays, identifies powers of 10
 *          place values, and compares four arithmetic expressions.
 */

console.log('=== Selection Practice Problems (if / else if / else) ===');

// 1. Convert single digit (0-9) to English word
function spellDigit(num) {
  if (num === 0) return 'Zero';
  else if (num === 1) return 'One';
  else if (num === 2) return 'Two';
  else if (num === 3) return 'Three';
  else if (num === 4) return 'Four';
  else if (num === 5) return 'Five';
  else if (num === 6) return 'Six';
  else if (num === 7) return 'Seven';
  else if (num === 8) return 'Eight';
  else if (num === 9) return 'Nine';
  else return 'Out of single-digit range';
}

const digitArg = process.argv[2] !== undefined ? parseInt(process.argv[2], 10) : 6;
console.log(`1. Digit ${digitArg} -> ${spellDigit(digitArg)}`);

// 2. Map day index (1-7) to weekday name
function resolveWeekday(index) {
  if (index === 1) return 'Sunday';
  else if (index === 2) return 'Monday';
  else if (index === 3) return 'Tuesday';
  else if (index === 4) return 'Wednesday';
  else if (index === 5) return 'Thursday';
  else if (index === 6) return 'Friday';
  else if (index === 7) return 'Saturday';
  else return 'Invalid weekday index (1-7)';
}

const dayArg = process.argv[3] !== undefined ? parseInt(process.argv[3], 10) : 3;
console.log(`2. Weekday ${dayArg} -> ${resolveWeekday(dayArg)}`);

// 3. Identify decimal place value label
function describePlaceValue(value) {
  if (value === 1) return 'Unit';
  else if (value === 10) return 'Ten';
  else if (value === 100) return 'Hundred';
  else if (value === 1000) return 'Thousand';
  else if (value === 10000) return 'Ten Thousand';
  else if (value === 100000) return 'Hundred Thousand';
  else return 'Unsupported magnitude';
}

const placeArg = process.argv[4] !== undefined ? parseInt(process.argv[4], 10) : 100;
console.log(`3. Place value of ${placeArg} -> ${describePlaceValue(placeArg)}`);

// 4. Evaluate four arithmetic expressions and determine min/max
const x = 12;
const y = 4;
const z = 5;
const exprResults = [
  { expr: 'x + y * z', value: x + y * z },
  { expr: '(x % y) + z', value: (x % y) + z },
  { expr: 'z + x / y', value: z + x / y },
  { expr: 'x * y + z', value: x * y + z },
];
const numericValues = exprResults.map((item) => item.value);
console.log(`4. Expressions for x=${x}, y=${y}, z=${z}:`);
exprResults.forEach((item) => console.log(`   ${item.expr} = ${item.value}`));
console.log(`   Max = ${Math.max(...numericValues)}, Min = ${Math.min(...numericValues)}`);
