import fs from 'fs';
import path from 'path';
import fsPromises from 'fs/promises';
import { readFileAsynchronously, doStuffByTimeout, doStuffByInterval } from '.';

describe('doStuffByTimeout', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set timeout with provided callback and timeout', () => {
    const callback = () => {};
    const timeout = 42;

    const spyTimeout = jest.spyOn(global, 'setTimeout');
    doStuffByTimeout(callback, timeout);
    expect(spyTimeout).toHaveBeenNthCalledWith(1, callback, timeout);
    spyTimeout.mockClear();
  });

  test('should call callback only after timeout', () => {
    const callback = jest.fn();
    const timeout = 42;

    doStuffByTimeout(callback, timeout);
    jest.advanceTimersByTime(timeout - 1);
    expect(callback).toHaveBeenCalledTimes(0);
    jest.advanceTimersByTime(2);
    expect(callback).toHaveBeenCalledTimes(1);
  });
});

describe('doStuffByInterval', () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  test('should set interval with provided callback and timeout', () => {
    const callback = () => {};
    const timeout = 42;

    const spyInterval = jest.spyOn(global, 'setInterval');
    const intervalId = doStuffByInterval(callback, timeout);
    expect(spyInterval).toHaveBeenNthCalledWith(1, callback, timeout);
    clearInterval(intervalId);
    spyInterval.mockClear();
  });

  test('should call callback multiple times after multiple intervals', () => {
    const callback = jest.fn();
    const timeout = 42;

    const intervalId = doStuffByInterval(callback, timeout);

    jest.advanceTimersByTime(timeout - 1);
    expect(callback).toHaveBeenCalledTimes(0);
    jest.advanceTimersByTime(1);
    expect(callback).toHaveBeenCalledTimes(1);
    jest.advanceTimersByTime(timeout);
    expect(callback).toHaveBeenCalledTimes(2);
    jest.advanceTimersByTime(timeout);
    expect(callback).toHaveBeenCalledTimes(3);
    clearInterval(intervalId);
    jest.advanceTimersByTime(timeout);
    expect(callback).toHaveBeenCalledTimes(3);
  });
});

describe('readFileAsynchronously', () => {
  test('should call join with pathToFile', async () => {
    const pathToFileString = 'some path';
    const joinResult = 'some result';

    const mockJoin = jest.spyOn(path, 'join').mockReturnValueOnce(joinResult);
    const mockExistSync = jest.spyOn(fs, 'existsSync').mockReturnValueOnce(false);
    await readFileAsynchronously(pathToFileString);
    expect(fs.existsSync).toHaveBeenCalledWith(joinResult);
    expect(mockJoin).toHaveBeenNthCalledWith(1, expect.any(String), pathToFileString);
    mockExistSync.mockClear();
    mockJoin.mockClear();
  });

  test('should return null if file does not exist', async () => {
    const pathToFileString = 'some path';
    const joinResult = 'some result';

    const mockJoin = jest.spyOn(path, 'join').mockReturnValueOnce(joinResult);
    const mockExistSync = jest.spyOn(fs, 'existsSync').mockReturnValueOnce(false);
    const result = await readFileAsynchronously(pathToFileString);
    expect(result).toBeNull();
    mockExistSync.mockClear();
    mockJoin.mockClear();
  });

  test('should return file content if file exists', async () => {
    const pathToFileString = 'some path';
    const joinResult = 'some result';
    const fileContent = 'some content';

    const mockJoin = jest.spyOn(path, 'join').mockReturnValueOnce(joinResult);
    const mockExistSync = jest.spyOn(fs, 'existsSync').mockReturnValueOnce(true);
    const mockReadFily = jest.spyOn(fsPromises, 'readFile').mockImplementationOnce(() => {
      return Promise.resolve(fileContent);
    });
    const result = await readFileAsynchronously(pathToFileString);
    expect(result).toBe(fileContent);
    mockReadFily.mockClear();
    mockExistSync.mockClear();
    mockJoin.mockClear();
  });
});
