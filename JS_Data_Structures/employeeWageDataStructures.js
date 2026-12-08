/*
 * Author : Ashish Srivastava
 * Date   : 08/12/2026
 * Module : Employee Wage with ES6 Arrays & Maps (UC 6, UC 7A-7G, UC 8)
 * Logic  : Records daily wages in an Array and Map, then applies forEach, reduce,
 *          map, filter, find, every, and some helpers for payroll analytics.
 */

const SHIFT_PART_TIME = 1;
const SHIFT_FULL_TIME = 2;
const PART_TIME_HRS = 4;
const FULL_TIME_HRS = 8;
const HOURLY_RATE = 20;
const MAX_MONTHLY_HRS = 160;
const MAX_WORKING_DAYS = 20;

function lookupWorkHours(shiftCode) {
  switch (shiftCode) {
    case SHIFT_PART_TIME:
      return PART_TIME_HRS;
    case SHIFT_FULL_TIME:
      return FULL_TIME_HRS;
    default:
      return 0;
  }
}

const computeWage = (hours) => hours * HOURLY_RATE;

// UC 6 & UC 8: Store daily wages into both Array and Map
let cumulativeHours = 0;
let dayCounter = 0;
const dailyWageList = [];
const dailyWageMap = new Map();

while (cumulativeHours < MAX_MONTHLY_HRS && dayCounter < MAX_WORKING_DAYS) {
  dayCounter += 1;
  const shiftCode = Math.floor(Math.random() * 10) % 3;
  const shiftHours = lookupWorkHours(shiftCode);
  if (cumulativeHours + shiftHours > MAX_MONTHLY_HRS) break;

  cumulativeHours += shiftHours;
  const wageForDay = computeWage(shiftHours);
  dailyWageList.push(wageForDay);
  dailyWageMap.set(dayCounter, wageForDay);
}

console.log(
  `UC6 - Days: ${dayCounter}, Total Hours: ${cumulativeHours}, Total Wage: $${computeWage(cumulativeHours)}`
);
console.log('UC6 - Daily Wages Array:', dailyWageList);

// UC 7A: Aggregate total wage using forEach and reduce
let totalViaForEach = 0;
dailyWageList.forEach((wage) => {
  totalViaForEach += wage;
});
console.log(`UC7A (forEach) - Total Wage: $${totalViaForEach}`);

const sumWages = (runningTotal, currentWage) => runningTotal + currentWage;
console.log(`UC7A (reduce)  - Total Wage: $${dailyWageList.reduce(sumWages, 0)}`);

// UC 7B: Map day number alongside daily wage
const dayWageLabels = dailyWageList.map((wage, idx) => `Day ${idx + 1} = $${wage}`);
console.log('UC7B - Day-to-Wage Mapping:', dayWageLabels);

// UC 7C: Filter days where full-time wage ($160) was earned
const hasFullTimeWage = (label) => label.includes('$160');
const fullTimeDayLabels = dayWageLabels.filter(hasFullTimeWage);
console.log('UC7C - Full-Time Wage Days:', fullTimeDayLabels);

// UC 7D: Locate first occurrence of full-time wage
console.log('UC7D - First Full-Time Day:', dayWageLabels.find(hasFullTimeWage) || 'None');

// UC 7E: Verify every entry in filtered list holds full-time wage
console.log(
  'UC7E - Every filtered entry is full-time:',
  fullTimeDayLabels.every(hasFullTimeWage)
);

// UC 7F: Check whether any day recorded part-time wage ($80)
console.log(
  'UC7F - Any part-time wage earned:',
  dayWageLabels.some((label) => label.includes('$80'))
);

// UC 7G: Count total days actually worked (wage > 0)
const workedDaysCount = dailyWageList.reduce(
  (count, wage) => (wage > 0 ? count + 1 : count),
  0
);
console.log('UC7G - Active Working Days:', workedDaysCount);

// UC 8: Compute total monthly wage directly from Map values
console.log('UC8 - Daily Wage Map:', dailyWageMap);
const mapTotalWage = Array.from(dailyWageMap.values()).reduce(sumWages, 0);
console.log(`UC8 - Map Total Wage: $${mapTotalWage}`);
