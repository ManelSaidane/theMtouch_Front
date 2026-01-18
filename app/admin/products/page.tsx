"use client";

import { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import { useAuth } from "@/app/context/AuthContext";
import { Trash2, Image as ImageIcon, Plus, Search, Edit } from "lucide-react";

interface Product {
  id?: number;
  name: string;
  price: number;
  image: string;
  stock: number;
}

export default function ProductsPage() {
  const { token } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const api = axios.create({
    baseURL: "http://localhost:8080",
    headers: token ? { Authorization: `Bearer ${token}` } : {}
  });

  /* ================= LOAD PRODUCTS ================= */
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const res = await api.get<Product[]>("/api/products/admin");
        setProducts(res.data);
      } catch {
        console.error("Erreur chargement produits");
      }
    };
    loadProducts();
  }, []);

  /* ================= DELETE ================= */
  const deleteProduct = async (id: number) => {
    if (!confirm("Supprimer ce produit définitivement ?")) return;
    try {
      await api.delete(`/api/products/${id}`);
      setProducts((prev) => prev.filter((p) => p.id !== id));
    } catch {
      alert("Erreur suppression");
    }
  };

  /* ================= FILTER ================= */
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to bottom right, #fdf6f0, #f0e6ff)",
        padding: "50px 20px",
        fontFamily: "Arial, sans-serif"
      }}
    >
      {/* ================= HEADER ================= */}
      <div style={{ maxWidth: "1200px", margin: "0 auto 50px" }}>
        <h1
          style={{
            fontSize: "3.5rem",
            fontWeight: 900,
            marginBottom: "10px",
            background: "linear-gradient(90deg, #d63384, #6f42c1)",
            WebkitBackgroundClip: "text",
            color: "transparent",
            textAlign: "center"
          }}
        >
          Tous les Produits
        </h1>

        <p style={{ textAlign: "center", fontSize: "1.2rem", color: "#555" }}>
          Administration • The M Touch
        </p>

        {/* ACTIONS */}
        <div
          style={{
            marginTop: "40px",
            display: "flex",
            flexWrap: "wrap",
            gap: "35px",
            justifyContent: "space-between",
            alignItems: "center"
          }}
        >
          {/* SEARCH */}
          <div style={{ position: "relative", flex: "1", minWidth: "260px" }}>
            <Search
              style={{
                position: "absolute",
                top: "50%",
                left: "15px",
                transform: "translateY(-50%)",
                color: "#999"
              }}
            />
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: "100%",
                padding: "14px 14px 14px 45px",
                borderRadius: "999px",
                border: "2px solid #e9d8fd",
                outline: "none",
                fontSize: "1rem"
              }}
            />
          </div>

          {/* ADD PRODUCT */}
          <Link
            href="/admin/products/add"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              background: "linear-gradient(135deg, #d63384, #6f42c1)",
              color: "#fff",
              padding: "14px 28px",
              borderRadius: "999px",
              fontWeight: 800,
              textDecoration: "none",
              boxShadow: "0 8px 25px rgba(111,66,193,0.35)"
            }}
          >
            <Plus />
            Ajouter un produit
          </Link>
        </div>
      </div>

      {/* ================= GRID ================= */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "30px",
          maxWidth: "1200px",
          margin: "0 auto"
        }}
      >
        {filteredProducts.length === 0 && (
          <div
            style={{
              gridColumn: "1 / -1",
              textAlign: "center",
              padding: "60px 0",
              fontSize: "1.5rem",
              color: "#999"
            }}
          >
            Aucun produit trouvé
          </div>
        )}

        {filteredProducts.map((p) => (
          <div
            key={p.id}
            style={{
              background: "#fff",
              borderRadius: "20px",
              overflow: "hidden",
              boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
              position: "relative",
              transition: "transform 0.3s ease, box-shadow 0.3s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 16px 50px rgba(0,0,0,0.15)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 8px 30px rgba(0,0,0,0.1)";
            }}
          >
            {/* IMAGE */}
            <div
              style={{
                position: "relative",
                width: "100%",
                paddingBottom: "100%",
                background: "#f9f5ff"
              }}
            >
              {p.image ? (
                <img
                  src={`http://localhost:8080${p.image}`}
                  alt={p.name}
                  style={{
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "cover"
                  }}
                />
              ) : (
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center"
                  }}
                >
                  <Upload size={40} color="#9f7aea" />
                </div>
              )}

              {/* BOUTON SUPPRESSION */}
              <button
                onClick={() => p.id && deleteProduct(p.id)}
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "60px",
                  padding: "10px",
                  borderRadius: "50%",
                  background: "#e53e3e",
                  border: "none",
                  color: "#fff",
                  cursor: "pointer"
                }}
              >
                <Trash2 size={18} />
              </button>

              {/* BOUTON ÉDITION */}
              <Link
                href={`/admin/products/${p.id}/edit`}
                style={{
                  position: "absolute",
                  top: "10px",
                  right: "10px",
                  padding: "10px",
                  borderRadius: "50%",
                  background: "#6f42c1",
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  textDecoration: "none"
                }}
              >
                <Edit size={18} />
              </Link>
            </div>

            {/* INFOS */}
            <div style={{ padding: "15px" }}>
              <h3 style={{ fontWeight: 700, fontSize: "1.3rem" }}>{p.name}</h3>
              <p style={{ color: "#d63384", fontWeight: 700, margin: "0.5rem 0" }}>
                {p.price.toFixed(3)} TND
              </p>
              <p style={{ fontSize: "0.9rem", color: "#555" }}>
                Stock : <strong>{p.stock}</strong>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}