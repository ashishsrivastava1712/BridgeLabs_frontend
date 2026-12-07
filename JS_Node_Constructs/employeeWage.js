/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Employee Wage Computation (UC 1 - UC 5)
 * Logic  : Simulates daily attendance, part-time/full-time work hours via switch,
 *          modular hour lookup, 20-day monthly totals, and 160-hour/20-day caps.
 */

const ATTENDANCE_ABSENT = 0;
const SHIFT_PART_TIME = 1;
const SHIFT_FULL_TIME = 2;
const PART_TIME_HRS = 4;
const FULL_TIME_HRS = 8;
const HOURLY_RATE = 20;
const WORKING_DAYS_LIMIT = 20;
const MONTHLY_HOURS_CAP = 160;

// UC 1: Check whether employee is present or absent
{
  const attendanceFlag = Math.floor(Math.random() * 10) % 2;
  const statusLabel = attendanceFlag === ATTENDANCE_ABSENT ? 'ABSENT' : 'PRESENT';
  console.log(`UC1 - Employee Attendance: ${statusLabel}`);
}

// UC 2: Compute daily wage using switch statement
{
  let dailyHours = 0;
  const shiftCode = Math.floor(Math.random() * 10) % 3;
  switch (shiftCode) {
    case SHIFT_PART_TIME:
      dailyHours = PART_TIME_HRS;
      break;
    case SHIFT_FULL_TIME:
      dailyHours = FULL_TIME_HRS;
      break;
    default:
      dailyHours = 0;
  }
  console.log(`UC2 - Hours: ${dailyHours}, Daily Wage: $${dailyHours * HOURLY_RATE}`);
}

// UC 3: Extract work-hour lookup into a reusable helper function
function resolveWorkHours(shiftCode) {
  switch (shiftCode) {
    case SHIFT_PART_TIME:
      return PART_TIME_HRS;
    case SHIFT_FULL_TIME:
      return FULL_TIME_HRS;
    default:
      return 0;
  }
}

{
  const shiftCode = Math.floor(Math.random() * 10) % 3;
  const dailyHours = resolveWorkHours(shiftCode);
  console.log(`UC3 - Hours: ${dailyHours}, Daily Wage: $${dailyHours * HOURLY_RATE}`);
}

// UC 4: Compute cumulative monthly wage across 20 working days
{
  let monthHours = 0;
  for (let day = 1; day <= WORKING_DAYS_LIMIT; day++) {
    const shiftCode = Math.floor(Math.random() * 10) % 3;
    monthHours += resolveWorkHours(shiftCode);
  }
  console.log(`UC4 - 20-Day Total Hours: ${monthHours}, Monthly Wage: $${monthHours * HOURLY_RATE}`);
}

// UC 5: Accumulate wages until 160 total hours or 20 working days is reached
{
  let accumulatedHours = 0;
  let elapsedDays = 0;
  while (accumulatedHours < MONTHLY_HOURS_CAP && elapsedDays < WORKING_DAYS_LIMIT) {
    elapsedDays += 1;
    const shiftCode = Math.floor(Math.random() * 10) % 3;
    const shiftHours = resolveWorkHours(shiftCode);
    if (accumulatedHours + shiftHours <= MONTHLY_HOURS_CAP) {
      accumulatedHours += shiftHours;
    } else {
      break;
    }
  }
  console.log(
    `UC5 - Working Days: ${elapsedDays}, Total Hours: ${accumulatedHours}, Total Wage: $${accumulatedHours * HOURLY_RATE}`
  );
}
