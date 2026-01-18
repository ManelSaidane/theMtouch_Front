'use client';

import { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '@/app/context/AuthContext';

interface Order {
  id: number;
  itemsJson: string;
  total: number;
  phone: string;
  address: string;
  status: string;
  createdAt: string;
}

interface Product {
  id: number;
  name: string;
}

export default function AdminOrdersPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [productsMap, setProductsMap] = useState<Record<number, string>>({}); // id → nom produit

  // Charger toutes les commandes + tous les produits (pour avoir les noms)
  useEffect(() => {
    if (!token) return;

    const loadData = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };

        // 1. Charger les commandes
        const ordersRes = await axios.get<Order[]>('http://localhost:8080/api/orders/admin/all', { headers });
        setOrders(ordersRes.data);

        // 2. Charger tous les produits pour avoir les noms (cache simple)
        const productsRes = await axios.get<Product[]>('http://localhost:8080/api/products', { headers });
        const map: Record<number, string> = {};
        productsRes.data.forEach(p => {
          map[p.id] = p.name;
        });
        setProductsMap(map);
      } catch (err) {
        console.error('Erreur chargement données admin', err);
      }
    };

    loadData();
  }, [token]);

  const confirmOrder = async (id: number) => {
    if (!token) return;
    try {
      const headers = { Authorization: `Bearer ${token}` };
      await axios.post(`http://localhost:8080/api/orders/admin/confirm/${id}`, {}, { headers });

      // Recharger les commandes après action
      const res = await axios.get<Order[]>('http://localhost:8080/api/orders/admin/all', { headers });
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const rejectOrder = async (id: number) => {
    if (!token) return;
    try {
      const headers = { Authorization: `Bearer ${token}` };
      await axios.post(`http://localhost:8080/api/orders/admin/reject/${id}`, {}, { headers });

      // Recharger les commandes après action
      const res = await axios.get<Order[]>('http://localhost:8080/api/orders/admin/all', { headers });
      setOrders(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // Parser itemsJson pour afficher noms + quantité
  const getFormattedItems = (itemsJson: string) => {
    if (!itemsJson) return 'Aucun produit';

    return itemsJson.split(',').map(part => {
      const [idStr, qty] = part.split(':');
      const productId = Number(idStr.trim());
      const productName = productsMap[productId] || `Produit #${productId}`;
      return `• ${productName} x ${qty}`;
    }).join('\n');
  };

  return (
    <div style={{
      maxWidth: '1200px',
      margin: '50px auto',
      padding: '2rem',
      fontFamily: 'Poppins, sans-serif',
      background: '#FFF0F6'
    }}>
      <h1 style={{
        textAlign: 'center',
        fontSize: '3.5rem',
        fontWeight: '900',
        background: 'linear-gradient(135deg, #FF1493, #FF69B4)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        marginBottom: '3rem'
      }}>
        Toutes les commandes
      </h1>

      {orders.length === 0 ? (
        <p style={{ textAlign: 'center', color: '#666', fontSize: '1.6rem' }}>
          Aucune commande pour le moment ✨
        </p>
      ) : (
        <div style={{ display: 'grid', gap: '2.5rem' }}>
          {orders.map(o => (
            <div key={o.id} style={{
              padding: '2rem',
              background: 'white',
              borderRadius: '32px',
              boxShadow: '0 15px 40px rgba(255,105,180,0.2)',
              transition: 'transform 0.3s ease'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                <h2 style={{ fontSize: '2.2rem', color: '#FF1493', margin: 0 }}>
                  Commande #{o.id}
                </h2>
                <span style={{
                  padding: '0.6rem 1.2rem',
                  background: o.status === 'EN_ATTENTE' ? '#ecc94b' : o.status === 'EN_ROUTE' ? '#48bb78' : '#f56565',
                  color: 'white',
                  borderRadius: '999px',
                  fontWeight: 'bold'
                }}>
                  {o.status}
                </span>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <p style={{ fontSize: '1.3rem', color: '#D81B60', fontWeight: '600', marginBottom: '0.5rem' }}>
                  Produits :
                </p>
                <div style={{
                  whiteSpace: 'pre-wrap',
                  fontSize: '1.2rem',
                  color: '#333',
                  lineHeight: '1.8'
                }}>
                  {getFormattedItems(o.itemsJson)}
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.4rem', marginBottom: '1rem' }}>
                <span><strong>Total :</strong> {o.total.toFixed(3)} TND</span>
                <span><strong>Créée le :</strong> {new Date(o.createdAt).toLocaleString('fr-FR')}</span>
              </div>

              <div style={{ marginTop: '1rem' }}>
                <p style={{ fontSize: '1.2rem', color: '#666' }}>
                  <strong>Adresse :</strong> {o.address}
                </p>
                <p style={{ fontSize: '1.2rem', color: '#666' }}>
                  <strong>Téléphone :</strong> {o.phone}
                </p>
              </div>

              {o.status === 'EN_ATTENTE' && (
                <div style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
                  <button
                    onClick={() => confirmOrder(o.id)}
                    style={{
                      padding: '1rem 2.5rem',
                      background: 'linear-gradient(135deg, #38a169, #48bb78)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50px',
                      fontSize: '1.2rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      boxShadow: '0 8px 25px rgba(56,161,105,0.3)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Confirmer & Envoyer
                  </button>

                  <button
                    onClick={() => rejectOrder(o.id)}
                    style={{
                      padding: '1rem 2.5rem',
                      background: 'linear-gradient(135deg, #e53e3e, #f56565)',
                      color: 'white',
                      border: 'none',
                      borderRadius: '50px',
                      fontSize: '1.2rem',
                      fontWeight: 'bold',
                      cursor: 'pointer',
                      boxShadow: '0 8px 25px rgba(229,62,62,0.3)',
                      transition: 'all 0.3s ease'
                    }}
                  >
                    Rejeter
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}