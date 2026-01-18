'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import axios from 'axios';
import { useCart } from '@/app/context/CartContext';
import { useAuth } from '@/app/context/AuthContext';
import Footer from '../components/Footer';

interface Category {
  id: number;
  name: string;
  parent: { id: number; name: string } | null;
}

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
  category: Category;
  inStock: boolean;
}

export default function ClientHome() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [parentMap, setParentMap] = useState<Record<string, string[]>>({});
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredParent, setHoveredParent] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);

  const { addToCart } = useCart();
  const { token } = useAuth();

  const api = axios.create({
    baseURL: 'http://localhost:8080',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  // FETCH PRODUCTS + CATEGORIES
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [catRes, prodRes] = await Promise.all([
          api.get<Category[]>('/api/categories'),
          api.get<Product[]>('/api/products'),
        ]);

        setCategories(catRes.data);

        // Build parent → children map
        const map: Record<string, string[]> = {};
        catRes.data.forEach(cat => {
          const parentName = cat.parent?.name || cat.name;
          if (!map[parentName]) map[parentName] = [];
          if (cat.parent) map[parentName].push(cat.name);
        });
        setParentMap(map);

        // Add inStock property
        const productsWithStock = prodRes.data.map(p => ({
          ...p,
          inStock: p.stock > 0,
        }));

        setProducts(productsWithStock);
        setFilteredProducts(productsWithStock);
      } catch (err) {
        console.error('Erreur chargement :', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // FILTER BY CATEGORY NAME (parent + children)
  const filterByCategoryName = (products: Product[], categoryName: string) => {
    const children = parentMap[categoryName] || [];
    const allNames = [categoryName, ...children];
    return products.filter(p => p.category && allNames.includes(p.category.name));
  };

  // APPLY FILTERS + SEARCH
  useEffect(() => {
    let result = products;

    if (selectedCategory) {
      result = filterByCategoryName(products, selectedCategory);
    }

    if (searchTerm.trim() !== '') {
      const term = searchTerm.toLowerCase().trim();
      result = result.filter(p => p.name.toLowerCase().includes(term));
    }

    setFilteredProducts(result);
  }, [selectedCategory, searchTerm, products, parentMap]);

  const handleAddFavorite = async (productId: number) => {
    if (!token) {
      alert('Connectez-vous pour ajouter aux favoris !');
      return;
    }

    try {
      await api.post(`/api/products/favorites/${productId}`);
      alert('Produit ajouté aux favoris ♥');
    } catch (err) {
      alert('Erreur lors de l’ajout');
      console.error(err);
    }
  };

  if (loading) return <div>Chargement...</div>;

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #FFF0F6, #F3E8FF)', padding: '4rem 2rem' }}>
      {/* HERO */}
      <section style={{ textAlign: 'center', marginBottom: '6rem' }}>
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          style={{
            fontSize: 'clamp(4rem, 10vw, 7rem)',
            fontWeight: '900',
            background: 'linear-gradient(135deg, #FF1493, #FF69B4, #FFD700)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '1rem',
          }}
        >
          Votre Espace Exclusif
        </motion.h1>
      </section>

      {/* SEARCH + CATEGORY FILTER */}
      <div style={{ maxWidth: '1200px', margin: '0 auto 4rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {/* SEARCH */}
        <div style={{ position: 'relative', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
          <Search style={{ position: 'absolute', top: '50%', left: '1rem', transform: 'translateY(-50%)', color: '#FF1493' }} />
          <input
            type="text"
            placeholder="Rechercher un produit..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '1rem 1rem 1rem 3.5rem',
              borderRadius: '999px',
              border: '2px solid #FF69B4',
              fontSize: '1.1rem',
              outline: 'none',
            }}
          />
        </div>

        {/* CATEGORY BUTTONS */}
        <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          {/* ALL PRODUCTS */}
          <button
            onClick={() => setSelectedCategory(null)}
            style={{
              padding: '0.8rem 1.8rem',
              borderRadius: '999px',
              border: '2px solid #FF1493',
              background: selectedCategory === null ? '#FF1493' : 'transparent',
              color: selectedCategory === null ? 'white' : '#FF1493',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
          >
            Toutes
          </button>

          {/* PARENT + DROPDOWN */}
          {categories.filter(c => c.parent === null).map(parent => (
            <div
              key={parent.id}
              style={{ position: 'relative' }}
              onMouseEnter={() => setHoveredParent(parent.name)}
              onMouseLeave={() => setHoveredParent(null)}
            >
              {/* PARENT BUTTON */}
              <button
                onClick={() => setSelectedCategory(parent.name)}
                style={{
                  padding: '0.8rem 1.8rem',
                  borderRadius: '999px',
                  border: '2px solid #FF69B4',
                  background: selectedCategory === parent.name ? 'linear-gradient(135deg, #FF1493, #FF69B4)' : 'transparent',
                  color: selectedCategory === parent.name ? 'white' : '#FF69B4',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                  boxShadow: selectedCategory === parent.name ? '0 4px 20px rgba(255,105,180,0.3)' : 'none',
                }}
              >
                {parent.name}
              </button>

              {/* DROPDOWN */}
              {hoveredParent === parent.name && parentMap[parent.name]?.length > 0 && (
                <div
                  style={{
                    position: 'absolute',
                    top: '110%',
                    left: 0,
                    background: 'white',
                    border: '1px solid #eee',
                    borderRadius: '16px',
                    padding: '0.5rem 0',
                    minWidth: '220px',
                    boxShadow: '0 15px 35px rgba(0,0,0,0.15)',
                    zIndex: 10,
                    transition: 'all 0.3s',
                  }}
                >
                  {parentMap[parent.name].map(sub => (
                    <div
                      key={sub}
                      onClick={() => setSelectedCategory(sub)}
                      style={{
                        padding: '0.6rem 1.2rem',
                        cursor: 'pointer',
                        color: selectedCategory === sub ? '#FF69B4' : '#333',
                        fontWeight: selectedCategory === sub ? 600 : 500,
                        transition: 'all 0.2s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = '#FFF0F6')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      {sub}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div
        style={{
          maxWidth: '1600px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
          gap: '3rem',
        }}
      >
        {filteredProducts.length === 0 && (
          <div style={{ textAlign: 'center', padding: '4rem', fontSize: '1.5rem', color: '#D81B60' }}>
            Aucun produit trouvé...
          </div>
        )}

        {filteredProducts.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            whileHover={{ scale: 1.05 }}
            style={{
              background: 'white',
              borderRadius: '40px',
              overflow: 'hidden',
              boxShadow: '0 25px 60px rgba(255,105,180,0.25)',
              position: 'relative',
            }}
          >
            <div style={{ height: '420px', position: 'relative', overflow: 'hidden' }}>
              <img src={`http://localhost:8080${p.image}`} alt={p.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <span
                style={{
                  position: 'absolute',
                  top: '1.5rem',
                  right: '1.5rem',
                  padding: '0.8rem 1.5rem',
                  background: p.inStock ? '#22c55e' : '#ef4444',
                  color: 'white',
                  borderRadius: '999px',
                }}
              >
                {p.inStock ? 'En stock' : 'Rupture'}
              </span>
            </div>

            <div style={{ padding: '2rem' }}>
              <p style={{ color: '#D81B60' }}>{p.category?.name || 'Sans catégorie'}</p>
              <h3 style={{ fontSize: '2rem', color: '#FF1493' }}>{p.name}</h3>
              <p style={{ fontSize: '2.5rem', color: '#FF69B4' }}>{p.price.toFixed(3)} TND</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button
                  onClick={() => addToCart(p)}
                  disabled={!p.inStock}
                  style={{
                    padding: '1rem',
                    background: p.inStock ? '#FF1493' : '#ccc',
                    color: 'white',
                    borderRadius: '999px',
                  }}
                >
                  {p.inStock ? 'Ajouter au panier' : 'Rupture'}
                </button>

                <button
                  onClick={() => handleAddFavorite(p.id)}
                  style={{
                    padding: '1rem',
                    background: 'transparent',
                    border: '2px solid #FF69B4',
                    borderRadius: '999px',
                    color: '#FF69B4',
                  }}
                >
                  Ajouter aux favoris
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
