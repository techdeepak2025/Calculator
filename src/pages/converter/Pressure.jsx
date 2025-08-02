import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";

const pressureConversionRates = {
  Pascal: {
    Bar: 0.00001,
    Atmosphere: 0.000009869,
    PSI: 0.000145,
    Torr: 0.0075,
    Pascal: 1,
  },
  Bar: {
    Pascal: 100000,
    Atmosphere: 0.9869,
    PSI: 14.5038,
    Torr: 750.06,
    Bar: 1,
  },
  Atmosphere: {
    Pascal: 101325,
    Bar: 1.01325,
    PSI: 14.696,
    Torr: 760,
    Atmosphere: 1,
  },
  PSI: {
    Pascal: 6894.76,
    Bar: 0.06895,
    Atmosphere: 0.06805,
    Torr: 51.7149,
    PSI: 1,
  },
  Torr: {
    Pascal: 133.322,
    Bar: 0.001333,
    Atmosphere: 0.001316,
    PSI: 0.01934,
    Torr: 1,
  },
};

export default function Pressure() {
  const [amount, setAmount] = useState("0");
  const [fromUnit, setFromUnit] = useState("Pascal");
  const [toUnit, setToUnit] = useState("Bar");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (/^[0-9.]$/.test(event.key)) handleInput(event.key);
      if (event.key === "Backspace") handleBackspace();
      if (event.key === "Enter") event.preventDefault();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [amount]);

  const convertPressure = () => {
    const value = parseFloat(amount) || 0;
    return (value * pressureConversionRates[fromUnit][toUnit]).toFixed(2);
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
      <div className="max-w-md mx-auto rounded-lg text-center ">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="font-semibold">Pressure</label>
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
                {Object.keys(pressureConversionRates).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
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
                value={toUnit}
                onChange={(e) => setToUnit(e.target.value)}
                className="border p-2 rounded-md"
              >
                {Object.keys(pressureConversionRates).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-gray-100 p-3 rounded-md text-lg font-bold flex gap-5 items-center">
            <span>Converted:</span>
            <span className="text-green-600 text-3xl">{convertPressure()}</span>
          </div>

          <div className="flex gap-2 justify-end">
            <button
              className="py-2 px-8 bg-red-400 text-white rounded-md font-bold hover:bg-red-500"
              onClick={handleClear}
            >
              C
            </button>
            <button
              className="py-2 px-8 bg-gray-400 text-white rounded-md font-bold hover:bg-gray-500"
              onClick={handleBackspace}
            >
              ←
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, "", 0, "."].map((num, index) => (
              <button
                key={index}
                className={`px-3 py-2 bg-gray-200 rounded-md text-lg font-bold hover:bg-gray-300 ${
                  num === "" ? "invisible" : ""
                }`}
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
