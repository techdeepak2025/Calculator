import React, { useState } from "react";
import Layout from "../../components/Layout";

function Discount() {
  const [originalPrice, setOriginalPrice] = useState("");
  const [discountPercentage, setDiscountPercentage] = useState("");
  const [activeField, setActiveField] = useState("price"); // Track active input

  const calculateDiscount = () => {
    const price = parseFloat(originalPrice) || 0;
    let discount = parseFloat(discountPercentage) || 0;
    if (discount > 100) discount = 100; // Cap discount at 100%
    return ((price * discount) / 100).toFixed(2);
  };

  const calculateFinalPrice = () => {
    const price = parseFloat(originalPrice) || 0;
    const discountAmount = parseFloat(calculateDiscount());
    return (price - discountAmount >= 0 ? price - discountAmount : 0).toFixed(2);
  };

  const keypadNumbers = ["7", "8", "9", "4", "5", "6", "1", "2", "3", "00", "0", "."];

  // Handle manual button entry for price or discount
  const handleButtonPress = (value) => {
    if (value === "C") {
      activeField === "price" ? setOriginalPrice("") : setDiscountPercentage("");
    } else if (value === "←") {
      activeField === "price"
        ? setOriginalPrice((prev) => prev.slice(0, -1))
        : setDiscountPercentage((prev) => prev.slice(0, -1));
    } else {
      if (activeField === "price") {
        setOriginalPrice((prev) => prev + value);
      } else {
        setDiscountPercentage((prev) => prev + value);
      }
    }
  };

  return (
    <Layout>
      <div className="flex flex-col gap-2 bg-white shadow-lg rounded-lg max-w-md mx-auto text-sm ">
        {/* Original Price Input */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700">Original Price (₹)</label>
          <input
            type="text"
            value={originalPrice}
            placeholder="Enter price"
            onChange={(e) => setOriginalPrice(e.target.value.replace(/[^0-9.]/g, ""))}
            onFocus={() => setActiveField("price")} // Set active field
            className={`border p-2 rounded-md font-semibold focus:ring focus:ring-blue-300 ${
              activeField === "price" ? "border-blue-500 border-2" : ""
            }`}
          />
        </div>

        {/* Discount Percentage Input */}
        <div className="flex flex-col">
          <label className="font-semibold text-gray-700">Discount (%)</label>
          <input
            type="text"
            value={discountPercentage}
            onChange={(e) => setDiscountPercentage(e.target.value.replace(/[^0-9.]/g, ""))}
            placeholder="Enter discount %"
            onFocus={() => setActiveField("discount")} // Set active field
            className={`border p-2 rounded-md font-semibold focus:ring focus:ring-blue-300 ${
              activeField === "discount" ? "border-blue-500 border-2" : ""
            }`}
          />
        </div>

        {/* Display Discount Amount & Final Price */}
        <div className="flex flex-col gap-2 bg-gray-100 rounded-md">
          <div className="flex justify-between font-semibold">
            <span>Discount Amount:</span>
            <span className="text-red-500">₹{calculateDiscount()}</span>
          </div>
          <div className="flex justify-between font-semibold text-lg">
            <span className="text-xl">Final Price:</span>
            <span className="text-green-500 text-2xl font-bold">₹{calculateFinalPrice()}</span>
          </div>
        </div>

        {/* Clear & Backspace Buttons in Separate Row */}
        <div className="flex justify-end gap-2">
          <button
            className="w-1/3 py-2 bg-red-500 text-white font-semibold rounded-md hover:bg-red-600 transition"
            onClick={() => handleButtonPress("C")}
          >
            AC
          </button>
          <button
            className="w-1/3 py-2 bg-gray-500 text-white font-semibold rounded-md hover:bg-gray-600 transition"
            onClick={() => handleButtonPress("←")}
          >
            ←
          </button>
        </div>

        {/* Keypad for Number Input */}
        <div className="grid grid-cols-3 gap-2">
          {keypadNumbers.map((num) => (
            <button
              key={num}
              className="py-1 text-lg font-semibold bg-gray-300 text-black rounded-md hover:bg-gray-400 transition"
              onClick={() => handleButtonPress(num)}
            >
              {num}
            </button>
          ))}
        </div>
      </div>
    </Layout>
  );
}

export default Discount;