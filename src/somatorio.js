/**
 * Soma todos os elementos de uma lista de números.
 * @param {number[]} lista - Lista de números.
 * @returns {number} Soma total (0 para lista vazia).
 * @throws {TypeError} Se `lista` não for array ou tiver itens não numéricos.
 */
function somarLista(lista) {
  if (!Array.isArray(lista)) {
    throw new TypeError('O parâmetro deve ser um array.');
  }

  let soma = 0;
  for (const item of lista) {
    if (typeof item !== 'number' || Number.isNaN(item)) {
      throw new TypeError('A lista deve conter apenas números válidos.');
    }
    soma += item;
  }
  return soma;
}

module.exports = { somarLista };

if (require.main === module) {
  console.log(`A soma total é ${somarLista([4, 8, 15, 16, 23, 42])}`);
}