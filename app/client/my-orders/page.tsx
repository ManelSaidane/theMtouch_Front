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

export default function MyOrdersPage() {
  const { token } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!token) return;
    const fetchOrders = async () => {
      try {
        const headers = { Authorization: `Bearer ${token}` };
        const res = await axios.get<Order[]>('http://localhost:8080/api/orders/my-orders', { headers });
        setOrders(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchOrders();
  }, [token]);

  return (
    <div style={{ maxWidth: 800, margin: '50px auto', fontFamily: 'Arial, sans-serif' }}>
      <h1 style={{ textAlign: 'center', marginBottom: 20 }}>Mes commandes</h1>
      {orders.length === 0 && <p style={{ textAlign: 'center', color: '#999' }}>Aucune commande pour le moment</p>}
      {orders.map(o => (
        <div key={o.id} style={{ padding: 20, marginBottom: 20, borderRadius: 10, background: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.1)' }}>
          <p><strong>Commande #{o.id}</strong></p>
          <p>Produits : {o.itemsJson}</p>
          <p>Total : {o.total} TND</p>
          <p>Adresse : {o.address}</p>
          <p>Téléphone : {o.phone}</p>
          <p>Status : <strong>{o.status}</strong></p>
          <p>Créée le : {new Date(o.createdAt).toLocaleString()}</p>
        </div>
      ))}
    </div>
  );
}
