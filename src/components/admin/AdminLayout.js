import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, LogOut, Menu, X, TrendingUp, Settings, Tag } from 'lucide-react';
import { useAuth } from '../../context/AppContext';
import logo from '../../imgs/logobyperez.png';

const NAV = [
  { path: '/admin', icon: LayoutDashboard, label: 'Dashboard', exact: true },
  { path: '/admin/produtos', icon: Package, label: 'Produtos' },
  { path: '/admin/pedidos', icon: ShoppingCart, label: 'Pedidos' },
  { path: '/admin/usuarios', icon: Users, label: 'Administradores' },
];

export default function AdminLayout({ children }) {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/admin/login'); };

  const isActive = (path, exact) => exact ? location.pathname === path : location.pathname.startsWith(path);

  const Sidebar = () => (
    <div className="sidebar-admin">
      {/* Brand */}
      <div style={{ padding: '28px 20px 24px', borderBottom: '1px solid rgba(255,255,255,.08)' }}>
        <img src={logo} alt="Logo" style={{ width: '100%', height: 'auto', marginBottom: 8 }} />
      </div>

      {/* User */}
      <div style={{ padding: '16px 20px', borderBottom: '1px solid rgba(255,255,255,.08)', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(184,146,106,.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 600, color: 'var(--color-accent)', flexShrink: 0 }}>
          {user?.name?.charAt(0)?.toUpperCase()}
        </div>
        <div style={{ overflow: 'hidden' }}>
          <p style={{ fontSize: 13, fontWeight: 500, color: '#e8e3dc', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name}</p>
          <p style={{ fontSize: 11, color: '#6b6560' }}>Administrador</p>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 0' }}>
        <p style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: '#47404a', padding: '8px 20px', marginBottom: 4 }}>Menu</p>
        {NAV.map(({ path, icon: Icon, label, exact }) => (
          <Link
            key={path}
            to={path}
            className={`admin-nav-item ${isActive(path, exact) ? 'active' : ''}`}
            onClick={() => setMobileOpen(false)}
          >
            <Icon size={17} />
            <span>{label}</span>
          </Link>
        ))}
      </nav>

      {/* Footer */}
      <div style={{ padding: '16px 0', borderTop: '1px solid rgba(255,255,255,.08)' }}>
        <Link to="/" className="admin-nav-item" target="_blank">
          <TrendingUp size={17} /><span>Ver loja</span>
        </Link>
        <button onClick={handleLogout} className="admin-nav-item" style={{ width: '100%', textAlign: 'left', color: '#e74c3c' }}>
          <LogOut size={17} /><span>Sair</span>
        </button>
      </div>
    </div>
  );

  return (
    <div style={{ background: 'var(--color-bg)', minHeight: '100vh' }}>
      <Sidebar />

      {/* Mobile overlay */}
      {mobileOpen && (
        <>
          <div className="overlay" onClick={() => setMobileOpen(false)} />
          <div style={{ position: 'fixed', zIndex: 200, top: 0, left: 0, width: 260, height: '100vh' }}>
            <Sidebar />
            <button onClick={() => setMobileOpen(false)} style={{ position: 'absolute', top: 16, right: 16, background: 'none', border: 'none', cursor: 'pointer', color: '#9e9890' }}>
              <X size={20} />
            </button>
          </div>
        </>
      )}

      {/* Mobile header */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 56, background: 'var(--color-bg-dark)', display: 'none', alignItems: 'center', padding: '0 16px', zIndex: 99, borderBottom: '1px solid rgba(255,255,255,.1)' }} id="admin-mobile-header">
        <button onClick={() => setMobileOpen(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e8e3dc' }}>
          <Menu size={20} />
        </button>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: '#e8e3dc', marginLeft: 16, letterSpacing: '.1em' }}>LUXE BEAUTY</span>
      </div>

      <div className="admin-content">
        {children}
      </div>

      <style>{`
        @media(max-width:768px){
          .sidebar-admin{display:none}
          #admin-mobile-header{display:flex!important}
          .admin-content{margin-left:0;padding-top:72px}
        }
      `}</style>
    </div>
  );
}
