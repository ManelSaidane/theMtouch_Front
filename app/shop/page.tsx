'use client';
import { useEffect, useState } from 'react';
import { api } from '@/app/lib/api';
import { useCart } from '@/app/context/CartContext';

interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  inStock: boolean;
}

export default function Shop() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    api.getTopProducts()
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="text-center p-10">Chargement...</div>;

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold text-amber-700 mb-8 text-center">Notre Boutique</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map(p => (
          <div key={p.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
            <img src={p.image} alt={p.name} className="w-full h-48 object-cover" />
            <div className="p-4">
              <h3 className="font-bold text-lg">{p.name}</h3>
              <p className="text-amber-600 font-bold">{p.price} DT</p>
              <p className={p.inStock ? "text-green-600" : "text-red-600"}>
                {p.inStock ? "En stock" : "Rupture"}
              </p>
              <button
                onClick={() => addToCart(p)}
                disabled={!p.inStock}
                className={`mt-2 w-full p-2 rounded ${p.inStock ? 'bg-amber-600 hover:bg-amber-700 text-white' : 'bg-gray-400 text-gray-700 cursor-not-allowed'}`}
              >
                {p.inStock ? "Ajouter au panier" : "Indisponible"}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}