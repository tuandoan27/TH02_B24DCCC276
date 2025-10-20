import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import ThoiTiet from "./pages/ThoiTiet";
import SinhVien from "./pages/SinhVien";
import ChiTietSV from "./components/ChiTietSV";
import TinTuc from "./pages/TinTuc";
import DanhSachTT from "./components/DanhSachTT";

import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <nav className="menu">
        <ul>
          <li>
            <Link to="/thoitiet">Bài 1</Link>
          </li>
          <li>
            <Link to="/sinhvien">Bài 2</Link>
          </li>
          <li>
            <Link to="/tinTuc">Bài 3</Link>
          </li>
        </ul>
      </nav>

      <Routes>
        <Route path="/thoitiet" element={<ThoiTiet />} />
        <Route path="/sinhvien" element={<SinhVien />} />
        <Route path="/sinhvien/:id" element={<ChiTietSV />} />
        <Route path="/tintuc" element={<TinTuc />} />
        <Route path="/" element={<ThoiTiet />} />
      </Routes>
    </BrowserRouter>
  );
}
