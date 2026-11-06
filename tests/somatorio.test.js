const { somarLista } = require('../src/somatorio');

describe('somarLista', () => {
  test('soma os elementos da lista', () => {
    expect(somarLista([4, 8, 15, 16, 23, 42])).toBe(108);
  });

  test('retorna 0 para lista vazia', () => {
    expect(somarLista([])).toBe(0);
  });

  test('soma corretamente números negativos', () => {
    expect(somarLista([-5, 5, -10])).toBe(-10);
  });

  test('lança TypeError se a entrada não for array', () => {
    expect(() => somarLista(123)).toThrow(TypeError);
  });

  test('lança TypeError se houver itens não numéricos', () => {
    expect(() => somarLista([1, '2', 3])).toThrow(TypeError);
  });
});