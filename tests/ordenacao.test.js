const { ordenarLista } = require('../src/ordenacao');

describe('ordenarLista', () => {
  test('ordena uma lista em ordem crescente', () => {
    expect(ordenarLista([5, 2, 9, 1, 7, 3])).toEqual([1, 2, 3, 5, 7, 9]);
  });

  test('não altera a lista original', () => {
    const original = [3, 1, 2];
    ordenarLista(original);
    expect(original).toEqual([3, 1, 2]);
  });

  test('lida com lista vazia e com um único elemento', () => {
    expect(ordenarLista([])).toEqual([]);
    expect(ordenarLista([4])).toEqual([4]);
  });

  test('lança TypeError se a entrada não for array', () => {
    expect(() => ordenarLista(null)).toThrow(TypeError);
  });

  test('lança TypeError se houver itens não numéricos', () => {
    expect(() => ordenarLista([1, 'a', 3])).toThrow(TypeError);
  });
});