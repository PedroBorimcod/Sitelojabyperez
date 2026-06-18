import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--color-bg-dark)', color: '#e8e3dc', marginTop: 80 }}>
      <div className="container" style={{ padding: '64px 24px 40px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          <div>
            <div style={{ marginBottom: 20 }}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, fontWeight: 300, letterSpacing: '.15em' }}>LUXE BEAUTY</div>
              <div style={{ fontSize: 10, letterSpacing: '.4em', color: 'var(--color-accent)', marginTop: 2 }}>COSMÉTICOS PREMIUM</div>
            </div>
            <p style={{ fontSize: 14, color: '#9e9890', lineHeight: 1.8, maxWidth: 280 }}>
              Curadoria de cosméticos premium para realçar sua beleza natural com produtos de qualidade excepcional.
            </p>
            <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" style={{ width: 36, height: 36, border: '1px solid rgba(255,255,255,.15)', borderRadius: 'var(--radius-sm)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#9e9890', transition: 'all 200ms' }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--color-accent)'; e.currentTarget.style.color = 'var(--color-accent)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,.15)'; e.currentTarget.style.color = '#9e9890'; }}>
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: '#9e9890', marginBottom: 20 }}>Loja</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Skincare', 'Maquiagem', 'Perfumaria', 'Cabelo', 'Corpo', 'Ofertas'].map(l => (
                <li key={l}><Link to="/loja" style={{ fontSize: 14, color: '#c8c3bc', transition: '150ms' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--color-accent)'}
                  onMouseLeave={e => e.currentTarget.style.color = '#c8c3bc'}>{l}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: '#9e9890', marginBottom: 20 }}>Informações</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {['Sobre nós', 'Política de trocas', 'Frete e entrega', 'Pagamento', 'FAQ'].map(l => (
                <li key={l}><a href="#" style={{ fontSize: 14, color: '#c8c3bc', transition: '150ms' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--color-accent)'}
                  onMouseLeave={e => e.currentTarget.style.color = '#c8c3bc'}>{l}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: 11, fontWeight: 600, letterSpacing: '.1em', textTransform: 'uppercase', color: '#9e9890', marginBottom: 20 }}>Contato</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <li style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Mail size={16} style={{ color: 'var(--color-accent)', marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 14, color: '#c8c3bc' }}>contato@luxebeauty.com</span>
              </li>
              <li style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <Phone size={16} style={{ color: 'var(--color-accent)', marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 14, color: '#c8c3bc' }}>(11) 9 9999-9999</span>
              </li>
            </ul>
            <div style={{ marginTop: 24, padding: '16px', background: 'rgba(255,255,255,.05)', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255,255,255,.08)' }}>
              <p style={{ fontSize: 12, color: '#9e9890', marginBottom: 10 }}>Newsletter</p>
              <div style={{ display: 'flex', gap: 8 }}>
                <input placeholder="seu@email.com" style={{ flex: 1, padding: '8px 12px', background: 'rgba(255,255,255,.08)', border: '1px solid rgba(255,255,255,.1)', borderRadius: 'var(--radius-sm)', color: '#e8e3dc', fontSize: 13, outline: 'none', fontFamily: 'inherit' }} />
                <button className="btn btn-accent btn-sm">OK</button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ borderTop: '1px solid rgba(255,255,255,.08)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <p style={{ fontSize: 12, color: '#6b6560' }}>© 2025 Luxe Beauty. Todos os direitos reservados.</p>
          <p style={{ fontSize: 12, color: '#6b6560' }}>CNPJ: 00.000.000/0001-00 • Política de privacidade</p>
        </div>
      </div>
    </footer>
  );
}
