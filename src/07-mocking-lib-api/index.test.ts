import axios from 'axios';
import { throttledGetDataFromApi } from './index';

jest.mock('lodash', () => ({
  ...jest.requireActual('lodash'),
  throttle: jest.fn((f) => f),
}));
jest.mock('axios');

describe('throttledGetDataFromApi', () => {
  const mockedAxios = axios as jest.Mocked<typeof axios>;
  beforeEach(() => {
    mockedAxios.create.mockReturnThis();
  });
  test('should create instance with provided base url', async () => {
    mockedAxios.get.mockResolvedValue({ data: '' });

    const options = {
      baseURL: 'https://jsonplaceholder.typicode.com',
    };
    throttledGetDataFromApi(`/users`);
    expect(axios.create).toHaveBeenCalledWith(options);
  });

  test('should perform request to correct provided url', async () => {
    mockedAxios.get.mockResolvedValue({ data: '' });
    const path = '/users';
    await throttledGetDataFromApi(path);
    expect(axios.get).toHaveBeenCalledWith(path);
  });

  test('should return response data', async () => {
    const currentData = { a: 5, b: 10 };
    mockedAxios.get.mockResolvedValue({ data: currentData });
    const path = '/users';
    const result = await throttledGetDataFromApi(path);
    expect(result).toBe(currentData);
  });
});
