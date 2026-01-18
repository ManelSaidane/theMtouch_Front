'use client';

import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useAuth } from '@/app/context/AuthContext';
import { useSearchParams, useRouter } from 'next/navigation';
import { Upload, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface Category { id: number; name: string; parent: Category | null; }
interface Product { id?: number; name: string; price: number; image: string; stock: number; category: Category | null; }

export default function AddProductPage() {
  const { token } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const productId = searchParams.get('id');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [categoryId, setCategoryId] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  const api = axios.create({
    baseURL: 'http://localhost:8080',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  // Charger catégories
  useEffect(() => {
    if (!token) return;
    api.get<Category[]>('/api/categories')
      .then(res => setCategories(res.data))
      .catch(err => {
        console.error("Erreur chargement catégories :", err.response?.data || err.message);
        if (err.response?.status === 403) alert("Tu n'es pas autorisé. Reconnecte-toi.");
      });
  }, [token]);

  // Charger produit si modification
  useEffect(() => {
    if (productId && token) {
      api.get<Product>(`/api/products/${productId}`)
        .then(res => {
          const p = res.data;
          setName(p.name);
          setPrice(p.price.toString());
          setStock(p.stock.toString());
          setCategoryId(p.category?.id?.toString() || '');
          setImagePreview(p.image ? `http://localhost:8080${p.image}` : '');
        })
        .catch(() => alert("Produit non trouvé"));
    }
  }, [productId, token]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const uploadImage = async (): Promise<string | null> => {
    if (!imageFile) {
      return imagePreview.startsWith('http')
        ? imagePreview.split('localhost:8080')[1]
        : null;
    }
    setIsUploading(true);
    const formData = new FormData();
    formData.append('file', imageFile);
    try {
      const res = await api.post<{ imageUrl: string }>('/api/products/upload', formData);
      return res.data.imageUrl;
    } catch {
      alert('Erreur upload image');
      return null;
    } finally {
      setIsUploading(false);
    }
  };

  const saveProduct = async () => {
    if (!name.trim() || !price || !stock || !categoryId) {
      return alert('Tous les champs sont obligatoires !');
    }

    const imageUrl = await uploadImage();
    if (imageFile && !imageUrl) return;

    const data = {
      name: name.trim(),
      price: parseFloat(price),
      stock: parseInt(stock, 10),
      image: imageUrl,
      category: { id: parseInt(categoryId, 10) }
    };

    try {
      if (productId) {
        await api.put(`/api/products/${productId}`, data);
      } else {
        await api.post('/api/products', data);
      }
      router.push('/admin/products');
    } catch {
      alert('Erreur sauvegarde');
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #fdf6f0, #f0f0ff)',
      padding: '50px 20px',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{ maxWidth: '800px', margin: '0 auto', background: '#fff', borderRadius: '20px', padding: '40px', boxShadow: '0 8px 30px rgba(0,0,0,0.1)' }}>
        
        <h1 style={{ fontSize: '3rem', textAlign: 'center', fontWeight: '900', marginBottom: '20px', background: 'linear-gradient(90deg, #d63384, #6f42c1)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
          {productId ? 'Modifier' : 'Nouveau'} Produit
        </h1>
        <p style={{ textAlign: 'center', color: '#555', marginBottom: '30px' }}>Gérer vos produits facilement et rapidement</p>

        {/* Image */}
        <div style={{ marginBottom: '30px', textAlign: 'center' }}>
          <label style={{ display: 'block', fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '15px' }}>Image du produit</label>
          <div onClick={() => fileInputRef.current?.click()} style={{
            border: '3px dashed #b794f4',
            borderRadius: '20px',
            padding: '40px',
            cursor: 'pointer',
            transition: 'border-color 0.3s',
            background: '#faf5ff'
          }}>
            {imagePreview ? (
              <div style={{ maxWidth: '400px', margin: '0 auto' }}>
                <img src={imagePreview} alt="Preview" style={{ width: '100%', borderRadius: '15px', objectFit: 'cover', marginBottom: '10px', border: '5px solid #fff', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} />
                <p style={{ fontSize: '1.1rem', color: '#6f42c1' }}>Cliquer pour changer</p>
              </div>
            ) : (
              <>
                <Upload style={{ width: 50, height: 50, color: '#9f7aea', marginBottom: 10 }} />
                <p style={{ fontSize: '1.2rem', color: '#555' }}>Cliquer pour ajouter une image</p>
              </>
            )}
            <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
          </div>
        </div>

        {/* Inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginBottom: '20px' }}>
          <input type="text" placeholder="Nom du produit" value={name} onChange={(e) => setName(e.target.value)}
            style={{ padding: '15px', fontSize: '1.2rem', borderRadius: '15px', border: '2px solid #ccc', outline: 'none' }} />

          <div style={{ display: 'flex', gap: '20px' }}>
            <input type="number" placeholder="Prix TND" value={price} onChange={(e) => setPrice(e.target.value)}
              style={{ flex: 1, padding: '15px', fontSize: '1.2rem', borderRadius: '15px', border: '2px solid #ccc', outline: 'none' }} />
            <input type="number" placeholder="Stock" value={stock} onChange={(e) => setStock(e.target.value)}
              style={{ flex: 1, padding: '15px', fontSize: '1.2rem', borderRadius: '15px', border: '2px solid #ccc', outline: 'none' }} />
          </div>

          <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)}
            style={{ padding: '15px', fontSize: '1.2rem', borderRadius: '15px', border: '2px solid #ccc', outline: 'none' }}>
            <option value="">Choisir une catégorie</option>
            {categories.map(c => (
              <option key={c.id} value={c.id}>
                {c.parent ? `↳ ${c.name} (${c.parent.name})` : c.name}
              </option>
            ))}
          </select>
        </div>

        {/* Buttons */}
        <div style={{ display: 'flex', gap: '20px', justifyContent: 'space-between', marginTop: '30px' }}>
          <button onClick={saveProduct} disabled={isUploading}
            style={{
              flex: 1,
              padding: '15px',
              background: '#7f5af0',
              color: '#fff',
              fontWeight: 'bold',
              fontSize: '1.2rem',
              borderRadius: '15px',
              cursor: 'pointer',
              border: 'none',
              transition: 'transform 0.2s',
              ...(isUploading ? { opacity: 0.6, cursor: 'not-allowed' } : {})
            }}
          >
            {isUploading ? 'Sauvegarde...' : 'Sauvegarder & Revenir'}
          </button>

          <Link href="/admin/products">
            <button style={{
              padding: '15px',
              background: '#e2e8f0',
              color: '#333',
              borderRadius: '15px',
              border: 'none',
              cursor: 'pointer'
            }}>
              <ArrowLeft style={{ width: 24, height: 24 }} />
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
