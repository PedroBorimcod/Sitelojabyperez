import React from 'react';
import { Link } from 'react-router-dom';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useShop } from '../../context/AppContext';

export default function CartDrawer({ open, onClose }) {
  const { cartItems, cartTotal, cartCount, updateCartQty, removeFromCart } = useShop();

  if (!open) return null;

  return (
    <>
      <div className="overlay" onClick={onClose} />
      <div style={{
        position: 'fixed', top: 0, right: 0, height: '100vh', width: 'min(420px, 95vw)',
        background: '#fff', zIndex: 1001, display: 'flex', flexDirection: 'column',
        boxShadow: 'var(--shadow-lg)', animation: 'slideIn .25s ease'
      }}>
        {/* Header */}
        <div style={{ padding: '24px', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: 18, fontWeight: 600 }}>Meu Carrinho</h2>
            <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 2 }}>{cartCount} {cartCount === 1 ? 'item' : 'itens'}</p>
          </div>
          <button className="btn btn-ghost btn-icon" onClick={onClose}><X size={18} /></button>
        </div>

        {/* Items */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '16px 24px' }}>
          {cartItems.length === 0 ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 16, color: 'var(--color-text-muted)' }}>
              <ShoppingBag size={48} strokeWidth={1} />
              <p style={{ fontSize: 15 }}>Seu carrinho está vazio</p>
              <button className="btn btn-outline btn-sm" onClick={onClose}>Continuar comprando</button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {cartItems.map(item => (
                <div key={item.productId} style={{ display: 'flex', gap: 14, paddingBottom: 16, borderBottom: '1px solid var(--color-border)' }}>
                  <Link to={`/produto/${item.productId}`} onClick={onClose} style={{ width: 76, height: 96, borderRadius: 'var(--radius-md)', overflow: 'hidden', flexShrink: 0, background: '#f5f1eb' }}>
                    <img src={item.product.image} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </Link>
                  <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <p style={{ fontSize: 11, color: 'var(--color-accent)', fontWeight: 500, letterSpacing: '.06em', textTransform: 'uppercase' }}>{item.product.category}</p>
                    <Link to={`/produto/${item.productId}`} onClick={onClose} style={{ fontSize: 14, fontWeight: 500, color: 'var(--color-text-primary)', lineHeight: 1.3 }}>{item.product.name}</Link>
                    <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--color-text-primary)' }}>R$ {item.unitPrice.toFixed(2).replace('.', ',')}</p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 4 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 0, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                        <button onClick={() => updateCartQty(item.productId, item.qty - 1)} style={{ width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}><Minus size={12} /></button>
                        <span style={{ width: 30, textAlign: 'center', fontSize: 13, fontWeight: 500 }}>{item.qty}</span>
                        <button onClick={() => updateCartQty(item.productId, item.qty + 1)} style={{ width: 30, height: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-secondary)' }}><Plus size={12} /></button>
                      </div>
                      <button onClick={() => removeFromCart(item.productId)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)', padding: 4, transition: '150ms' }}
                        onMouseEnter={e => e.currentTarget.style.color = 'var(--color-danger)'}
                        onMouseLeave={e => e.currentTarget.style.color = 'var(--color-text-muted)'}>
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div style={{ padding: '20px 24px', borderTop: '1px solid var(--color-border)', background: '#faf9f7' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
              <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Subtotal</span>
              <span style={{ fontSize: 14 }}>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20 }}>
              <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Frete</span>
              <span style={{ fontSize: 14, color: 'var(--color-success)' }}>{cartTotal >= 299 ? 'Grátis' : 'Calcular no checkout'}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 20, paddingTop: 12, borderTop: '1px solid var(--color-border)' }}>
              <span style={{ fontSize: 16, fontWeight: 600 }}>Total</span>
              <span style={{ fontSize: 18, fontWeight: 700, color: 'var(--color-accent)' }}>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
            </div>
            <Link to="/checkout" onClick={onClose} className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
              Finalizar Compra
            </Link>
            <button onClick={onClose} className="btn btn-ghost" style={{ width: '100%', justifyContent: 'center', marginTop: 8, fontSize: 13 }}>
              Continuar comprando
            </button>
          </div>
        )}
      </div>
      <style>{`@keyframes slideIn{from{transform:translateX(100%)}to{transform:translateX(0)}}`}</style>
    </>
  );
}
