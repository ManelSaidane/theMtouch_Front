// app/admin/layout.tsx
'use client';

import { ReactNode, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/app/context/AuthContext';
import { motion } from 'framer-motion';
import { Package, ShoppingBag, Users, BarChart3, LogOut, Settings, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const { token, user, logout } = useAuth(); // suppose que ton AuthContext a logout()
  const router = useRouter();
  const pathname = usePathname();

  // Protection : si pas connecté ou pas ADMIN → redirige vers login
  useEffect(() => {
    if (!token || user?.role !== 'ADMIN') {
      router.replace('/login');
    }
  }, [token, user, router]);

  // Loader pendant vérification
  if (!token || user?.role !== 'ADMIN') {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: '#FFF0F6',
        color: '#FF1493',
        fontSize: '2rem',
        fontWeight: 'bold'
      }}>
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          style={{ marginRight: '1rem' }}
        >
          ✨
        </motion.div>
        Accès réservé aux administrateurs... Redirection
      </div>
    );
  }

  // Menu latéral
  const menuItems = [
    { href: '/admin', label: 'Dashboard', icon: BarChart3 },
    { href: '/admin/products', label: 'Produits', icon: Package },
    { href: '/admin/orders', label: 'Commandes', icon: ShoppingBag },
    { href: '/admin/categories', label: 'Catégories', icon: Settings },
  ];

  return (
    <div style={{
      display: 'flex',
      minHeight: '100vh',
      background: 'linear-gradient(to bottom right, #FFF0F6, #F3E8FF)'
    }}>
      {/* SIDEBAR FIXE */}
      <aside style={{
        position: 'fixed',
        top: 0,
        left: 0,
        bottom: 0,
        width: '280px',
        background: 'white',
        boxShadow: '4px 0 20px rgba(0,0,0,0.08)',
        zIndex: 50,
        overflowY: 'auto'
      }}>
        <div style={{ padding: '2rem 1.5rem' }}>
          {/* Logo */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '3rem'
          }}>
            <div style={{
              width: '60px',
              height: '60px',
              borderRadius: '50%',
              background: 'linear-gradient(135deg, #FF1493, #FF69B4)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'white',
              fontSize: '2rem',
              fontWeight: 'bold',
              boxShadow: '0 6px 15px rgba(255,20,147,0.4)'
            }}>
              TM
            </div>
            <div>
              <h1 style={{
                fontSize: '1.8rem',
                fontWeight: '900',
                background: 'linear-gradient(135deg, #FF1493, #FF69B4)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                The M Touch
              </h1>
              <p style={{ fontSize: '0.9rem', color: '#666' }}>Admin Panel</p>
            </div>
          </div>

          {/* Menu */}
          <nav>
            {menuItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '1rem',
                    padding: '1rem 1.5rem',
                    marginBottom: '0.5rem',
                    borderRadius: '16px',
                    background: isActive ? 'linear-gradient(135deg, #FF1493, #FF69B4)' : 'transparent',
                    color: isActive ? 'white' : '#666',
                    textDecoration: 'none',
                    fontWeight: isActive ? 'bold' : '500',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <item.icon size={24} />
                  <span>{item.label}</span>
                  {isActive && <ChevronRight size={20} />}
                </Link>
              );
            })}
          </nav>

          {/* Bouton Logout */}
          <button
            onClick={logout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              padding: '1rem 1.5rem',
              marginTop: '3rem',
              width: '100%',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #ef4444, #f56565)',
              color: 'white',
              border: 'none',
              fontWeight: 'bold',
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          >
            <LogOut size={24} />
            Déconnexion
          </button>
        </div>
      </aside>

      {/* CONTENU PRINCIPAL */}
      <main style={{
        marginLeft: '280px',
        width: 'calc(100% - 280px)',
        padding: '2rem 3rem',
        minHeight: '100vh'
      }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}