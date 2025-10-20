import React, { useState, useEffect } from "react";
import axios from "axios";
import KetQuaThoiTiet from "../components/KetQuaThoiTiet";
import "../css/ThoiTiet.css";

interface DữLiệuThờiTiết {
  temp_C: string;
  weatherDesc: string;
}

export default function TrangThờiTiết() {
  const [thanhPho, setThanhPho] = useState<string>("");
  const [thoiTiet, setThoiTiet] = useState<DữLiệuThờiTiết | null>(null);
  const [dangTai, setDangTai] = useState<boolean>(false);

  // Lifecycle: theo dõi khi dữ liệu thời tiết thay đổi
  useEffect(() => {
    if (thoiTiet) console.log("Đã cập nhật thời tiết:", thoiTiet);
  }, [thoiTiet]);

  const timKiemThoiTiet = async () => {
    if (!thanhPho.trim()) {
      alert("Vui lòng nhập tên thành phố!");
      return;
    }

    setDangTai(true);
    try {
      const res = await axios.get(`https://wttr.in/${thanhPho}?format=j1`);
      const hienTai = res.data.current_condition[0];
      setThoiTiet({
        temp_C: hienTai.temp_C,
        weatherDesc: hienTai.weatherDesc[0].value,
      });
    } catch (err) {
      alert("Không tìm thấy thông tin cho thành phố này!");
      setThoiTiet(null);
    } finally {
      setDangTai(false);
    }
  };

  return (
    <div className="weather-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Nhập tên thành phố..."
          value={thanhPho}
          onChange={(e) => setThanhPho(e.target.value)}
        />
        <button onClick={timKiemThoiTiet}>Tìm kiếm</button>
      </div>

      {dangTai && <p className="loading">Đang tải dữ liệu...</p>}

      {thoiTiet && (
        <KetQuaThoiTiet thanhPho={thanhPho} duLieu={thoiTiet} />
      )}
    </div>
  );
}
export {};