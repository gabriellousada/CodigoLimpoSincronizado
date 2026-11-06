/**
 * Ordena uma lista de números em ordem crescente (Bubble Sort).
 * Não altera a lista original: devolve uma nova lista ordenada.
 * @param {number[]} lista - Lista de números.
 * @returns {number[]} Nova lista ordenada.
 * @throws {TypeError} Se `lista` não for array ou tiver itens não numéricos.
 */
function ordenarLista(lista) {
  if (!Array.isArray(lista)) {
    throw new TypeError('O parâmetro deve ser um array.');
  }
  if (!lista.every((item) => typeof item === 'number' && !Number.isNaN(item))) {
    throw new TypeError('A lista deve conter apenas números válidos.');
  }

  const listaOrdenada = [...lista];

  for (let passo = 0; passo < listaOrdenada.length - 1; passo++) {
    for (let posicao = 0; posicao < listaOrdenada.length - 1 - passo; posicao++) {
      if (listaOrdenada[posicao] > listaOrdenada[posicao + 1]) {
        const auxiliar = listaOrdenada[posicao];
        listaOrdenada[posicao] = listaOrdenada[posicao + 1];
        listaOrdenada[posicao + 1] = auxiliar;
      }
    }
  }
  return listaOrdenada;
}

module.exports = { ordenarLista };

if (require.main === module) {
  console.log(ordenarLista([5, 2, 9, 1, 7, 3]));
}