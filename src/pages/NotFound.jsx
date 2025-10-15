import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="text-center mt-5">
      <h1>404 - Halaman Tidak Ditemukan</h1>
      <p className="mt-3">
        <Link to="/">Kembali ke Beranda</Link>
      </p>
    </div>
  );
}
