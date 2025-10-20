import React from "react";
import { Link } from "react-router-dom";
import "../css/SinhVien.css";

interface SinhVien {
  id: number;
  name: string;
  email: string;
}

interface Props {
  danhSach: SinhVien[];
}

export default function DanhSachSinhVien({ danhSach }: Props) {
  return (
    <div className="student-list">
      <h2>Danh sách sinh viên</h2>
      <ul>
        {danhSach.map((sv) => (
          <li key={sv.id}>
            <Link to={`/sinhvien/${sv.id}`}>
              <strong>{sv.name}</strong> <br />
              <span>{sv.email}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
