'use client';

import { useEffect, useState, CSSProperties } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { motion } from 'framer-motion';
import { TrendingUp, Package, Users, ShoppingBag, MessageCircle, ArrowRight } from 'lucide-react';
import axios from 'axios';

interface Stats {
  revenue: number;
  products: number;
  users: number;
  orders: number;
}

interface MonthlyData {
  month: string;
  revenue: number;
  orders?: number;
}

interface TopProduct {
  name: string;
  sales: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ revenue: 0, products: 0, users: 0, orders: 0 });
  const [monthlyData, setMonthlyData] = useState<MonthlyData[]>([]);
  const [topProducts, setTopProducts] = useState<TopProduct[]>([]);
  const [loading, setLoading] = useState(true);

  const token = typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  const api = axios.create({
    baseURL: 'http://localhost:8080',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
  });

  useEffect(() => {
    const fetchAllStats = async () => {
      try {
        const [summaryRes, monthlyRes, topRes] = await Promise.all([
          api.get('/api/admin/stats/summary'),
          api.get('/api/admin/stats/monthly-revenue'),
          api.get('/api/admin/stats/top-products')
        ]);

        setStats(summaryRes.data);
        setMonthlyData(monthlyRes.data);
        setTopProducts(topRes.data);
      } catch (err) {
        console.error('Erreur chargement des statistiques', err);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchAllStats();
    } else {
      setLoading(false);
    }
  }, [token]);

  const cards = [
    { label: 'Revenu Total', value: `${Math.round(stats.revenue).toLocaleString()} TND`, gradient: ['#fbbf24','#ca8a04'], icon: TrendingUp, emoji: '💰' },
    { label: 'Produits', value: stats.products, gradient: ['#ec4899','#be185d'], icon: Package, emoji: '✨' },
    { label: 'Utilisateurs', value: stats.users, gradient: ['#a78bfa','#7c3aed'], icon: Users, emoji: '👑' },
    { label: 'Commandes', value: stats.orders, gradient: ['#34d399','#059669'], icon: ShoppingBag, emoji: '🛍️' },
  ];

  const styles: Record<string, CSSProperties> = {
    page: { minHeight: '100vh', padding: 24, background: 'linear-gradient(135deg, #fce7f3, #ede9fe)', fontFamily: 'sans-serif', gap: 40 },
    loading: { minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 20, fontSize: 28 },
    titleSection: { textAlign: 'center', marginBottom: 24 },
    title: { fontSize: 42, fontWeight: 900, background: 'linear-gradient(90deg, #ec4899, #9333ea, #ec4899)', WebkitBackgroundClip: 'text', color: 'transparent' },
    subtitle: { fontSize: 20, fontWeight: 700, color: '#db2777', marginTop: 8 },
    lineDivider: { width: 120, height: 4, margin: '12px auto 0', borderRadius: 999, background: 'linear-gradient(90deg, #ec4899,#9333ea,#ec4899)' },
    cardsGrid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))', gap: 20, marginBottom: 40 },
    card: { position: 'relative', borderRadius: 24, overflow: 'hidden', padding: 24, background: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,.1)', textAlign: 'center' },
    cardIconWrapper: { width: 80, height: 80, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', background: 'rgba(255,255,255,0.8)', boxShadow: '0 4px 12px rgba(0,0,0,0.15)' },
    cardValue: { fontSize: 28, fontWeight: 900, marginTop: 8 },
    cardLabel: { fontSize: 14, fontWeight: 700, textTransform: 'uppercase', color: '#6b7280' },
    cardEmoji: { fontSize: 24, marginTop: 4 },
    chartsGrid: { display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 30, marginBottom: 40 },
    chartContainer: { borderRadius: 24, padding: 24, background: '#fff', boxShadow: '0 20px 40px rgba(0,0,0,.1)' },
    chartTitle: { fontSize: 20, fontWeight: 700, textAlign: 'center', marginBottom: 16, color: '#9333ea' },
    whatsappButton: { display: 'inline-flex', alignItems: 'center', gap: 12, borderRadius: 999, padding: '14px 24px', background: 'linear-gradient(90deg, #10b981,#34d399,#14b8a6)', fontSize: 18, fontWeight: 900, color: '#fff', textDecoration: 'none', marginTop: 40 },
  };

  if (loading) {
    return (
      <div style={styles.loading}>
        <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>✨</motion.div>
        <span>Chargement du luxe...</span>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <motion.div initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} style={styles.titleSection}>
        <h1 style={styles.title}>Dashboard Admin</h1>
        <p style={styles.subtitle}>The M Touch – Parfumerie de Luxe</p>
        <div style={styles.lineDivider}></div>
      </motion.div>

      <div style={styles.cardsGrid}>
        {cards.map((card, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i*0.2, duration:0.6 }} whileHover={{ scale:1.08, rotate:2 }} style={styles.card}>
            <div style={{ ...styles.cardIconWrapper, background: `linear-gradient(135deg, ${card.gradient[0]}, ${card.gradient[1]})` }}>
              <card.icon style={{ width: 24, height: 24, color: '#fff' }} />
            </div>
            <p style={styles.cardLabel}>{card.label}</p>
            <p style={styles.cardValue}>{card.value}</p>
            <div style={styles.cardEmoji}>{card.emoji}</div>
          </motion.div>
        ))}
      </div>

      <div style={styles.chartsGrid}>
        <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x:0 }} transition={{ delay:0.6 }} style={styles.chartContainer}>
          <h3 style={styles.chartTitle}>Revenus Mensuels</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0e6ff"/>
              <XAxis dataKey="month" tick={{ fill: '#9c27b0' }} />
              <YAxis tick={{ fill: '#9c27b0' }} />
              <Tooltip contentStyle={{ background:'rgba(255,255,255,0.95)', border:'2px solid #e91e63', borderRadius:16, boxShadow:'0 10px 30px rgba(233,30,99,.2)'}} />
              <Line type="monotone" dataKey="revenue" stroke="#e91e63" strokeWidth={4} dot={{ r:6, fill:'#e91e63' }} activeDot={{ r:8 }} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x:0 }} transition={{ delay:0.6 }} style={styles.chartContainer}>
          <h3 style={{...styles.chartTitle, color:'#ec4899'}}>Top 5 Produits Vendus</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topProducts}>
              <CartesianGrid strokeDasharray="3 3" stroke="#fde8f5"/>
              <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} tick={{ fill:'#e91e63', fontSize:12 }}/>
              <YAxis tick={{ fill:'#e91e63' }} />
              <Tooltip contentStyle={{ background:'rgba(255,255,255,0.95)', border:'2px solid #e91e63', borderRadius:16, boxShadow:'0 10px 30px rgba(233,30,99,.2)'}} />
              <Bar dataKey="sales" fill="#e91e63" radius={[10,10,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      <motion.div initial={{ opacity:0, y:50 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.8 }} style={{ textAlign:'center' }}>
        <a href="https://wa.me/21699043314" target="_blank" rel="noopener noreferrer" style={styles.whatsappButton}>
          <MessageCircle style={{ width:24, height:24 }} />
          <span>Support WhatsApp +216 99 043 314</span>
          <ArrowRight style={{ width:20, height:20 }} />
        </a>
      </motion.div>
    </div>
  );
}
