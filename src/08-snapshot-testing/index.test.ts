import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  test('should generate linked list from values 1', () => {
    const result = generateLinkedList(['one', 'two', 'three', 'four']);

    expect(result).toStrictEqual({
      value: 'one',
      next: {
        value: 'two',
        next: {
          value: 'three',
          next: {
            value: 'four',
            next: {
              value: null,
              next: null,
            },
          },
        },
      },
    });
  });

  test('should generate linked list from values 2', () => {
    const ancientWeapons = ['Gladius', 'Khopesh', 'Katana', 'Halberd', 'Xiphos'];
    const result = generateLinkedList(ancientWeapons);
    expect(result).toMatchSnapshot();
  });
});
