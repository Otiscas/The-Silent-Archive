/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { HashRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import BoiCanhLichSu from "./pages/BoiCanhLichSu";
import TrienLamDiVat from "./pages/TrienLamDiVat";
import HauQuaTuongNiem from "./pages/HauQuaTuongNiem";

// Suppress benign Framer Motion / React DOM warnings in the browser environment
if (typeof window !== "undefined") {
  const originalError = console.error;
  console.error = (...args: any[]) => {
    if (
      args[0] &&
      (args[0].includes?.("Framer Motion") ||
        args[0].includes?.("React does not recognize") ||
        args[0].includes?.("invalid DOM property"))
    ) {
      return;
    }
    originalError.apply(console, args);
  };
}

export default function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="boi-canh-lich-su" element={<BoiCanhLichSu />} />
          <Route path="trien-lam-di-vat" element={<TrienLamDiVat />} />
          <Route path="hau-qua-tuong-niem" element={<HauQuaTuongNiem />} />
          {/* Fallback route back to root */}
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
