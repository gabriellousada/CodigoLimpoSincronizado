/**
 * Conta quantas vezes um valor aparece em uma lista.
 * @param {Array} lista - Lista onde a busca será feita.
 * @param {*} valorProcurado - Valor a ser contado (comparação estrita).
 * @returns {number} Quantidade de ocorrências.
 * @throws {TypeError} Se `lista` não for um array.
 */
function contarOcorrencias(lista, valorProcurado) {
  if (!Array.isArray(lista)) {
    throw new TypeError('O primeiro parâmetro deve ser um array.');
  }
 
  let contador = 0;
  for (const elemento of lista) {
    if (elemento === valorProcurado) {
      contador++;
    }
  }
  return contador;
}
 
module.exports = { contarOcorrencias };
 
if (require.main === module) {
  const lista = [3, 7, 3, 9, 3, 5, 7, 3];
  const valorProcurado = 3;
  const total = contarOcorrencias(lista, valorProcurado);
  console.log(`O valor ${valorProcurado} aparece ${total} vezes`);
}
 