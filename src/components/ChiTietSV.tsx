import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { laySinhVienTheoId } from "../api/api2";
import "../css/SinhVien.css";

interface SinhVien {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string };
  address: { city: string };
}

export default function ChiTietSinhVien() {
  const { id } = useParams();
  const [sv, setSv] = useState<SinhVien | null>(null);

  useEffect(() => {
    const layDuLieu = async () => {
      const duLieu = await laySinhVienTheoId(id || "");
      setSv(duLieu);
    };
    layDuLieu();
  }, [id]);

  if (!sv) return <p>Đang tải dữ liệu...</p>;

  return (
    <div className="student-detail">
      <h2>Thông tin chi tiết sinh viên</h2>
      <p><strong>Họ tên:</strong> {sv.name}</p>
      <p><strong>Email:</strong> {sv.email}</p>
      <p><strong>Điện thoại:</strong> {sv.phone}</p>
      <p><strong>Thành phố:</strong> {sv.address.city}</p>
      <p><strong>Công ty:</strong> {sv.company.name}</p>
      <p><strong>Website:</strong> {sv.website}</p>

      <Link to="/" className="back-btn">⬅ Quay lại danh sách</Link>
    </div>
  );
}
