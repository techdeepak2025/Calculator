import React, { useState } from "react";
import Layout from "../../components/Layout";

export default function DateCalculator() {
  const [date1, setDate1] = useState("");
  const [date2, setDate2] = useState("");
  const [result, setResult] = useState("");

  // Function to calculate the difference in Years, Months, and Days
  const calculateDifference = () => {
    if (!date1 || !date2) {
      setResult("⚠️ Please select both dates.");
      return;
    }

    let d1 = new Date(date1);
    let d2 = new Date(date2);

    if (d1 > d2) {
      setResult("⚠️ First date should be earlier than the second date.");
      return;
    }

    let years = d2.getFullYear() - d1.getFullYear();
    let months = d2.getMonth() - d1.getMonth();
    let days = d2.getDate() - d1.getDate();

    if (days < 0) {
      months -= 1;
      let prevMonthDays = new Date(d2.getFullYear(), d2.getMonth(), 0).getDate();
      days += prevMonthDays;
    }

    if (months < 0) {
      years -= 1;
      months += 12;
    }

    setResult(`${years} Years, ${months} Months, ${days} Days`);
  };

  return (
    <Layout>
      <div className="max-w-md mx-auto space-y-4">

        {/* Select First Date */}
        <div>
          <label className="block font-medium">Select First Date:</label>
          <input
            type="date"
            className="w-full p-2 border rounded"
            value={date1}
            onChange={(e) => setDate1(e.target.value)}
          />
        </div>

        {/* Select Second Date */}
        <div>
          <label className="block font-medium">Select Second Date:</label>
          <input
            type="date"
            className="w-full p-2 border rounded"
            value={date2}
            onChange={(e) => setDate2(e.target.value)}
          />
          <button
            className="mt-2 p-2 bg-blue-500 text-white rounded w-full hover:bg-blue-700 transition"
            onClick={calculateDifference}
          >
          Calculate Difference
          </button>
        </div>

        {/* Display Result */}
        {result && (
          <div className="mt-4 p-3 bg-gray-200 rounded text-center text-lg font-semibold">
            {result}
          </div>
        )}
      </div>
    </Layout>
  );
}