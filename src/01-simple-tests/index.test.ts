import { simpleCalculator, Action } from './index';

describe('simpleCalculator tests', () => {
  test('should add two numbers', () => {
    expect(simpleCalculator({ a: 1, b: 2, action: Action.Add })).toBe(3);
    expect(simpleCalculator({ a: 2, b: 5, action: Action.Add })).toBe(7);
    expect(simpleCalculator({ a: 17, b: 1984, action: Action.Add })).toBe(2001);
  });

  test('should subtract two numbers', () => {
    expect(simpleCalculator({ a: 1, b: 2, action: Action.Subtract })).toBe(-1);
    expect(simpleCalculator({ a: 2, b: 5, action: Action.Subtract })).toBe(-3);
    expect(simpleCalculator({ a: 17, b: 1984, action: Action.Subtract })).toBe(-1967);
  });

  test('should multiply two numbers', () => {
    expect(simpleCalculator({ a: 1, b: 2, action: Action.Multiply })).toBe(2);
    expect(simpleCalculator({ a: 2, b: 1, action: Action.Multiply })).toBe(2);
    expect(simpleCalculator({ a: -2, b: 5, action: Action.Multiply })).toBe(-10);
    expect(simpleCalculator({ a: 3, b: 10, action: Action.Multiply })).toBe(30);
  });

  test('should divide two numbers', () => {
    expect(simpleCalculator({ a: 2, b: 1, action: Action.Divide })).toBe(2);
    expect(simpleCalculator({ a: 2, b: 2, action: Action.Divide })).toBe(1);
    expect(simpleCalculator({ a: -20, b: 5, action: Action.Divide })).toBe(-4);
    expect(simpleCalculator({ a: 20, b: -5, action: Action.Divide })).toBe(-4);
  });

  test('should exponentiate two numbers', () => {
    expect(simpleCalculator({ a: 1, b: 2, action: Action.Exponentiate })).toBe(1);
    expect(simpleCalculator({ a: 2, b: 5, action: Action.Exponentiate })).toBe(32);
  });

  test('should return null for invalid action', () => {
    expect(simpleCalculator({ a: 1, b: 2, action: 'invalid' })).toBe(null);
    expect(simpleCalculator({ a: 2, b: 5, action: 'sam ti invalid' })).toBeNull();
  });

  test('should return null for invalid arguments', () => {
    expect(simpleCalculator({ a: 1, b: null, action: Action.Add })).toBe(null);
    expect(simpleCalculator({ a: undefined, b: 5, action: Action.Add })).toBeNull();
    expect(simpleCalculator({ a: '1', b: '2', action: Action.Add })).toBeNull();
  });
});
