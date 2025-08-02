import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";

const weightUnits = {
  Kilograms: { Grams: 1000, Pounds: 2.20462, Ounces: 35.274, Tons: 0.001, Kilograms: 1 },
  Grams: { Kilograms: 0.001, Pounds: 0.00220462, Ounces: 0.035274, Tons: 0.000001, Grams: 1 },
  Pounds: { Kilograms: 0.453592, Grams: 453.592, Ounces: 16, Tons: 0.000453592, Pounds: 1 },
  Ounces: { Kilograms: 0.0283495, Grams: 28.3495, Pounds: 0.0625, Tons: 0.0000283495, Ounces: 1 },
  Tons: { Kilograms: 1000, Grams: 1e6, Pounds: 2204.62, Ounces: 35274, Tons: 1 },
};

export default function Weight() {
  const [amount, setAmount] = useState("0");
  const [fromUnit, setFromUnit] = useState("Kilograms");
  const [toUnit, setToUnit] = useState("Grams");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (/^[0-9.]$/.test(event.key)) handleInput(event.key);
      if (event.key === "Backspace") handleBackspace();
      if (event.key === "Enter") event.preventDefault();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [amount]);

  const convertWeight = () => {
    const amt = parseFloat(amount) || 0;
    return (amt * weightUnits[fromUnit][toUnit]).toFixed(2);
  };

  const handleInput = (value) => {
    if (value === "." && amount.includes(".")) return;
    setAmount((prev) => (prev === "0" ? value : prev + value));
  };

  const handleBackspace = () => {
    setAmount((prev) => (prev.length > 1 ? prev.slice(0, -1) : "0"));
  };

  const handleClear = () => setAmount("0");

  const handleSwap = () => {
    setFromUnit(toUnit);
    setToUnit(fromUnit);
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto rounded-lg text-center">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="font-semibold">Weight</label>
            <input
              type="text"
              value={amount}
              className="border p-2 rounded-md text-center text-lg font-bold"
              readOnly
            />
          </div>

          <div className="flex justify-between items-center">
            <div className="flex flex-col w-1/2">
              <label className="font-semibold">From</label>
              <select
                value={fromUnit}
                onChange={(e) => setFromUnit(e.target.value)}
                className="border p-2 rounded-md"
              >
                {Object.keys(weightUnits).map((unit) => (
                  <option key={unit} value={unit}>{unit}</option>
                ))}
              </select>
            </div>

            <button onClick={handleSwap} className="flex items-center mt-5  transition-transform duration-300 transform hover:rotate-180">
              🔄
            </button>

            <div className="flex flex-col w-1/2">
              <label className="font-semibold">To</label>
              <select
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="border p-2 rounded-md"
              >
                {Object.keys(weightUnits).map((unit) => (
                  <option key={unit} value={unit}>{unit}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-gray-100 p-3 rounded-md text-lg font-bold flex gap-5 items-center">
            <span>Converted:</span>
            <span className="text-green-600 text-3xl">{convertWeight()}</span>
          </div>

          <div className="flex gap-2 justify-end">
            <button className="py-2 px-8 bg-red-400 text-white rounded-md font-bold hover:bg-red-500" onClick={handleClear}>C</button>
            <button className="py-2 px-8 bg-gray-400 text-white rounded-md font-bold hover:bg-gray-500" onClick={handleBackspace}>←</button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "."].map((num, index) => (
              <button
                key={index}
                className={`px-3 py-2 bg-gray-200 rounded-md text-lg font-bold hover:bg-gray-300 ${num === "" ? "invisible" : ""}`}
                onClick={() => num !== "" && handleInput(num.toString())}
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
