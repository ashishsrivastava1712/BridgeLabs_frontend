/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : JavaScript Loop Constructs
 * Logic  : Iterates over an array using standard for, ES6 for..of, while, and do..while loops.
 */

const breeds = ['Beagle', 'Labrador', 'Golden Retriever'];

// 1. Index-based for loop
let forResult = [];
for (let idx = 0; idx < breeds.length; idx++) {
  forResult.push(breeds[idx]);
}
console.log('Standard for loop :', forResult.join(', '));

// 2. ES6 for..of loop
let forOfResult = [];
for (const breed of breeds) {
  forOfResult.push(breed);
}
console.log('ES6 for..of loop  :', forOfResult.join(', '));

// 3. Entry-controlled while loop
let cursor = 0;
let whileResult = [];
while (cursor < breeds.length) {
  whileResult.push(breeds[cursor]);
  cursor += 1;
}
console.log('while loop        :', whileResult.join(', '));

// 4. Exit-controlled do..while loop
let pos = 0;
let doWhileResult = [];
do {
  doWhileResult.push(breeds[pos]);
  pos += 1;
} while (pos < breeds.length);
console.log('do..while loop    :', doWhileResult.join(', '));
