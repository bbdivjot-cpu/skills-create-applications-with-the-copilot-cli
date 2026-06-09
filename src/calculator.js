#!/usr/bin/env node

// Node.js CLI Calculator
// Supported operations:
// - add : addition
// - sub : subtraction
// - mul : multiplication
// - div : division

// Usage examples:
// node src/calculator.js add 1 2    => 3
// node src/calculator.js sub 5 3    => 2
// node src/calculator.js mul 4 2.5  => 10
// node src/calculator.js div 10 2   => 5

const [,, op, ...args] = process.argv;

function printUsage() {
  console.log('Usage: node src/calculator.js <op> <num1> <num2> [<num3> ...]');
  console.log('Operations: add, sub, mul, div');
}

if (!op) {
  printUsage();
  process.exit(0);
}

if (args.length < 2) {
  console.error('Error: At least two numeric arguments are required.');
  printUsage();
  process.exit(1);
}

const nums = args.map(n => {
  const v = Number(n);
  if (Number.isNaN(v)) {
    console.error(`Error: invalid number '${n}'`);
    process.exit(1);
  }
  return v;
});

let result;
switch (op) {
  case 'add':
    result = nums.reduce((a, b) => a + b, 0);
    break;
  case 'sub':
    // left-to-right subtraction: a - b - c - ...
    result = nums.reduce((a, b) => a - b);
    break;
  case 'mul':
    result = nums.reduce((a, b) => a * b, 1);
    break;
  case 'div':
    // left-to-right division: a / b / c / ...
    if (nums.slice(1).some(n => n === 0)) {
      console.error('Error: division by zero');
      process.exit(2);
    }
    result = nums.reduce((a, b) => a / b);
    break;
  default:
    console.error(`Error: unknown operation '${op}'`);
    printUsage();
    process.exit(1);
}

// Print numeric result
console.log(result);