# Credit Samadhaan – EMI Calculator

A responsive and user-friendly Loan EMI Calculator built using React.js, JavaScript and CSS as part of the Stage 2 Software Development Intern assessment for Credit Samadhaan.

The application helps users calculate their monthly loan instalments based on the loan amount, annual interest rate and loan tenure. It also provides a breakdown of the principal amount, total interest payable and total repayment amount.

---

## Project Overview

Managing loan repayments is an important part of financial planning. This EMI Calculator provides a simple way for users to estimate their monthly loan repayments before applying for a loan.

Users can enter their loan details and instantly calculate their estimated monthly EMI without performing manual calculations.

### Key Features

- **Loan Amount Input:** Enter the required loan principal amount in Indian Rupees (INR).
- **Interest Rate Input:** Enter the annual interest rate as a percentage.
- **Loan Tenure Input:** Specify the loan repayment period in years.
- **Monthly EMI Calculation:** Calculate the estimated monthly instalment using the standard EMI formula.
- **Principal Breakdown:** Display the original loan amount.
- **Total Interest:** Show the total interest payable throughout the loan tenure.
- **Total Repayment:** Display the combined principal and interest amount.
- **Input Validation:** Prevent invalid, empty and negative inputs.
- **Zero Interest Support:** Calculate EMI correctly when the interest rate is 0%.
- **Reset Functionality:** Clear all inputs and calculation results.
- **Responsive Design:** Support desktop, tablet and mobile screen sizes.

---

## Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Building the user interface |
| JavaScript (ES6+) | EMI calculation and application logic |
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| Vite | Development server and build tool |
| Git & GitHub | Version control and source code management |

### React Concepts Used

- Functional Components
- useState Hook
- Event Handling
- Conditional Rendering
- Controlled Components
- JavaScript Functions

---

## EMI Calculation Formula

The application uses the standard Equated Monthly Instalment (EMI) formula.

**Formula:**

EMI = [P × R × (1 + R)^N] / [(1 + R)^N - 1]

Where:

- P = Principal loan amount
- R = Monthly interest rate
- N = Total number of monthly instalments

### Interest Rate Conversion

The annual interest rate is converted into a monthly interest rate:

Monthly Rate = Annual Interest Rate / (12 × 100)

### Loan Tenure Conversion

Total Months = Loan Tenure in Years × 12

### Example Calculation

Consider the following loan details:

| Parameter | Value |
|---|---:|
| Loan Amount | ₹5,00,000 |
| Annual Interest Rate | 10% |
| Loan Tenure | 5 Years |
| Total Instalments | 60 Months |
| Monthly EMI | ₹10,623.52 |

The application also calculates:

- Total Payment = Monthly EMI × Total Months
- Total Interest = Total Payment − Principal Amount

**Special Case:** When the interest rate is zero, the EMI is calculated using:

EMI = Principal Amount / Total Number of Months

---

## Project Structure

```text
credit-samadhaan-emi/
│
├── public/
│
├── src/
│   ├── assets/
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

### Important Files

- **App.jsx:** Contains the main React component, input handling, validation and EMI calculation logic.
- **App.css:** Contains application-specific styling and responsive design.
- **index.css:** Defines global styles and default page formatting.
- **main.jsx:** Entry point that renders the React application.
- **index.html:** Main HTML document.

---

## Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/saigrishma21/credit-samadhaan-emi-calculator.git
```

### Step 2: Navigate to the Project Directory

```bash
cd credit-samadhaan-emi-calculator
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

### Step 5: Create a Production Build

```bash
npm run build
```

---

## Input Validation

The application includes basic input validation to improve reliability.

- Loan amount must be greater than zero.
- Annual interest rate cannot be negative.
- Loan tenure must be greater than zero.
- Empty input fields are not accepted.
- Invalid numerical values are rejected.
- Zero interest rate is supported.

---

## Future Improvements

The application can be extended with the following features:

- Interactive loan amount and interest rate sliders.
- EMI repayment schedule.
- Principal versus interest visualization.
- Downloadable EMI calculation report.
- Additional loan comparison options.
- Improved accessibility.

---

## Disclaimer

This calculator provides an estimated monthly EMI based on the information entered by the user.

Actual loan repayments may vary depending on the lender's interest calculation method, processing fees, additional charges and loan terms.

This application is intended for educational and informational purposes.

---

## Developer

**Sai Grishma**

B.Tech – Computer Science and Engineering (2026)

GitHub: https://github.com/saigrishma21

---

## Assessment

Developed as part of the **Stage 2 – Software Development Intern** assessment for Credit Samadhaan.

**Project:** EMI Calculator  
**Frontend:** React.js  
**Language:** JavaScript  
**Styling:** CSS
