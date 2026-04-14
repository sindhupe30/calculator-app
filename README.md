# 🧮 Calculator App

A simple, lightweight calculator application written in JavaScript that supports all common arithmetic operations.

---

## 📋 Features

- ➕ Addition
- ➖ Subtraction
- ✖️ Multiplication
- ➗ Division (with divide-by-zero protection)
- 🔢 Modulus
- 🔋 Power / Exponentiation
- √ Square Root
- 🧪 Expression evaluator (e.g. `"3 + 5 * 2"`)

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v14 or higher

### Installation

```bash
# Clone the repository
git clone https://github.com/sindhupe30/calculator-app.git

# Navigate into the project directory
cd calculator-app
```

---

## 📖 Usage

### Run the demo

```bash
node calculator.js
```

**Expected output:**
```
=== Calculator Demo ===
5 + 3 = 8
10 - 4 = 6
6 * 7 = 42
15 / 4 = 3.75
17 % 5 = 2
2 ^ 8 = 256
√144 = 12
Evaluate "3 + 5 * 2" = 13
```

### Use in your own code

```javascript
const Calculator = require('./calculator');

const calc = new Calculator();

calc.add(5, 3);          // 8
calc.subtract(10, 4);    // 6
calc.multiply(6, 7);     // 42
calc.divide(15, 4);      // 3.75
calc.modulus(17, 5);     // 2
calc.power(2, 8);        // 256
calc.squareRoot(144);    // 12
calc.evaluate("3 + 5 * 2"); // 13
```

---

## 🧪 Running Tests

The project includes a built-in test suite. Run it with:

```bash
node calculator.test.js
```

**Expected output:**
```
=== Running Calculator Tests ===

  ✅ PASS: add(2, 3) === 5
  ✅ PASS: add(-1, 1) === 0
  ... (all tests)

=== Results: 20 passed, 0 failed ===
```

---

## 📂 Project Structure

```
calculator-app/
├── calculator.js       # Core calculator logic
├── calculator.test.js  # Test suite
└── README.md           # Documentation
```

---

## ⚠️ Error Handling

The calculator handles edge cases gracefully:

| Operation | Edge Case | Error Message |
|-----------|-----------|---------------|
| `divide(a, 0)` | Division by zero | `"Division by zero is not allowed."` |
| `modulus(a, 0)` | Modulus by zero | `"Modulus by zero is not allowed."` |
| `squareRoot(-1)` | Negative input | `"Cannot take square root of a negative number."` |
| `evaluate("DROP TABLE")` | Invalid expression | `"Invalid expression."` |

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m 'Add my feature'`
4. Push to the branch: `git push origin feature/my-feature`
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
