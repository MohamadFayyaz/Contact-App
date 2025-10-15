import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Card, Form, Button, Alert } from "react-bootstrap";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";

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
  const { id } = useParams(); // jika ada ID = edit mode
  const [contact, setContact] = useState({
    name: "",
    phone: "",
    email: "",
    photo: "",
    lat: null,
    lng: null,
  });
  const [error, setError] = useState("");

  // Muat data saat edit
  useEffect(() => {
    if (id) {
      const contacts = JSON.parse(localStorage.getItem("contacts") || "[]");
      const found = contacts.find((c) => c.id === parseInt(id));
      if (found) setContact(found);
      else setError("Kontak tidak ditemukan!");
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setContact({ ...contact, [name]: value });
  };

  // Upload foto (preview)
  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setContact({ ...contact, photo: ev.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!contact.name || !contact.phone || !contact.email) {
      setError("Nama, telepon, dan email wajib diisi!");
      return;
    }

    const contacts = JSON.parse(localStorage.getItem("contacts") || "[]");

    if (id) {
      // UPDATE
      const updated = contacts.map((c) =>
        c.id === parseInt(id) ? { ...c, ...contact } : c
      );
      localStorage.setItem("contacts", JSON.stringify(updated));
    } else {
      // CREATE
      const newContact = {
        ...contact,
        id: Date.now(),
      };
      contacts.push(newContact);
      localStorage.setItem("contacts", JSON.stringify(contacts));
    }

    navigate("/contacts");
  };

  return (
    <div className="container mt-4">
      <Card>
        <Card.Body>
          <h4>{id ? "Edit Kontak" : "Tambah Kontak"}</h4>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Nama</Form.Label>
              <Form.Control
                name="name"
                value={contact.name}
                onChange={handleChange}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>No. Telepon</Form.Label>
              <Form.Control
                name="phone"
                value={contact.phone}
                onChange={handleChange}
                required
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
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Foto</Form.Label>
              <Form.Control type="file" accept="image/*" onChange={handlePhotoChange} />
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
                      : [-6.200000, 106.816666] // default Jakarta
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

            <Button type="submit" className="w-100">
              {id ? "Simpan Perubahan" : "Simpan Kontak"}
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </div>
  );
}
