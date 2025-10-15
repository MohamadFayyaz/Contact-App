import React, { useState } from "react";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet-defaulticon-compatibility";

// 🔹 Sub-komponen yang menangani event klik & drag marker
function LocationMarker({ position, onChange }) {
  const [markerPos, setMarkerPos] = useState(position);

  useMapEvents({
    click(e) {
      const pos = [e.latlng.lat, e.latlng.lng];
      setMarkerPos(pos);
      onChange({ latitude: pos[0], longitude: pos[1] });
    },
  });

  return markerPos ? (
    <Marker
      position={markerPos}
      draggable
      eventHandlers={{
        dragend: (e) => {
          const { lat, lng } = e.target.getLatLng();
          const newPos = [lat, lng];
          setMarkerPos(newPos);
          onChange({ latitude: lat, longitude: lng });
        },
      }}
    />
  ) : null;
}

// 🔹 Komponen utama
export default function MapPicker({ initial = [-6.2, 106.8], onSelect }) {
  return (
    <div style={{ height: "350px", width: "100%", borderRadius: "10px", overflow: "hidden" }}>
      <MapContainer center={initial} zoom={13} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <LocationMarker position={initial} onChange={onSelect} />
      </MapContainer>
    </div>
  );
}
