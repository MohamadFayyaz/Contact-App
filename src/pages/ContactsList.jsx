import React, { useContext, useState } from "react";
import { Card, Button, Table, Modal } from "react-bootstrap";
import { Link } from "react-router-dom";
import { ContactsContext } from "../contexts/ContactsContext";

export default function ContactsList() {
  const { contacts, remove } = useContext(ContactsContext);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const handleDelete = (id) => {
    remove(id); // 🔥 panggil fungsi dari context
    setConfirmDelete(null);
  };

  return (
    <div className="container mt-4">
      <Card>
        <Card.Body>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <h4>Daftar Kontak</h4>
            <Button as={Link} to="/contacts/new">
              + Tambah Kontak
            </Button>
          </div>

          {contacts.length === 0 ? (
            <p className="text-muted">Belum ada kontak tersimpan.</p>
          ) : (
            <Table striped bordered hover responsive>
              <thead>
                <tr>
                  <th>Foto</th>
                  <th>Nama</th>
                  <th>Telepon</th>
                  <th>Email</th>
                  <th>Lokasi</th>
                  <th>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {contacts.map((c) => (
                  <tr key={c.id}>
                    <td>
                      {c.photo ? (
                        <img
                          src={c.photo}
                          alt={c.name}
                          style={{
                            width: 50,
                            height: 50,
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                        />
                      ) : (
                        "—"
                      )}
                    </td>
                    <td>{c.name}</td>
                    <td>{c.phone}</td>
                    <td>{c.email}</td>
                    <td>
                      {c.lat && c.lng ? (
                        <a
                          href={`https://www.google.com/maps?q=${c.lat},${c.lng}`}
                          target="_blank"
                          rel="noreferrer"
                        >
                          Lihat Peta
                        </a>
                      ) : (
                        "-"
                      )}
                    </td>
                    <td>
                      <Button
                        as={Link}
                        to={`/contacts/${c.id}`}
                        variant="info"
                        size="sm"
                        className="me-2 text-white"
                      >
                        Detail
                      </Button>
                      <Button
                        as={Link}
                        to={`/contacts/edit/${c.id}`}
                        variant="warning"
                        size="sm"
                        className="me-2"
                      >
                        Edit
                      </Button>
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => setConfirmDelete(c)}
                      >
                        Hapus
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}

          {/* Modal Konfirmasi Hapus */}
          <Modal show={!!confirmDelete} onHide={() => setConfirmDelete(null)}>
            <Modal.Header closeButton>
              <Modal.Title>Konfirmasi Hapus</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              Apakah Anda yakin ingin menghapus kontak{" "}
              <strong>{confirmDelete?.name}</strong>?
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={() => setConfirmDelete(null)}>
                Batal
              </Button>
              <Button
                variant="danger"
                onClick={() => handleDelete(confirmDelete.id)}
              >
                Hapus
              </Button>
            </Modal.Footer>
          </Modal>
        </Card.Body>
      </Card>
    </div>
  );
}
