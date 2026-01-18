'use client';
import './globals.css';
import { AuthProvider } from '@/app/context/AuthContext';
import { CartProvider, useCart } from '@/app/context/CartContext';
import Navbar from '@/app/components/Navbar';
import MobileSidebar from '@/app/components/MobileSidebar';
import { ReactNode, useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function RootLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAdminPage = pathname?.startsWith('/admin');

  const [isMobile, setIsMobile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // DETECTION MOBILE
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); 
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <html lang="fr">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" href="/Logocercle.ico" />
      </head>

      <body className="min-h-screen">
        <CartProvider>
          <AuthProvider>
            {!isAdminPage && (
              <>
                {isMobile ? (
                  <>
                    {/* HAMBURGER */}
                    <button 
                      className="hamburger-btn" 
                      onClick={() => setSidebarOpen(true)}
                      style={{
                        position: 'fixed',
                        top: '1rem',
                        left: '1rem',
                        zIndex: 1003,
                        fontSize: '2rem',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        color: '#D81B60'
                      }}
                    >☰</button>

                    {/* SIDEBAR MOBILE */}
                    <MobileSidebar 
                      isOpen={sidebarOpen} 
                      onClose={() => setSidebarOpen(false)} 
                      totalQty={0} // ici récupérer depuis CartContext si besoin
                    />
                  </>
                ) : (
                  <Navbar />
                )}
              </>
            )}

            <div className={!isAdminPage ? 'pt-20' : ''}>{children}</div>
          </AuthProvider>
        </CartProvider>
      </body>
    </html>
  );
}
