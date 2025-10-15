import React, { useContext, useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ContactsContext } from "../contexts/ContactsContext";

export default function ContactEdit() {
  const { contacts, update } = useContext(ContactsContext);
  const { id } = useParams(); // ambil id dari URL
  const navigate = useNavigate();

  // cari data kontak berdasarkan id
  const existingContact = contacts.find((c) => c.id === id);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
  });

  // Load data lama saat pertama kali render
  useEffect(() => {
    if (existingContact) {
      setFormData({
        name: existingContact.name || "",
        email: existingContact.email || "",
        phone: existingContact.phone || "",
        address: existingContact.address || "",
      });
    }
  }, [existingContact]);

  // Handler input perubahan
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handler submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedContact = {
      ...existingContact,
      ...formData,
      updatedAt: new Date().toISOString(),
    };

    update(updatedContact);
    alert("Kontak berhasil diperbarui!");
    navigate("/contacts");
  };

  if (!existingContact) {
    return (
      <div className="container mt-4">
        <div className="alert alert-danger">
          Data kontak tidak ditemukan 😢
        </div>
        <button className="btn btn-secondary" onClick={() => navigate("/contacts")}>
          Kembali
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-header bg-primary text-white">
          <h4 className="mb-0">Edit Kontak</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Nama</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Nomor Telepon</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Alamat</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                className="form-control"
                rows="3"
              ></textarea>
            </div>

            <div className="d-flex justify-content-between">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/contacts")}
              >
                Batal
              </button>
              <button type="submit" className="btn btn-success">
                Simpan Perubahan
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
