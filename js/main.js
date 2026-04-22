/**
 * Devuelve un saludo con el nombre que se le pase.
 * @param {string} nombre - Nombre al que saludar.
 * @returns {string} - Saludo devuelto como string.
 */
function saludar(nombre) {
  return `¡Hola, ${nombre}!`;
}

console.log(saludar('Perico de los Palotes'));

/**
 * Devuelve la suma de los dos números que recibe.
 * @param {number} a - Primer número.
 * @param {number} b - Segundo número.
 * @returns {number} - Resultado de la suma.
 */
function suma(a, b) {
  return a + b;
}

console.log(suma(5, 8));
