import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";

function Finance() {
  const [principal, setPrincipal] = useState("");
  const [interestRate, setInterestRate] = useState("");
  const [interestType, setInterestType] = useState("annual");
  const [duration, setDuration] = useState("12");
  const [activeField, setActiveField] = useState("principal");

  const sanitizeInput = (value) => value.replace(/[^0-9.]/g, "");

  const handleInput = (value) => {
    if (activeField === "principal") {
      setPrincipal((prev) => sanitizeInput(prev + value));
    } else {
      setInterestRate((prev) => sanitizeInput(prev + value));
    }
  };

  const handleBackspace = () => {
    if (activeField === "principal") {
      setPrincipal((prev) => prev.slice(0, -1));
    } else {
      setInterestRate((prev) => prev.slice(0, -1));
    }
  };

  const handleClear = () => {
    if (activeField === "principal") {
      setPrincipal("");
    } else {
      setInterestRate("");
    }
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key >= "0" && event.key <= "9") {
        handleInput(event.key);
      } else if (event.key === "Backspace") {
        handleBackspace();
      } else if (event.key === "Delete") {
        handleClear();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeField]);

  const calculateEMI = () => {
    const P = parseFloat(principal) || 0;
    let r = (parseFloat(interestRate) || 0) / 100;
    const n = parseFloat(duration) || 0;
    if (interestType === "annual") r /= 12;
    if (P === 0 || r === 0 || n <= 0) return "0.00";
    const EMI = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return EMI.toFixed(2);
  };

  const calculateTotalInterest = () => {
    const EMI = parseFloat(calculateEMI());
    const n = parseFloat(duration) || 0;
    const P = parseFloat(principal) || 0;
    return n > 0 ? (EMI * n - P).toFixed(2) : "0.00";
  };

  const calculateFinalLoanAmount = () => {
    return (
      parseFloat(principal) + parseFloat(calculateTotalInterest())
    ).toFixed(2);
  };

  return (
    <Layout>
      <div className="flex flex-col gap-2 rounded-lg max-w-md mx-auto text-sm">
        <div className="flex flex-col">
          <label className="font-semibold">Principal Amount (₹)</label>
          <input
            type="text"
            value={principal}
            placeholder="Enter principal"
            onFocus={() => setActiveField("principal")}
            className={`border p-2 rounded-md font-semibold ${
              activeField === "principal" ? "border-blue-500 border-2" : ""
            }`}
            readOnly
          />
        </div>

        <div className="flex flex-col">
          <label className="font-semibold">Interest Rate (%)</label>
          <input
            type="text"
            value={interestRate}
            placeholder="Enter interest rate"
            onFocus={() => setActiveField("interest")}
            className={`border p-2 rounded-md font-semibold ${
              activeField === "interest" ? "border-blue-500 border-2" : ""
            }`}
            readOnly
          />
        </div>

        <div className="flex gap-5">
          <div className="flex flex-col">
            <label className="font-semibold">Interest Type</label>
            <select
              value={interestType}
              onChange={(e) => setInterestType(e.target.value)}
              className="border p-2 rounded-md font-semibold"
            >
              <option value="monthly">Monthly</option>
              <option value="annual">Annual</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="font-semibold">Duration (Months)</label>
            <select
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="border p-2 rounded-md font-semibold"
            >
              {[3, 6, 9, 12, 24, 36, 48, 60].map((month) => (
                <option key={month} value={month}>{`${month} Months`}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-col gap-1 bg-gray-100 rounded-md px-3 py-2">
          <div className="flex justify-between font-semibold">
            <span className="text-xl">EMI:</span>
            <span className="text-green-500 text-2xl font-bold">
              ₹{calculateEMI()}
            </span>
          </div>
          <div className="flex justify-between font-semibold">
            <span>Total Interest:</span>
            <span className="text-red-500">₹{calculateTotalInterest()}</span>
          </div>
          <div className="flex justify-between font-semibold">
            <span>Final Loan Amount:</span>
            <span className="text-blue-500 font-bold">
              ₹{calculateFinalLoanAmount()}
            </span>
          </div>
        </div>

        {/* Number Pad */}
        <div className="flex flex-col gap-2">
          <div className="flex justify-end gap-2.5">
            <button
              className="py-2 px-12 bg-red-400 text-white rounded-md font-bold hover:bg-red-500"
              onClick={handleClear}
            >
              C
            </button>
            <button
              className="py-2 px-12 mr-.95 bg-blue-400 text-white rounded-md font-bold hover:bg-blue-500"
              onClick={handleBackspace}
            >
              ←
            </button>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "."].map((num) => (
              <button
                key={num}
                className="p-1 bg-gray-200 rounded-md text-lg font-bold hover:bg-gray-300"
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

export default Finance;
