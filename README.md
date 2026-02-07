# 🧮 Calculator Web App

A browser-based calculator built using **HTML, CSS, and JavaScript**, supporting basic arithmetic operations with both button and keyboard input.

This project focuses on application state management, event handling, and implementing calculator logic without using built-in evaluation functions.

---

## ✨ Features

- Perform basic arithmetic operations:
  - Addition
  - Subtraction
  - Multiplication
  - Division
- Support for:
  - Button input
  - Keyboard input
- Clear and backspace functionality
- Decimal number support
- Chained calculations
- Division-by-zero error handling
- Rounded results for improved readability

---

## 🛠️ Technologies Used

- HTML
- CSS
- JavaScript (ES6+)
- DOM Manipulation
- Event Handling

---

## ⚙️ How It Works

- User input is split into:
  - Left operand
  - Operator
  - Right operand
- Arithmetic operations are handled by custom functions (`add`, `subtract`, `multiply`, `divide`)
- The `operate()` function evaluates expressions without using `eval`
- Application state is managed using variables (`leftSide`, `rightSide`, `operator`)
- The display updates dynamically based on user interaction
- Keyboard events are mapped to calculator buttons using `data-key` attributes

---

## ⌨️ Keyboard Support

- Numbers: `0–9`
- Operators: `+`, `-`, `*`, `/`
- Equals: `Enter` or `=`
- Clear: `Esc`, `C`, `c`
- Backspace: `Backspace`
- Decimal point: `.`

---

## 🧠 What I Learned

- Managing application state in JavaScript
- Handling complex user interactions with event listeners
- Implementing calculator logic without relying on `eval`
- Supporting both mouse and keyboard input
- Preventing invalid operations (e.g. division by zero)
- Structuring JavaScript code for readability and maintainability

---

## 🚧 Limitations & Possible Improvements

- Only supports two operands at a time
- No visual indication for active operator
- UI could be enhanced for better responsiveness
- Could be extended to support parentheses and advanced operations

---

## ▶️ How to Run

- Clone or download the repository
- Open `index.html` in your browser
- Use the buttons or keyboard to perform calculations
