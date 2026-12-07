/*
 * Author : Ashish Srivastava
 * Date   : 07/12/2026
 * Module : JavaScript Functions Demo
 * Logic  : Illustrates default arguments, rest parameters, function expressions,
 *          and arrow functions.
 */

// Default parameter fallback when no argument is supplied
function greetLearner(learnerName = 'Guest') {
  return `Welcome, ${learnerName}!`;
}

console.log('Default arg (omitted) :', greetLearner());
console.log('Default arg (passed)  :', greetLearner('Ashish'));

// Rest parameter aggregates all remaining numeric arguments
function aggregateValues(first, second, ...remaining) {
  const extraSum = remaining.reduce((acc, value) => acc + value, 0);
  return { first, second, remaining, total: first + second + extraSum };
}

console.log('Rest parameter sum    :', aggregateValues(5, 15, 25, 35, 45));

// Function expression and concise arrow function
const computeProduct = function (lhs, rhs) {
  return lhs * rhs;
};

const computeSquare = (num) => num * num;

console.log('Function expression (8 * 6):', computeProduct(8, 6));
console.log('Arrow function square(11)  :', computeSquare(11));
