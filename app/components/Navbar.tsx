"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/app/context/CartContext";
import { useAuth } from "@/app/context/AuthContext";

export default function Navbar() {
  const { items } = useCart();
  const totalQty = items.reduce((sum, i) => sum + i.qty, 0);
  const { user, logout } = useAuth();

  return (
    <nav style={navStyle}>
      <div style={containerStyle}>
        {/* ================= LOGO ================= */}
        <Link href="/" style={{ textDecoration: "none" }}>
          <div style={logoWrapper}>
            <div style={logoContainer}>
              <Image
                src="/theMtouch.png"
                alt="The M Touch"
                fill
                priority
                style={{
                  objectFit: "contain"
                }}
              />
            </div>
          </div>
        </Link>

        {/* ================= RIGHT ================= */}
        <div style={rightStyle}>
          {/* ===== NON CONNECTÉ ===== */}
          {!user && (
            <>
              <Link href="/" style={linkStyle}>
                Boutique
              </Link>
              <Link href="/contact" style={linkStyle}>
                Contact
              </Link>
              <Link href="/about" style={linkStyle}>
                À propos
              </Link>
              <Link href="/register" style={loginBtn}>
                Sinscrire
              </Link>
              <Link href="/login" style={loginBtn}>
                Connexion
              </Link>
            </>
          )}

          {/* ===== CONNECTÉ ===== */}
          {user && (
            <>
              <Link href="/client" style={linkStyle}>
                BOUTIQUE
              </Link>

              <Link
                href="/client/Checkout"
                style={{ ...linkStyle, position: "relative" }}
              >
                PANIER
                {totalQty > 0 && <span style={badge}>{totalQty}</span>}
              </Link>
              <Link
                href="/client/my-orders"
                style={{ ...linkStyle, position: "relative" }}
              >
                Mes Commandes
                {totalQty > 0 && <span style={badge}>{totalQty}</span>}
              </Link>
              {user.role === "ADMIN" ? (
                <Link href="/admin/dashboard" style={linkStyle}>
                  ADMIN
                </Link>
              ) : (
                <Link href="/client/favorite" style={linkStyle}>
                  Mes Favoris
                </Link>
              )}

              <button onClick={logout} style={logoutBtn}>
                Déconnexion
              </button>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

/* ================= STYLES ================= */

const navStyle = {
  position: "fixed" as const,
  top: 0,
  left: 0,
  right: 0,
  background: "white",
  borderBottom: "2px solid #FFE4E1",
  zIndex: 1000
};

const containerStyle = {
  maxWidth: "1400px",
  margin: "0 auto",
  padding: "1.2rem 2rem", // navbar plus haute
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center"
};

/* ===== LOGO ===== */

const logoWrapper = {
  display: "flex",
  alignItems: "center",
  height: "80px"
};

const logoContainer = {
  position: "relative" as const,
  width: "220px", // 🔥 LOGO PLUS GRAND
  height: "70px"
};

/* ===== MENU ===== */

const rightStyle = {
  display: "flex",
  alignItems: "center",
  gap: "3rem", // plus d’espace
  fontWeight: 700
};

const linkStyle = {
  color: "#FF1493",
  textDecoration: "none",
  fontSize: "1.15rem", // 🔥 TEXTE PLUS GRAND
  letterSpacing: "1px"
};

/* ===== BOUTONS ===== */

const loginBtn = {
  background: "linear-gradient(135deg, #FF1493, #FF69B4)",
  color: "white",
  padding: "0.9rem 2.5rem", // 🔥 PLUS GRAND
  borderRadius: "999px",
  fontWeight: 800,
  fontSize: "1rem",
  textDecoration: "none",
  cursor: "pointer",
  boxShadow: "0 8px 25px rgba(255,20,147,0.35)"
};

const logoutBtn = {
  ...loginBtn,
  border: "none"
};

/* ===== BADGE PANIER ===== */

const badge = {
  position: "absolute" as const,
  top: "-12px",
  right: "-16px",
  background: "#FF1493",
  color: "white",
  width: "22px",
  height: "22px",
  borderRadius: "50%",
  fontSize: "0.75rem",
  display: "flex",
  alignItems: "center",
  justifyContent: "center"
};
