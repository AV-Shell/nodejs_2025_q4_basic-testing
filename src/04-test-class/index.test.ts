import { getBankAccount, InsufficientFundsError, SynchronizationFailedError, TransferFailedError } from '.';
import lodash from 'lodash';

const initialBalances = [1, 2, 1000, 15434525];

describe('BankAccount', () => {
  test.each(initialBalances)('should create account with initial balance', (initialBalance) => {
    const account = getBankAccount(initialBalance);
    expect(account.getBalance()).toBe(initialBalance);
  });

  test.each(initialBalances)(
    'should throw InsufficientFundsError error when withdrawing more than balance',
    (initialBalance) => {
      const account = getBankAccount(initialBalance);
      expect(() => account.withdraw(initialBalance + 1)).toThrow(InsufficientFundsError);
    },
  );

  test.each(initialBalances)('should throw error when transferring more than balance', (initialBalance) => {
    const account = getBankAccount(initialBalance);
    const anotherAccount = getBankAccount(initialBalance);
    expect(() => account.transfer(initialBalance + 1, anotherAccount)).toThrow(InsufficientFundsError);
  });

  test.each(initialBalances)('should throw error when transferring to the same account', (initialBalance) => {
    const account = getBankAccount(initialBalance);

    expect(() => account.transfer(initialBalance + 1, account)).toThrow(TransferFailedError);
  });

  test.each(initialBalances)('should deposit money', (initialBalance) => {
    const account = getBankAccount(initialBalance);
    expect(account.deposit(initialBalance).getBalance()).toBe(initialBalance * 2);
  });

  test.each(initialBalances)('should withdraw money', (initialBalance) => {
    const account = getBankAccount(initialBalance);
    const withdrawCount = initialBalance - 10 > 0 ? initialBalance - 10 : initialBalance;
    expect(account.withdraw(withdrawCount).getBalance()).toBe(initialBalance - withdrawCount);
  });

  test.each(initialBalances)('should transfer money', (initialBalance) => {
    const account = getBankAccount(initialBalance);
    const anotherAccount = getBankAccount(initialBalance);

    const withdrawCount = initialBalance - 10 > 0 ? initialBalance - 10 : initialBalance;
    expect(account.transfer(withdrawCount, anotherAccount).getBalance()).toBe(initialBalance - withdrawCount);
    expect(anotherAccount.getBalance()).toBe(initialBalance + withdrawCount);
  });

  test('fetchBalance should return number in case if request did not failed', async () => {
    const randomBalance = 27;
    const mockRandom = jest.spyOn(lodash, 'random').mockImplementation((_, b) => {
      if (typeof b === 'number' && b > 1) {
        return randomBalance;
      }

      return 1;
    });

    const account = getBankAccount(42);
    const fetchedBalance = await account.fetchBalance();

    expect(mockRandom).toHaveBeenCalledTimes(2);
    expect(fetchedBalance).toBe(randomBalance);
    expect(typeof fetchedBalance).toBe('number');
    mockRandom.mockClear();
  });

  test('should set new balance if fetchBalance returned number', async () => {
    const randomBalance = 27;
    const mockRandom = jest.spyOn(lodash, 'random').mockImplementation((_, b) => {
      if (typeof b === 'number' && b > 1) {
        return randomBalance;
      }

      return 1;
    });

    const account = getBankAccount(42);
    await account.synchronizeBalance();

    expect(mockRandom).toHaveBeenCalledTimes(2);
    expect(account.getBalance()).toBe(randomBalance);

    mockRandom.mockClear();
  });

  test('should throw SynchronizationFailedError if fetchBalance returned null', async () => {
    const randomBalance = 27;
    const mockRandom = jest.spyOn(lodash, 'random').mockImplementation((_, b) => {
      if (typeof b === 'number' && b > 1) {
        return randomBalance;
      }

      return 0;
    });

    const account = getBankAccount(42);
    expect(account.synchronizeBalance()).rejects.toThrow(SynchronizationFailedError);

    mockRandom.mockClear();
  });
});
