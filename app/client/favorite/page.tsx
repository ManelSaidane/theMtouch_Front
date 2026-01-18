// app/client/favorites/page.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Package, Sparkles } from 'lucide-react';
import axios from 'axios';
import { useAuth } from '@/app/context/AuthContext';
import { useCart } from '@/app/context/CartContext';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  stock: number;
  category: { name: string };
  inStock: boolean;
}

export default function FavoritesPage() {
  const { token } = useAuth();
  const { addToCart } = useCart();
  const [favorites, setFavorites] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;

    const fetchFavorites = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const res = await axios.get<Product[]>('http://localhost:8080/api/products/favorites', { headers });
        setFavorites(res.data);
      } catch (err) {
        console.error('Erreur chargement favoris', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFavorites();
  }, [token]);

  const removeFavorite = async (productId: number) => {
    try {
      const headers = { Authorization: `Bearer ${token}` };
      await axios.delete(`http://localhost:8080/api/products/favorites/${productId}`, { headers });
      setFavorites(favorites.filter(p => p.id !== productId));
    } catch (err) {
      console.error(err);
    }
  };

  if (!token) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to bottom right, #FFF0F6, #F3E8FF)',
        color: '#FF1493',
        fontSize: '2.2rem',
        fontWeight: 'bold'
      }}>
        Connectez-vous pour voir vos favoris ✨
      </div>
    );
  }

  if (loading) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to bottom right, #FFF0F6, #F3E8FF)',
        gap: '1.5rem'
      }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles size={80} style={{ color: '#FF1493' }} />
        </motion.div>
        <p style={{ fontSize: '2.5rem', color: '#FF1493', fontWeight: '900' }}>
          Chargement de vos trésors...
        </p>
      </div>
    );
  }

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #FFF0F6, #F3E8FF)',
      padding: '6rem 2rem 4rem',
      fontFamily: 'Poppins, sans-serif'
    }}>
      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          textAlign: 'center',
          marginBottom: '5rem'
        }}
      >
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ marginBottom: '1.5rem' }}
        >
          <Heart size={90} fill="#FF1493" style={{ color: '#FF1493', filter: 'drop-shadow(0 0 20px rgba(255,20,147,0.6))' }} />
        </motion.div>

        <h1 style={{
          fontSize: 'clamp(3.5rem, 8vw, 5.5rem)',
          fontWeight: '900',
          background: 'linear-gradient(135deg, #FF1493, #FF69B4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.5rem'
        }}>
          Mes Favoris ♥
        </h1>

        <p style={{
          fontSize: '1.8rem',
          color: '#D81B60',
          fontWeight: '600'
        }}>
          Vos trésors les plus précieux ✨
        </p>
      </motion.section>

      {favorites.length === 0 ? (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          style={{
            textAlign: 'center',
            fontSize: '1.8rem',
            color: '#666',
            maxWidth: '800px',
            margin: '0 auto'
          }}
        >
          Votre cœur est encore vide... Ajoutez vos coups de cœur ! 💖
        </motion.p>
      ) : (
        <div style={{
          maxWidth: '1600px',
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
          gap: '3rem'
        }}>
          {favorites.map(p => (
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
                boxShadow: '0 20px 50px rgba(255,105,180,0.25)',
                position: 'relative'
              }}
            >
              {/* IMAGE */}
              <div style={{
                height: '300px',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <img 
                  src={`http://localhost:8080${p.image}`} 
                  alt={p.name} 
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.8s ease'
                  }}
                />
                <span style={{
                  position: 'absolute',
                  top: '1.2rem',
                  right: '1.2rem',
                  padding: '0.7rem 1.3rem',
                  background: p.inStock ? 'linear-gradient(135deg, #22c55e, #48bb78)' : 'linear-gradient(135deg, #ef4444, #f56565)',
                  color: 'white',
                  fontWeight: 'bold',
                  borderRadius: '999px',
                  boxShadow: '0 6px 20px rgba(0,0,0,0.3)',
                  fontSize: '1rem'
                }}>
                  {p.inStock ? 'En stock' : 'Rupture'}
                </span>
              </div>

              {/* CONTENU */}
              <div style={{ padding: '2rem' }}>
                <p style={{
                  color: '#D81B60',
                  fontSize: '1.2rem',
                  fontWeight: '600',
                  marginBottom: '0.6rem'
                }}>
                  {p.category.name}
                </p>

                <h3 style={{
                  fontSize: '1.8rem',
                  fontWeight: '900',
                  color: '#FF1493',
                  marginBottom: '0.8rem'
                }}>
                  {p.name}
                </h3>

                <p style={{
                  fontSize: '2.2rem',
                  fontWeight: '900',
                  color: '#FF69B4',
                  marginBottom: '1.5rem'
                }}>
                  {p.price.toFixed(3)} TND
                </p>

                <div style={{ display: 'flex', gap: '1.2rem', flexDirection: 'column' }}>
                  <button
                    onClick={() => addToCart(p)}
                    disabled={!p.inStock}
                    style={{
                      width: '100%',
                      padding: '1.2rem',
                      background: p.inStock ? 'linear-gradient(135deg, #FF1493, #FF69B4)' : '#ccc',
                      color: 'white',
                      border: 'none',
                      borderRadius: '999px',
                      fontSize: '1.3rem',
                      fontWeight: 'bold',
                      boxShadow: p.inStock ? '0 10px 30px rgba(255,20,147,0.4)' : 'none',
                      cursor: p.inStock ? 'pointer' : 'not-allowed',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <ShoppingBag size={22} style={{ marginRight: '0.8rem' }} />
                    Ajouter au panier
                  </button>

                  <button
                    onClick={() => removeFavorite(p.id)}
                    style={{
                      width: '100%',
                      padding: '1.1rem',
                      background: 'linear-gradient(135deg, #ef4444, #f56565)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '999px',
                      fontSize: '1.2rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      boxShadow: '0 8px 25px rgba(239,68,68,0.4)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    <Heart size={20} fill="white" style={{ marginRight: '0.8rem' }} />
                    Retirer des favoris
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}