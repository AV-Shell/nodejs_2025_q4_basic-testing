import { mockOne, mockTwo, mockThree, unmockedFunction } from './index';

jest.mock('./index', () => ({
  ...jest.requireActual('./index'),
  mockOne: jest.fn(() => undefined),
  mockTwo: jest.fn(() => undefined),
  mockThree: jest.fn(() => undefined),
}));

describe('partial mocking', () => {
  afterAll(() => {
    jest.unmock('./index');
  });

  test('mockOne, mockTwo, mockThree should not log into console', () => {
    const mockLog = jest.spyOn(console, 'log');

    mockOne();
    mockTwo();
    mockThree();

    expect(mockLog).toHaveBeenCalledTimes(0);
    mockLog.mockClear();
  });

  test('unmockedFunction should log into console', () => {
    const mockLog = jest.spyOn(console, 'log');

    unmockedFunction();
    unmockedFunction();
    unmockedFunction();
    unmockedFunction();

    expect(mockLog).toHaveBeenNthCalledWith(4, 'I am not mocked');
    mockLog.mockClear();
  });
});
