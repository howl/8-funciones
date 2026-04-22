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

/**
 * Recibe un numero y devuelve true si es par o false si es impar.
 * @param {number} numero - Número del que comprobar si es par o impar.
 * @returns {boolean} - True si es par, false si es impar.
 */
function esPar(numero) {
  return !(numero % 2) ? true : false;
}

console.log(esPar(42));
console.log(esPar(33));

/**
 * Recibe 3 números y devuelve al mayor de ellos.
 * @param {number} a - Primer número.
 * @param {number} b - Segundo número.
 * @param {number} c - Tercer número.
 * @returns {number} - El número mayor.
 */
function mayorDeTres(a, b, c) {
  let mayor = a;
  if (b > mayor) mayor = b;
  if (c > mayor) mayor = c;
  return mayor;
}

console.log(mayorDeTres(5, 34, 9));

/**
 * Recibe grados Celsius y los devuelve en Fahrenheit.
 * @param {number} celsius - Grados celsius a convertir.
 * @returns {number} - Grados fahrenheit correspondientes.
 */
function celsiusAFahrenheit(celsius) {
  return (celsius * 9 / 5) + 32;
}

console.log(celsiusAFahrenheit(16));
