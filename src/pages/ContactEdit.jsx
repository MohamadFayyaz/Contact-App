import React, { useContext, useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { Card, Form, Button, Alert, Spinner } from "react-bootstrap";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { ContactsContext } from "../contexts/ContactsContext";

// 🔹 Ikon marker Leaflet
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

// 🔹 Komponen untuk memilih lokasi di peta
function LocationPicker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });
  return position ? <Marker position={position} icon={markerIcon} /> : null;
}

export default function ContactEdit() {
  const { contacts, update } = useContext(ContactsContext);
  const { id } = useParams();
  const navigate = useNavigate();

  const [contact, setContact] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔹 Ambil data kontak dari context berdasarkan ID
  useEffect(() => {
    // Jika contacts masih null atau kosong, tunggu dulu
    if (!contacts || contacts.length === 0) {
      setContact(null);
      setError(""); // jangan langsung set error
      return;
    }

    const found = contacts.find((c) => c.id === id);

    if (found) {
      setContact(found);
      setError("");
    } else {
      setContact(null);
      setError("Kontak tidak ditemukan!");
    }
  }, [id, contacts]);

  // 🔹 Fungsi validasi email sederhana
  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  // 🔹 Event perubahan input teks
  const handleChange = (e) => {
    const { name, value } = e.target;
    setContact({ ...contact, [name]: value });
  };

  // 🔹 Upload dan validasi foto
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 1024 * 1024) {
        setError("Ukuran gambar maksimal 1 MB!");
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        setContact({ ...contact, photo: ev.target.result });
      };
      reader.readAsDataURL(file);
      setError("");
    }
  };

  // 🔹 Saat form disubmit
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!contact) return;

    // Validasi input
    if (!contact.name || !contact.phone || !contact.email) {
      setError("Semua field wajib diisi!");
      return;
    }

    if (!isValidEmail(contact.email)) {
      setError("Format email tidak valid!");
      return;
    }

    if (!/^[0-9]+$/.test(contact.phone)) {
      setError("Nomor telepon hanya boleh berisi angka!");
      return;
    }

    if (contact.lat === null || contact.lng === null) {
      setError("Silakan pilih lokasi di peta!");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // simulasi proses async
      await new Promise((resolve) => setTimeout(resolve, 1000));

      update(contact);
      navigate("/contacts");
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat memperbarui kontak!");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 Jika kontak tidak ditemukan
  if (error === "Kontak tidak ditemukan!") {
    return (
      <div className="container mt-5 text-center">
        <h2 className="text-danger mb-3">Kontak Tidak Ditemukan</h2>
        <p className="text-muted mb-4">
          Data dengan ID <code>{id}</code> tidak tersedia di sistem.
        </p>
        <Link to="/contacts" className="btn btn-primary">
          Kembali ke Daftar Kontak
        </Link>
      </div>
    );
  }

  if (!contact) return <p className="text-center mt-5">Memuat data kontak...</p>;

  return (
    <div className="container mt-4">
      <Card className="shadow">
        <Card.Body>
          <h4 className="mb-3">Edit Kontak</h4>
          {error && <Alert variant="danger">{error}</Alert>}

          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nama</Form.Label>
              <Form.Control
                name="name"
                value={contact.name}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>No. Telepon</Form.Label>
              <Form.Control
                name="phone"
                value={contact.phone}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={contact.email}
                onChange={handleChange}
                required
                disabled={loading}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Foto</Form.Label>
              <Form.Control
                type="file"
                accept="image/*"
                onChange={handlePhotoChange}
                disabled={loading}
              />
              {contact.photo && (
                <img
                  src={contact.photo}
                  alt="preview"
                  className="mt-2"
                  style={{ width: 120, borderRadius: 10 }}
                />
              )}
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Pilih Lokasi di Peta</Form.Label>
              <div style={{ height: "300px", borderRadius: 8, overflow: "hidden" }}>
                <MapContainer
                  center={
                    contact.lat && contact.lng
                      ? [contact.lat, contact.lng]
                      : [-6.200000, 106.816666]
                  }
                  zoom={13}
                  style={{ height: "100%", width: "100%" }}
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <LocationPicker
                    position={
                      contact.lat && contact.lng
                        ? { lat: contact.lat, lng: contact.lng }
                        : null
                    }
                    setPosition={(pos) =>
                      setContact({ ...contact, lat: pos.lat, lng: pos.lng })
                    }
                  />
                </MapContainer>
              </div>
              {contact.lat && contact.lng && (
                <p className="mt-2 text-muted">
                  📍 Lokasi: {contact.lat.toFixed(5)}, {contact.lng.toFixed(5)}
                </p>
              )}
            </Form.Group>

            <div className="d-flex gap-2">
              <Button
                variant="secondary"
                onClick={() => navigate("/contacts")}
                disabled={loading}
                className="w-50"
              >
                Batal
              </Button>
              <Button
                type="submit"
                className="w-50 d-flex align-items-center justify-content-center"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Spinner animation="border" size="sm" className="me-2" />
                    Menyimpan Perubahan...
                  </>
                ) : (
                  "Simpan Perubahan"
                )}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
