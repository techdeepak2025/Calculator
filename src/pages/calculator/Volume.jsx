import React, { useState, useEffect, useCallback } from "react";
import Layout from "../../components/Layout";

export default function Volume() {
  const [shape, setShape] = useState("cube");
  const [dimensions, setDimensions] = useState({
    length: "",
    width: "",
    height: "",
    radius: "",
  });
  const [volume, setVolume] = useState(null);
  const [activeField, setActiveField] = useState("length");

  const calculateVolume = () => {
    const { length, width, height, radius } = dimensions;
    let result = 0;

    switch (shape) {
      case "cube":
        result = Math.pow(parseFloat(length) || 0, 3);
        break;
      case "sphere":
        result = (4 / 3) * Math.PI * Math.pow(parseFloat(radius) || 0, 3);
        break;
      case "cylinder":
        result =
          Math.PI *
          Math.pow(parseFloat(radius) || 0, 2) *
          (parseFloat(height) || 0);
        break;
      case "cone":
        result =
          (1 / 3) *
          Math.PI *
          Math.pow(parseFloat(radius) || 0, 2) *
          (parseFloat(height) || 0);
        break;
      case "rectangularPrism":
        result =
          (parseFloat(length) || 0) *
          (parseFloat(width) || 0) *
          (parseFloat(height) || 0);
        break;
      default:
        result = 0;
    }
    setVolume(result.toFixed(2));
  };

  const handleInput = (value) => {
    if (value === "." && dimensions[activeField].includes(".")) return; 
    if (!/^\d*\.?\d*$/.test(value)) return;

    setDimensions((prev) => ({
      ...prev,
      [activeField]: prev[activeField] + value,
    }));
  };

  const handleBackspace = () => {
    setDimensions((prev) => ({
      ...prev,
      [activeField]: prev[activeField].slice(0, -1) || "",
    }));
  };

  const handleClear = () => {
    setDimensions({
      length: "",
      width: "",
      height: "",
      radius: "",
    });
    setVolume(null);
  };

  const handleKeyPress = useCallback(
    (event) => {
      if (/^\d*\.?\d*$/.test(event.key)) {
        setDimensions((prev) => ({
          ...prev,
          [activeField]: prev[activeField] + event.key, 
        }));
      } else if (event.key === "Backspace") {
        handleBackspace();
      } else if (event.key === "Enter") {
        calculateVolume();
      }
    },
    [activeField] 
  );

  // Fixing input change handler so it doesn't overwrite
  const handleInputChange = (field, value) => {
    if (/^\d*\.?\d*$/.test(value)) {
      setDimensions((prev) => ({
        ...prev,
        [field]: value,
      }));
    }
  };

  useEffect(() => {
    window.addEventListener("keydown", handleKeyPress);
    return () => {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [handleKeyPress]);

  return (
    <Layout>
      <div className="max-w-md mx-auto text-center">
        <select
          value={shape}
          onChange={(e) => {
            setShape(e.target.value);
            setActiveField(
              e.target.value === "sphere" ||
                e.target.value === "cylinder" ||
                e.target.value === "cone"
                ? "radius"
                : "length"
            );
          }}
          className="border p-2 rounded-md w-full mb-3"
        >
          <option value="cube">Cube</option>
          <option value="sphere">Sphere</option>
          <option value="cylinder">Cylinder</option>
          <option value="cone">Cone</option>
          <option value="rectangularPrism">Rectangular Prism</option>
        </select>

        <div className="flex gap-2 justify-center">
          {(shape === "cube" || shape === "rectangularPrism") && (
            <input
              type="text"
              placeholder="Length"
              value={dimensions.length}
              onFocus={() => setActiveField("length")}
              onChange={(e) => handleInputChange("length", e.target.value)}
              className={`border p-2 rounded-md text-center w-24 ${
                activeField === "length" ? "border-blue-500" : ""
              }`}
            />
          )}
          {shape === "rectangularPrism" && (
            <input
              type="text"
              placeholder="Width"
              value={dimensions.width}
              onFocus={() => setActiveField("width")}
              onChange={(e) => handleInputChange("width", e.target.value)}
              className={`border p-2 rounded-md text-center w-24 ${
                activeField === "width" ? "border-blue-500" : ""
              }`}
            />
          )}
          {(shape === "cylinder" ||
            shape === "cone" ||
            shape === "rectangularPrism") && (
            <input
              type="text"
              placeholder="Height"
              value={dimensions.height}
              onFocus={() => setActiveField("height")}
              onChange={(e) => handleInputChange("height", e.target.value)}
              className={`border p-2 rounded-md text-center w-24 ${
                activeField === "height" ? "border-blue-500" : ""
              }`}
            />
          )}
          {(shape === "sphere" || shape === "cylinder" || shape === "cone") && (
            <input
              type="text"
              placeholder="Radius"
              value={dimensions.radius}
              onFocus={() => setActiveField("radius")}
              onChange={(e) =>
                setDimensions({ ...dimensions, radius: e.target.value })
              }
              className={`border p-2 rounded-md text-center w-24 ${
                activeField === "radius" ? "border-blue-500" : ""
              }`}
            />
          )}
        </div>

        <div className="bg-gray-100 p-3 rounded-md text-lg font-bold mt-3">
          Volume: {volume} cubic units
        </div>

        <button
          onClick={calculateVolume}
          className="mt-4 p-3 bg-blue-500 text-white rounded-md w-full font-bold hover:bg-blue-600"
        >
          Calculate Volume
        </button>

        <div className="flex justify-end gap-2 mt-2">
          <button
            className="py-3 px-12 bg-red-400 text-white rounded-md font-bold hover:bg-red-500"
            onClick={handleClear}
          >
            AC
          </button>
          <button
            className="py-3 px-12 bg-red-400 text-white rounded-md font-bold hover:bg-red-500"
            onClick={handleBackspace}
          >
            ←
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2 mt-2">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 0, "."].map((num) => (
            <button
              key={`num-${num}`}
              className="p-3 bg-gray-200 rounded-md text-lg font-bold hover:bg-gray-300"
              onClick={() => handleInput(num.toString())}
            >
              {num}
            </button>
          ))}
        </div>
      </div>
    </Layout>
  );
}
