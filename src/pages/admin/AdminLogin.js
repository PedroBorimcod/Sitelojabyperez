import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Lock } from 'lucide-react';
import { useAuth, useToast } from '../../context/AppContext';
import logo from '../../imgs/logobyperez.png';

export default function AdminLogin() {
  const { login } = useAuth();
  const toast = useToast();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    await new Promise(r => setTimeout(r, 600));
    const result = login(form.email, form.password);
    setLoading(false);
    if (result.ok) { toast('Bem-vindo ao painel!', 'success'); navigate('/admin'); }
    else setError(result.error);
  };

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 24 }}>
      <div style={{ width: '100%', maxWidth: 400 }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 5 }}>
              <img src={logo} alt="Logo" style={{ width: 100, height: 'auto', marginBottom: 50, marginLeft: 150}} />
              <p style={{ fontSize: 13, color: '#6b6560', marginTop: 16 }}>Painel Administrativo</p>
        </div>

        <div style={{ background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 'var(--radius-xl)', padding: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 28 }}>
            <div style={{ width: 48, height: 48, borderRadius: '50%', background: 'rgba(184,146,106,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Lock size={20} color="var(--color-accent)" />
            </div>
          </div>

          <h2 style={{ textAlign: 'center', fontSize: 20, fontWeight: 600, color: '#000000', marginBottom: 28 }}>Entrar</h2>

          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label" style={{ color: '#000000' }}>E-mail</label>
              <input
                type="email" className="input"
                value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))}
                placeholder="E-mail"
                required autoFocus
                style={{ background: 'rgba(0, 0, 0, 0.12)', border: '1px solid rgba(255,255,255,.1)', color: '#e8e3dc',}}
              />
            </div>

            <div className="input-group" style={{ position: 'relative' }}>
              <label className="input-label" style={{ color: '#000000' }}>Senha</label>
              <input
                type={showPw ? 'text' : 'password'} className="input"
                value={form.password} onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                placeholder="••••••••"
                required
                style={{ background: 'rgba(0, 0, 0, 0.12)', border: '1px solid rgba(255,255,255,.1)', color: '#e8e3dc', paddingRight: 44 }}
              />
              <button type="button" onClick={() => setShowPw(p => !p)}
                style={{ position: 'absolute', right: 12, top: 33, background: 'none', border: 'none', cursor: 'pointer', color: '#6b6560' }}>
                {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>

            {error && <p style={{ fontSize: 13, color: '#e74c3c', marginBottom: 16, textAlign: 'center' }}>{error}</p>}

            <button type="submit" className="btn btn-accent" style={{ width: '100%', justifyContent: 'center', height: 48 }} disabled={loading}>
              {loading ? <span className="spinner" /> : 'Entrar no painel'}
            </button>
          </form>

        </div>
      </div>
    </div>
  );
}
