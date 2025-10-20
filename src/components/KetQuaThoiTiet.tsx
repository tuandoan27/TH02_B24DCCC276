import React from "react";

interface ThuộcTínhThờiTiết {
  thanhPho: string;
  duLieu: {
    temp_C: string;
    weatherDesc: string;
  };
}

export default function KếtQuảThờiTiết({ thanhPho, duLieu }: ThuộcTínhThờiTiết) {
  return (
    <div className="result-box">
      <h2>Thời tiết tại {thanhPho}</h2>
      <p><strong>Nhiệt độ:</strong> {duLieu.temp_C}°C</p>
      <p><strong>Tình trạng:</strong> {duLieu.weatherDesc}</p>
    </div>
  );
}
export {};