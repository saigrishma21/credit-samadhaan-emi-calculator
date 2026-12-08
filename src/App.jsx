import { useState } from "react";
import "./App.css";

function App() {
  const [amount, setAmount] = useState("");
  const [rate, setRate] = useState("");
  const [tenure, setTenure] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const calculateEMI = () => {
    setError("");
    setResult(null);

    const principal = Number(amount);
    const annualRate = Number(rate);
    const years = Number(tenure);

    if (
      amount === "" ||
      rate === "" ||
      tenure === "" ||
      !Number.isFinite(principal) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(years) ||
      principal <= 0 ||
      annualRate < 0 ||
      years <= 0
    ) {
      setError("Please enter valid loan details.");
      return;
    }

    const months = years * 12;

    if (!Number.isInteger(months)) {
      setError("Please enter tenure in valid month increments.");
      return;
    }

    const monthlyRate = annualRate / 12 / 100;

    let emi;

    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);

      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;

    setResult({
      emi,
      principal,
      totalInterest,
      totalPayment,
    });
  };

  const resetCalculator = () => {
    setAmount("");
    setRate("");
    setTenure("");
    setResult(null);
    setError("");
  };

  const formatCurrency = (value) =>
    new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: 2,
    }).format(value);

  return (
    <div className="app">
      <header className="header">
        <h2>Credit Samadhaan</h2>
        <span>EMI Calculator</span>
      </header>

      <main className="container">
        <div className="heading">
          <h1>Loan EMI Calculator</h1>
          <p>Calculate your monthly loan repayments easily.</p>
        </div>

        <div className="calculator">

          <section className="input-section">
            <h2>Loan Details</h2>

            <label>Loan Amount (₹)</label>
            <input
              type="number"
              placeholder="Enter loan amount"
              min="1"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />

            <label>Interest Rate (% per annum)</label>
            <input
              type="number"
              placeholder="Enter annual interest rate"
              min="0"
              step="any"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />

            <label>Loan Tenure (Years)</label>
            <input
              type="number"
              placeholder="Enter loan tenure"
              min="1"
              step="any"
              value={tenure}
              onChange={(e) => setTenure(e.target.value)}
            />

            {error && <p className="error">{error}</p>}

            <div className="buttons">
              <button onClick={calculateEMI}>
                Calculate EMI
              </button>

              <button className="reset" onClick={resetCalculator}>
                Reset
              </button>
            </div>
          </section>

          <section className="result-section">
            <h2>EMI Breakdown</h2>

            {result ? (
              <>
                <div className="emi-card">
                  <p>Monthly EMI</p>
                  <h1>{formatCurrency(result.emi)}</h1>
                </div>

                <div className="details">
                  <div>
                    <span>Principal Amount</span>
                    <strong>{formatCurrency(result.principal)}</strong>
                  </div>

                  <div>
                    <span>Total Interest</span>
                    <strong>{formatCurrency(result.totalInterest)}</strong>
                  </div>

                  <div>
                    <span>Total Payment</span>
                    <strong>{formatCurrency(result.totalPayment)}</strong>
                  </div>
                </div>
              </>
            ) : (
              <div className="placeholder">
                <h3>Calculate Your EMI</h3>
                <p>
                  Enter your loan details and click Calculate
                  to see your monthly EMI.
                </p>
              </div>
            )}
          </section>

        </div>

        <footer>
          <p>
            This calculator provides an estimated EMI.
            Actual loan terms may vary by lender.
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;