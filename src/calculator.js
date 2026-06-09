#!/usr/bin/env node

// CLI wrapper for calculator library
// Supported operations (delegated to src/lib/calculator.js):
// - add : addition
// - sub : subtraction
// - mul : multiplication
// - div : division

const { add, sub, mul, div } = require('./lib/calculator');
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

const nums = args;

try {
  let result;
  switch (op) {
    case 'add':
      result = add(...nums);
      break;
    case 'sub':
      result = sub(...nums);
      break;
    case 'mul':
      result = mul(...nums);
      break;
    case 'div':
      result = div(...nums);
      break;
    default:
      console.error(`Error: unknown operation '${op}'`);
      printUsage();
      process.exit(1);
  }
  console.log(result);
} catch (err) {
  if (/division by zero/.test(err.message)) {
    console.error('Error: division by zero');
    process.exit(2);
  }
  console.error('Error:', err.message);
  process.exit(1);
}