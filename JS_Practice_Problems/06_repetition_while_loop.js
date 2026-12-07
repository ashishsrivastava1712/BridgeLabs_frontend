/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Repetition Practice Problems - while loop (FS_JS_PP01)
 * Logic  : Computes capped powers of 2, finds a hidden number via binary search,
 *          races a coin toss to 11 wins, and simulates a gambler balance walk.
 */

console.log('=== Repetition Practice Problems (while loop) ===');

// 1. Powers of 2 up to 2^n or value 256
const maxExponent = parseInt(process.argv[2], 10) || 10;
let exponent = 0;
let currentPower = 1;
console.log(`1. Powers of 2 up to 2^${maxExponent} (cap 256):`);
while (exponent <= maxExponent && currentPower <= 256) {
  console.log(`   2^${exponent} = ${currentPower}`);
  exponent += 1;
  currentPower *= 2;
}

// 2. Magic Number binary search in [1, 100]
const targetMagic = parseInt(process.argv[3], 10) || Math.floor(Math.random() * 100) + 1;
let left = 1;
let right = 100;
let attempts = 0;
while (left <= right) {
  const midpoint = Math.floor((left + right) / 2);
  attempts += 1;
  if (midpoint === targetMagic) {
    console.log(`2. Located magic number ${midpoint} in ${attempts} steps`);
    break;
  } else if (targetMagic < midpoint) {
    right = midpoint - 1;
  } else {
    left = midpoint + 1;
  }
}

// 3. Coin toss race until Heads or Tails reaches 11 wins
let headsScore = 0;
let tailsScore = 0;
while (headsScore < 11 && tailsScore < 11) {
  if (Math.floor(Math.random() * 2) === 0) {
    headsScore += 1;
  } else {
    tailsScore += 1;
  }
}
const raceWinner = headsScore === 11 ? 'Heads' : 'Tails';
console.log(`3. Coin Race Winner: ${raceWinner} (Heads=${headsScore}, Tails=${tailsScore})`);

// 4. Gambler simulation: starts with Rs 100, bets Rs 1 until Rs 0 or Rs 200
let bankroll = 100;
let totalBets = 0;
let totalWins = 0;
while (bankroll > 0 && bankroll < 200) {
  totalBets += 1;
  if (Math.floor(Math.random() * 2) === 1) {
    bankroll += 1;
    totalWins += 1;
  } else {
    bankroll -= 1;
  }
}
const status = bankroll === 200 ? 'GOAL REACHED' : 'BROKE';
console.log(`4. Gambler Outcome: Rs ${bankroll} (${status}) | Bets=${totalBets}, Wins=${totalWins}`);
