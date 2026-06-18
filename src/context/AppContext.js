import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

// ─── INITIAL DATA ────────────────────────────────────────────────────────────

const INITIAL_ADMINS = [
  { id: 'admin-1', name: 'Admin', email: 'lojabyperez@gmail.com', password: '2412@Prp', role: 'Perez', createdAt: new Date().toISOString() }
];

const INITIAL_PRODUCTS = [
  {
    id: 'p1', name: 'Sérum Vitamina C Iluminador', category: 'Skincare',
    price: 189.90, discount: 15, stock: 24,
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80',
    description: 'Sérum concentrado com vitamina C pura 20% + ácido hialurônico. Ilumina, uniformiza e protege a pele contra radicais livres.',
    tags: ['vitamina c', 'iluminador', 'anti-aging'], featured: true, active: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p2', name: 'Hidratante Facial Rose Gold', category: 'Skincare',
    price: 142.00, discount: 0, stock: 18,
    image: 'https://images.unsplash.com/photo-1601049541792-54f67cdd31cd?w=600&q=80',
    description: 'Creme facial luxuoso com extrato de rosa búlgara, ceramidas e colágeno. Hidrata profundamente por 72h.',
    tags: ['hidratante', 'rosa', 'antienvelhecimento'], featured: true, active: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p3', name: 'Óleo Corporal Dourado', category: 'Corpo',
    price: 98.50, discount: 20, stock: 31,
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?w=600&q=80',
    description: 'Óleo seco corporal com partículas douradas, argan e jojoba. Pele sedosa com brilho sofisticado.',
    tags: ['corporal', 'óleo', 'brilho'], featured: false, active: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p4', name: 'Perfume Floral Intense', category: 'Perfumaria',
    price: 320.00, discount: 0, stock: 12,
    image: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&q=80',
    description: 'Eau de Parfum com notas de peônia, jasmim e sândalo. Fragrância sofisticada e duradoura.',
    tags: ['perfume', 'floral', 'feminino'], featured: true, active: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p5', name: 'Máscara Capilar Reparadora', category: 'Cabelo',
    price: 67.90, discount: 10, stock: 45,
    image: 'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&q=80',
    description: 'Máscara de tratamento intensivo com queratina, proteínas da seda e óleo de abissínia.',
    tags: ['cabelo', 'máscara', 'reparação'], featured: false, active: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p6', name: 'Base Fluida HD Cobertura Total', category: 'Maquiagem',
    price: 115.00, discount: 5, stock: 0,
    image: 'https://images.unsplash.com/photo-1586495777744-4e6232bf2f9e?w=600&q=80',
    description: 'Base de alta definição com SPF 30. Cobertura buildável e acabamento natural.',
    tags: ['base', 'maquiagem', 'cobertura'], featured: false, active: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p7', name: 'Esfoliante Corporal Café Verde', category: 'Corpo',
    price: 79.90, discount: 0, stock: 22,
    image: 'https://images.unsplash.com/photo-1592136957897-b2b6ca21e10d?w=600&q=80',
    description: 'Esfoliante corporal com café verde, açúcar demerara e manteiga de karité.',
    tags: ['esfoliante', 'café', 'corporal'], featured: false, active: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'p8', name: 'Paleta de Sombras Nude Luxe', category: 'Maquiagem',
    price: 198.00, discount: 25, stock: 8,
    image: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=600&q=80',
    description: '18 tons nude e metálicos para criar looks do dia ao dia. Fórmula de longa duração.',
    tags: ['sombra', 'paleta', 'nude'], featured: true, active: true,
    createdAt: new Date().toISOString()
  }
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

const load = (key, fallback) => {
  try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch { return fallback; }
};
const save = (key, value) => { try { localStorage.setItem(key, JSON.stringify(value)); } catch {} };

// ─── CONTEXTS ────────────────────────────────────────────────────────────────

export const AuthContext = createContext(null);
export const ShopContext = createContext(null);
export const ToastContext = createContext(null);

// ─── TOAST PROVIDER ──────────────────────────────────────────────────────────

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'default', duration = 3000) => {
    const id = Date.now();
    setToasts(p => [...p, { id, message, type }]);
    setTimeout(() => setToasts(p => p.filter(t => t.id !== id)), duration);
  }, []);

  return (
    <ToastContext.Provider value={addToast}>
      {children}
      <div>
        {toasts.map(t => (
          <div key={t.id} className={`toast ${t.type}`}>{t.message}</div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// ─── AUTH PROVIDER ────────────────────────────────────────────────────────────

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => load('luxe_user', null));
  const [admins, setAdmins] = useState(() => load('luxe_admins', INITIAL_ADMINS));

  useEffect(() => { save('luxe_admins', admins); }, [admins]);
  useEffect(() => { save('luxe_user', user); }, [user]);

  const login = (email, password) => {
    const found = admins.find(a => a.email === email && a.password === password);
    if (found) { setUser(found); return { ok: true }; }
    return { ok: false, error: 'E-mail ou senha inválidos.' };
  };

  const logout = () => setUser(null);

  const createAdmin = (data) => {
    if (admins.find(a => a.email === data.email)) return { ok: false, error: 'E-mail já cadastrado.' };
    const newAdmin = { ...data, id: `admin-${Date.now()}`, role: 'admin', createdAt: new Date().toISOString() };
    setAdmins(p => [...p, newAdmin]);
    return { ok: true };
  };

  const updateAdmin = (id, data) => {
    setAdmins(p => p.map(a => a.id === id ? { ...a, ...data } : a));
  };

  const deleteAdmin = (id) => {
    if (id === 'admin-1') return { ok: false, error: 'Não é possível excluir o admin principal.' };
    setAdmins(p => p.filter(a => a.id !== id));
    return { ok: true };
  };

  return (
    <AuthContext.Provider value={{ user, admins, login, logout, createAdmin, updateAdmin, deleteAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

// ─── SHOP PROVIDER ────────────────────────────────────────────────────────────

export function ShopProvider({ children }) {
  const [products, setProducts] = useState(() => load('luxe_products', INITIAL_PRODUCTS));
  const [cart, setCart] = useState(() => load('luxe_cart', []));
  const [orders, setOrders] = useState(() => load('luxe_orders', []));
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('Todos');

  useEffect(() => { save('luxe_products', products); }, [products]);
  useEffect(() => { save('luxe_cart', cart); }, [cart]);
  useEffect(() => { save('luxe_orders', orders); }, [orders]);

  // Products
  const addProduct = (data) => {
    const p = { ...data, id: `p-${Date.now()}`, createdAt: new Date().toISOString() };
    setProducts(prev => [...prev, p]);
    return { ok: true, product: p };
  };

  const updateProduct = (id, data) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  };

  const deleteProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id));

  const getProduct = (id) => products.find(p => p.id === id);

  // Cart
  const addToCart = (productId, qty = 1) => {
    const product = products.find(p => p.id === productId);
    if (!product || product.stock === 0) return { ok: false };
    setCart(prev => {
      const existing = prev.find(i => i.productId === productId);
      if (existing) return prev.map(i => i.productId === productId ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { productId, qty }];
    });
    return { ok: true };
  };

  const removeFromCart = (productId) => setCart(prev => prev.filter(i => i.productId !== productId));

  const updateCartQty = (productId, qty) => {
    if (qty <= 0) return removeFromCart(productId);
    setCart(prev => prev.map(i => i.productId === productId ? { ...i, qty } : i));
  };

  const clearCart = () => setCart([]);

  const cartItems = cart.map(i => {
    const p = products.find(pr => pr.id === i.productId);
    if (!p) return null;
    const price = p.discount > 0 ? p.price * (1 - p.discount / 100) : p.price;
    return { ...i, product: p, unitPrice: price, total: price * i.qty };
  }).filter(Boolean);

  const cartTotal = cartItems.reduce((s, i) => s + i.total, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  // Orders
  const placeOrder = (customerData) => {
    const order = {
      id: `ORD-${Date.now()}`,
      items: cartItems,
      total: cartTotal,
      customer: customerData,
      status: 'Pendente',
      createdAt: new Date().toISOString()
    };
    setOrders(prev => [order, ...prev]);
    clearCart();
    return { ok: true, order };
  };

  const updateOrderStatus = (id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  // Computed
  const categories = ['Todos', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(p => {
    if (!p.active) return false;
    const matchCat = activeCategory === 'Todos' || p.category === activeCategory;
    const q = search.toLowerCase();
    const matchSearch = !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q) || (p.tags || []).some(t => t.includes(q));
    return matchCat && matchSearch;
  });

  const featuredProducts = products.filter(p => p.featured && p.active);

  const getPrice = (p) => p.discount > 0 ? p.price * (1 - p.discount / 100) : p.price;

  return (
    <ShopContext.Provider value={{
      products, addProduct, updateProduct, deleteProduct, getProduct,
      cart, cartItems, cartTotal, cartCount, addToCart, removeFromCart, updateCartQty, clearCart,
      orders, placeOrder, updateOrderStatus,
      search, setSearch, activeCategory, setActiveCategory,
      categories, filteredProducts, featuredProducts, getPrice
    }}>
      {children}
    </ShopContext.Provider>
  );
}

// ─── HOOKS ────────────────────────────────────────────────────────────────────

export const useAuth = () => useContext(AuthContext);
export const useShop = () => useContext(ShopContext);
export const useToast = () => useContext(ToastContext);
