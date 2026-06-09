// Calculator library used by CLI and tests
// Supported operations:
// - add : addition
// - sub : subtraction
// - mul : multiplication
// - div : division
// - modulo : remainder
// - power : exponentiation
// - squareRoot : square root

function toNumber(n) {
  const v = Number(n);
  if (Number.isNaN(v)) throw new TypeError(`Invalid number: ${n}`);
  return v;
}

function add(...nums) {
  return nums.map(toNumber).reduce((a, b) => a + b, 0);
}

function sub(...nums) {
  if (nums.length < 2) throw new Error('sub requires at least two arguments');
  return nums.map(toNumber).reduce((a, b) => a - b);
}

function mul(...nums) {
  return nums.map(toNumber).reduce((a, b) => a * b, 1);
}

function div(...nums) {
  if (nums.length < 2) throw new Error('div requires at least two arguments');
  const numbers = nums.map(toNumber);
  // check for division by zero after the first
  if (numbers.slice(1).some(n => n === 0)) {
    throw new Error('division by zero');
  }
  return numbers.reduce((a, b) => a / b);
}

function modulo(a, b) {
  const x = toNumber(a);
  const y = toNumber(b);
  if (y === 0) throw new Error('division by zero');
  return x % y;
}

function power(base, exponent) {
  return Math.pow(toNumber(base), toNumber(exponent));
}

function squareRoot(n) {
  const v = toNumber(n);
  if (v < 0) throw new Error('square root of negative number');
  return Math.sqrt(v);
}

module.exports = { add, sub, mul, div, modulo, power, squareRoot };