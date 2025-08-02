import { BrowserRouter, Routes, Route } from "react-router-dom";
import Standard from "./pages/calculator/Standard";
import Currency from "./pages/converter/Currency";
import DateCalculator from "./pages/calculator/DateCalculator";
import Length from "./pages/converter/Length";
import Temperature from "./pages/converter/Temperature";
import Time from "./pages/converter/Time";
import Weight from "./pages/converter/Weight";
import Discount from "./pages/calculator/Discount";
import Finance from "./pages/calculator/Finance";
import Data from "./pages/converter/Data";
import Energy from "./pages/converter/Energy";
import Power from "./pages/converter/Power";
import Pressure from "./pages/converter/Pressure";
import Volume from "./pages/calculator/Volume";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Calculator */}
        <Route path="/" element={<Standard />} />
        <Route path="/date" element={<DateCalculator />} />
        <Route path="/discount" element={<Discount />} />
        <Route path="/finance" element={<Finance />} />
        <Route path="/volume" element={<Volume />} />

        {/* Converter */}
        <Route path="/currency" element={<Currency />} />
        <Route path="/data" element={<Data />} />
        <Route path="/energy" element={<Energy />} />
        <Route path="/length" element={<Length />} />
        <Route path="/power" element={<Power />} />
        <Route path="/pressure" element={<Pressure />} />
        <Route path="/temperature" element={<Temperature />} />
        <Route path="/time" element={<Time />} />
        <Route path="/weight" element={<Weight />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
