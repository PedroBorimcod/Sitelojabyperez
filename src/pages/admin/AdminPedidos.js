import React, { useState } from 'react';
import { Eye, X } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useShop } from '../../context/AppContext';

const STATUS_OPTIONS = ['Pendente', 'Processando', 'Enviado', 'Entregue', 'Cancelado'];
const STATUS_COLOR = {
  Pendente: { bg: '#fff3cd', color: '#856404' },
  Processando: { bg: '#cfe2ff', color: '#084298' },
  Enviado: { bg: '#e2d9f3', color: '#432874' },
  Entregue: { bg: '#d1e7dd', color: '#0a3622' },
  Cancelado: { bg: '#f8d7da', color: '#842029' }
};

export default function AdminPedidos() {
  const { orders, updateOrderStatus } = useShop();
  const [detail, setDetail] = useState(null);
  const [filter, setFilter] = useState('Todos');

  const filtered = filter === 'Todos' ? orders : orders.filter(o => o.status === filter);

  return (
    <AdminLayout>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Pedidos</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>{orders.length} pedidos no total</p>
      </div>

      {/* Filter tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
        {['Todos', ...STATUS_OPTIONS].map(s => (
          <button key={s} onClick={() => setFilter(s)}
            className={`btn btn-sm ${filter === s ? 'btn-primary' : 'btn-outline'}`}>
            {s}
            <span style={{ marginLeft: 4, fontSize: 11, opacity: .7 }}>
              ({s === 'Todos' ? orders.length : orders.filter(o => o.status === s).length})
            </span>
          </button>
        ))}
      </div>

      <div className="card" style={{ overflow: 'hidden' }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Pedido</th>
                <th>Cliente</th>
                <th>Data</th>
                <th>Itens</th>
                <th>Total</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={7} style={{ textAlign: 'center', padding: 48, color: 'var(--color-text-muted)' }}>Nenhum pedido encontrado</td></tr>
              ) : filtered.map(o => {
                const sc = STATUS_COLOR[o.status] || STATUS_COLOR.Pendente;
                return (
                  <tr key={o.id}>
                    <td style={{ fontWeight: 600, fontSize: 13 }}>{o.id}</td>
                    <td>
                      <p style={{ fontWeight: 500, fontSize: 13 }}>{o.customer?.nome || 'Cliente'}</p>
                      <p style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{o.customer?.email}</p>
                    </td>
                    <td style={{ fontSize: 13 }}>
                      {new Date(o.createdAt).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' })}
                    </td>
                    <td style={{ fontSize: 13 }}>{o.items?.length || 0} {o.items?.length === 1 ? 'item' : 'itens'}</td>
                    <td style={{ fontWeight: 700 }}>R$ {o.total.toFixed(2).replace('.', ',')}</td>
                    <td>
                      <select
                        value={o.status}
                        onChange={e => updateOrderStatus(o.id, e.target.value)}
                        style={{ padding: '4px 8px', borderRadius: 20, fontSize: 12, fontWeight: 600, border: 'none', cursor: 'pointer', background: sc.bg, color: sc.color, outline: 'none' }}
                      >
                        {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </td>
                    <td>
                      <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setDetail(o)} title="Ver detalhes">
                        <Eye size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order detail modal */}
      {detail && (
        <>
          <div className="overlay" onClick={() => setDetail(null)} />
          <div className="modal" style={{ width: 'min(580px,95vw)' }}>
            <div className="modal-header">
              <div>
                <h2 className="modal-title">{detail.id}</h2>
                <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginTop: 2 }}>
                  {new Date(detail.createdAt).toLocaleString('pt-BR')}
                </p>
              </div>
              <button className="btn btn-ghost btn-icon" onClick={() => setDetail(null)}><X size={18} /></button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20, marginBottom: 24 }}>
              <div style={{ padding: 16, background: 'var(--color-accent-light)', borderRadius: 'var(--radius-md)' }}>
                <p style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--color-accent)', marginBottom: 10 }}>Cliente</p>
                <p style={{ fontSize: 14, fontWeight: 500 }}>{detail.customer?.nome}</p>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{detail.customer?.email}</p>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)' }}>{detail.customer?.telefone}</p>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', marginTop: 6 }}>CPF: {detail.customer?.cpf}</p>
              </div>
              <div style={{ padding: 16, background: '#f8f4ff', borderRadius: 'var(--radius-md)' }}>
                <p style={{ fontSize: 12, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '.06em', color: '#8b5cf6', marginBottom: 10 }}>Entrega</p>
                <p style={{ fontSize: 13, color: 'var(--color-text-secondary)', lineHeight: 1.7 }}>
                  {detail.customer?.endereco}, {detail.customer?.numero}<br />
                  {detail.customer?.bairro} — {detail.customer?.cidade}/{detail.customer?.estado}<br />
                  CEP: {detail.customer?.cep}
                </p>
              </div>
            </div>

            <h3 style={{ fontSize: 14, fontWeight: 600, marginBottom: 14 }}>Itens do pedido</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 20 }}>
              {detail.items?.map(item => (
                <div key={item.productId} style={{ display: 'flex', gap: 12, padding: '10px 0', borderBottom: '1px solid var(--color-border)' }}>
                  <div style={{ width: 44, height: 52, borderRadius: 8, overflow: 'hidden', background: '#f5f1eb', flexShrink: 0 }}>
                    <img src={item.product?.image} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={e => e.currentTarget.src = 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=100&q=60'} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 13, fontWeight: 500 }}>{item.product?.name}</p>
                    <p style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>R$ {item.unitPrice?.toFixed(2).replace('.', ',')} × {item.qty}</p>
                  </div>
                  <p style={{ fontSize: 14, fontWeight: 600 }}>R$ {item.total?.toFixed(2).replace('.', ',')}</p>
                </div>
              ))}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', background: 'var(--color-accent-light)', borderRadius: 'var(--radius-md)' }}>
              <div>
                <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>Pagamento: {detail.customer?.pagamento === 'cartao' ? 'Cartão' : detail.customer?.pagamento === 'pix' ? 'PIX' : 'Boleto'}</p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: 12, color: 'var(--color-text-secondary)' }}>Total do pedido</p>
                <p style={{ fontSize: 22, fontWeight: 700, color: 'var(--color-accent)' }}>R$ {detail.total?.toFixed(2).replace('.', ',')}</p>
              </div>
            </div>

            <div style={{ marginTop: 20, display: 'flex', alignItems: 'center', gap: 12 }}>
              <label style={{ fontSize: 14, fontWeight: 500 }}>Status:</label>
              <select
                value={detail.status}
                onChange={e => { updateOrderStatus(detail.id, e.target.value); setDetail(p => ({ ...p, status: e.target.value })); }}
                className="input" style={{ maxWidth: 200 }}
              >
                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}
