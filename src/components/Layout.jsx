import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { IoSunnyOutline, IoMoonOutline } from "react-icons/io5";
import Menu from "./Menu";

export default function Layout({ children }) {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState("");
  const [error, setError] = useState(null);
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const location = useLocation();

  const getCalculatorName = () => {
    const routeToNameMap = {
      "/": "Standard Calculator",
      "/date": "Date Calculator",
      "/discount": "Discount Calculator",
      "/finance": "Finance Calculator",
      "/volume": "Volume Calculator",
      "/currency": "Currency Converter",
      "/data": "Data Converter",
      "/energy": "Energy Converter",
      "/length": "Length Converter",
      "/power": "Power Converter",
      "/pressure": "Pressure Converter",
      "/temperature": "Temperature Converter",
      "/time": "Time Converter",
      "/weight": "Weight Converter",
    };
    return routeToNameMap[location.pathname] || "Calculator";
  };

  const handleClick = (value) => {
    setError(null);

    switch (value) {
      case "AC":
        setInput("");
        setResult(null);
        setHistory("");
        break;
      case "Back":
        setInput((prev) => prev.slice(0, -1));
        break;
      case "=":
        try {
          if (input) {
            const finalResult = evaluateExpression(input);
            setResult(finalResult);
            setHistory(`${input} = ${finalResult}`);
            setInput("");
          } else if (history) {
            const prevExpression = history.split(" = ")[0];
            const finalResult = evaluateExpression(prevExpression);
            setResult(finalResult);
            setHistory(`${prevExpression} = ${finalResult}`);
          }
        } catch (e) {
          setError("Invalid Operation");
        }
        break;
      default:
        setInput((prev) => prev + value);
        break;
    }
  };

  const handleKeyPress = (e) => {
    const allowedKeys = "0123456789.+-*/()";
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
    <div
      className={`flex h-screen justify-center items-center transition-colors duration-300 ${
        darkMode ? "bg-gray-900" : "bg-gradient-to-br from-gray-100 to-blue-200"
      }`}
    >
      <div
        className={`border w-96 h-145 rounded-2xl shadow-xl transition-all duration-300 ${
          darkMode ? "bg-gray-800 text-white" : "bg-white text-black"
        }`}
      >
        <div className="flex justify-between items-center bg-blue-400 rounded-t-2xl">
          <Menu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
          <h1 className="font-semibold text-xl cursor-default">
            {getCalculatorName()}
          </h1>
          <div className="mb-4 flex justify-between items-center">
            <button
              onClick={() => setDarkMode((prev) => !prev)}
              className="text-sm px-3 py-1 cursor-pointer"
            >
              {darkMode ? <IoSunnyOutline /> : <IoMoonOutline />}
            </button>
          </div>
        </div>
        <div className="px-5 py-3">{children}</div>
      </div>
    </div>
  );
}

// Helper function to evaluate mathematical expressions
const evaluateExpression = (expression) => {
  try {
    const sanitizedExpression = expression
      .replace(/x/g, "*")
      .replace(/[^0-9+\-*/().]/g, "");

    const result = Function(`"use strict"; return (${sanitizedExpression})`)();

    if (!isFinite(result) || isNaN(result)) {
      throw new Error("Invalid Operation");
    }

    return parseFloat(result.toFixed(10));
  } catch (error) {
    throw new Error("Invalid Operation");
  }
};
