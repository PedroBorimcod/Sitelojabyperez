import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Star, ArrowLeft, Plus, Minus, Truck, Shield, RefreshCw } from 'lucide-react';
import { useShop, useToast } from '../context/AppContext';
import ProductCard from '../components/shop/ProductCard';

export default function Produto() {
  const { id } = useParams();
  const { getProduct, addToCart, getPrice, products } = useShop();
  const toast = useToast();
  const navigate = useNavigate();
  const [qty, setQty] = useState(1);
  const [wished, setWished] = useState(false);
  const [activeTab, setActiveTab] = useState('desc');

  const product = getProduct(id);
  if (!product) return (
    <div style={{ textAlign: 'center', padding: '120px 24px' }}>
      <h2 style={{ marginBottom: 16 }}>Produto não encontrado</h2>
      <Link to="/loja" className="btn btn-primary">Voltar à loja</Link>
    </div>
  );

  const finalPrice = getPrice(product);
  const hasDiscount = product.discount > 0;
  const outOfStock = product.stock === 0;

  const related = products.filter(p => p.id !== id && p.category === product.category && p.active).slice(0, 4);

  const handleAddToCart = () => {
    if (outOfStock) return;
    for (let i = 0; i < qty; i++) addToCart(product.id);
    toast(`${qty}x ${product.name} adicionado ao carrinho!`, 'success');
  };

  return (
    <div>
      <div className="container" style={{ paddingTop: 40, paddingBottom: 80 }}>
        {/* Breadcrumb */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 32, fontSize: 13, color: 'var(--color-text-muted)' }}>
          <button onClick={() => navigate(-1)} className="btn btn-ghost btn-sm" style={{ gap: 4 }}>
            <ArrowLeft size={13} /> Voltar
          </button>
          <span>/</span>
          <Link to="/loja" style={{ color: 'var(--color-text-muted)' }}>Loja</Link>
          <span>/</span>
          <span style={{ color: 'var(--color-text-secondary)' }}>{product.category}</span>
          <span>/</span>
          <span style={{ color: 'var(--color-text-primary)' }}>{product.name}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
          {/* Image */}
          <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', background: '#f5f1eb', aspectRatio: '3/4', position: 'sticky', top: 120 }}>
            <img
              src={product.image || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80'}
              alt={product.name}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              onError={e => { e.currentTarget.src = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&q=80'; }}
            />
          </div>

          {/* Info */}
          <div>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.12em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 12 }}>
              {product.category}
            </p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(24px,3vw,40px)', fontWeight: 300, lineHeight: 1.15, marginBottom: 16 }}>
              {product.name}
            </h1>

            {/* Stars */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
              <div style={{ display: 'flex', gap: 3 }}>
                {[1,2,3,4,5].map(s => <Star key={s} size={14} fill={s<=4?'var(--color-accent)':'none'} color="var(--color-accent)" />)}
              </div>
              <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>4.8 (24 avaliações)</span>
            </div>

            {/* Price */}
            <div style={{ marginBottom: 28, padding: '20px', background: 'var(--color-accent-light)', borderRadius: 'var(--radius-md)' }}>
              {hasDiscount && (
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                  <span style={{ background: 'var(--color-danger)', color: '#fff', padding: '2px 8px', borderRadius: 4, fontSize: 12, fontWeight: 700 }}>
                    -{product.discount}% OFF
                  </span>
                  <span style={{ fontSize: 14, color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>
                    R$ {product.price.toFixed(2).replace('.', ',')}
                  </span>
                </div>
              )}
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                <span style={{ fontSize: 36, fontWeight: 700, color: 'var(--color-text-primary)' }}>
                  R$ {finalPrice.toFixed(2).replace('.', ',')}
                </span>
              </div>
              <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 4 }}>
                ou 6x de R$ {(finalPrice / 6).toFixed(2).replace('.', ',')} sem juros
              </p>
            </div>

            {/* Stock */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 24 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: outOfStock ? 'var(--color-danger)' : product.stock <= 5 ? 'var(--color-warning)' : 'var(--color-success)' }} />
              <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>
                {outOfStock ? 'Produto esgotado' : product.stock <= 5 ? `Apenas ${product.stock} unidades!` : 'Em estoque'}
              </span>
            </div>

            {/* Qty + Add to cart */}
            {!outOfStock && (
              <div style={{ display: 'flex', gap: 12, marginBottom: 16, alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid var(--color-border-dark)', borderRadius: 'var(--radius-sm)', overflow: 'hidden' }}>
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', background: 'none', cursor: 'pointer' }}><Minus size={14} /></button>
                  <span style={{ width: 44, textAlign: 'center', fontWeight: 600, fontSize: 15 }}>{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} style={{ width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', background: 'none', cursor: 'pointer' }}><Plus size={14} /></button>
                </div>
                <button onClick={handleAddToCart} className="btn btn-primary btn-lg" style={{ flex: 1 }}>
                  <ShoppingBag size={16} /> Adicionar ao Carrinho
                </button>
                <button onClick={() => setWished(p => !p)} className="btn btn-outline" style={{ width: 52, height: 52, padding: 0 }} aria-label="Favoritar">
                  <Heart size={18} fill={wished ? '#c0392b' : 'none'} color={wished ? '#c0392b' : 'var(--color-text-primary)'} />
                </button>
              </div>
            )}

            {/* Benefits mini */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginTop: 24, paddingTop: 24, borderTop: '1px solid var(--color-border)' }}>
              {[{ icon: Truck, label: 'Frete grátis acima de R$299' }, { icon: Shield, label: 'Produto 100% original' }, { icon: RefreshCw, label: '30 dias para trocar' }].map(({ icon: Icon, label }) => (
                <div key={label} style={{ textAlign: 'center', padding: 12 }}>
                  <Icon size={18} color="var(--color-accent)" style={{ margin: '0 auto 6px' }} />
                  <p style={{ fontSize: 11, color: 'var(--color-text-muted)', lineHeight: 1.5 }}>{label}</p>
                </div>
              ))}
            </div>

            {/* Tabs */}
            <div style={{ marginTop: 32 }}>
              <div style={{ display: 'flex', borderBottom: '1px solid var(--color-border)', marginBottom: 20 }}>
                {[['desc','Descrição'],['ingredients','Modo de uso'],['reviews','Avaliações']].map(([key, label]) => (
                  <button key={key} onClick={() => setActiveTab(key)}
                    style={{ padding: '10px 20px', border: 'none', background: 'none', cursor: 'pointer', fontSize: 14, fontWeight: activeTab===key ? 600 : 400,
                      color: activeTab===key ? 'var(--color-text-primary)' : 'var(--color-text-muted)',
                      borderBottom: `2px solid ${activeTab===key ? 'var(--color-accent)' : 'transparent'}`, transition: '150ms', marginBottom: -1 }}>
                    {label}
                  </button>
                ))}
              </div>
              {activeTab === 'desc' && <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>{product.description}</p>}
              {activeTab === 'ingredients' && <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>Aplique a quantidade necessária sobre a pele limpa e seca. Massageie delicadamente até completa absorção. Para melhores resultados, use diariamente pela manhã e à noite.</p>}
              {activeTab === 'reviews' && <p style={{ fontSize: 15, color: 'var(--color-text-secondary)', lineHeight: 1.8 }}>★★★★★ "Produto incrível! Resultados visíveis em menos de 2 semanas." — Maria S.<br /><br />★★★★★ "Textura maravilhosa, não fica oleoso. Recomendo muito!" — Ana P.</p>}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div style={{ marginTop: 80 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 300, marginBottom: 32, textAlign: 'center' }}>
              Você também pode gostar
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20 }}>
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media(max-width:768px){
          div[style*="grid-template-columns: 1fr 1fr"]{grid-template-columns:1fr!important;gap:32px!important}
          div[style*="position: sticky"]{position:relative!important;top:0!important}
          div[style*="repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important}
        }
      `}</style>
    </div>
  );
}
