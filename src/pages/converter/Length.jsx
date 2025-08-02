import React, { useEffect, useState } from "react";
import Layout from "../../components/Layout";

const lengthUnits = {
  Meters: {
    Kilometers: 0.001,
    Miles: 0.000621371,
    Inches: 39.3701,
    Feet: 3.28084,
    Centimeters: 100,
    Meters: 1,
  },
  Kilometers: {
    Meters: 1000,
    Miles: 0.621371,
    Inches: 39370.1,
    Feet: 3280.84,
    Centimeters: 100000,
    Kilometers: 1,
  },
  Miles: {
    Meters: 1609.34,
    Kilometers: 1.60934,
    Inches: 63360,
    Feet: 5280,
    Centimeters: 160934,
    Miles: 1,
  },
  Inches: {
    Meters: 0.0254,
    Kilometers: 0.0000254,
    Miles: 0.000015783,
    Feet: 0.0833333,
    Centimeters: 2.54,
    Inches: 1,
  },
  Feet: {
    Meters: 0.3048,
    Kilometers: 0.0003048,
    Miles: 0.000189394,
    Inches: 12,
    Centimeters: 30.48,
    Feet: 1,
  },
  Centimeters: {
    Meters: 0.01,
    Kilometers: 0.00001,
    Miles: 0.0000062137,
    Inches: 0.393701,
    Feet: 0.0328084,
    Centimeters: 1,
  },
};

export default function Length() {
  const [amount, setAmount] = useState("0");
  const [fromUnit, setFromUnit] = useState("Meters");
  const [toUnit, setToUnit] = useState("Kilometers");

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (/^[0-9.]$/.test(event.key)) handleInput(event.key);
      if (event.key === "Backspace") handleBackspace();
      if (event.key === "Enter") event.preventDefault();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [amount]);

  const convertLength = () => {
    const amt = parseFloat(amount) || 0;
    return (amt * lengthUnits[fromUnit][toUnit]).toFixed(2);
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
      <div className="max-w-md mx-auto text-center">
        <div className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="font-semibold">Length</label>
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
                {Object.keys(lengthUnits).map((unit) => (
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
                {Object.keys(lengthUnits).map((unit) => (
                  <option key={unit} value={unit}>
                    {unit}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="bg-gray-100 p-3 rounded-md text-lg font-bold flex gap-5 items-center">
            <span>Converted:</span>
            <span className="text-green-600 text-3xl">{convertLength()}</span>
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
