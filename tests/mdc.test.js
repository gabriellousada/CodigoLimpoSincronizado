const { calcularMdc } = require('../src/mdc');

describe('calcularMdc', () => {
  test('retorna 6 para 48 e 18', () => {
    expect(calcularMdc(48, 18)).toBe(6);
  });

  test('retorna 1 para números primos entre si', () => {
    expect(calcularMdc(17, 13)).toBe(1);
  });

  test('retorna o próprio número quando os dois são iguais', () => {
    expect(calcularMdc(9, 9)).toBe(9);
  });

  test('lança RangeError para zero ou negativos', () => {
    expect(() => calcularMdc(0, 5)).toThrow(RangeError);
    expect(() => calcularMdc(10, -2)).toThrow(RangeError);
  });

  test('lança TypeError para valores não inteiros', () => {
    expect(() => calcularMdc('a', 5)).toThrow(TypeError);
    expect(() => calcularMdc(4.5, 2)).toThrow(TypeError);
  });
});