import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, Shield, Truck, RefreshCw } from 'lucide-react';
import { useShop } from '../context/AppContext';
import ProductCard from '../components/shop/ProductCard';

const BENEFITS = [
  { icon: Sparkles, title: 'Qualidade Premium', desc: 'Produtos selecionados com os melhores ingredientes' },
  { icon: Shield, title: '100% Originais', desc: 'Garantia de autenticidade em todos os produtos' },
  { icon: Truck, title: 'Entrega Rápida', desc: 'Frete grátis acima de R$299 para todo o Brasil' },
  { icon: RefreshCw, title: 'Trocas Fáceis', desc: '30 dias para trocar ou devolver' },
];

const HERO_CATS = [
  { name: 'Skincare', emoji: '✨', color: '#f0e6d8', img: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=400&q=80' },
  { name: 'Maquiagem', emoji: '💄', color: '#f5dde8', img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=400&q=80' },
  { name: 'Perfumaria', emoji: '🌸', color: '#e8e0f5', img: 'https://images.unsplash.com/photo-1541643600914-78b084683702?w=400&q=80' },
  { name: 'Cabelo', emoji: '💆', color: '#dff0e8', img: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80' },
];

export default function Home() {
  const { featuredProducts, setActiveCategory } = useShop();

  return (
    <div>
      {/* Hero */}
      <section style={{ position: 'relative', overflow: 'hidden', background: 'var(--color-bg-dark)', minHeight: 600, display: 'flex', alignItems: 'center' }}>
        <div style={{ position: 'absolute', inset: 0 }}>
          <img
            src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=1600&q=80"
            alt="Hero"
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: .35 }}
          />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1, padding: '100px 24px' }}>
          <div style={{ maxWidth: 580 }}>
            <p style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 20 }}>
              Nova Coleção 2025
            </p>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(44px,7vw,80px)', fontWeight: 300, color: '#fff', lineHeight: 1.05, marginBottom: 24 }}>
              Beleza que<br /><em>transforma</em>
            </h1>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,.7)', lineHeight: 1.7, marginBottom: 36, maxWidth: 420 }}>
              Descubra cosméticos premium selecionados para realçar sua beleza única. Qualidade excepcional em cada detalhe.
            </p>
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/loja" className="btn btn-accent btn-lg">
                Explorar coleção <ArrowRight size={16} />
              </Link>
              <Link to="/loja" className="btn btn-lg" style={{ background: 'rgba(255,255,255,.1)', color: '#fff', border: '1px solid rgba(255,255,255,.2)' }}>
                Ver ofertas
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Category cards */}
      <section className="section" style={{ paddingBottom: 40 }}>
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 16 }}>
            {HERO_CATS.map(cat => (
              <Link
                key={cat.name}
                to="/loja"
                onClick={() => setActiveCategory(cat.name)}
                style={{ position: 'relative', borderRadius: 'var(--radius-lg)', overflow: 'hidden', aspectRatio: '1/1.2', display: 'block' }}
                className="card-hover"
              >
                <img src={cat.img} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 500ms' }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.08)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(0,0,0,.7) 0%, transparent 60%)' }} />
                <div style={{ position: 'absolute', bottom: 20, left: 20 }}>
                  <p style={{ color: '#fff', fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 300 }}>{cat.name}</p>
                  <p style={{ color: 'rgba(255,255,255,.7)', fontSize: 12, marginTop: 2 }}>Ver coleção →</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured products */}
      <section className="section">
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: 48 }}>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 12 }}>
              Selecionados para você
            </p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,5vw,52px)', fontWeight: 300, lineHeight: 1.1 }}>
              Produtos em Destaque
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 24 }}>
            {featuredProducts.slice(0, 4).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to="/loja" className="btn btn-outline btn-lg">
              Ver todos os produtos <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Banner */}
      <section style={{ background: 'var(--color-accent-light)', padding: '80px 0' }}>
        <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'center' }}>
          <div>
            <p style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.2em', textTransform: 'uppercase', color: 'var(--color-accent)', marginBottom: 16 }}>Exclusividade</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,4vw,52px)', fontWeight: 300, lineHeight: 1.1, marginBottom: 20 }}>
              Skincare de luxo para sua rotina
            </h2>
            <p style={{ fontSize: 16, color: 'var(--color-text-secondary)', lineHeight: 1.8, marginBottom: 32 }}>
              Nossa curadoria de produtos skincare reúne as melhores marcas nacionais e internacionais. Ingredientes ativos de alta concentração para resultados visíveis.
            </p>
            <Link to="/loja" onClick={() => setActiveCategory('Skincare')} className="btn btn-primary">
              Explorar Skincare <ArrowRight size={15} />
            </Link>
          </div>
          <div style={{ borderRadius: 'var(--radius-xl)', overflow: 'hidden', aspectRatio: '4/3' }}>
            <img src="https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80" alt="Skincare" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 32 }}>
            {BENEFITS.map(({ icon: Icon, title, desc }) => (
              <div key={title} style={{ textAlign: 'center', padding: '32px 20px' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--color-accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <Icon size={24} color="var(--color-accent)" />
                </div>
                <h3 style={{ fontSize: 15, fontWeight: 600, marginBottom: 8 }}>{title}</h3>
                <p style={{ fontSize: 13, color: 'var(--color-text-muted)', lineHeight: 1.7 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <style>{`
        @media(max-width:768px){
          section > .container > div[style*="grid-template-columns: repeat(4"]{grid-template-columns:repeat(2,1fr)!important}
          section > .container > div[style*="1fr 1fr"]{grid-template-columns:1fr!important}
        }
        @media(max-width:480px){
          section > .container > div[style*="grid-template-columns: repeat(4"]{grid-template-columns:1fr 1fr!important}
        }
      `}</style>
    </div>
  );
}
