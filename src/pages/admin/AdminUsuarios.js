import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Plus, Pencil, Trash2, X, Save, Eye, EyeOff, ShieldCheck } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { useAuth, useToast } from '../../context/AppContext';

const EMPTY = { name: '', email: '', password: '', confirmPassword: '' };

export default function AdminUsuarios() {
  const { admins, user, createAdmin, updateAdmin, deleteAdmin } = useAuth();
  const toast = useToast();
  const [params] = useSearchParams();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [showPw, setShowPw] = useState(false);
  const [saving, setSaving] = useState(false);
  const [delConfirm, setDelConfirm] = useState(null);
  const [errors, setErrors] = useState({});

  useEffect(() => { if (params.get('new')) openNew(); }, []);

  const openNew = () => { setForm(EMPTY); setErrors({}); setModal('new'); };
  const openEdit = (a) => { setForm({ name: a.name, email: a.email, password: '', confirmPassword: '' }); setErrors({}); setModal(a.id); };

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Nome obrigatório';
    if (!form.email.trim()) e.email = 'E-mail obrigatório';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'E-mail inválido';
    if (modal === 'new') {
      if (!form.password) e.password = 'Senha obrigatória';
      else if (form.password.length < 6) e.password = 'Mínimo 6 caracteres';
      if (form.password !== form.confirmPassword) e.confirmPassword = 'Senhas não coincidem';
    } else if (form.password) {
      if (form.password.length < 6) e.password = 'Mínimo 6 caracteres';
      if (form.password !== form.confirmPassword) e.confirmPassword = 'Senhas não coincidem';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    await new Promise(r => setTimeout(r, 400));

    const data = { name: form.name, email: form.email };
    if (form.password) data.password = form.password;

    let result;
    if (modal === 'new') result = createAdmin(data);
    else { updateAdmin(modal, data); result = { ok: true }; }

    setSaving(false);
    if (result.ok) { toast(modal === 'new' ? 'Administrador criado!' : 'Dados atualizados!', 'success'); setModal(null); }
    else setErrors({ email: result.error });
  };

  const handleDelete = (id) => {
    const result = deleteAdmin(id);
    if (result.ok) { toast('Administrador removido.', 'default'); setDelConfirm(null); }
    else toast(result.error, 'error');
  };

  return (
    <AdminLayout>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 32 }}>
        <div>
          <h1 style={{ fontSize: 26, fontWeight: 700, marginBottom: 4 }}>Administradores</h1>
          <p style={{ color: 'var(--color-text-muted)', fontSize: 14 }}>{admins.length} usuário(s) com acesso ao painel</p>
        </div>
        <button className="btn btn-primary" onClick={openNew}><Plus size={16} /> Novo Admin</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 20 }}>
        {admins.map(a => (
          <div key={a.id} className="card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
              <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
                <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'var(--color-accent-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 600, color: 'var(--color-accent)' }}>
                  {a.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: 15 }}>{a.name}</p>
                  <p style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>{a.email}</p>
                </div>
              </div>
              {user?.id === a.id && (
                <span style={{ fontSize: 11, fontWeight: 600, padding: '3px 8px', borderRadius: 20, background: '#d4f4e3', color: '#0a3622' }}>Você</span>
              )}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', background: 'var(--color-accent-light)', borderRadius: 'var(--radius-sm)', marginBottom: 16 }}>
              <ShieldCheck size={15} color="var(--color-accent)" />
              <span style={{ fontSize: 13, color: 'var(--color-accent)', fontWeight: 500 }}>Administrador</span>
            </div>

            <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 16 }}>
              Criado em {new Date(a.createdAt).toLocaleDateString('pt-BR')}
            </div>

            <div style={{ display: 'flex', gap: 8 }}>
              <button className="btn btn-outline btn-sm" style={{ flex: 1 }} onClick={() => openEdit(a)}>
                <Pencil size={13} /> Editar
              </button>
              {a.id !== 'admin-1' && (
                <button className="btn btn-ghost btn-sm btn-icon" onClick={() => setDelConfirm(a.id)} style={{ color: 'var(--color-danger)' }}>
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {modal && (
        <>
          <div className="overlay" onClick={() => setModal(null)} />
          <div className="modal" style={{ maxWidth: 460 }}>
            <div className="modal-header">
              <h2 className="modal-title">{modal === 'new' ? 'Novo Administrador' : 'Editar Administrador'}</h2>
              <button className="btn btn-ghost btn-icon" onClick={() => setModal(null)}><X size={18} /></button>
            </div>

            <form onSubmit={handleSave}>
              <div className="input-group">
                <label className="input-label">Nome completo *</label>
                <input className="input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Ex: Maria Silva" />
                {errors.name && <p className="input-error">{errors.name}</p>}
              </div>

              <div className="input-group">
                <label className="input-label">E-mail *</label>
                <input type="email" className="input" value={form.email} onChange={e => set('email', e.target.value)} placeholder="admin@exemplo.com" />
                {errors.email && <p className="input-error">{errors.email}</p>}
              </div>

              <div className="input-group" style={{ position: 'relative' }}>
                <label className="input-label">{modal === 'new' ? 'Senha *' : 'Nova senha (deixe em branco para manter)'}</label>
                <input type={showPw ? 'text' : 'password'} className="input" value={form.password}
                  onChange={e => set('password', e.target.value)} placeholder="Mínimo 6 caracteres"
                  style={{ paddingRight: 44 }} />
                <button type="button" onClick={() => setShowPw(p => !p)}
                  style={{ position: 'absolute', right: 12, top: 33, background: 'none', border: 'none', cursor: 'pointer', color: 'var(--color-text-muted)' }}>
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
                {errors.password && <p className="input-error">{errors.password}</p>}
              </div>

              {(modal === 'new' || form.password) && (
                <div className="input-group">
                  <label className="input-label">Confirmar senha *</label>
                  <input type={showPw ? 'text' : 'password'} className="input" value={form.confirmPassword}
                    onChange={e => set('confirmPassword', e.target.value)} placeholder="Repita a senha" />
                  {errors.confirmPassword && <p className="input-error">{errors.confirmPassword}</p>}
                </div>
              )}

              <div style={{ padding: '14px', background: '#fffbeb', borderRadius: 'var(--radius-md)', border: '1px solid #fde68a', marginBottom: 20 }}>
                <p style={{ fontSize: 13, color: '#92400e' }}>⚠️ Administradores têm acesso completo ao painel, incluindo produtos, pedidos e outros usuários.</p>
              </div>

              <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
                <button type="button" className="btn btn-ghost" onClick={() => setModal(null)}>Cancelar</button>
                <button type="submit" className="btn btn-primary" disabled={saving}>
                  {saving ? <span className="spinner" /> : <><Save size={15} /> {modal === 'new' ? 'Criar Admin' : 'Salvar'}</>}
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
          <div className="modal" style={{ maxWidth: 380 }}>
            <h3 style={{ fontSize: 18, fontWeight: 600, marginBottom: 12 }}>Remover administrador?</h3>
            <p style={{ fontSize: 14, color: 'var(--color-text-secondary)', marginBottom: 24 }}>
              Este usuário perderá o acesso ao painel administrativo.
            </p>
            <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
              <button className="btn btn-ghost" onClick={() => setDelConfirm(null)}>Cancelar</button>
              <button className="btn btn-danger" onClick={() => handleDelete(delConfirm)}>Remover</button>
            </div>
          </div>
        </>
      )}
    </AdminLayout>
  );
}
