import React from "react";
import "../css/TinTuc.css";

interface TinTuc {
  id: number;
  title: string;
  image_url: string;
  summary: string;
  url: string;
  published_at: string;
}

interface Props {
  danhSachTin: TinTuc[];
}

export default function DanhSachTinTuc({ danhSachTin }: Props) {
  return (
    <div className="news-list">
      <h2>Tin tức</h2>
      {danhSachTin.map((tin) => (
        <div key={tin.id} className="news-card">
          <img src={tin.image_url} alt={tin.title} className="news-image" />
          <div className="news-content">
            <h3>{tin.title}</h3>
            <p className="summary">{tin.summary}</p>
            <p className="date">
                Ngày đăng: {new Date(tin.published_at).toLocaleDateString()}
            </p>
            <a
              href={tin.url}
              target="_blank"
              rel="noopener noreferrer"
              className="news-link"
            >
                Xem tin gốc
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
