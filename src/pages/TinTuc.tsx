import React, { useEffect, useState } from "react";
import { layTinTuc } from "../api/api3";
import DanhSachTT from "../components/DanhSachTT";
import "../css/TinTuc.css";

interface TinTuc {
  id: number;
  title: string;
  image_url: string;
  summary: string;
  url: string;
  published_at: string;
}

export default function Bai3_TinTuc() {
  const [tinTuc, setTinTuc] = useState<TinTuc[]>([]);
  const [dangTai, setDangTai] = useState<boolean>(true);

  useEffect(() => {
    const layDuLieu = async () => {
      try {
        const duLieu = await layTinTuc();
        setTinTuc(duLieu);
      } catch (error) {
        console.error("Lỗi khi tải tin tức:", error);
      } finally {
        setDangTai(false);
      }
    };

    layDuLieu();
  }, []);

  return (
    <div className="page-container">
      {dangTai ? <p>Đang tải tin tức...</p> : <DanhSachTT danhSachTin={tinTuc} />}
    </div>
  );
}
