import React, { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Navbar as BsNavbar, Nav, Container, Button, Spinner } from "react-bootstrap";
import { AuthContext } from "../contexts/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false); // ⬅️ Tambahkan state untuk spinner

  const handleLogout = async () => {
    setLoading(true); // 🔄 tampilkan spinner
    try {
      // Simulasi proses async (misalnya clear session)
      await new Promise((resolve) => setTimeout(resolve, 800));
      logout();
      navigate("/login");
    } catch (err) {
      console.error("Logout gagal:", err);
    } finally {
      setLoading(false); // 🧭 hentikan spinner
    }
  };

  return (
    <BsNavbar bg="dark" variant="dark" expand="lg">
      <Container>
        <BsNavbar.Brand as={Link} to="/">
          KontakApp
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            {user && (
              <Nav.Link as={Link} to="/contacts">
                Daftar Kontak
              </Nav.Link>
            )}
          </Nav>

          <Nav>
            {!user ? (
              <>
                <Nav.Link as={Link} to="/login">
                  Login
                </Nav.Link>
                <Nav.Link as={Link} to="/register">
                  Register
                </Nav.Link>
              </>
            ) : (
              <>
                <span className="navbar-text me-3 text-light">
                  {user.email}
                </span>
                <Button
                  variant="outline-light"
                  size="sm"
                  onClick={handleLogout}
                  disabled={loading} // 🔒 disable selama logout
                  className="d-flex align-items-center"
                >
                  {loading ? (
                    <>
                      <Spinner
                        animation="border"
                        size="sm"
                        className="me-2"
                      />
                      Logging out...
                    </>
                  ) : (
                    "Logout"
                  )}
                </Button>
              </>
            )}
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
}
