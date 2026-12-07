/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Functions Practice Problems (FS_JS_PP01)
 * Logic  : Implements bounded temperature conversion, integer palindrome comparison,
 *          and combined prime + palindrome primality checks.
 */

console.log('=== Functions Practice Problems ===');

// 1. Temperature conversion validated between freezing and boiling points of water
function convertTemperatureScale(direction, degrees) {
  switch (direction) {
    case 'C_TO_F':
      if (degrees < 0 || degrees > 100) {
        return `Invalid input: ${degrees} C must lie between 0 C and 100 C`;
      }
      return `${degrees} C = ${((degrees * 9) / 5 + 32).toFixed(2)} F`;
    case 'F_TO_C':
      if (degrees < 32 || degrees > 212) {
        return `Invalid input: ${degrees} F must lie between 32 F and 212 F`;
      }
      return `${degrees} F = ${(((degrees - 32) * 5) / 9).toFixed(2)} C`;
    default:
      return 'Unsupported mode. Use "C_TO_F" or "F_TO_C".';
  }
}

console.log('1a.', convertTemperatureScale('C_TO_F', 25));
console.log('1b.', convertTemperatureScale('F_TO_C', 98.6));

// 2. Integer reversal and palindrome check
function reverseInteger(value) {
  let num = Math.abs(Math.trunc(value));
  let reversed = 0;
  while (num > 0) {
    reversed = reversed * 10 + (num % 10);
    num = Math.floor(num / 10);
  }
  return value < 0 ? -reversed : reversed;
}

function checkPalindromePair(first, second) {
  return reverseInteger(first) === second;
}

console.log('2a. Pair (246, 642) palindromic?', checkPalindromePair(246, 642));
console.log('2b. Pair (151, 151) palindromic?', checkPalindromePair(151, 151));
console.log('2c. Pair (123, 322) palindromic?', checkPalindromePair(123, 322));

// 3. Verify whether a number and its reversed palindrome are both prime
function isPrimeNumber(candidate) {
  if (candidate < 2) return false;
  for (let div = 2; div * div <= candidate; div++) {
    if (candidate % div === 0) return false;
  }
  return true;
}

function inspectPrimePalindrome(num) {
  const originalPrime = isPrimeNumber(num);
  const mirrored = reverseInteger(num);
  const mirroredPrime = isPrimeNumber(mirrored);
  console.log(
    `3. Value ${num}: prime=${originalPrime} | reversed=${mirrored}: prime=${mirroredPrime}`
  );
}

inspectPrimePalindrome(17);
inspectPrimePalindrome(23);
inspectPrimePalindrome(131);
