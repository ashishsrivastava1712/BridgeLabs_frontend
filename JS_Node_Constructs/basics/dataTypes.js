/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : JavaScript Data Types Demo
 * Logic  : Inspects primitive types, null quirk, built-in object, and function
 *          values using the typeof operator.
 */

const sampleEntries = [
  ['undefined', undefined],
  ['number', 42],
  ['bigint', 100n],
  ['boolean', true],
  ['string', 'BridgeLabz'],
  ['symbol', Symbol('empKey')],
  ['object (Math)', Math],
  ['null (historical object quirk)', null],
  ['function', function greet() { return 'Hello'; }],
];

// Print label, readable representation, and runtime typeof result
sampleEntries.forEach(([label, sampleValue], index) => {
  const display = typeof sampleValue === 'symbol' ? sampleValue.toString() : sampleValue;
  console.log(`${index + 1}. ${label}:`, display, '=>', typeof sampleValue);
});
