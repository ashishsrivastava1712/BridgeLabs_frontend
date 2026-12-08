/*
 * Author : Ashish Srivastava
 * Date   : 08/12/2026
 * Module : ES6 Map Collection Demo (FS_JS_DOC02)
 * Logic  : Demonstrates arbitrary key types in Map, iteration helpers,
 *          merging maps with spread precedence, delete, and clear.
 */

const textKey = 'configKey';
const objectKey = { id: 1 };
const fnKey = function sampleKey() {};

const registryMap = new Map();
registryMap.set(textKey, 'Mapped via string key');
registryMap.set(objectKey, 'Mapped via object reference');
registryMap.set(fnKey, 'Mapped via function reference');

console.log('Map size        :', registryMap.size);
console.log('get(textKey)    :', registryMap.get(textKey));
console.log('has(objectKey)  :', registryMap.has(objectKey));

console.log('\nEntries via for..of:');
for (const [k, v] of registryMap) {
  console.log(`  [${typeof k}] => ${v}`);
}

console.log('\nEntries via map.entries():');
for (const [k, v] of registryMap.entries()) {
  console.log(`  [${typeof k}] => ${v}`);
}

console.log('\nKey types :', [...registryMap.keys()].map((k) => typeof k));
console.log('Values    :', [...registryMap.values()]);

// Merge multiple maps using spread; later entries override duplicate keys
const englishNums = new Map([
  [1, 'one'],
  [2, 'two'],
  [3, 'three'],
]);
const spanishNums = new Map([
  [1, 'uno'],
  [2, 'dos'],
]);
const mergedNums = new Map([...englishNums, ...spanishNums, [1, 'ek']]);

console.log('\nMerged Map:');
for (const [numKey, label] of mergedNums) {
  console.log(`  ${numKey} => ${label}`);
}

mergedNums.delete(2);
console.log('Contains key 2 after delete:', mergedNums.has(2));
mergedNums.clear();
console.log('Size after clear           :', mergedNums.size);
