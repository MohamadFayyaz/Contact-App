import React, { useState, useContext } from "react";
import { Form, Button, Card, Alert, Spinner } from "react-bootstrap";
import { AuthContext } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Simulasi proses login (misal API request)
      await new Promise((resolve) => setTimeout(resolve, 1000));

      await login({ email, password });
      navigate("/contacts");
    } catch (err) {
      setError(err.message || "Login gagal, periksa kembali email dan password Anda.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="mt-5 mx-auto shadow" style={{ maxWidth: 400 }}>
      <Card.Body>
        <h3 className="text-center mb-3">Login</h3>
        {error && <Alert variant="danger">{error}</Alert>}

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={loading}
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <Form.Control
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={loading}
            />
          </Form.Group>

          <Button
            type="submit"
            className="w-100 d-flex align-items-center justify-content-center"
            disabled={loading}
          >
            {loading ? (
              <>
                <Spinner
                  animation="border"
                  size="sm"
                  role="status"
                  className="me-2"
                />
                Sedang masuk...
              </>
            ) : (
              "Masuk"
            )}
          </Button>
        </Form>
      </Card.Body>
    </Card>
  );
}
