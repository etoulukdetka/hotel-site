// Лабы 11 и 13: собственный модуль Node.js
function add(a, b) { return a + b; }
function multiply(a, b) { return a * b; }
function divide(a, b) {
  if (b === 0) return "Ошибка: деление на ноль";
  return a / b;
}
// Скидка в процентах
function discount(sum, percent) { return sum - sum * percent / 100; }

module.exports = { add, multiply, divide, discount };
