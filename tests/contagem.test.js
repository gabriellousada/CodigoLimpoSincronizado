const { contarOcorrencias } = require('../src/contagem');

describe('contarOcorrencias', () => {
  test('conta corretamente as ocorrências de um valor', () => {
    expect(contarOcorrencias([3, 7, 3, 9, 3, 5, 7, 3], 3)).toBe(4);
  });

  test('retorna 0 quando o valor não existe na lista', () => {
    expect(contarOcorrencias([1, 2, 3], 10)).toBe(0);
  });

  test('retorna 0 para lista vazia', () => {
    expect(contarOcorrencias([], 1)).toBe(0);
  });

  test('lança TypeError quando a entrada não é um array', () => {
    expect(() => contarOcorrencias('abc', 1)).toThrow(TypeError);
  });
});