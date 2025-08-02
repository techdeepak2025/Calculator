import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";

const exchangeRates = {
  USD: { INR: 83.0, EUR: 0.92, GBP: 0.78, JPY: 150.0, USD: 1 },
  INR: { USD: 0.012, EUR: 0.011, GBP: 0.0094, JPY: 1.81, INR: 1 },
  EUR: { USD: 1.09, INR: 90.0, GBP: 0.85, JPY: 163.0, EUR: 1 },
  GBP: { USD: 1.28, INR: 106.0, EUR: 1.17, JPY: 192.0, GBP: 1 },
  JPY: { USD: 0.0067, INR: 0.55, EUR: 0.0061, GBP: 0.0052, JPY: 1 },
};

const currencySymbols = { USD: "$", INR: "₹", EUR: "€", GBP: "£", JPY: "¥" };

export default function Currency() {
  const [amount, setAmount] = useState("0");
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("INR");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key >= "0" && event.key <= "9") handleInput(event.key);
      if (event.key === "." && !amount.includes(".")) handleInput(".");
      if (event.key === "Backspace") handleBackspace();
      if (event.key === "Enter") event.preventDefault();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [amount]);

  const convertCurrency = () => {
    const amt = parseFloat(amount) || 0;
    return (amt * exchangeRates[fromCurrency][toCurrency]).toFixed(2);
  };

  const handleInput = (value) => {
    setAmount((prev) => (prev === "0" ? value : prev + value));
  };

  const handleBackspace = () => {
    setAmount((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
  };

  const handleClear = () => {
    setAmount("0");
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto bg-white rounded-lg text-center">
        <div className="flex flex-col gap-3">
          <div className="flex flex-col">
            <label className="font-semibold">Amount</label>
            <input
              type="text"
              value={amount}
              className="border p-2 rounded-md text-center text-lg font-bold"
              readOnly
            />
          </div>

          <div className="flex justify-between">
            <div className="flex flex-col w-1/2">
              <label className="font-semibold">From</label>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value)}
                className="border p-2 rounded-md"
              >
                {Object.keys(exchangeRates).map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSwap}
              className="flex items-center mt-5  transition-transform duration-300 transform hover:rotate-180"
            >
              🔄
            </button>

            <div className="flex flex-col w-1/2">
              <label className="font-semibold">To</label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value)}
                className="border p-2 rounded-md"
              >
                {Object.keys(exchangeRates).map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-gray-100 p-3 rounded-md text-lg font-bold flex gap-5 items-center">
            <span>Converted:</span>
            <span className="text-green-600 text-3xl">
              {currencySymbols[toCurrency]}
              {convertCurrency()}
            </span>
          </div>

          <div className="flex gap-2 justify-end">
            <button
              className="py-2 px-12 bg-red-400 text-white rounded-md font-bold hover:bg-red-500"
              onClick={handleClear}
            >
              C
            </button>
            <button
              className="py-2 px-12 bg-gray-400 text-white rounded-md font-bold hover:bg-gray-500"
              onClick={handleBackspace}
            >
              ←
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "."].map((num) => (
              <button
                key={num}
                className="px-3 py-2 bg-gray-200 rounded-md text-lg font-bold hover:bg-gray-300"
                onClick={() => handleInput(num.toString())}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Layout>
  );
}
