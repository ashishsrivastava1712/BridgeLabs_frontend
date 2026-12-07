/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Repetition Practice Problems - for loop (FS_JS_PP01)
 * Logic  : Computes powers of 2, nth harmonic sum, primality tests, prime ranges,
 *          factorials, and prime factorizations using for loops.
 */

console.log('=== Repetition Practice Problems (for loop) ===');

// 1. Powers of 2 from 2^0 to 2^limit
const powerLimit = parseInt(process.argv[2], 10) || 6;
console.log(`1. Powers of 2 up to 2^${powerLimit}:`);
for (let exp = 0; exp <= powerLimit; exp++) {
  console.log(`   2^${exp} = ${2 ** exp}`);
}

// 2. nth Harmonic number H_n
const harmonicN = parseInt(process.argv[3], 10) || 8;
let harmonicSum = 0;
for (let term = 1; term <= harmonicN; term++) {
  harmonicSum += 1 / term;
}
console.log(`2. Harmonic Number H_${harmonicN} = ${harmonicSum.toFixed(4)}`);

// Helper: deterministic trial-division prime check up to sqrt(n)
function checkPrime(candidate) {
  if (candidate < 2) return false;
  for (let div = 2; div * div <= candidate; div++) {
    if (candidate % div === 0) return false;
  }
  return true;
}

// 3. Single prime check
const testValue = parseInt(process.argv[4], 10) || 37;
console.log(`3. Is ${testValue} prime?`, checkPrime(testValue));

// 4. Primes within [15, 60]
const primeRange = [];
for (let num = 15; num <= 60; num++) {
  if (checkPrime(num)) primeRange.push(num);
}
console.log('4. Primes between 15 and 60:', primeRange.join(', '));

// 5. Factorial calculation
const factTarget = 6;
let factProduct = 1;
for (let k = 2; k <= factTarget; k++) {
  factProduct *= k;
}
console.log(`5. Factorial ${factTarget}! = ${factProduct}`);

// 6. Prime factorization using i*i <= remaining
function factorizePrime(target) {
  const primeList = [];
  let remaining = target;
  for (let div = 2; div * div <= remaining; div++) {
    while (remaining % div === 0) {
      primeList.push(div);
      remaining = Math.floor(remaining / div);
    }
  }
  if (remaining > 1) primeList.push(remaining);
  return primeList;
}

const numberToFactor = 420;
console.log(`6. Prime factors of ${numberToFactor}:`, factorizePrime(numberToFactor).join(' * '));
