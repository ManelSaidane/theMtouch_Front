// app/admin/products/[id]/edit/page.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import axios from "axios";
import { useAuth } from "@/app/context/AuthContext";
import { Upload, Save, X } from "lucide-react";

export default function EditProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const { token } = useAuth();

  const [product, setProduct] = useState({
    name: "",
    price: 0,
    stock: 0,
    image: "",
    category: { id: 0 }
  });

  const [categories, setCategories] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const api = axios.create({
    baseURL: "http://localhost:8080",
    headers: { Authorization: `Bearer ${token}` }
  });

  // CHARGE LE PRODUIT + CATÉGORIES
  useEffect(() => {
    const loadData = async () => {
      try {
        // Produit
        const res = await api.get(`/api/products/${id}`);
        setProduct(res.data);

        // Catégories (ajoute ton endpoint si besoin)
        const catRes = await api.get("/api/categories");
        setCategories(catRes.data);

        setLoading(false);
      } catch (err) {
        alert("Erreur chargement produit");
        router.push("/admin/products");
      }
    };
    loadData();
  }, [id]);

  // GESTION CHAMPS
  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "category") {
      setProduct({ ...product, category: { id: parseInt(value) } });
    } else {
      setProduct({ ...product, [name]: value });
    }
  };

  // UPLOAD IMAGE
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  // SAUVEGARDE
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      let imageUrl = product.image;

      // Si nouvelle image
      if (file) {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("productId", id);

        const uploadRes = await api.post("/api/products/upload", formData, {
          headers: { "Content-Type": "multipart/form-data" }
        });
        imageUrl = uploadRes.data.imageUrl;
      }

      // Mise à jour produit
      await api.put(`/api/products/${id}`, {
        ...product,
        image: imageUrl
      });

      alert("Produit modifié avec succès !");
      router.push("/admin/products");
    } catch (err) {
      alert("Erreur sauvegarde");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div style={{ textAlign: "center", padding: "100px" }}>Chargement...</div>;

  return (
    <div style={{ padding: "40px", maxWidth: "900px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "2.8rem", color: "#FF1493", marginBottom: "2rem" }}>
        Modifier le produit
      </h1>

      <form onSubmit={handleSubmit}>
        {/* NOM */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Nom</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc"
            }}
          />
        </div>

        {/* PRIX */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Prix (TND)</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
            step="0.001"
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc"
            }}
          />
        </div>

        {/* STOCK */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Stock</label>
          <input
            type="number"
            name="stock"
            value={product.stock}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc"
            }}
          />
        </div>

        {/* CATÉGORIE */}
        <div style={{ marginBottom: "1.5rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Catégorie</label>
          <select
            name="category"
            value={product.category?.id || ""}
            onChange={handleChange}
            required
            style={{
              width: "100%",
              padding: "12px",
              borderRadius: "8px",
              border: "1px solid #ccc"
            }}
          >
            <option value="">Sélectionner</option>
            {categories.map(cat => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* IMAGE ACTUELLE + UPLOAD */}
        <div style={{ marginBottom: "2rem" }}>
          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>Image actuelle</label>
          {product.image && (
            <img
              src={`http://localhost:8080${product.image}`}
              alt={product.name}
              style={{ width: "200px", borderRadius: "12px", marginBottom: "1rem" }}
            />
          )}

          <label style={{ display: "block", marginBottom: "0.5rem", fontWeight: "bold" }}>
            Nouvelle image (optionnel)
          </label>
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </div>

        {/* BOUTONS */}
        <div style={{ display: "flex", gap: "1rem" }}>
          <button
            type="submit"
            disabled={saving}
            style={{
              padding: "14px 28px",
              background: "#FF1493",
              color: "white",
              border: "none",
              borderRadius: "50px",
              fontWeight: "bold",
              cursor: saving ? "not-allowed" : "pointer"
            }}
          >
            {saving ? "Sauvegarde..." : "Enregistrer"}
          </button>

          <button
            type="button"
            onClick={() => router.push("/admin/products")}
            style={{
              padding: "14px 28px",
              background: "#ccc",
              color: "#333",
              border: "none",
              borderRadius: "50px",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Annuler
          </button>
        </div>
      </form>
    </div>
  );
}