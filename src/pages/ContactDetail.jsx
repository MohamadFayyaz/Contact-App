import React, { useEffect, useState, useContext } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Card, Button, Alert } from "react-bootstrap";
import { MapContainer, TileLayer, Marker } from "react-leaflet";
import L from "leaflet";
import { AuthContext } from "../contexts/AuthContext"; // 🔹 Tambahkan ini

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function ContactDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext); // 🔹 Ambil user login
  const [contact, setContact] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) {
      setError("Anda harus login untuk melihat detail kontak.");
      return;
    }

    // 🔹 Gunakan key sesuai user login
    const storageKey = `contacts_${user.email}`;
    const contacts = JSON.parse(localStorage.getItem(storageKey) || "[]");

    const found = contacts.find((c) => c.id === id);
    if (found) setContact(found);
    else setError("Kontak tidak ditemukan!");
  }, [id, user]);

  if (error)
    return (
      <div className="container mt-5 text-center">
        <Alert variant="danger">{error}</Alert>
        <Button as={Link} to="/contacts">
          Kembali ke Daftar
        </Button>
      </div>
    );

  if (!contact) return <p className="text-center mt-5">Memuat data...</p>;

  return (
    <div className="container mt-4">
      <Card className="shadow">
        <Card.Body>
          <div className="d-flex align-items-start">
            {contact.photo && (
              <img
                src={contact.photo}
                alt={contact.name}
                style={{
                  width: 120,
                  height: 120,
                  objectFit: "cover",
                  borderRadius: "10px",
                  marginRight: "20px",
                }}
              />
            )}
            <div>
              <h3>{contact.name}</h3>
              <p className="mb-1">
                📞 <strong>Telepon:</strong> {contact.phone}
              </p>
              <p className="mb-1">
                ✉️ <strong>Email:</strong> {contact.email}
              </p>
              {contact.lat && contact.lng && (
                <p className="mb-2 text-muted">
                  📍 Lokasi: {contact.lat.toFixed(5)}, {contact.lng.toFixed(5)}
                </p>
              )}
              <div className="mt-3">
                <Button
                  variant="warning"
                  className="me-2"
                  onClick={() => navigate(`/contacts/edit/${contact.id}`)}
                >
                  Edit
                </Button>
                <Button variant="secondary" as={Link} to="/contacts">
                  Kembali
                </Button>
              </div>
            </div>
          </div>

          {contact.lat && contact.lng && (
            <div className="mt-4" style={{ height: "300px", borderRadius: 8, overflow: "hidden" }}>
              <MapContainer
                center={[contact.lat, contact.lng]}
                zoom={15}
                style={{ height: "100%", width: "100%" }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={[contact.lat, contact.lng]} icon={markerIcon} />
              </MapContainer>
            </div>
          )}
        </Card.Body>
      </Card>
    </div>
  );
}
