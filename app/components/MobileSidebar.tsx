"use client";

import Link from "next/link";
import { useAuth } from "@/app/context/AuthContext";
import { useCart } from "@/app/context/CartContext";

type Props = {
  isOpen: boolean;
  onClose: () => void;
};

export default function MobileSidebar({ isOpen, onClose }: Props) {
  const { user, logout } = useAuth();
  const { items } = useCart();

  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <>
      {/* ================= OVERLAY ================= */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.4)",
          zIndex: 1000,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.3s ease",
        }}
      />

      {/* ================= SIDEBAR ================= */}
      <aside
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "100vh",
          width: "280px",
          background: "#fff",
          zIndex: 1001,
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 0.3s ease",
          padding: "2rem 1.5rem",
          boxShadow: "4px 0 20px rgba(0,0,0,0.15)",
        }}
      >
        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "1rem",
            right: "1rem",
            fontSize: "2rem",
            background: "none",
            border: "none",
            cursor: "pointer",
            color: "#D81B60",
          }}
        >
          ×
        </button>

        {/* MENU */}
        <nav
          style={{
            marginTop: "3rem",
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
            fontWeight: 700,
          }}
        >
          {/* ============ VISITEUR ============ */}
          {!user && (
            <>
              <Link href="/" style={linkStyle} onClick={onClose}>
                Boutique
              </Link>
              <Link href="/contact" style={linkStyle} onClick={onClose}>
                Contact
              </Link>
              <Link href="/about" style={linkStyle} onClick={onClose}>
                À propos
              </Link>

              <Link href="/register" style={loginBtn} onClick={onClose}>
                Sinscrire
              </Link>
              <Link href="/login" style={loginBtn} onClick={onClose}>
                Connexion
              </Link>
            </>
          )}

          {/* ============ CONNECTÉ ============ */}
          {user && (
            <>
              <Link href="/client" style={linkStyle} onClick={onClose}>
                Boutique
              </Link>

              <Link
                href="/client/Checkout"
                style={{ ...linkStyle, position: "relative" }}
                onClick={onClose}
              >
                Panier
                {totalQty > 0 && <span style={badge}>{totalQty}</span>}
              </Link>

              <Link
                href="/client/my-orders"
                style={linkStyle}
                onClick={onClose}
              >
                Mes commandes
              </Link>

              {user.role === "ADMIN" ? (
                <Link
                  href="/admin/dashboard"
                  style={linkStyle}
                  onClick={onClose}
                >
                  Admin
                </Link>
              ) : (
                <Link
                  href="/client/favorite"
                  style={linkStyle}
                  onClick={onClose}
                >
                  Mes favoris
                </Link>
              )}

              <button
                onClick={() => {
                  logout();
                  onClose();
                }}
                style={logoutBtn}
              >
                Déconnexion
              </button>
            </>
          )}
        </nav>
      </aside>
    </>
  );
}

/* ================= STYLES ================= */

const linkStyle = {
  color: "#FF1493",
  textDecoration: "none",
  fontSize: "1.1rem",
  letterSpacing: "1px",
};

const loginBtn = {
  background: "linear-gradient(135deg, #FF1493, #FF69B4)",
  color: "white",
  padding: "0.8rem 2rem",
  borderRadius: "999px",
  fontWeight: 800,
  textDecoration: "none",
  textAlign: "center" as const,
  boxShadow: "0 8px 25px rgba(255,20,147,0.35)",
};

const logoutBtn = {
  ...loginBtn,
  border: "none",
  cursor: "pointer",
};

const badge = {
  position: "absolute" as const,
  top: "-10px",
  right: "-14px",
  background: "#FF1493",
  color: "white",
  width: "20px",
  height: "20px",
  borderRadius: "50%",
  fontSize: "0.7rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};
