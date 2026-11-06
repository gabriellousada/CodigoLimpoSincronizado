/**
 * Verifica se um número inteiro é primo.
 * @param {number} numero - Número inteiro a ser verificado.
 * @returns {boolean} `true` se for primo, `false` caso contrário.
 * @throws {TypeError} Se `numero` não for um inteiro.
 */
function ehPrimo(numero) {
  if (!Number.isInteger(numero)) {
    throw new TypeError('O valor informado deve ser um número inteiro.');
  }
  if (numero < 2) {
    return false;
  }

  for (let divisor = 2; divisor <= Math.sqrt(numero); divisor++) {
    if (numero % divisor === 0) {
      return false;
    }
  }
  return true;
}

module.exports = { ehPrimo };

if (require.main === module) {
  const numero = 29;
  console.log(ehPrimo(numero) ? `${numero} é primo` : `${numero} não é primo`);
}