import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { CheckCircle, ArrowLeft } from 'lucide-react';
import { useShop, useToast } from '../context/AppContext';

export default function Checkout() {
  const { cartItems, cartTotal, placeOrder } = useShop();
  const toast = useToast();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [orderDone, setOrderDone] = useState(null);

  const [form, setForm] = useState({
    nome: '', email: '', cpf: '', telefone: '',
    cep: '', endereco: '', numero: '', complemento: '', bairro: '', cidade: '', estado: '',
    pagamento: 'cartao', parcelas: '1'
  });

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  if (cartItems.length === 0 && !orderDone) {
    return (
      <div style={{ textAlign: 'center', padding: '120px 24px' }}>
        <h2 style={{ marginBottom: 16 }}>Seu carrinho está vazio</h2>
        <Link to="/loja" className="btn btn-primary">Ir para a loja</Link>
      </div>
    );
  }

  const handleFinish = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const result = placeOrder(form);
    setLoading(false);
    if (result.ok) { setOrderDone(result.order); setStep(3); }
    else toast('Erro ao finalizar. Tente novamente.', 'error');
  };

  if (orderDone && step === 3) {
    return (
      <div style={{ maxWidth: 560, margin: '80px auto', padding: '0 24px', textAlign: 'center' }}>
        <div style={{ width: 80, height: 80, borderRadius: '50%', background: '#d4f4e3', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
          <CheckCircle size={40} color="var(--color-success)" />
        </div>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 40, fontWeight: 300, marginBottom: 12 }}>Pedido realizado!</h1>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 16, marginBottom: 8 }}>Seu pedido <strong>{orderDone.id}</strong> foi confirmado.</p>
        <p style={{ color: 'var(--color-text-secondary)', fontSize: 14, marginBottom: 32 }}>Um e-mail de confirmação foi enviado para {form.email}</p>
        <div style={{ background: 'var(--color-accent-light)', borderRadius: 'var(--radius-lg)', padding: 24, marginBottom: 32, textAlign: 'left' }}>
          <p style={{ fontWeight: 600, marginBottom: 12 }}>Resumo do pedido</p>
          {orderDone.items.map(item => (
            <div key={item.productId} style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, padding: '6px 0', borderBottom: '1px solid var(--color-border)' }}>
              <span>{item.product.name} x{item.qty}</span>
              <span>R$ {item.total.toFixed(2).replace('.', ',')}</span>
            </div>
          ))}
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, marginTop: 12, fontSize: 16 }}>
            <span>Total</span>
            <span style={{ color: 'var(--color-accent)' }}>R$ {orderDone.total.toFixed(2).replace('.', ',')}</span>
          </div>
        </div>
        <Link to="/" className="btn btn-primary btn-lg">Voltar à loja</Link>
      </div>
    );
  }

  const frete = cartTotal >= 299 ? 0 : 19.90;
  const total = cartTotal + frete;

  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 80 }}>
      <div style={{ marginBottom: 32 }}>
        <Link to="/loja" className="btn btn-ghost btn-sm"><ArrowLeft size={13} /> Continuar comprando</Link>
      </div>

      {/* Steps */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0, marginBottom: 48 }}>
        {[['1','Dados'],['2','Pagamento']].map(([n, label], i) => (
          <React.Fragment key={n}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, background: step >= +n ? 'var(--color-accent)' : 'var(--color-border)', color: step >= +n ? '#fff' : 'var(--color-text-muted)', transition: '300ms' }}>{n}</div>
              <span style={{ fontSize: 12, color: 'var(--color-text-muted)', fontWeight: 500 }}>{label}</span>
            </div>
            {i < 1 && <div style={{ width: 80, height: 1, background: step > i+1 ? 'var(--color-accent)' : 'var(--color-border)', margin: '0 8px', marginBottom: 20, transition: '300ms' }} />}
          </React.Fragment>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 40, alignItems: 'start' }}>
        {/* Form */}
        <div>
          {step === 1 && (
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 24 }}>Dados de entrega</h2>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <Field label="Nome completo *" value={form.nome} onChange={v => set('nome',v)} colSpan={2} />
                <Field label="E-mail *" type="email" value={form.email} onChange={v => set('email',v)} />
                <Field label="CPF *" value={form.cpf} onChange={v => set('cpf',v)} placeholder="000.000.000-00" />
                <Field label="Telefone" value={form.telefone} onChange={v => set('telefone',v)} placeholder="(00) 00000-0000" />
                <Field label="CEP *" value={form.cep} onChange={v => set('cep',v)} placeholder="00000-000" />
                <Field label="Estado" value={form.estado} onChange={v => set('estado',v)} placeholder="SP" />
                <Field label="Endereço *" value={form.endereco} onChange={v => set('endereco',v)} colSpan={2} />
                <Field label="Número *" value={form.numero} onChange={v => set('numero',v)} />
                <Field label="Complemento" value={form.complemento} onChange={v => set('complemento',v)} />
                <Field label="Bairro" value={form.bairro} onChange={v => set('bairro',v)} />
                <Field label="Cidade *" value={form.cidade} onChange={v => set('cidade',v)} />
              </div>
              <button className="btn btn-primary btn-lg" style={{ marginTop: 24, width: '100%' }}
                onClick={() => setStep(2)}
                disabled={!form.nome || !form.email || !form.cep || !form.endereco}>
                Continuar para pagamento
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handleFinish}>
              <h2 style={{ fontSize: 22, fontWeight: 600, marginBottom: 24 }}>Pagamento</h2>
              <div style={{ display: 'flex', gap: 12, marginBottom: 24 }}>
                {[['cartao','💳 Cartão'],['pix','⚡ PIX'],['boleto','🏦 Boleto']].map(([v, label]) => (
                  <button key={v} type="button" onClick={() => set('pagamento', v)}
                    style={{ flex: 1, padding: '14px', border: `2px solid ${form.pagamento===v?'var(--color-accent)':'var(--color-border)'}`, borderRadius: 'var(--radius-md)', background: form.pagamento===v?'var(--color-accent-light)':'#fff', fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: '200ms' }}>
                    {label}
                  </button>
                ))}
              </div>

              {form.pagamento === 'cartao' && (
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                  <Field label="Número do cartão" value="" onChange={() => {}} placeholder="0000 0000 0000 0000" colSpan={2} />
                  <Field label="Nome no cartão" value="" onChange={() => {}} placeholder="Como está no cartão" colSpan={2} />
                  <Field label="Validade" value="" onChange={() => {}} placeholder="MM/AA" />
                  <Field label="CVV" value="" onChange={() => {}} placeholder="000" />
                  <div className="input-group" style={{ gridColumn: '1/-1' }}>
                    <label className="input-label">Parcelas</label>
                    <select className="input" value={form.parcelas} onChange={e => set('parcelas', e.target.value)}>
                      {[1,2,3,4,5,6].map(n => <option key={n} value={n}>{n}x de R$ {(total/n).toFixed(2).replace('.',',')} {n===1?'(à vista)':'sem juros'}</option>)}
                    </select>
                  </div>
                </div>
              )}
              {form.pagamento === 'pix' && (
                <div style={{ textAlign: 'center', padding: 32, background: 'var(--color-accent-light)', borderRadius: 'var(--radius-lg)' }}>
                  <p style={{ fontWeight: 600, marginBottom: 8 }}>Pague com PIX e receba em até 1 dia útil</p>
                  <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>O QR Code será gerado após a confirmação do pedido</p>
                </div>
              )}
              {form.pagamento === 'boleto' && (
                <div style={{ textAlign: 'center', padding: 32, background: '#fff3cd', borderRadius: 'var(--radius-lg)' }}>
                  <p style={{ fontWeight: 600, marginBottom: 8 }}>Boleto bancário</p>
                  <p style={{ fontSize: 14, color: 'var(--color-text-secondary)' }}>Prazo de compensação: 1-3 dias úteis. Vencimento em 2 dias.</p>
                </div>
              )}

              <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>Voltar</button>
                <button type="submit" className="btn btn-primary btn-lg" style={{ flex: 1 }} disabled={loading}>
                  {loading ? <><span className="spinner" /> Processando...</> : `Confirmar pedido — R$ ${total.toFixed(2).replace('.',',')}`}
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Order summary */}
        <div className="card" style={{ padding: 24, position: 'sticky', top: 120 }}>
          <h3 style={{ fontWeight: 600, marginBottom: 20 }}>Resumo do pedido</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 20 }}>
            {cartItems.map(item => (
              <div key={item.productId} style={{ display: 'flex', gap: 12 }}>
                <div style={{ width: 52, height: 64, borderRadius: 8, overflow: 'hidden', background: '#f5f1eb', flexShrink: 0 }}>
                  <img src={item.product.image} alt={item.product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 13, fontWeight: 500, lineHeight: 1.3, marginBottom: 4 }}>{item.product.name}</p>
                  <p style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Qtd: {item.qty}</p>
                  <p style={{ fontSize: 14, fontWeight: 600 }}>R$ {item.total.toFixed(2).replace('.', ',')}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="divider" style={{ margin: '16px 0' }} />
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>Subtotal</span>
              <span>R$ {cartTotal.toFixed(2).replace('.', ',')}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
              <span style={{ color: 'var(--color-text-secondary)' }}>Frete</span>
              <span style={{ color: frete===0?'var(--color-success)':undefined }}>{frete===0?'Grátis':`R$ ${frete.toFixed(2).replace('.',',')}`}</span>
            </div>
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 700, fontSize: 17 }}>
              <span>Total</span>
              <span style={{ color: 'var(--color-accent)' }}>R$ {total.toFixed(2).replace('.', ',')}</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`@media(max-width:768px){div[style*="grid-template-columns: 1fr 360px"]{grid-template-columns:1fr!important}}`}</style>
    </div>
  );
}

function Field({ label, value, onChange, type='text', placeholder, colSpan }) {
  return (
    <div className="input-group" style={colSpan ? { gridColumn: '1/-1' } : {}}>
      <label className="input-label">{label}</label>
      <input type={type} className="input" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} />
    </div>
  );
}
