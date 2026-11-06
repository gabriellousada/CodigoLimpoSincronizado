
/**
 * Calcula o Máximo Divisor Comum (MDC) de dois inteiros positivos.
 * @param {number} primeiroNumero - Inteiro > 0.
 * @param {number} segundoNumero - Inteiro > 0.
 * @returns {number} MDC entre os dois números.
 * @throws {TypeError} Se algum parâmetro não for um inteiro.
 * @throws {RangeError} Se algum parâmetro for menor ou igual a zero.
 */
function calcularMdc(primeiroNumero, segundoNumero) {
  validarInteiroPositivo(primeiroNumero, 'primeiroNumero');
  validarInteiroPositivo(segundoNumero, 'segundoNumero');
 
  const menorNumero = Math.min(primeiroNumero, segundoNumero);
  let mdc = 1;
 
  for (let divisor = 1; divisor <= menorNumero; divisor++) {
    if (primeiroNumero % divisor === 0 && segundoNumero % divisor === 0) {
      mdc = divisor;
    }
  }
  return mdc;
}
 
function validarInteiroPositivo(valor, nomeParametro) {
  if (!Number.isInteger(valor)) {
    throw new TypeError(`${nomeParametro} deve ser um número inteiro.`);
  }
  if (valor <= 0) {
    throw new RangeError(`${nomeParametro} deve ser maior que zero.`);
  }
}
 
module.exports = { calcularMdc };
 
if (require.main === module) {
  console.log(`O MDC é ${calcularMdc(48, 18)}`);
}
 