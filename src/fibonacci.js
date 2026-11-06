/**
 * Gera os primeiros `quantidade` termos da sequência de Fibonacci.
 * @param {number} quantidade - Inteiro >= 0.
 * @returns {number[]} Sequência de Fibonacci (começa em 0, 1).
 * @throws {TypeError} Se `quantidade` não for um inteiro.
 * @throws {RangeError} Se `quantidade` for negativa.
 */
function gerarFibonacci(quantidade) {
  if (!Number.isInteger(quantidade)) {
    throw new TypeError('A quantidade de termos deve ser um número inteiro.');
  }
  if (quantidade < 0) {
    throw new RangeError('A quantidade de termos não pode ser negativa.');
  }

  const sequencia = [];
  for (let indice = 0; indice < quantidade; indice++) {
    if (indice < 2) {
      sequencia.push(indice);
    } else {
      sequencia.push(sequencia[indice - 1] + sequencia[indice - 2]);
    }
  }
  return sequencia;
}

module.exports = { gerarFibonacci };

if (require.main === module) {
  gerarFibonacci(10).forEach((termo) => console.log(termo));
}