import React, { useContext, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, Form, Button, Alert, Spinner } from "react-bootstrap";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import { ContactsContext } from "../contexts/ContactsContext";

// Ikon marker Leaflet custom
const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function LocationPicker({ position, setPosition }) {
  useMapEvents({
    click(e) {
      setPosition(e.latlng);
    },
  });
  return position ? <Marker position={position} icon={markerIcon} /> : null;
}

export default function ContactForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { create, update } = useContext(ContactsContext);

  const [contact, setContact] = useState({
    name: "",
    phone: "",
    email: "",
    photo: "",
    lat: null,
    lng: null,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // Validasi email sederhana (regex)
  const isValidEmail = (email) => /\S+@\S+\.\S+/.test(email);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContact({ ...contact, [name]: value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Validasi ukuran maksimal 1MB
      if (file.size > 1024 * 1024) {
        setError("Ukuran gambar maksimal 1 MB!");
        return;
      }

      const reader = new FileReader();
      reader.onload = (ev) => {
        setContact({ ...contact, photo: ev.target.result });
      };
      reader.readAsDataURL(file);
      setError(""); // reset error
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validasi wajib isi
    if (!contact.name || !contact.phone || !contact.email) {
      setError("Semua field wajib diisi!");
      return;
    }

    // Validasi format email
    if (!isValidEmail(contact.email)) {
      setError("Format email tidak valid!");
      return;
    }

    // Validasi nomor telepon hanya angka
    if (!/^[0-9]+$/.test(contact.phone)) {
      setError("Nomor telepon hanya boleh berisi angka!");
      return;
    }

    // Validasi lokasi wajib dipilih
    if (contact.lat === null || contact.lng === null) {
      setError("Silakan pilih lokasi pada peta sebelum menyimpan!");
      return;
    }

    setError("");
    setLoading(true);

    try {
      // simulasi proses async (misal call API)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      if (id) {
        update(contact);
      } else {
        create(contact);
      }

      navigate("/contacts");
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan saat menyimpan kontak!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-4">
      <Card className="shadow">
        <Card.Body>
          <h4 className="mb-3">{id ? "Edit Kontak" : "Tambah Kontak"}</h4>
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

            <Button
              type="submit"
              className="w-100 d-flex align-items-center justify-content-center"
              disabled={loading}
            >
              {loading ? (
                <>
                  <Spinner animation="border" size="sm" className="me-2" />
                  {id ? "Menyimpan Perubahan..." : "Menyimpan Kontak..."}
                </>
              ) : id ? (
                "Simpan Perubahan"
              ) : (
                "Simpan Kontak"
              )}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
