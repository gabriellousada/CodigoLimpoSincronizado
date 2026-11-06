const { gerarFibonacci } = require('../src/fibonacci');

describe('gerarFibonacci', () => {
  test('gera os 10 primeiros termos', () => {
    expect(gerarFibonacci(10)).toEqual([0, 1, 1, 2, 3, 5, 8, 13, 21, 34]);
  });

  test('retorna lista vazia para 0 termos e [0] para 1 termo', () => {
    expect(gerarFibonacci(0)).toEqual([]);
    expect(gerarFibonacci(1)).toEqual([0]);
  });

  test('lança RangeError para quantidade negativa', () => {
    expect(() => gerarFibonacci(-1)).toThrow(RangeError);
  });

  test('lança TypeError para quantidade não inteira', () => {
    expect(() => gerarFibonacci(2.5)).toThrow(TypeError);
    expect(() => gerarFibonacci('10')).toThrow(TypeError);
  });
});