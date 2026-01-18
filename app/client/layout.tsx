// app/client/layout.tsx
'use client';

import { ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/app/context/AuthContext';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Home, User, ShoppingBag, Package, LogOut, Sparkles, Heart } from 'lucide-react';
import Footer from '../components/Footer';

export default function ClientLayout({ children }: { children: ReactNode }) {
  const { token, user, logout } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  // Loader pendant le premier rendu (évite crash SSR + timing token)
  if (token === null || token === undefined) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(to bottom right, #FFF0F6, #F3E8FF)',
        color: '#FF1493',
        fontSize: '2.5rem',
        fontWeight: 'bold',
        gap: '1.5rem'
      }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Sparkles size={80} />
        </motion.div>
        <p>Connexion en cours... ✨</p>
      </div>
    );
  }

  if (user?.role === 'ADMIN') {
    router.replace('/admin');
    return null;
  }

  // Accès OK – token présent + pas ADMIN → on affiche la page
  const menuItems = [
    { href: '/client', label: 'Accueil', icon: Home },
    { href: '/client/profile', label: 'Mon Profil', icon: User },
    { href: '/client/cart', label: 'Mon Panier', icon: ShoppingBag },
    { href: '/client/orders', label: 'Mes Commandes', icon: Package },
    { href: '/client/favorites', label: 'Favoris', icon: Heart },
  ];

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #FFF0F6, #F3E8FF)',
      fontFamily: 'Poppins, sans-serif'
    }}>
  
      <main style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '6rem 2rem'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {children}
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}