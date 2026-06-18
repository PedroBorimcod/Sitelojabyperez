import React, { useState } from 'react';
import { SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { useShop } from '../context/AppContext';
import ProductCard from '../components/shop/ProductCard';

const SORT_OPTIONS = [
  { value: 'default', label: 'Relevância' },
  { value: 'price-asc', label: 'Menor preço' },
  { value: 'price-desc', label: 'Maior preço' },
  { value: 'discount', label: 'Maiores descontos' },
  { value: 'name', label: 'Nome A-Z' },
];

export default function Loja() {
  const { filteredProducts, categories, activeCategory, setActiveCategory, search, setSearch, getPrice } = useShop();
  const [sort, setSort] = useState('default');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [onlyInStock, setOnlyInStock] = useState(false);

  const sorted = [...filteredProducts]
    .filter(p => {
      const price = getPrice(p);
      const inRange = price >= priceRange[0] && price <= priceRange[1];
      const disc = !onlyDiscount || p.discount > 0;
      const stock = !onlyInStock || p.stock > 0;
      return inRange && disc && stock;
    })
    .sort((a, b) => {
      if (sort === 'price-asc') return getPrice(a) - getPrice(b);
      if (sort === 'price-desc') return getPrice(b) - getPrice(a);
      if (sort === 'discount') return b.discount - a.discount;
      if (sort === 'name') return a.name.localeCompare(b.name);
      return 0;
    });

  return (
    <div>
      {/* Page header */}
      <div style={{ background: 'var(--color-accent-light)', padding: '40px 0 32px', marginBottom: 40 }}>
        <div className="container">
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(32px,5vw,52px)', fontWeight: 300, marginBottom: 8 }}>
            {activeCategory === 'Todos' ? 'Todos os Produtos' : activeCategory}
          </h1>
          <p style={{ color: 'var(--color-text-secondary)', fontSize: 15 }}>
            {sorted.length} produto{sorted.length !== 1 ? 's' : ''} encontrado{sorted.length !== 1 ? 's' : ''}
            {search ? ` para "${search}"` : ''}
          </p>
        </div>
      </div>

      <div className="container" style={{ paddingBottom: 80 }}>
        <div style={{ display: 'flex', gap: 32 }}>
          {/* Sidebar filters */}
          <aside style={{ width: 220, flexShrink: 0 }} className="filter-sidebar">
            <div style={{ position: 'sticky', top: 120 }}>
              <FilterSection title="Categorias">
                {categories.map(c => (
                  <button
                    key={c}
                    onClick={() => setActiveCategory(c)}
                    style={{
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      width: '100%', textAlign: 'left', padding: '8px 0', border: 'none',
                      background: 'none', cursor: 'pointer', fontSize: 14,
                      color: activeCategory === c ? 'var(--color-accent)' : 'var(--color-text-secondary)',
                      fontWeight: activeCategory === c ? 600 : 400, transition: '150ms'
                    }}
                  >
                    {c}
                    {activeCategory === c && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-accent)' }} />}
                  </button>
                ))}
              </FilterSection>

              <FilterSection title="Filtros">
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer', marginBottom: 10 }}>
                  <input type="checkbox" checked={onlyDiscount} onChange={e => setOnlyDiscount(e.target.checked)}
                    style={{ accentColor: 'var(--color-accent)', width: 15, height: 15 }} />
                  <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Apenas promoções</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                  <input type="checkbox" checked={onlyInStock} onChange={e => setOnlyInStock(e.target.checked)}
                    style={{ accentColor: 'var(--color-accent)', width: 15, height: 15 }} />
                  <span style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Em estoque</span>
                </label>
              </FilterSection>

              <FilterSection title="Faixa de Preço">
                <div style={{ marginBottom: 8 }}>
                  <input type="range" min={0} max={500} step={10} value={priceRange[1]}
                    onChange={e => setPriceRange([priceRange[0], +e.target.value])}
                    style={{ width: '100%', accentColor: 'var(--color-accent)' }} />
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>R$ {priceRange[0]}</span>
                  <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>R$ {priceRange[1]}</span>
                </div>
              </FilterSection>

              {(search || activeCategory !== 'Todos' || onlyDiscount || onlyInStock) && (
                <button className="btn btn-ghost btn-sm" style={{ marginTop: 8, width: '100%' }}
                  onClick={() => { setSearch(''); setActiveCategory('Todos'); setOnlyDiscount(false); setOnlyInStock(false); }}>
                  <X size={13} /> Limpar filtros
                </button>
              )}
            </div>
          </aside>

          {/* Main grid */}
          <div style={{ flex: 1 }}>
            {/* Sort bar */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', marginBottom: 24, gap: 12 }}>
              <button className="btn btn-ghost btn-sm" onClick={() => setFiltersOpen(true)} style={{ display: 'none' }} id="filter-btn">
                <SlidersHorizontal size={14} /> Filtros
              </button>
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="input"
                style={{ width: 'auto', padding: '8px 12px', fontSize: 13 }}
              >
                {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>

            {sorted.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--color-text-muted)' }}>
                <p style={{ fontSize: 18, marginBottom: 8 }}>Nenhum produto encontrado</p>
                <p style={{ fontSize: 14 }}>Tente ajustar os filtros ou a busca</p>
              </div>
            ) : (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 20 }}>
                {sorted.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media(max-width:768px){
          .filter-sidebar{display:none}
          #filter-btn{display:flex!important}
          div[style*="repeat(3,1fr)"]{grid-template-columns:repeat(2,1fr)!important}
        }
        @media(max-width:480px){
          div[style*="repeat(3,1fr)"]{grid-template-columns:1fr 1fr!important}
        }
      `}</style>
    </div>
  );
}

function FilterSection({ title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ marginBottom: 28 }}>
      <button
        onClick={() => setOpen(p => !p)}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', border: 'none', background: 'none', cursor: 'pointer', marginBottom: open ? 16 : 0, paddingBottom: 8, borderBottom: '1px solid var(--color-border)' }}
      >
        <span style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--color-text-secondary)' }}>{title}</span>
        <ChevronDown size={14} color="var(--color-text-muted)" style={{ transform: open ? 'rotate(180deg)' : 'none', transition: '200ms' }} />
      </button>
      {open && children}
    </div>
  );
}
