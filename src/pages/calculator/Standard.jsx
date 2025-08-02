import React, { useState, useEffect } from "react";
import Layout from "../../components/Layout";

export default function Standard() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState("");
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const buttons = [
    "AC",
    "Back",
    "%",
    "/",
    "7",
    "8",
    "9",
    "x",
    "4",
    "5",
    "6",
    "-",
    "1",
    "2",
    "3",
    "+",
    "0",
    ".",
    "=",
  ];

  const handleClick = (value) => {
    setError(null);

    if (value === "AC") {
      setInput("");
      setResult(null);
      setHistory("");
    } else if (value === "Back") {
      setInput((prev) => prev.slice(0, -1));
    } else if (value === "=") {
      try {
        if (input) {
          const finalResult = evaluateExpression(input);
          setResult(finalResult);
          setHistory(`${input} = ${finalResult}`);
          setInput("");
        } else if (history) {
          setResult(evaluateExpression(history.split("=")[0]));
        }
      } catch (e) {
        setError("Invalid Operation");
      }
    } else {
      setInput((prev) => prev + value);
    }
  };

  const handleKeyPress = (e) => {
    const allowedKeys = "0123456789.+-*/";
    if (allowedKeys.includes(e.key)) {
      handleClick(e.key === "*" ? "x" : e.key);
    } else if (e.key === "Enter") {
      handleClick("=");
    } else if (e.key === "Backspace") {
      handleClick("Back");
    } else if (e.key === "Escape") {
      handleClick("AC");
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => window.removeEventListener("keydown", handleKeyPress);
  }, [input, history]);

  return (
    <Layout>
      <div>
        {/* History Display */}
        <div
          className={`text-right text-sm p-2 rounded mb-2 ${
            darkMode ? "bg-gray-700 text-gray-300" : "bg-gray-100 text-gray-600"
          }`}
        >
          {history || "0"}
        </div>

        {/* Input / Result Display */}
        <div
          className={`text-right ${
            error ? "text-red-400" : "text-4xl"
          } font-semibold p-4 rounded mb-4 ${
            darkMode ? "bg-gray-900 text-white" : "bg-black text-white"
          }`}
        >
          {error || input || result || 0}
        </div>
      </div>
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-4 xs:grid-cols-3">
        {buttons.map((button) => (
          <button
            key={button}
            className={`p-2 text-xl rounded-lg shadow font-semibold transition-colors duration-200 ${
              darkMode ? "hover:bg-gray-700" : "hover:bg-gray-300"
            } ${
              button === "="
                ? "bg-blue-500 text-white hover:bg-blue-600"
                : button === "AC" || button === "Back"
                ? "bg-red-400 text-white hover:bg-red-500"
                : ["+", "-", "x", "/"].includes(button)
                ? "bg-yellow-400 text-white hover:bg-yellow-500"
                : "bg-gray-200 text-black hover:bg-gray-300"
            }`}
            onClick={() => handleClick(button)}
          >
            {button}
          </button>
        ))}
      </div>
    </Layout>
  );
}

// Function to evaluate mathematical expressions safely
const evaluateExpression = (expression) => {
  try {
    const sanitizedExpression = expression
      .replace(/x/g, "*")
      .replace(/%/g, "/100")
      .replace(/[^0-9+\-*/().]/g, "");

    const result = Function(`"use strict"; return (${sanitizedExpression})`)();

    if (result === Infinity || isNaN(result)) {
      throw new Error("Invalid Operation");
    }

    return parseFloat(result.toFixed(10));
  } catch (error) {
    throw new Error("Invalid Operation");
  }
};
