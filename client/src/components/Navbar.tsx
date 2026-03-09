import { useState, useRef, useEffect, useCallback } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, Users, Search, LogOut, X } from 'lucide-react';
import { useAuth } from '../hooks/useAuth.ts';
import { useBuscarPuestos } from '../hooks/useCobertura.ts';
import type { LucideIcon } from 'lucide-react';

const navItems: { to: string; label: string; icon: LucideIcon }[] = [
  { to: '/dashboard', label: 'Cobertura', icon: BarChart3 },
  { to: '/partidos', label: 'Partidos', icon: Users },
];

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const { data: results } = useBuscarPuestos(query);

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      window.location.href = '/login';
    }
  };

  const openSearch = useCallback(() => {
    setSearchOpen(true);
    setTimeout(() => inputRef.current?.focus(), 50);
  }, []);

  const closeSearch = useCallback(() => {
    setSearchOpen(false);
    setQuery('');
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        closeSearch();
      }
    };
    if (searchOpen) document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [searchOpen, closeSearch]);

  return (
    <nav className="sticky top-0 z-40 border-b border-gray-200/60 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Nav */}
        <div className="flex items-center gap-5">
          <NavLink to="/dashboard" className="flex items-center gap-1.5">
            <span className="rounded-md bg-primary-600 px-1.5 py-0.5 text-sm font-bold text-white">E14</span>
            <span className="text-lg font-semibold text-gray-900">Hub</span>
          </NavLink>
          <div className="hidden items-center gap-0.5 sm:flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `relative flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'text-primary-700'
                      : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <item.icon size={16} />
                    {item.label}
                    {isActive && (
                      <span className="absolute -bottom-[11px] left-3 right-3 h-0.5 rounded-full bg-primary-600" />
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </div>
        </div>

        {/* Right: Search + User + Logout */}
        <div className="flex items-center gap-3">
          {/* Search */}
          <div ref={dropdownRef} className="relative">
            {!searchOpen ? (
              <button
                onClick={openSearch}
                className="flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-sm text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
              >
                <Search size={16} />
                <span className="hidden lg:inline">Buscar puesto...</span>
              </button>
            ) : (
              <div className="flex items-center">
                <div className="flex items-center rounded-md border border-gray-300 bg-white px-2.5 py-1 shadow-sm focus-within:border-primary-500 focus-within:ring-1 focus-within:ring-primary-500">
                  <Search size={16} className="text-gray-400" />
                  <input
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Buscar puesto de votación..."
                    className="ml-2 w-48 border-none bg-transparent text-sm outline-none placeholder:text-gray-400 lg:w-64"
                  />
                  <button onClick={closeSearch} className="ml-1 text-gray-400 hover:text-gray-600">
                    <X size={14} />
                  </button>
                </div>
              </div>
            )}

            {/* Search results dropdown */}
            {searchOpen && query.length >= 2 && results && results.length > 0 && (
              <div className="absolute right-0 top-full z-50 mt-1 max-h-80 w-80 overflow-y-auto rounded-lg border border-gray-200 bg-white shadow-lg lg:w-96">
                {results.slice(0, 10).map((p) => (
                  <button
                    key={p.idDivipol}
                    onClick={() => {
                      navigate(`/dashboard/departamento/${p.codDepto}`);
                      closeSearch();
                    }}
                    className="flex w-full flex-col px-4 py-2.5 text-left transition-colors hover:bg-gray-50"
                  >
                    <span className="text-sm font-medium text-gray-900">{p.nomPuesto}</span>
                    <span className="text-xs text-gray-500">
                      {p.nomMipio}, {p.nomDepto} — {p.porcentaje.toFixed(1)}% cobertura
                    </span>
                  </button>
                ))}
              </div>
            )}

            {searchOpen && query.length >= 2 && results && results.length === 0 && (
              <div className="absolute right-0 top-full z-50 mt-1 w-80 rounded-lg border border-gray-200 bg-white p-4 shadow-lg lg:w-96">
                <p className="text-center text-sm text-gray-400">Sin resultados</p>
              </div>
            )}
          </div>

          <div className="hidden h-5 w-px bg-gray-200 sm:block" />

          <span className="hidden text-sm text-gray-600 sm:inline">
            {user?.username}
            <span className="ml-1.5 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-gray-500">
              {user?.rol}
            </span>
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 rounded-md px-2.5 py-1.5 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700"
          >
            <LogOut size={16} />
            <span className="hidden sm:inline">Salir</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
