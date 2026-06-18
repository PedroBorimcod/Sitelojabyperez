import React, { useState, useRef, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Pencil, Trash2, Eye, EyeOff, Image, X, Save, Star } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useShop, useToast } from '../../context/AppContext';

const EMPTY = {
  name: '', category: 'Skincare', price: '', discount: 0,
  stock: '', image: '', description: '', tags: '', featured: false, active: true
};

const CATS = ['Skincare', 'Maquiagem', 'Perfumaria', 'Cabelo', 'Corpo', 'Acessórios'];

export default function AdminProdutos() {
  const { products, addProduct, updateProduct, deleteProduct, getPrice } = useShop();
  const toast = useToast();
  const [params] = useSearchParams();
  const [modal, setModal] = useState(null); // null | 'new' | {id}
  const [form, setForm] = useState(EMPTY);
  const [delConfirm, setDelConfirm] = useState(null);
  const [filter, setFilter] = useState('');
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  useEffect(() => { if (params.get('new')) openNew(); }, []);

  const openNew = () => { setForm(EMPTY); setModal('new'); };
  const openEdit = (p) => {
    setForm({ ...p, tags: Array.isArray(p.tags) ? p.tags.join(', ') : p.tags || '' });
    setModal(p.id);
  };

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleImageFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => set('image', ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price || !form.stock) { toast('Preencha todos os campos obrigatórios.', 'error'); return; }
    setSaving(true);
    await new Promise(r => setTimeout(r, 400));

    const data = {
      ...form,
      price: parseFloat(form.price),
      discount: parseFloat(form.discount) || 0,
      stock: parseInt(form.stock),
      tags: form.tags ? form.tags.split(',').map(t => t.trim()).filter(Boolean) : []
    };

    if (modal === 'new') {
      addProduct(data);
      toast('Produto criado com sucesso!', 'success');
    } else {
      updateProduct(modal, data);
      toast('Produto atualizado!', 'success');
    }
    setSaving(false);
    setModal(null);
  };

  const handleDelete = (id) => {
    deleteProduct(id);
    setDelConfirm(null);
    toast('Produto excluído.', 'default');
  };

  const filtered = products.filter(p =>
    !filter || p.name.toLowerCase().includes(filter.toLowerCase()) || p.category.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <AdminLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Produtos</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>{products.length} produtos cadastrados</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}><Plus size={16} /> Novo Produto</button>
      </div>

      {/* Filter */}
      <div style={{ marginBottom: 20 }}>
        <input className="input" value={filter} onChange={e => setFilter(e.target.value)} placeholder="Filtrar por nome ou categoria..." style={{ maxWidth: 360 }} />
      </div>

      {/* Table */}
      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Produto</th>
                <th>Categoria</th>
                <th>Preço</th>
                <th>Desconto</th>
                <th>Estoque</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => {
                const finalPrice = getPrice(p);
                return (
                  <tr key={p.id}>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <div style={{ width: 48, height: 56, borderRadius: 8, overflow: 'hidden', background: '#f5f1eb', flexShrink: 0 }}>
                          <img src={p.image || 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&q=60'} alt={p.name}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                            onError={e => e.currentTarget.src='https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&q=60'} />
                        </div>
                        <div>
                          <p style={{ fontWeight: 500, fontSize: 14, color: 'var(--color-text-primary)' }}>{p.name}</p>
                          {p.featured && <span style={{ fontSize: 10, color: 'var(--color-accent)', fontWeight: 600 }}>★ DESTAQUE</span>}
                        </div>
                      </div>
                    </td>
                    <td>{p.category}</td>
                    <td>
                      <div>
                        <p style={{ fontWeight: 600 }}>R$ {finalPrice.toFixed(2).replace('.',',')}</p>
                        {p.discount > 0 && <p style={{ fontSize: 11, color: 'var(--color-text-muted)', textDecoration: 'line-through' }}>R$ {p.price.toFixed(2).replace('.',',')}</p>}
                      </div>
                    </td>
                    <td>{p.discount > 0 ? <span style={{ color: '#c0392b', fontWeight: 600 }}>{p.discount}%</span> : '—'}</td>
                    <td>
                      <span style={{ fontWeight: 600, color: p.stock === 0 ? 'var(--color-danger)' : p.stock <= 5 ? 'var(--color-warning)' : 'var(--color-success)' }}>
                        {p.stock}
                      </span>
                    </td>
                    <td>
                      <button onClick={() => updateProduct(p.id, { active: !p.active })}
                        style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, border: 'none', cursor: 'pointer', background: p.active ? '#d4f4e3' : '#f4d4d4', color: p.active ? '#27ae60' : '#c0392b' }}>
                        {p.active ? <><Eye size={11} /> Ativo</> : <><EyeOff size={11} /> Inativo</>}
                      </button>
                    </td>
                    <td>
                      <div style={{ display: 'flex', gap: 6 }}>
                        <button className="btn btn-ghost btn-sm btn-icon" onClick={() => openEdit(p)} title="Editar"><Pencil size={14} /></button>
                        <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setDelConfirm(p.id)} title="Excluir" style={{ color: 'var(--color-danger)' }}><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Modal */}
      {modal && (
        <>
          <div className="overlay" onClick={() => setModal(null)} />
          <div className="modal" style={{ width: 'min(680px,95vw)', maxHeight: '92vh' }}>
            <div className="modal-header">
              <h2 className="modal-title">{modal === 'new' ? 'Novo Produto' : 'Editar Produto'}</h2>
              <button className="btn btn-ghost btn-icon" onClick={() => setModal(null)}><X size={18} /></button>
            </div>

            <form onSubmit={handleSave}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                {/* Image */}
                <div style={{ gridColumn: '1/-1' }}>
                  <label className="input-label">Imagem do Produto</label>
                  <div style={{ display: 'flex', gap: 16, alignItems: 'flex-start' }}>
                    <div style={{ width: 100, height: 120, borderRadius: 'var(--radius-md)', overflow: 'hidden', background: '#f5f1eb', border: '1px solid var(--color-border)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {form.image
                        ? <img src={form.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} onError={e => e.currentTarget.src='https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=200&q=60'} />
                        : <Image size={28} color="var(--color-text-muted)" />}
                    </div>
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <button type="button" className="btn btn-outline btn-sm" onClick={() => fileRef.current.click()}>
                        <Image size={14} /> Upload de imagem
                      </button>
                      <input ref={fileRef} type="file" accept="image/*" onChange={handleImageFile} style={{ display: 'none' }} />
                      <input className="input" value={form.image} onChange={e => set('image', e.target.value)} placeholder="Ou cole a URL da imagem" style={{ fontSize: 13 }} />
                      <p style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Formatos: JPG, PNG, WebP. Recomendado: 600x800px</p>
                    </div>
                  </div>
                </div>

                <div className="input-group" style={{ gridColumn: '1/-1' }}>
                  <label className="input-label">Nome do Produto *</label>
                  <input className="input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Ex: Sérum Vitamina C 20%" required />
                </div>

                <div className="input-group">
                  <label className="input-label">Categoria *</label>
                  <select className="input" value={form.category} onChange={e => set('category', e.target.value)}>
                    {CATS.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>

                <div className="input-group">
                  <label className="input-label">Tags (separadas por vírgula)</label>
                  <input className="input" value={form.tags} onChange={e => set('tags', e.target.value)} placeholder="hidratante, vitamina c, anti-aging" />
                </div>

                <div className="input-group">
                  <label className="input-label">Preço (R$) *</label>
                  <input type="number" step="0.01" min="0" className="input" value={form.price} onChange={e => set('price', e.target.value)} placeholder="0,00" required />
                </div>

                <div className="input-group">
                  <label className="input-label">Desconto (%)</label>
                  <input type="number" min="0" max="99" className="input" value={form.discount} onChange={e => set('discount', e.target.value)} placeholder="0" />
                  {form.discount > 0 && form.price > 0 && (
                    <span className="input-error" style={{ color: 'var(--color-success)' }}>
                      Preço com desconto: R$ {(parseFloat(form.price) * (1 - parseFloat(form.discount) / 100)).toFixed(2).replace('.', ',')}
                    </span>
                  )}
                </div>

                <div className="input-group">
                  <label className="input-label">Estoque *</label>
                  <input type="number" min="0" className="input" value={form.stock} onChange={e => set('stock', e.target.value)} placeholder="0" required />
                </div>

                <div className="input-group" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                    <input type="checkbox" checked={form.featured} onChange={e => set('featured', e.target.checked)}
                      style={{ accentColor: 'var(--color-accent)', width: 16, height: 16 }} />
                    <span className="input-label" style={{ margin: 0 }}>⭐ Produto em destaque</span>
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                    <input type="checkbox" checked={form.active} onChange={e => set('active', e.target.checked)}
                      style={{ accentColor: 'var(--color-accent)', width: 16, height: 16 }} />
                    <span className="input-label" style={{ margin: 0 }}>Produto ativo (visível na loja)</span>
                  </label>
                </div>

                <div className="input-group" style={{ gridColumn: '1/-1' }}>
                  <label className="input-label">Descrição</label>
                  <textarea className="input" value={form.description} onChange={e => set('description', e.target.value)}
                    rows={4} placeholder="Descreva o produto, seus benefícios e modo de uso..." />
                </div>
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end', marginTop: 8 }}>
                <button type="button" className="btn btn-ghost" onClick={() => setModal(null)}>Cancelar</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? <span className="spinner" /> : <><Save size={15} /> {modal === 'new' ? 'Criar Produto' : 'Salvar Alterações'}</>}
                </button>
              </div>
            </form>
          </div>
        </>
      )}

      {/* Delete confirm */}
      {delConfirm && (
        <>
          <div className="overlay" onClick={() => setDelConfirm(null)} />
          <div className="modal" style={{ maxWidth: 400 }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Excluir produto?</h3>
            <p style={{ color: 'var(--color-text-secondary)', fontSize: 14, marginBottom: 24 }}>Esta ação não pode ser desfeita. O produto será removido permanentemente.</p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost" onClick={() => setDelConfirm(null)}>Cancelar</button>
              <button className="btn btn-danger" onClick={() => handleDelete(delConfirm)}>Excluir</button>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}
