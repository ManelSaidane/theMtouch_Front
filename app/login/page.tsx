// app/login/page.tsx
"use client";

import { useState } from 'react';
import { useAuth } from '@/app/context/AuthContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Footer from '../components/Footer';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login, isLoading } = useAuth();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>): Promise<void> => {
    e.preventDefault();
    setError('');
    try {
      const loggedUser = await login({ email, password }); // ← maintenant retourne User grâce à la correction précédente

      // REDIRECTION AUTOMATIQUE SELON LE RÔLE
      if (loggedUser.role === 'ADMIN') {
        router.push('/admin');
      } else {
        router.push('/client');
      }
    } catch (err) {
      const error = err as Error;
      setError(error.message);
    }
  };

  return (
    <div style={{ paddingTop: '100px', minHeight: '100vh', background: 'linear-gradient(to bottom, #FFF0F6, #FFE4E1)', fontFamily: 'Poppins, sans-serif' }}>
      <div style={{ maxWidth: '500px', margin: '0 auto', padding: '3rem', background: 'white', borderRadius: '32px', boxShadow: '0 20px 50px rgba(255,105,180,0.18)', textAlign: 'center' }}>
        
        <h1 style={{
          fontSize: '3.2rem',
          fontWeight: '900',
          background: 'linear-gradient(135deg, #FF1493, #FF69B4)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.5rem'
        }}>
          Connexion
        </h1>
        <p style={{ color: '#D81B60', fontSize: '1.1rem', marginBottom: '2rem' }}>
          Bienvenue chez The M Touch
        </p>

        {error && (
          <div style={{ background: '#ffebee', color: '#c62828', padding: '1rem', borderRadius: '12px', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={inputStyle}
          />
          <input
            type="password"
            placeholder="Mot de passe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={inputStyle}
          />

          <button 
            type="submit" 
            disabled={isLoading}
            style={{
              ...buttonStyle,
              opacity: isLoading ? 0.7 : 1,
              cursor: isLoading ? 'not-allowed' : 'pointer'
            }}
          >
            {isLoading ? 'Connexion...' : 'Se connecter'}
          </button>
        </form>

        <p style={{ marginTop: '2rem', color: '#999', fontSize: '0.95rem' }}>
          Pas de compte ?{' '}
          <Link href="/register" style={{ color: '#FF69B4', fontWeight: 'bold', textDecoration: 'underline' }}>
            Inscris-toi
          </Link>
        </p>

        <div style={{ marginTop: '2rem', fontSize: '0.9rem', color: '#666' }}>
          <p>Support WhatsApp: <a href="https://wa.me/21699043314" style={{ color: '#FF69B4' }}>+216 99 043 314</a></p>
        </div>
      </div>
        <div style={{ height: "100px" }} />{" "}
            {/* ← AJOUTE ÇA : espace de 100px (tu peux ajuster : 80px, 120px...) */}
            <Footer />
    </div>
  );
}

const inputStyle = {
  padding: '1.1rem 1.6rem',
  border: '2px solid #FFE4E1',
  borderRadius: '50px',
  fontSize: '1rem',
  outline: 'none',
  transition: 'all 0.3s ease',
  background: '#fff'
};

const buttonStyle = {
  padding: '1.1rem',
  background: 'linear-gradient(135deg, #FF1493, #FF69B4)',
  color: 'white',
  border: 'none',
  borderRadius: '50px',
  fontWeight: 'bold',
  fontSize: '1.1rem',
  cursor: 'pointer',
  boxShadow: '0 8px 25px rgba(255,20,147,0.3)',
  transition: 'all 0.3s ease'
};