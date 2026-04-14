/**
 * Calculator Application
 * Supports: addition, subtraction, multiplication, division, modulus, power
 */

class Calculator {
  // Addition
  add(a, b) {
    return a + b;
  }

  // Subtraction
  subtract(a, b) {
    return a - b;
  }

  // Multiplication
  multiply(a, b) {
    return a * b;
  }

  // Division
  divide(a, b) {
    if (b === 0) throw new Error("Division by zero is not allowed.");
    return a / b;
  }

  // Modulus
  modulus(a, b) {
    if (b === 0) throw new Error("Modulus by zero is not allowed.");
    return a % b;
  }

  // Power
  power(base, exponent) {
    return Math.pow(base, exponent);
  }

  // Square Root
  squareRoot(a) {
    if (a < 0) throw new Error("Cannot take square root of a negative number.");
    return Math.sqrt(a);
  }

  // Evaluate a string expression like "3 + 5 * 2"
  evaluate(expression) {
    // Only allow safe math characters
    if (!/^[0-9+\-*/.() %^]+$/.test(expression)) {
      throw new Error("Invalid expression.");
    }
    try {
      return Function('"use strict"; return (' + expression + ')')();
    } catch (e) {
      throw new Error("Could not evaluate expression: " + e.message);
    }
  }
}

// ---- Example Usage ----
const calc = new Calculator();

console.log("=== Calculator Demo ===");
console.log("5 + 3 =", calc.add(5, 3));
console.log("10 - 4 =", calc.subtract(10, 4));
console.log("6 * 7 =", calc.multiply(6, 7));
console.log("15 / 4 =", calc.divide(15, 4));
console.log("17 % 5 =", calc.modulus(17, 5));
console.log("2 ^ 8 =", calc.power(2, 8));
console.log("√144 =", calc.squareRoot(144));
console.log('Evaluate "3 + 5 * 2" =', calc.evaluate("3 + 5 * 2"));

module.exports = Calculator;
