# NK-Fashion-Playwright-QA
E-commerce QA Automation Project using Playwright and JavaScript

# NK Fashion Store – Playwright QA Automation

## Project Overview

This project focuses on testing the functionality and user experience of an online fashion e-commerce application using **Playwright** and **JavaScript**.

The objective is to practice and demonstrate practical QA automation skills through real-world e-commerce scenarios, including product details, shopping cart functionality, and responsive UI testing.

## Application Under Test

- **Application:** NK Fashion Store
- **Website:** https://nk-fashion-store-e-commerce-platfor-zeta.vercel.app/
- **Testing Type:** Functional Testing, UI Testing, Regression Testing, Responsive Testing
- **Automation Framework:** Playwright
- **Programming Language:** JavaScript

## Testing Scope

The project includes test scenarios covering the following areas:

### 1. Homepage and Navigation
- Homepage loading and UI verification
- Navigation links
- Page navigation and user interactions

### 2. Product Details
- Product information and price verification
- Product image and description checks
- Product size selection
- Add to Cart functionality
- Product details validation

### 3. Shopping Cart
- Cart page loading
- Adding and removing products
- Quantity increase and decrease
- Cart subtotal calculation
- Cart data persistence after page reload
- Selected product size verification

### 4. Wishlist
- Wishlist interface verification
- Wishlist navigation and button interactions

### 5. Responsive Testing
- Mobile viewport testing
- Product details page on mobile
- Shopping cart on mobile
- Mobile layout and horizontal overflow checks
- Mobile shopping cart interactions

## Tools and Technologies

- **Playwright** – Browser automation and testing
- **JavaScript** – Test scripting
- **Node.js** – JavaScript runtime
- **Git** – Version control
- **GitHub** – Source code management

## Project Structure

```text
NK-Fashion-Playwright-QA/
│
├── tests/
│   └── homepage.spec.js
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.js
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/BashMadushani/NK-Fashion-Playwright-QA.git
```

### 2. Navigate to the project folder

```bash
cd NK-Fashion-Playwright-QA
```

### 3. Install dependencies

```bash
npm install
```

### 4. Install Playwright browsers

```bash
npx playwright install
```

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in a single worker:

```bash
npx playwright test --workers=1
```

Run a specific test using its test case ID:

```bash
npx playwright test --grep "TC001" --workers=1
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

View the HTML report:

```bash
npx playwright show-report
```

## QA Skills Demonstrated

- Test Case Design
- Functional Testing
- UI Testing
- Regression Testing
- Responsive Testing
- Test Automation
- Playwright Locators and Assertions
- JavaScript
- Browser Automation
- Git and GitHub

## Project Purpose

This is a practical QA portfolio project developed to improve and demonstrate software testing and test automation skills through an e-commerce application.

## Author

**W.P.G. Sapna Madushani**

QA Tester | Aspiring QA Automation Engineer

- GitHub: https://github.com/BashMadushani
- LinkedIn: https://www.linkedin.com/in/sapnamadushani
