const { add, sub, mul, div, modulo, power, squareRoot } = require('../lib/calculator');

describe('Calculator library', () => {
  test('addition: 2 + 3 = 5', () => {
    expect(add(2, 3)).toBe(5);
  });

  test('subtraction: 10 - 4 = 6', () => {
    expect(sub(10, 4)).toBe(6);
  });

  test('multiplication: 45 * 2 = 90', () => {
    expect(mul(45, 2)).toBe(90);
  });

  test('division: 20 / 5 = 4', () => {
    expect(div(20, 5)).toBe(4);
  });

  test('addition accepts multiple args', () => {
    expect(add(1, 2, 3, 4)).toBe(10);
  });

  test('subtraction left-to-right with multiple args', () => {
    expect(sub(10, 2, 3)).toBe(5); // 10 - 2 - 3 = 5
  });

  test('multiplication with floats', () => {
    expect(mul(2.5, 4)).toBeCloseTo(10);
  });

  test('division with floats', () => {
    expect(div(5, 2)).toBeCloseTo(2.5);
  });

  test('division by zero throws', () => {
    expect(() => div(10, 0)).toThrow('division by zero');
  });

  test('invalid number input throws', () => {
    expect(() => add('a', 1)).toThrow(/Invalid number/);
  });

  test('sub requires at least two args', () => {
    expect(() => sub(1)).toThrow(/requires at least two arguments/);
  });

  test('div requires at least two args', () => {
    expect(() => div(1)).toThrow(/requires at least two arguments/);
  });

  // New tests for extended operations (see images/calc-extended-operations.png)
  test('modulo: 10 % 3 = 1', () => {
    expect(modulo(10, 3)).toBe(1);
  });

  test('modulo by zero throws', () => {
    expect(() => modulo(5, 0)).toThrow('division by zero');
  });

  test('power: 2 ^ 8 = 256', () => {
    expect(power(2, 8)).toBe(256);
  });

  test('power with negative exponent: 2 ^ -1 = 0.5', () => {
    expect(power(2, -1)).toBeCloseTo(0.5);
  });

  test('squareRoot: sqrt(16) = 4', () => {
    expect(squareRoot(16)).toBe(4);
  });

  test('squareRoot of negative number throws', () => {
    expect(() => squareRoot(-9)).toThrow('square root of negative number');
  });

  test('invalid input to modulo throws', () => {
    expect(() => modulo('x', 2)).toThrow(/Invalid number/);
  });
});