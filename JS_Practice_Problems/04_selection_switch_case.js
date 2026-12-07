/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Selection Practice Problems - switch / case (FS_JS_PP01)
 * Logic  : Uses switch statements for digit words, weekday lookup, place value names,
 *          and bidirectional length unit conversions.
 */

console.log('=== Selection Practice Problems (switch / case) ===');

function getDigitWord(digit) {
  switch (digit) {
    case 0: return 'Zero';
    case 1: return 'One';
    case 2: return 'Two';
    case 3: return 'Three';
    case 4: return 'Four';
    case 5: return 'Five';
    case 6: return 'Six';
    case 7: return 'Seven';
    case 8: return 'Eight';
    case 9: return 'Nine';
    default: return 'Invalid single digit';
  }
}
console.log('1. Digit 8 ->', getDigitWord(8));

function getWeekdayName(dayIndex) {
  switch (dayIndex) {
    case 1: return 'Sunday';
    case 2: return 'Monday';
    case 3: return 'Tuesday';
    case 4: return 'Wednesday';
    case 5: return 'Thursday';
    case 6: return 'Friday';
    case 7: return 'Saturday';
    default: return 'Invalid weekday';
  }
}
console.log('2. Day 5 ->', getWeekdayName(5));

function getPlaceLabel(powerOfTen) {
  switch (powerOfTen) {
    case 1: return 'Unit';
    case 10: return 'Ten';
    case 100: return 'Hundred';
    case 1000: return 'Thousand';
    case 10000: return 'Ten Thousand';
    default: return 'Unsupported number';
  }
}
console.log('3. Place value 1000 ->', getPlaceLabel(1000));

// 4. Length conversion options: 1=ft->in, 2=ft->m, 3=in->ft, 4=m->ft
function convertLengthUnit(mode, measurement) {
  switch (mode) {
    case 1: return `${measurement} ft = ${(measurement * 12).toFixed(2)} in`;
    case 2: return `${measurement} ft = ${(measurement * 0.3048).toFixed(4)} m`;
    case 3: return `${measurement} in = ${(measurement / 12).toFixed(4)} ft`;
    case 4: return `${measurement} m = ${(measurement / 0.3048).toFixed(4)} ft`;
    default: return 'Invalid conversion option (use 1-4)';
  }
}

console.log('4. Length Conversions:');
console.log('   Feet to Inch  :', convertLengthUnit(1, 6));
console.log('   Feet to Meter :', convertLengthUnit(2, 12));
console.log('   Inch to Feet  :', convertLengthUnit(3, 54));
console.log('   Meter to Feet :', convertLengthUnit(4, 4));
