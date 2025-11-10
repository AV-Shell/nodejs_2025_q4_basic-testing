import { throwError, throwCustomError, resolveValue, MyAwesomeError, rejectCustomError } from './index';

const testCases = [5, undefined, null, 'adsf', { a: 7 }, [], true];
const defaultErrorMessage = 'Oops!';
const errorCases = [
  { msg: 'A', expected: 'A' },
  { msg: 'some error', expected: 'some error' },
  { msg: defaultErrorMessage, expected: defaultErrorMessage },
];

describe('resolveValue with then', () => {
  test.each(testCases)('should resolve provided value ', async (value) => {
    return resolveValue(value).then((data) => {
      expect(data).toBe(value);
    });
  });
});

describe('resolveValue with resolves', () => {
  test.each(testCases)('should resolve provided value ', async (value) => {
    return expect(resolveValue(value)).resolves.toBe(value);
  });
});

describe('throwError', () => {
  test.each(errorCases)(
    'should throw error with message "$msg" and expected message "$expected"',
    ({ msg, expected }) => {
      expect(() => throwError(msg)).toThrow();
      expect(() => throwError(msg)).toThrow(expected);
    },
  );

  test('should throw error with default message if message is not provided', () => {
    expect(() => throwError()).toThrow();
    expect(() => throwError()).toThrow(defaultErrorMessage);
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    expect(() => throwCustomError()).toThrow();
    expect(() => throwCustomError()).toThrow(MyAwesomeError);
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    expect(rejectCustomError()).rejects.toThrow();
    expect(rejectCustomError()).rejects.toThrow(MyAwesomeError);
  });
});
