#!/usr/bin/env node

// CLI wrapper for calculator library
// Supported operations (delegated to src/lib/calculator.js):
// - add : addition
// - sub : subtraction
// - mul : multiplication
// - div : division
// - mod / modulo : remainder
// - pow / power : exponentiation
// - sqrt / squareRoot : square root

const { add, sub, mul, div, modulo, power, squareRoot } = require('./lib/calculator');
const [,, op, ...args] = process.argv;

function printUsage() {
  console.log('Usage: node src/calculator.js <op> <num1> <num2> [<num3> ...]');
  console.log('Operations: add, sub, mul, div, mod, pow, sqrt');
}

if (!op) {
  printUsage();
  process.exit(0);
}

const nums = args;

try {
  let result;
  switch (op) {
    case 'add':
      if (nums.length < 2) throw new Error('add requires at least two arguments');
      result = add(...nums);
      break;
    case 'sub':
      if (nums.length < 2) throw new Error('sub requires at least two arguments');
      result = sub(...nums);
      break;
    case 'mul':
      if (nums.length < 2) throw new Error('mul requires at least two arguments');
      result = mul(...nums);
      break;
    case 'div':
      if (nums.length < 2) throw new Error('div requires at least two arguments');
      result = div(...nums);
      break;
    case 'mod':
    case 'modulo':
      if (nums.length !== 2) throw new Error('modulo requires exactly two arguments');
      result = modulo(nums[0], nums[1]);
      break;
    case 'pow':
    case 'power':
      if (nums.length !== 2) throw new Error('power requires exactly two arguments');
      result = power(nums[0], nums[1]);
      break;
    case 'sqrt':
    case 'squareRoot':
      if (nums.length !== 1) throw new Error('squareRoot requires exactly one argument');
      result = squareRoot(nums[0]);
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
