// app/admin/categories/page.tsx (ou où tu l'as mis)
'use client';

import { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useAuth } from '@/app/context/AuthContext';
import { Crown, Sparkles, Package, ChevronDown, ChevronRight } from 'lucide-react';

interface Category {
  id: number;
  name: string;
  parent: Category | null;
}

export default function CategoriesPage() {
  const { token } = useAuth();

  const [categories, setCategories] = useState<Category[]>([]);
  const [mainCategories, setMainCategories] = useState<Category[]>([]);
  const [catName, setCatName] = useState('');
  const [subcatName, setSubcatName] = useState('');
  const [selectedParentId, setSelectedParentId] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);

  const fetchCategories = useCallback(async () => {
    if (!token) return;
    try {
      const headers = { Authorization: `Bearer ${token}` };

      // ON CHANGE JUSTE LES URLS ICI – C’EST TOUT !
      const [mainRes, allRes] = await Promise.all([
        axios.get<Category[]>('http://localhost:8080/api/categories/main', { headers }),
        axios.get<Category[]>('http://localhost:8080/api/categories', { headers }),
      ]);

      setMainCategories(mainRes.data);
      setCategories(allRes.data);
      setMessage('');
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        console.error('Erreur chargement catégories →', error.response?.data || error.message);
        setMessage('Erreur de connexion au serveur');
      } else {
        console.error('Erreur inconnue →', error);
        setMessage('Erreur inconnue');
      }
      setMainCategories([]);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  const refresh = () => {
    fetchCategories();
    setMessage('Mis à jour avec succès !');
    setTimeout(() => setMessage(''), 3000);
  };

  const addMainCategory = async () => {
    if (!catName.trim()) return alert('Entre un nom ma reine !');
    if (!token) return alert('Connecte-toi en tant qu’admin');

    try {
      await axios.post(
        'http://localhost:8080/api/categories', // ← URL CORRIGÉE
        { name: catName.trim() },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setCatName('');
      refresh();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        alert(error.response?.data?.message || 'Erreur serveur ou droits admin manquants');
      } else {
        alert('Erreur inconnue');
      }
    }
  };

  const addSubcategory = async () => {
    if (!subcatName.trim() || !selectedParentId) return alert('Tout est obligatoire');
    if (!token) return alert('Connexion admin requise');

    try {
      await axios.post(
        'http://localhost:8080/api/categories', // ← URL CORRIGÉE
        { name: subcatName.trim(), parent: { id: Number(selectedParentId) } },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSubcatName('');
      refresh();
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        alert(error.response?.data?.message || 'Erreur serveur ou droits admin manquants');
      } else {
        alert('Erreur inconnue');
      }
    }
  };

  const selectedSubcategories = selectedParentId
    ? categories.filter(cat => cat.parent?.id === Number(selectedParentId))
    : [];

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ fontSize: '5rem', marginRight: '1rem', animation: 'spin 2s linear infinite' }}>✨</div>
        <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#9c27b0' }}>Chargement des catégories...</p>
        <style>{`
          @keyframes spin { 0% { transform: rotate(0deg); } 100% { transform: rotate(360deg); } }
        `}</style>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', padding: '2rem', background: 'linear-gradient(to bottom right, #ffe6f0, #f0e6ff, #ffe6f0)' }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '900', background: 'linear-gradient(to right, #ec4899, #8b5cf6, #ec4899)', WebkitBackgroundClip: 'text', color: 'transparent' }}>
          Gestion Catégories
        </h1>
        <p style={{ fontSize: '1.5rem', color: '#ec4899', fontWeight: 'bold', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles /> The M Touch • Luxe Tunisien <Sparkles />
        </p>
        {message && <p style={{ fontSize: '1.25rem', color: 'green', marginTop: '1rem', fontWeight: 'bold' }}>{message}</p>}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
        {/* Main Categories */}
        <div style={{ background: 'rgba(255,255,255,0.95)', borderRadius: '2rem', padding: '2rem', boxShadow: '0 0 20px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#ec4899', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem' }}>
            <Package /> Nouvelle Catégorie Principale
          </h2>
          <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem' }}>
            <input
              type="text"
              placeholder="Bijoux • Makeup • Sacs • Parfums • Montres • Lunettes..."
              value={catName}
              onChange={(e) => setCatName(e.target.value)}
              style={{ flex: 1, padding: '1rem', borderRadius: '1.5rem', border: '2px solid #ec4899', fontSize: '1rem', fontWeight: '600' }}
            />
            <button
              onClick={addMainCategory}
              disabled={!token || !catName.trim()}
              style={{
                padding: '1rem 2rem', background: 'linear-gradient(to right, #ec4899, #8b5cf6)',
                color: 'white', fontWeight: '900', borderRadius: '1.5rem', cursor: token && catName.trim() ? 'pointer' : 'not-allowed'
              }}
            >
              Ajouter
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {mainCategories.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#999', padding: '2rem', fontSize: '1.25rem' }}>Aucune catégorie pour le moment</p>
            ) : (
              mainCategories.map(cat => (
                <div key={cat.id} style={{ background: '#fce6f0', padding: '1rem', borderRadius: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: 'bold', fontSize: '1.25rem', color: '#6b21a8' }}>{cat.name}</span>
                  <Crown style={{ width: 32, height: 32, color: '#9d174d' }} />
                </div>
              ))
            )}
          </div>
        </div>

        {/* Subcategories */}
        <div style={{ background: 'rgba(255,255,255,0.95)', borderRadius: '2rem', padding: '2rem', boxShadow: '0 0 20px rgba(0,0,0,0.1)' }}>
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#8b5cf6', marginBottom: '1.5rem', textAlign: 'center' }}>
            Nouvelle Sous-Catégorie
          </h2>

          <select
            value={selectedParentId}
            onChange={(e) => setSelectedParentId(e.target.value)}
            style={{ width: '100%', padding: '1rem', fontSize: '1rem', fontWeight: '600', borderRadius: '1.5rem', border: '2px solid #8b5cf6', marginBottom: '1rem' }}
          >
            <option value="">Choisir la catégorie parente</option>
            {mainCategories.map(cat => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>

          {selectedParentId && (
            <div style={{ background: '#f3e8ff', padding: '1rem', borderRadius: '1rem', marginBottom: '1rem' }}>
              <p style={{ fontWeight: 'bold', color: '#7c3aed', marginBottom: '0.5rem' }}>Sous-catégories existantes :</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {selectedSubcategories.length === 0 ? (
                  <p style={{ color: '#666', fontStyle: 'italic', textAlign: 'center' }}>Aucune sous-catégorie pour le moment</p>
                ) : (
                  selectedSubcategories.map(sub => (
                    <div key={sub.id} style={{ background: 'rgba(255,255,255,0.8)', padding: '0.5rem 1rem', borderRadius: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <ChevronDown style={{ width: 24, height: 24, color: '#7c3aed' }} />
                      <span style={{ fontWeight: 'bold', color: '#4c1d95' }}>{sub.name}</span>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '1rem' }}>
            <input
              type="text"
              placeholder="Colliers • Gloss • Ceintures • Bracelets • Boucles..."
              value={subcatName}
              onChange={(e) => setSubcatName(e.target.value)}
              style={{ flex: 1, padding: '1rem', borderRadius: '1.5rem', border: '2px solid #8b5cf6', fontSize: '1rem', fontWeight: '600' }}
            />
            <button
              onClick={addSubcategory}
              disabled={!selectedParentId || !token || !subcatName.trim()}
              style={{
                padding: '1rem 2rem', background: 'linear-gradient(to right, #8b5cf6, #ec4899)',
                color: 'white', fontWeight: '900', borderRadius: '1.5rem', cursor: selectedParentId && token && subcatName.trim() ? 'pointer' : 'not-allowed'
              }}
            >
              Ajouter
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}