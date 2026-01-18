// components/AdminSidebar.tsx
"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/app/context/AuthContext';

const menuItems = [
  { href: '/admin', label: 'Dashboard', icon: 'home' },
  { href: '/admin/products', label: 'Produits', icon: 'package' },
  { href: '/admin/orders', label: 'Commandes', icon: 'shopping-bag' },
  { href: '/admin/users', label: 'Utilisateurs', icon: 'users' },
];

export default function AdminSidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  return (
    <aside className="flex h-full w-72 flex-col bg-white p-6">
      {/* CLOSE MOBILE */}
      {onClose && (
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-2xl text-pink-500 md:hidden"
        >
          ×
        </button>
      )}

      {/* LOGO */}
      <div className="mb-12 text-center">
        <h1 className="bg-gradient-to-r from-pink-500 to-pink-400 bg-clip-text text-3xl font-black text-transparent">
          Admin
        </h1>
        <p className="text-sm text-pink-600">The M Touch</p>
      </div>

      {/* MENU */}
      <nav className="flex flex-1 flex-col gap-2">
        {menuItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`
                flex items-center gap-3 rounded-2xl px-5 py-3 font-semibold transition-all
                ${isActive
                  ? 'bg-gradient-to-r from-pink-500 to-pink-400 text-white shadow-lg'
                  : 'text-pink-500 hover:bg-pink-50'
                }
              `}
            >
              <i data-feather={item.icon} className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* USER + LOGOUT */}
      <div className="border-t border-pink-100 pt-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-pink-400 font-bold text-white">
            {user?.name.charAt(0)}
          </div>
          <div>
            <p className="font-semibold text-pink-500">{user?.name}</p>
            <p className="text-xs text-gray-500">Admin</p>
          </div>
        </div>

        <button
          onClick={() => { logout(); onClose?.(); }}
          className="w-full rounded-full border-2 border-pink-100 px-4 py-2 font-semibold text-red-600 transition-colors hover:bg-pink-50"
        >
          Déconnexion
        </button>
      </div>

      {/* SUPPORT */}
      <div className="mt-6 text-center text-xs text-gray-500">
        <p>
          Support WhatsApp:{' '}
          <a href="https://wa.me/21699043314" className="font-semibold text-pink-400">
            +216 99 043 314
          </a>
        </p>
      </div>
    </aside>
  );
}