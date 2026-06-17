import { useState, useEffect } from "react";
import { Link, Outlet, useLocation } from "react-router-dom";
import { ShoppingBag, Settings } from "lucide-react";
import { useAuth } from "../contexts/AuthContext";
import { useCarrinho } from "../contexts/CarrinhoContext";
import AuthModal from "./AuthModal";
import CarrinhoModal from "./CarrinhoModal";

export default function Layout() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const { user, logout, setShowAuth, isAdmin } = useAuth();
  const { totalItems, setShowCart } = useCarrinho();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/produtos", label: "Produtos" },
  ];

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const updateMobile = () => {
      setIsMobile(media.matches);
      if (!media.matches) {
        setMenuOpen(false);
      }
    };
    updateMobile();
    media.addEventListener("change", updateMobile);
    return () => media.removeEventListener("change", updateMobile);
  }, []);

  useEffect(() => {
    const closeMenuOnRouteChange = () => setMenuOpen(false);
    closeMenuOnRouteChange();
  }, [location.pathname]);


  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column", background: "#fafafa" }}>
      <header
        style={{
          background: "#fff",
          padding: "0 32px",
          borderBottom: "1px solid #eee",
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <div
          style={{
            maxWidth: "1200px",
            margin: "0 auto",
            display: "flex",
            alignItems: isMobile ? "flex-start" : "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: isMobile ? "14px" : 0,
            height: isMobile ? "auto" : "64px",
            padding: isMobile ? "12px 0" : 0,
          }}
        >
          <Link to="/" style={{ textDecoration: "none" }}>
            <h1
              style={{
                fontSize: "1.4rem",
                fontWeight: 700,
                color: "#1a1a1a",
                letterSpacing: "-0.5px",
                margin: 0,
              }}
            >
              Pisantes CWB
            </h1>
          </Link>

          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            style={{
              display: isMobile ? "inline-flex" : "none",
              alignItems: "center",
              justifyContent: "center",
              width: "42px",
              height: "42px",
              borderRadius: "12px",
              border: "1px solid #ddd",
              background: "#fff",
              cursor: "pointer",
              color: "#1a1a1a",
              padding: 0,
            }}
            aria-label="Abrir menu"
          >
            <span
              style={{
                display: "flex",
                flexDirection: "column",
                gap: "4px",
                width: "18px",
              }}
            >
              <span style={{ display: "block", width: "100%", height: "2px", background: "#1a1a1a", borderRadius: "2px", transition: "all 0.2s ease" }} />
              <span style={{ display: "block", width: "100%", height: "2px", background: "#1a1a1a", borderRadius: "2px", transition: "all 0.2s ease" }} />
              <span style={{ display: "block", width: "100%", height: "2px", background: "#1a1a1a", borderRadius: "2px", transition: "all 0.2s ease" }} />
            </span>
          </button>

          <div
            style={{
              display: isMobile ? (menuOpen ? "flex" : "none") : "flex",
              alignItems: "center",
              gap: "8px",
              width: isMobile ? "100%" : "auto",
              flexDirection: isMobile ? "column" : "row",
            }}
          >
            <nav
              style={{
                display: isMobile ? (menuOpen ? "flex" : "none") : "flex",
                flexDirection: isMobile ? "column" : "row",
                gap: "4px",
                marginRight: isMobile ? 0 : "12px",
                width: isMobile ? "100%" : "auto",
                background: isMobile ? "#fff" : "transparent",
                borderRadius: isMobile ? "18px" : undefined,
                padding: isMobile ? "12px" : 0,
                boxShadow: isMobile ? "0 18px 48px rgba(0,0,0,0.08)" : undefined,
                position: isMobile ? "relative" : undefined,
                zIndex: isMobile ? 95 : undefined,
              }}
            >
              {navLinks.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    style={{
                      textDecoration: "none",
                      color: isActive ? "#1a1a1a" : "#999",
                      fontWeight: isActive ? 600 : 400,
                      fontSize: "0.9rem",
                      padding: "10px 14px",
                      borderRadius: "12px",
                      background: isActive ? "#f0f0f0" : "transparent",
                      transition: "all 0.2s ease",
                      width: isMobile ? "100%" : "auto",
                      textAlign: isMobile ? "center" : "left",
                    }}
                    onClick={() => {
                      if (isMobile) setMenuOpen(false);
                    }}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", width: isMobile ? "100%" : "auto" }}>
              {isAdmin && (
                <Link
                  to="/admin"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    padding: "10px 14px",
                    color: location.pathname === "/admin" ? "#1a1a1a" : "#999",
                    transition: "color 0.2s ease",
                    borderRadius: "12px",
                    background: isMobile ? "#f7f7f7" : "transparent",
                    width: isMobile ? "100%" : "auto",
                    justifyContent: isMobile ? "center" : "flex-start",
                  }}
                >
                  <Settings size={20} strokeWidth={1.8} />
                  <span style={{ marginLeft: "8px", fontSize: "0.9rem" }}>Admin</span>
                </Link>
              )}

              <button
                onClick={() => setShowCart(true)}
                style={{
                  position: "relative",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "10px 14px",
                  color: "#1a1a1a",
                  display: "flex",
                  alignItems: "center",
                  borderRadius: "12px",
                  width: isMobile ? "100%" : "auto",
                  justifyContent: isMobile ? "center" : "flex-start",
                }}
              >
                <ShoppingBag size={22} strokeWidth={1.8} />
                {totalItems > 0 && (
                  <span
                    style={{
                      position: "absolute",
                      top: "0",
                      right: "2px",
                      background: "#1a1a1a",
                      color: "#fff",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      width: "18px",
                      height: "18px",
                      borderRadius: "50%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {totalItems}
                  </span>
                )}
              </button>

              {user ? (
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginLeft: isMobile ? 0 : "4px", width: isMobile ? "100%" : "auto", justifyContent: isMobile ? "center" : "flex-start", flexWrap: "wrap" }}>
                  <span style={{ fontSize: "0.85rem", color: "#666", fontWeight: 500 }}>
                    {user.nome.split(" ")[0]}
                    {isAdmin && (
                      <span style={{ fontSize: "0.7rem", color: "#999", marginLeft: "4px" }}>(admin)</span>
                    )}
                  </span>
                  <button
                    onClick={logout}
                    style={{
                      background: "none",
                      border: "1px solid #ddd",
                      padding: "8px 14px",
                      borderRadius: "8px",
                      fontSize: "0.8rem",
                      cursor: "pointer",
                      color: "#888",
                      fontFamily: "'Quicksand', sans-serif",
                    }}
                  >
                    Sair
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setShowAuth(true)}
                  style={{
                    background: "#1a1a1a",
                    color: "#fff",
                    border: "none",
                    padding: "10px 18px",
                    borderRadius: "12px",
                    fontSize: "0.95rem",
                    fontWeight: 600,
                    cursor: "pointer",
                    fontFamily: "'Quicksand', sans-serif",
                    marginLeft: "4px",
                    width: isMobile ? "100%" : "auto",
                  }}
                >
                  Entrar
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main style={{ flex: 1, maxWidth: "1200px", margin: "0 auto", padding: "32px 20px", width: "100%" }}>
        <Outlet />
      </main>

      <footer
        style={{
          textAlign: "center",
          padding: "24px 20px",
          borderTop: "1px solid #eee",
          background: "#fff",
          color: "#bbb",
          fontSize: "0.8rem",
          letterSpacing: "0.5px",
        }}
      >
        <p style={{ margin: 0 }}>Pisantes CWB &mdash; PUCPR 2026</p>
      </footer>

      <AuthModal />
      <CarrinhoModal />
    </div>
  );
}
