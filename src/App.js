import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AuthProvider, ShopProvider, ToastProvider, useAuth } from './context/AppContext';

// Layout
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public pages
import Home from './pages/Home';
import Loja from './pages/Loja';
import Produto from './pages/Produto';
import Checkout from './pages/Checkout';

// Admin pages
import AdminLogin from './pages/admin/AdminLogin';
import AdminDashboard from './pages/admin/AdminDashboard';
import AdminProdutos from './pages/admin/AdminProdutos';
import AdminPedidos from './pages/admin/AdminPedidos';
import AdminUsuarios from './pages/admin/AdminUsuarios';

// ─── Protected route ──────────────────────────────────────────────────────────

function RequireAuth({ children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/admin/login" state={{ from: location }} replace />;
  return children;
}

// ─── Store layout wrapper ─────────────────────────────────────────────────────

function StoreLayout({ children }) {
  return (
    <>
      <Navbar />
      <main style={{ minHeight: 'calc(100vh - 108px)' }}>
        {children}
      </main>
      <Footer />
    </>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

function AppRoutes() {
  return (
    <Routes>
      {/* Store */}
      <Route path="/" element={<StoreLayout><Home /></StoreLayout>} />
      <Route path="/loja" element={<StoreLayout><Loja /></StoreLayout>} />
      <Route path="/produto/:id" element={<StoreLayout><Produto /></StoreLayout>} />
      <Route path="/checkout" element={<StoreLayout><Checkout /></StoreLayout>} />

      {/* Admin */}
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<RequireAuth><AdminDashboard /></RequireAuth>} />
      <Route path="/admin/produtos" element={<RequireAuth><AdminProdutos /></RequireAuth>} />
      <Route path="/admin/pedidos" element={<RequireAuth><AdminPedidos /></RequireAuth>} />
      <Route path="/admin/usuarios" element={<RequireAuth><AdminUsuarios /></RequireAuth>} />

      {/* 404 */}
      <Route path="*" element={
        <StoreLayout>
          <div style={{ textAlign: 'center', padding: '120px 24px' }}>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 80, fontWeight: 300, color: 'var(--color-border-dark)', lineHeight: 1 }}>404</h1>
            <p style={{ fontSize: 18, color: 'var(--color-text-secondary)', marginBottom: 32 }}>Página não encontrada</p>
            <a href="/" className="btn btn-primary">Voltar ao início</a>
          </div>
        </StoreLayout>
      } />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <AuthProvider>
          <ShopProvider>
            <AppRoutes />
          </ShopProvider>
        </AuthProvider>
      </ToastProvider>
    </BrowserRouter>
  );
}
