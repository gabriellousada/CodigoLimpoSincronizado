const { ehPrimo } = require('../src/numeroPrimo');

describe('ehPrimo', () => {
  test('retorna true para 29', () => {
    expect(ehPrimo(29)).toBe(true);
  });

  test('retorna false para 15', () => {
    expect(ehPrimo(15)).toBe(false);
  });

  test('retorna false para 0, 1 e negativos', () => {
    expect(ehPrimo(0)).toBe(false);
    expect(ehPrimo(1)).toBe(false);
    expect(ehPrimo(-7)).toBe(false);
  });

  test('retorna true para 2 (menor primo)', () => {
    expect(ehPrimo(2)).toBe(true);
  });

  test('lança TypeError para entrada inválida', () => {
    expect(() => ehPrimo('7')).toThrow(TypeError);
    expect(() => ehPrimo(3.5)).toThrow(TypeError);
  });
});