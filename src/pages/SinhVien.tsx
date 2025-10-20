import React, { useEffect, useState } from "react";
import { layTatCaSinhVien } from "../api/api2";
import DanhSachSinhVien from "../components/DanhSachSV";
import "../css/SinhVien.css";

interface SinhVien {
  id: number;
  name: string;
  email: string;
}

export default function Bai2_DanhSachSinhVien() {
  const [danhSach, setDanhSach] = useState<SinhVien[]>([]);

  useEffect(() => {
    const layDuLieu = async () => {
      const duLieu = await layTatCaSinhVien();
      setDanhSach(duLieu);
    };
    layDuLieu();
  }, []);

  return (
    <div className="page-container">
      <DanhSachSinhVien danhSach={danhSach} />
    </div>
  );
}
