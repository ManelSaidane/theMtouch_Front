// app/checkout/page.tsx
'use client';

import { useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/app/context/AuthContext';
import { useCart, CartItem } from '@/app/context/CartContext';
import { motion } from 'framer-motion';
import { ShoppingBag, Heart, Package, Phone, MapPin, CreditCard, CheckCircle } from 'lucide-react';

export default function CheckoutPage() {
  const { token } = useAuth();
  const { items, clearCart } = useCart();
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0) + 6; // + TND livraison

  const submitOrder = async () => {
    if (items.length === 0 || !phone || !address) {
      alert('Tous les champs sont obligatoires et le panier ne peut pas être vide');
      return;
    }

    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${token}` };
      const itemsString = items.map(i => `${i.id}:${i.qty}`).join(',');

      const payload = { items: itemsString, phone, address, total };

      const res = await axios.post('http://localhost:8080/api/orders/checkout', payload, { headers });

      setMessage(res.data);
      clearCart(); // vider le panier après commande
      setPhone('');
      setAddress('');
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        setMessage(err.response?.data || 'Erreur lors de la commande');
      } else if (err instanceof Error) {
        setMessage(err.message);
      } else {
        setMessage('Erreur inconnue');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      padding: '6rem 1rem 4rem',
      background: '#FFF0F6',
      fontFamily: 'Poppins, sans-serif'
    }}>
      <div style={{
        maxWidth: '900px',
        margin: '0 auto'
      }}>
        {/* HEADER */}
        <div style={{
          textAlign: 'center',
          marginBottom: '4rem'
        }}>
          <div style={{
            marginBottom: '1.5rem',
            display: 'flex',
            justifyContent: 'center',
            gap: '1.5rem'
          }}>
            <i data-feather="heart" style={{
              width: '60px',
              height: '60px',
              color: '#FFD700',
              filter: 'drop-shadow(0 0 12px rgba(255,215,0,0.7))'
            }}></i>
            <i data-feather="zap" style={{
              width: '60px',
              height: '60px',
              color: '#FF1493',
              filter: 'drop-shadow(0 0 12px rgba(255,20,147,0.6))'
            }}></i>
            <i data-feather="heart" style={{
              width: '60px',
              height: '60px',
              color: '#FFD700',
              filter: 'drop-shadow(0 0 12px rgba(255,215,0,0.7))'
            }}></i>
          </div>

          <h1 style={{
            fontSize: '4.5rem',
            fontWeight: '900',
            background: 'linear-gradient(135deg, #FF1493, #FF69B4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            marginBottom: '0.5rem',
            textShadow: '0 4px 15px rgba(255,20,147,0.3)'
          }}>
            Finaliser votre commande
          </h1>

          <p style={{
            fontSize: '1.6rem',
            color: '#D81B60',
            fontWeight: '600'
          }}>
            Paiement à la réception • Livraison rapide
          </p>
        </div>

        {message && (
          <div style={{
            background: message.includes('confirmée') ? '#d4edda' : '#f8d7da',
            color: message.includes('confirmée') ? '#155724' : '#721c24',
            padding: '1.5rem',
            borderRadius: '16px',
            marginBottom: '2rem',
            textAlign: 'center',
            fontWeight: 'bold',
            fontSize: '1.3rem',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
          }}>
            {message}
          </div>
        )}

        {/* RÉCAP PANIER */}
        <div style={{
          background: 'white',
          borderRadius: '32px',
          padding: '2.5rem',
          boxShadow: '0 15px 40px rgba(255,105,180,0.2)',
          marginBottom: '3rem'
        }}>
          <h3 style={{
            fontSize: '2.2rem',
            color: '#FF1493',
            fontWeight: '900',
            marginBottom: '1.5rem',
            textAlign: 'center'
          }}>
            Votre Panier
          </h3>

          {items.length === 0 ? (
            <p style={{ textAlign: 'center', color: '#666', fontSize: '1.4rem' }}>
              Votre panier est vide ✨
            </p>
          ) : (
            <div style={{ marginBottom: '2rem' }}>
              {items.map((item: CartItem) => (
                <div key={item.id} style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '1rem 0',
                  borderBottom: '1px solid #FFE4E1'
                }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontWeight: 'bold', color: '#FF1493', margin: 0 }}>
                      {item.name}
                    </p>
                    <p style={{ color: '#666', margin: '0.3rem 0 0', fontSize: '1.1rem' }}>
                      {item.price} TND × {item.qty}
                    </p>
                  </div>
                  <p style={{ fontSize: '1.3rem', fontWeight: 'bold', color: '#FF69B4' }}>
                    {(item.price * item.qty).toFixed(3)} TND
                  </p>
                </div>
              ))}
            </div>
          )}

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: '1.5rem',
            borderTop: '2px dashed #FF69B4'
          }}>
            <span style={{ fontSize: '1.6rem', color: '#333' }}>Livraison</span>
            <span style={{ fontSize: '1.6rem', color: '#FF1493', fontWeight: 'bold' }}>6 TND</span>
          </div>

          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginTop: '1.5rem'
          }}>
            <span style={{ fontSize: '2.2rem', fontWeight: '900', color: '#FF1493' }}>Total</span>
            <span style={{ fontSize: '2.5rem', fontWeight: '900', color: '#FF69B4' }}>
              {total.toFixed(3)} TND
            </span>
          </div>
        </div>

        {/* FORMULAIRE */}
        <div style={{
          background: 'white',
          borderRadius: '32px',
          padding: '3rem',
          boxShadow: '0 15px 40px rgba(255,105,180,0.2)'
        }}>
          <h3 style={{
            fontSize: '2.2rem',
            color: '#FF1493',
            fontWeight: '900',
            marginBottom: '2rem',
            textAlign: 'center'
          }}>
            Informations de livraison
          </h3>

          <div style={{ marginBottom: '2rem' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.8rem', 
              fontSize: '1.3rem', 
              fontWeight: 'bold', 
              color: '#D81B60' 
            }}>
              <Phone size={20} style={{ verticalAlign: 'middle', marginRight: '0.8rem' }} />
              Téléphone
            </label>
            <input
              type="text"
              placeholder="Votre numéro de téléphone"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              style={{
                width: '100%',
                padding: '1.2rem 1.5rem',
                fontSize: '1.2rem',
                border: '3px solid #FF69B4',
                borderRadius: '999px',
                outline: 'none',
                background: '#FFF0F6'
              }}
            />
          </div>

          <div style={{ marginBottom: '3rem' }}>
            <label style={{ 
              display: 'block', 
              marginBottom: '0.8rem', 
              fontSize: '1.3rem', 
              fontWeight: 'bold', 
              color: '#D81B60' 
            }}>
              <MapPin size={20} style={{ verticalAlign: 'middle', marginRight: '0.8rem' }} />
              Adresse complète
            </label>
            <textarea
              placeholder="Adresse de livraison complète"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              style={{
                width: '100%',
                padding: '1.2rem 1.5rem',
                fontSize: '1.2rem',
                border: '3px solid #FF69B4',
                borderRadius: '24px',
                outline: 'none',
                background: '#FFF0F6',
                minHeight: '120px',
                resize: 'vertical'
              }}
            />
          </div>

          <button
            onClick={submitOrder}
            disabled={loading || items.length === 0}
            style={{
              width: '100%',
              padding: '1.6rem',
              background: loading ? '#ccc' : 'linear-gradient(135deg, #FF1493, #FF69B4)',
              color: 'white',
              fontSize: '1.8rem',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '50px',
              boxShadow: '0 12px 35px rgba(255,20,147,0.5)',
              cursor: loading || items.length === 0 ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '1rem'
            }}
          >
            {loading ? (
              'Envoi en cours...'
            ) : (
              <>
                <CheckCircle size={28} />
                Confirmer la commande (paiement à la réception)
              </>
            )}
          </button>

          <p style={{
            textAlign: 'center',
            marginTop: '1.5rem',
            color: '#666',
            fontSize: '1.2rem'
          }}>
            Paiement sécurisé à la réception • Livraison rapide
          </p>
        </div>
      </div>
    </div>
  );
}