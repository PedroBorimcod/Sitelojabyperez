import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Heart, Star } from 'lucide-react';
import { useShop, useToast } from '../../context/AppContext';

export default function ProductCard({ product }) {
  const { addToCart, getPrice } = useShop();
  const toast = useToast();
  const [wished, setWished] = useState(false);
  const [adding, setAdding] = useState(false);

  const finalPrice = getPrice(product);
  const hasDiscount = product.discount > 0;
  const outOfStock = product.stock === 0;

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (outOfStock) return;
    setAdding(true);
    const result = addToCart(product.id);
    setTimeout(() => setAdding(false), 600);
    if (result.ok) toast(`${product.name} adicionado ao carrinho!`, 'success');
  };

  return (
    <Link to={`/produto/${product.id}`} className="card card-hover" style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      {/* Image */}
      <div style={{ position: 'relative', aspectRatio: '3/4', overflow: 'hidden', background: '#f5f1eb' }}>
        <img
          src={product.image || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80'}
          alt={product.name}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 500ms ease' }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.05)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&q=80'; }}
        />

        {/* Badges */}
        <div style={{ position: 'absolute', top: 12, left: 12, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {hasDiscount && <span className="badge badge-sale">-{product.discount}%</span>}
          {outOfStock && <span className="badge badge-out">Esgotado</span>}
          {product.featured && !hasDiscount && !outOfStock && <span className="badge badge-new">Destaque</span>}
        </div>

        {/* Wishlist */}
        <button
          onClick={e => { e.preventDefault(); setWished(p => !p); }}
          style={{
            position: 'absolute', top: 12, right: 12,
            width: 36, height: 36, borderRadius: '50%',
            background: 'rgba(255,255,255,.9)', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 200ms'
          }}
          aria-label="Favoritar"
        >
          <Heart size={15} fill={wished ? '#c0392b' : 'none'} color={wished ? '#c0392b' : '#6b6560'} />
        </button>

        {/* Quick add overlay */}
        {!outOfStock && (
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            background: 'rgba(26,23,20,.85)', padding: '14px 16px',
            transform: 'translateY(100%)', transition: 'transform 300ms ease',
          }}
            className="quick-add"
          >
            <button
              onClick={handleAddToCart}
              className="btn btn-accent"
              style={{ width: '100%', padding: '10px' }}
              disabled={adding}
            >
              {adding ? <span className="spinner" /> : <><ShoppingBag size={14} /> Adicionar</>}
            </button>
          </div>
        )}
      </div>

      {/* Info */}
      <div style={{ padding: '16px', flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
        <p style={{ fontSize: 11, fontWeight: 500, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--color-accent)' }}>
          {product.category}
        </p>
        <h3 style={{ fontSize: 15, fontWeight: 500, color: 'var(--color-text-primary)', lineHeight: 1.35 }}>
          {product.name}
        </h3>

        {/* Stars */}
        <div style={{ display: 'flex', gap: 2 }}>
          {[1, 2, 3, 4, 5].map(s => (
            <Star key={s} size={11} fill={s <= 4 ? 'var(--color-accent)' : 'none'} color="var(--color-accent)" />
          ))}
          <span style={{ fontSize: 11, color: 'var(--color-text-muted)', marginLeft: 4 }}>(24)</span>
        </div>

        {/* Price */}
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
          <span style={{ fontSize: 17, fontWeight: 600, color: hasDiscount ? 'var(--color-danger)' : 'var(--color-text-primary)' }}>
            R$ {finalPrice.toFixed(2).replace('.', ',')}
          </span>
          {hasDiscount && (
            <span style={{ fontSize: 13, color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>
              R$ {product.price.toFixed(2).replace('.', ',')}
            </span>
          )}
        </div>
      </div>

      <style>{`.card:hover .quick-add{transform:translateY(0)!important}`}</style>
    </Link>
  );
}
