/*
 * Author : Ashish Srivastava
 * Date   : 08/12/2026
 * Module : ES6 Array Operations Demo (FS_JS_DOC02)
 * Logic  : Demonstrates immutable copying, stack/queue mutations, splice,
 *          concatenation, sorting, destructuring, and iteration.
 */

const baseDogs = ['Beagle', 'Labrador', 'Husky'];
const catBreeds = ['Persian', 'Siamese'];
const birdSpecies = ['Eagle', 'Sparrow', 'Kingfisher'];

// Non-destructive copying via slice and spread syntax
const middleSlice = baseDogs.slice(1, 2);
const spreadClone = [...baseDogs];
const workingDogs = baseDogs.slice(0);

// Stack operations (push / pop) and index append
const newLenPush = workingDogs.push('Golden Retriever');
const poppedBreed = workingDogs.pop();
workingDogs[workingDogs.length] = 'Poodle';

// Queue operations (unshift / shift)
const newLenUnshift = workingDogs.unshift('Doberman');
const shiftedBreed = workingDogs.shift();

// In-place splice replacement
workingDogs.splice(2, 1, 'Pug', 'Boxer');

// Merge, sort copy, and destructure
const combinedAnimals = workingDogs.concat(catBreeds, birdSpecies);
const spreadSummary = [...workingDogs, ...catBreeds, ...birdSpecies].join(', ');
const sortedDogs = [...workingDogs].sort();

function logFirstTwo([firstAnimal, secondAnimal]) {
  console.log('Destructured first two:', firstAnimal, '&', secondAnimal);
}
logFirstTwo(combinedAnimals);

let iteratedList = '';
for (const entry of combinedAnimals) {
  iteratedList += `${entry} `;
}

console.log('Original Dogs      :', baseDogs);
console.log('Middle Slice       :', middleSlice);
console.log('Spread Clone       :', spreadClone);
console.log(`Push len=${newLenPush}, Popped=${poppedBreed}, Unshift len=${newLenUnshift}, Shifted=${shiftedBreed}`);
console.log('Modified Dogs      :', workingDogs);
console.log('Sorted Dogs        :', sortedDogs);
console.log('Combined Spread    :', spreadSummary);
console.log('Joined Output      :', combinedAnimals.join(' | '));
console.log('for..of Traversal  :', iteratedList.trim());
