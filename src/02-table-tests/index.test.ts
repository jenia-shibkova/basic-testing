import { simpleCalculator, Action } from './index';

const testCases = [
  // Add
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },
  { a: 2, b: -2, action: Action.Add, expected: 0 },
  // Subtract
  { a: 5, b: 2, action: Action.Subtract, expected: 3 },
  { a: 1, b: 2, action: Action.Subtract, expected: -1 },
  { a: 2, b: -2, action: Action.Subtract, expected: 4 },
  // Multiply
  { a: 1, b: 2, action: Action.Multiply, expected: 2 },
  { a: 2, b: -2, action: Action.Multiply, expected: -4 },
  { a: 5, b: 2, action: Action.Multiply, expected: 10 },
  // Divide
  { a: 2, b: -2, action: Action.Divide, expected: -1 },
  { a: 3, b: 2, action: Action.Divide, expected: 1.5 },
  { a: 1, b: 2, action: Action.Divide, expected: 0.5 },
  // Exponentiate
  { a: 2, b: 0, action: Action.Exponentiate, expected: 1 },
  { a: 2, b: -1, action: Action.Exponentiate, expected: 0.5 },
  { a: 3, b: 2, action: Action.Exponentiate, expected: 9 },
  // Invalid action
  { a: 1, b: 2, action: 'invalid action', expected: null },
  // Invalid arguments
  { a: 'invalid arg', b: 5, action: Action.Add, expected: null },
  { a: 4, b: 'invalid arg', action: Action.Add, expected: null },
];

describe('simpleCalculator', () => {
  // This test case is just to run this test suite, remove it when you write your own tests
  test.each(testCases)(
    'should return $expected when given $a, $b and "$action"',
    ({ a, b, action, expected }) => {
      expect(simpleCalculator({ a, b, action })).toBe(expected);
    },
  );
});
