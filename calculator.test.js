const Calculator = require('./calculator');

const calc = new Calculator();
let passed = 0;
let failed = 0;

function test(description, fn) {
  try {
    fn();
    console.log(`  ✅ PASS: ${description}`);
    passed++;
  } catch (e) {
    console.log(`  ❌ FAIL: ${description} — ${e.message}`);
    failed++;
  }
}

function assertEqual(actual, expected) {
  if (actual !== expected) {
    throw new Error(`Expected ${expected}, got ${actual}`);
  }
}

console.log("\n=== Running Calculator Tests ===\n");

// Addition
test("add(2, 3) === 5", () => assertEqual(calc.add(2, 3), 5));
test("add(-1, 1) === 0", () => assertEqual(calc.add(-1, 1), 0));
test("add(0, 0) === 0", () => assertEqual(calc.add(0, 0), 0));

// Subtraction
test("subtract(10, 4) === 6", () => assertEqual(calc.subtract(10, 4), 6));
test("subtract(0, 5) === -5", () => assertEqual(calc.subtract(0, 5), -5));

// Multiplication
test("multiply(6, 7) === 42", () => assertEqual(calc.multiply(6, 7), 42));
test("multiply(-3, 4) === -12", () => assertEqual(calc.multiply(-3, 4), -12));

// Division
test("divide(15, 3) === 5", () => assertEqual(calc.divide(15, 3), 5));
test("divide(7, 2) === 3.5", () => assertEqual(calc.divide(7, 2), 3.5));
test("divide(x, 0) throws error", () => {
  try { calc.divide(5, 0); throw new Error("No error thrown"); }
  catch (e) { if (!e.message.includes("zero")) throw e; }
});

// Modulus
test("modulus(17, 5) === 2", () => assertEqual(calc.modulus(17, 5), 2));
test("modulus(x, 0) throws error", () => {
  try { calc.modulus(5, 0); throw new Error("No error thrown"); }
  catch (e) { if (!e.message.includes("zero")) throw e; }
});

// Power
test("power(2, 8) === 256", () => assertEqual(calc.power(2, 8), 256));
test("power(5, 0) === 1", () => assertEqual(calc.power(5, 0), 1));

// Square Root
test("squareRoot(144) === 12", () => assertEqual(calc.squareRoot(144), 12));
test("squareRoot(-1) throws error", () => {
  try { calc.squareRoot(-1); throw new Error("No error thrown"); }
  catch (e) { if (!e.message.includes("negative")) throw e; }
});

// Evaluate
test('evaluate("3 + 5 * 2") === 13', () => assertEqual(calc.evaluate("3 + 5 * 2"), 13));
test('evaluate("(3 + 5) * 2") === 16', () => assertEqual(calc.evaluate("(3 + 5) * 2"), 16));

console.log(`\n=== Results: ${passed} passed, ${failed} failed ===\n`);
if (failed > 0) process.exit(1);
