/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : Addition and Date Formatting Demo
 * Logic  : Contrasts numeric addition with string concatenation and prints
 *          the current local date and time.
 */

const firstNum = 15;
const secondNum = 25;
const numericSum = firstNum + secondNum;
console.log(`Numeric sum (${firstNum} + ${secondNum}): ${numericSum}`);

const textPartA = '15';
const textPartB = '25';
const combinedText = textPartA + textPartB;
console.log(`String concatenation ("${textPartA}" + "${textPartB}"): ${combinedText}`);

// Format current calendar date and wall-clock time
const now = new Date();
const formattedDate = `${now.getDate()}/${now.getMonth() + 1}/${now.getFullYear()}`;
const formattedTime = `${now.getHours()}:${now.getMinutes()}:${now.getSeconds()}`;
console.log(`Current Date: ${formattedDate}`);
console.log(`Current Time: ${formattedTime}`);
