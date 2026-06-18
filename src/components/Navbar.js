import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X, ChevronDown } from 'lucide-react';
import { useShop, useAuth } from '../context/AppContext';
import CartDrawer from './shop/CartDrawer';
import logo from '../imgs/logobyperez.png';

export default function Navbar() {
  const { cartCount, search, setSearch, categories, setActiveCategory } = useShop();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate('/loja');
      setSearchOpen(false);
      setMobileOpen(false);
    }
  };

  const navCats = categories.filter(c => c !== 'Todos');

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 500,
        background: scrolled ? 'rgba(250,249,247,0.97)' : '#faf9f7',
        borderBottom: '1px solid var(--color-border)',
        backdropFilter: scrolled ? 'blur(12px)' : 'none',
        transition: 'all 200ms ease'
      }}>
        {/* Top promo bar */}
        <div style={{
          background: 'var(--color-bg-dark)', color: '#e8e3dc',
          textAlign: 'center', padding: '8px 24px', fontSize: '12px',
          letterSpacing: '.06em'
        }}>
          FRETE GRÁTIS acima de R$100 • Parcelamento em até 6x sem juros
        </div>

        <nav style={{ maxWidth: 1280, margin: '0 auto', padding: '0 24px' }}>
          {/* Main navbar row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', alignItems: 'center', height: 72 }}>

            {/* Left — categories & mobile menu */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <button
                className="btn btn-ghost btn-icon"
                onClick={() => setMobileOpen(true)}
                style={{ display: 'none' }}
                id="mobile-menu-btn"
                aria-label="Menu"
              >
                <Menu size={20} />
              </button>

              {/* Desktop category nav */}
              <div className="nav-cats" style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Link to="/loja"
                  className="nav-link"
                  onClick={() => setActiveCategory('Todos')}
                  style={{ padding: '6px 12px', fontSize: 13, fontWeight: 500, color: 'var(--color-text-secondary)', borderRadius: 'var(--radius-sm)', transition: 'all 200ms' }}
                >
                  Loja
                </Link>
                <div style={{ position: 'relative' }}>
                  <button
                    className="nav-link"
                    onClick={() => setCatOpen(p => !p)}
                    style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '6px 12px', fontSize: 13, fontWeight: 500, color: 'var(--color-text-secondary)', borderRadius: 'var(--radius-sm)', transition: 'all 200ms' }}
                  >
                    Categorias <ChevronDown size={14} style={{ transform: catOpen ? 'rotate(180deg)' : 'none', transition: '200ms' }} />
                  </button>
                  {catOpen && (
                    <div style={{
                      position: 'absolute', top: 'calc(100% + 8px)', left: 0,
                      background: '#fff', border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)', padding: '8px 0',
                      minWidth: 180, boxShadow: 'var(--shadow-lg)', zIndex: 200
                    }}>
                      {navCats.map(c => (
                        <button
                          key={c}
                          onClick={() => { setActiveCategory(c); navigate('/loja'); setCatOpen(false); }}
                          style={{ display: 'block', width: '100%', textAlign: 'left', padding: '10px 16px', fontSize: 14, color: 'var(--color-text-secondary)', transition: '150ms', background: 'none', border: 'none', cursor: 'pointer' }}
                          onMouseEnter={e => e.currentTarget.style.background = 'var(--color-accent-light)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'none'}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <Link to="/loja?sale=1"
                  style={{ padding: '6px 12px', fontSize: 13, fontWeight: 500, color: '#c0392b', borderRadius: 'var(--radius-sm)' }}
                >
                  Ofertas
                </Link>
              </div>
            </div>

            {/* CENTER — Logo */}
            <Link to="/" style={{ textDecoration: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1 }}>
              <img src={logo} alt="By Perez" style={{ width: 80, height: 80, marginBottom: -4 }} />
            </Link>

            {/* Right — search, user, cart */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, justifyContent: 'flex-end' }}>
              {/* Search */}
              <div style={{ position: 'relative' }}>
                <button
                  className="btn btn-ghost btn-icon"
                  onClick={() => setSearchOpen(p => !p)}
                  aria-label="Buscar"
                >
                  {searchOpen ? <X size={18} /> : <Search size={18} />}
                </button>
                {searchOpen && (
                  <form
                    onSubmit={handleSearch}
                    style={{
                      position: 'absolute', right: 0, top: 'calc(100% + 8px)',
                      background: '#fff', border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-md)', padding: '8px',
                      boxShadow: 'var(--shadow-lg)', display: 'flex', gap: 8,
                      zIndex: 200, width: 280
                    }}
                  >
                    <input
                      ref={searchRef}
                      className="input"
                      value={search}
                      onChange={e => setSearch(e.target.value)}
                      placeholder="Buscar produtos..."
                      style={{ flex: 1, padding: '10px 12px', fontSize: 14 }}
                    />
                    <button type="submit" className="btn btn-primary btn-sm">
                      <Search size={14} />
                    </button>
                  </form>
                )}
              </div>

              {/* User / Admin */}
              <Link to={user ? '/admin' : '/admin/login'} className="btn btn-ghost btn-icon" aria-label="Área admin">
                <User size={18} />
              </Link>

              {/* Cart */}
              <button
                className="btn btn-ghost btn-icon"
                onClick={() => setCartOpen(true)}
                aria-label="Carrinho"
                style={{ position: 'relative' }}
              >
                <ShoppingBag size={18} />
                {cartCount > 0 && (
                  <span style={{
                    position: 'absolute', top: 4, right: 4,
                    background: 'var(--color-accent)', color: '#fff',
                    borderRadius: '50%', width: 16, height: 16,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 10, fontWeight: 700, lineHeight: 1
                  }}>
                    {cartCount > 9 ? '9+' : cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <>
          <div className="overlay" onClick={() => setMobileOpen(false)} />
          <div style={{
            position: 'fixed', top: 0, left: 0, width: 300, height: '100vh',
            background: '#fff', zIndex: 1001, padding: '24px',
            overflowY: 'auto', animation: 'slideUp .2s ease'
          }}>
            <div className="flex-between" style={{ marginBottom: 32 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 300, letterSpacing: '.15em' }}>LUXE BEAUTY</span>
              <button className="btn btn-ghost btn-icon" onClick={() => setMobileOpen(false)}><X size={18} /></button>
            </div>
            <form onSubmit={handleSearch} style={{ marginBottom: 24, display: 'flex', gap: 8 }}>
              <input className="input" value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar..." style={{ flex: 1 }} />
              <button type="submit" className="btn btn-primary btn-sm"><Search size={14} /></button>
            </form>
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
              {['Todos', ...navCats].map(c => (
                <button
                  key={c}
                  onClick={() => { setActiveCategory(c); navigate('/loja'); setMobileOpen(false); }}
                  style={{ textAlign: 'left', padding: '12px 0', fontSize: 15, border: 'none', background: 'none', cursor: 'pointer', borderBottom: '1px solid var(--color-border)', color: 'var(--color-text-primary)' }}
                >
                  {c === 'Todos' ? 'Todos os Produtos' : c}
                </button>
              ))}
              <Link to={user ? '/admin' : '/admin/login'} onClick={() => setMobileOpen(false)}
                style={{ padding: '12px 0', fontSize: 15, borderBottom: '1px solid var(--color-border)', display: 'block' }}>
                {user ? 'Painel Admin' : 'Área Admin'}
              </Link>
            </nav>
          </div>
        </>
      )}

      {/* Cart Drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Spacer */}
      <div style={{ height: 108 }} />

      <style>{`
        @media(max-width:768px){
          .nav-cats{display:none!important}
          #mobile-menu-btn{display:flex!important}
        }
        .nav-link:hover{color:var(--color-text-primary)!important;background:var(--color-accent-light)!important}
      `}</style>
    </>
  );
}
