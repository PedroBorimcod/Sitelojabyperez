import React from 'react';
import { Link } from 'react-router-dom';
import { Package, ShoppingCart, TrendingUp, DollarSign, Users, ArrowRight, AlertCircle } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useShop } from '../../context/AppContext';

function StatCard({ icon: Icon, label, value, sub, color = 'var(--color-accent)' }) {
  return (
    <div className="card" style={{ padding: 24 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <p style={{ fontSize: 13, color: 'var(--color-text-muted)', marginBottom: 8, fontWeight: 500 }}>{label}</p>
          <p style={{ fontSize: 28, fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: 1 }}>{value}</p>
          {sub && <p style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 6 }}>{sub}</p>}
        </div>
        <div style={{ width: 44, height: 44, borderRadius: 'var(--radius-md)', background: `${color}18`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <Icon size={20} color={color} />
        </div>
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { products, orders, getPrice } = useShop();

  const revenue = orders.reduce((s, o) => s + o.total, 0);
  const lowStock = products.filter(p => p.stock > 0 && p.stock <= 5);
  const outOfStock = products.filter(p => p.stock === 0);
  const recentOrders = orders.slice(0, 5);

  const STATUS_COLOR = { Pendente: '#f39c12', Processando: '#3498db', Enviado: '#9b59b6', Entregue: '#27ae60', Cancelado: '#e74c3c' };

  return (
    <AdminLayout>
      <div style={{ marginBottom: 32 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Dashboard</h1>
        <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>Visão geral da sua loja</p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 20, marginBottom: 32 }}>
        <StatCard icon={DollarSign} label="Receita Total" value={`R$ ${revenue.toFixed(2).replace('.',',')}`} sub={`${orders.length} pedidos`} />
        <StatCard icon={Package} label="Produtos Ativos" value={products.filter(p=>p.active).length} sub={`${outOfStock.length} esgotados`} color="#8b5cf6" />
        <StatCard icon={ShoppingCart} label="Pedidos" value={orders.length} sub={`${orders.filter(o=>o.status==='Pendente').length} pendentes`} color="#3b82f6" />
        <StatCard icon={TrendingUp} label="Produtos em Destaque" value={products.filter(p=>p.featured&&p.active).length} sub="na vitrine" color="#10b981" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }}>
        {/* Recent Orders */}
        <div className="card" style={{ padding: 24 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <h2 style={{ fontSize: 16, fontWeight: 600 }}>Pedidos Recentes</h2>
            <Link to="/admin/pedidos" style={{ fontSize: 13, color: 'var(--color-accent)', display: 'flex', alignItems: 'center', gap: 4 }}>Ver todos <ArrowRight size={13} /></Link>
          </div>
          {recentOrders.length === 0 ? (
            <p style={{ fontSize: 14, color: 'var(--color-text-muted)', textAlign: 'center', padding: '24px 0' }}>Nenhum pedido ainda</p>
          ) : (
            <table className="table">
              <thead><tr><th>Pedido</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                {recentOrders.map(o => (
                  <tr key={o.id}>
                    <td>
                      <p style={{ fontWeight: 500, fontSize: 13 }}>{o.id}</p>
                      <p style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{o.customer?.nome || 'Cliente'}</p>
                    </td>
                    <td style={{ fontWeight: 600 }}>R$ {o.total.toFixed(2).replace('.',',')}</td>
                    <td>
                      <span style={{ padding: '3px 10px', borderRadius: 20, fontSize: 11, fontWeight: 600, background: `${STATUS_COLOR[o.status]}22`, color: STATUS_COLOR[o.status] }}>{o.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Alerts */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* Low stock */}
          <div className="card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
              <h2 style={{ fontSize: 16, fontWeight: 600 }}>Estoque Baixo</h2>
              <Link to="/admin/produtos" style={{ fontSize: 13, color: 'var(--color-accent)', display: 'flex', alignItems: 'center', gap: 4 }}>Gerenciar <ArrowRight size={13} /></Link>
            </div>
            {[...lowStock, ...outOfStock].slice(0, 5).length === 0 ? (
              <p style={{ fontSize: 14, color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: 8 }}>✓ Estoque normalizado</p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {[...outOfStock, ...lowStock].slice(0, 5).map(p => (
                  <div key={p.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', borderRadius: 'var(--radius-sm)', background: p.stock === 0 ? '#fef2f2' : '#fffbeb' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <AlertCircle size={14} color={p.stock === 0 ? 'var(--color-danger)' : 'var(--color-warning)'} />
                      <span style={{ fontSize: 13, fontWeight: 500 }}>{p.name}</span>
                    </div>
                    <span style={{ fontSize: 12, fontWeight: 700, color: p.stock === 0 ? 'var(--color-danger)' : 'var(--color-warning)' }}>
                      {p.stock === 0 ? 'Esgotado' : `${p.stock} restantes`}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick actions */}
          <div className="card" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>Ações Rápidas</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <Link to="/admin/produtos?new=1" className="btn btn-primary btn-sm" style={{ justifyContent: 'center' }}>+ Novo Produto</Link>
              <Link to="/admin/usuarios?new=1" className="btn btn-outline btn-sm" style={{ justifyContent: 'center' }}>+ Novo Admin</Link>
              <Link to="/" target="_blank" className="btn btn-ghost btn-sm" style={{ justifyContent: 'center' }}>Ver loja ↗</Link>
            </div>
          </div>
        </div>
      </div>

      <style>{`@media(max-width:1024px){div[style*="repeat(4,1fr)"]{grid-template-columns:repeat(2,1fr)!important}div[style*="1fr 1fr"]{grid-template-columns:1fr!important}}`}</style>
    </AdminLayout>
  );
}
