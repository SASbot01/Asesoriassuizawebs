import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck, Lock, Clock, ArrowRight } from 'lucide-react'
import { C, FONT, MONO, Shell, Header, Footer, fadeUp, stagger } from '../../shared/theme'
import { Pill, SwissCross, ctaPrimary } from './swissUi'
import { getSwissConfig } from './swissConfig'

const SEAL_ICONS = [ShieldCheck, Lock, Clock]

export default function SwissLanding({ owner = 'portillo' }) {
  const cfg = getSwissConfig(owner)
  const L = cfg.landing
  const navigate = useNavigate()
  const formRef = useRef(null)

  const [form, setForm] = useState(() => {
    const init = { nombre: '', email: '', telefono: '' }
    for (const f of L.fields) init[f.key] = ''
    return init
  })
  const [status, setStatus] = useState('idle') // idle | sending | error
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => { document.title = L.docTitle }, [L.docTitle])

  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }))
  const scrollToForm = () => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.email || !form.telefono) { setErrorMsg('Déjanos email y teléfono para enviarte el diagnóstico.'); setStatus('error'); return }
    setStatus('sending'); setErrorMsg('')

    const params = new URLSearchParams(window.location.search)
    const respuestas = {}
    for (const f of L.fields) respuestas[f.key] = form[f.key]

    try {
      const res = await fetch('/api/swiss-consulting-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          owner: cfg.leadOwner,
          nombre: form.nombre,
          email: form.email,
          telefono: form.telefono,
          respuestas,
          utm_source: params.get('utm_source'),
          utm_medium: params.get('utm_medium'),
          utm_campaign: params.get('utm_campaign'),
        }),
      })
      // No bloqueamos la conversión por un fallo de CRM: log y seguimos al VSL.
      if (!res.ok) console.warn('swiss lead submit failed', await res.text().catch(() => ''))
    } catch (err) {
      console.warn('swiss lead submit error', err)
    }
    navigate(cfg.routes.vsl)
  }

  return (
    <Shell>
      <Header owner={owner} ctaLabel="Hacer el test" ctaTo={cfg.routes.landing} />

      {/* HERO */}
      <section style={{ padding: '40px 24px 0', maxWidth: 1180, margin: '0 auto' }}>
        <motion.div variants={stagger} initial="hidden" animate="show"
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '24px 0 8px' }}>
          <motion.div variants={fadeUp} style={{
            display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 22,
            padding: '7px 14px', borderRadius: 999, border: `1px solid ${C.line}`, background: C.bgAccent,
            fontFamily: MONO, fontSize: 11, color: C.ink2, letterSpacing: '0.06em',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: C.red }} />
            {L.badge}
          </motion.div>

          <motion.div variants={fadeUp} style={{ marginBottom: 20 }}><Pill>{L.pill}</Pill></motion.div>

          <motion.h1 variants={fadeUp} style={{
            fontFamily: FONT, fontWeight: 800, fontSize: 'clamp(30px, 5vw, 52px)',
            lineHeight: 1.08, letterSpacing: '-0.03em', color: C.ink, margin: 0, maxWidth: 860,
          }}>
            {L.heroTitle}
          </motion.h1>

          <motion.p variants={fadeUp} style={{
            fontFamily: FONT, fontSize: 'clamp(16px, 2.2vw, 19px)', lineHeight: 1.6,
            color: C.ink2, marginTop: 22, maxWidth: 700,
          }}>
            {L.heroSubtitle}
          </motion.p>

          <motion.div variants={fadeUp} style={{ marginTop: 30 }}>
            <button type="button" onClick={scrollToForm} style={ctaPrimary}>
              {L.heroCta} <ArrowRight size={18} />
            </button>
          </motion.div>

          <motion.div variants={fadeUp} style={{
            marginTop: 26, display: 'flex', gap: 18, flexWrap: 'wrap', justifyContent: 'center',
          }}>
            {L.bullets.map((b) => (
              <span key={b} style={{ display: 'inline-flex', alignItems: 'center', gap: 9, fontFamily: FONT, fontSize: 14, color: C.ink2 }}>
                <SwissCross size={16} /> {b}
              </span>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* TESTIMONIOS */}
      <section style={{ padding: '56px 24px 0', maxWidth: 1180, margin: '0 auto' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {L.testimonials.map((t, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4, delay: i * 0.08 }}
              style={{ background: C.bgAccent, border: `1px solid ${C.line}`, borderRadius: 16, padding: '24px 22px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <span style={{ width: 40, height: 40, borderRadius: '50%', background: C.redSoft, border: `1px solid ${C.red}`, display: 'grid', placeItems: 'center', color: C.red, fontFamily: FONT, fontWeight: 700 }}>SC</span>
                <span style={{ fontFamily: FONT, fontSize: 13.5, fontWeight: 600, color: C.ink }}>{t.name}</span>
              </div>
              <p style={{ fontFamily: FONT, fontSize: 15, lineHeight: 1.55, color: C.ink, margin: '0 0 10px', fontStyle: 'italic' }}>“{t.quote}”</p>
              <div style={{ fontFamily: MONO, fontSize: 12, color: C.muted }}>{t.meta}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FORM */}
      <section ref={formRef} style={{ padding: '64px 24px', maxWidth: 720, margin: '0 auto', scrollMarginTop: 80 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 'clamp(24px, 3.4vw, 34px)', letterSpacing: '-0.025em', color: C.ink, margin: 0 }}>{L.formTitle}</h2>
          <p style={{ fontFamily: FONT, fontSize: 16, lineHeight: 1.55, color: C.ink2, marginTop: 12 }}>{L.formSubtitle}</p>
        </div>

        <form onSubmit={handleSubmit} style={{
          background: C.bgAccent, border: `1px solid ${C.line}`, borderRadius: 20,
          padding: 'clamp(22px, 4vw, 34px)', display: 'grid', gap: 18,
        }}>
          {L.fields.map((f) => (
            <label key={f.key} style={fieldWrap}>
              <span style={labelStyle}>{f.label}</span>
              <select required value={form[f.key]} onChange={set(f.key)} style={inputStyle}>
                <option value="" disabled>Selecciona una opción…</option>
                {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
              </select>
            </label>
          ))}

          <label style={fieldWrap}>
            <span style={labelStyle}>¿Cuál es tu nombre?</span>
            <input type="text" value={form.nombre} onChange={set('nombre')} placeholder="Tu nombre" style={inputStyle} />
          </label>
          <label style={fieldWrap}>
            <span style={labelStyle}>Email (para saber a dónde enviarte tu diagnóstico)</span>
            <input type="email" required value={form.email} onChange={set('email')} placeholder="tucorreo@email.com" style={inputStyle} />
          </label>
          <label style={fieldWrap}>
            <span style={labelStyle}>Teléfono / WhatsApp</span>
            <input type="tel" required value={form.telefono} onChange={set('telefono')} placeholder="+34 600 000 000" style={inputStyle} />
          </label>

          {status === 'error' && (
            <div style={{ fontFamily: FONT, fontSize: 13.5, color: C.red }}>{errorMsg}</div>
          )}

          <button type="submit" disabled={status === 'sending'} style={{ ...ctaPrimary, width: '100%', opacity: status === 'sending' ? 0.7 : 1 }}>
            {status === 'sending' ? 'Enviando…' : L.submit} {status !== 'sending' && <ArrowRight size={18} />}
          </button>

          <div style={{ textAlign: 'center', fontFamily: MONO, fontSize: 12, color: C.muted, letterSpacing: '0.04em' }}>{L.microcopy}</div>

          {L.seals && (
            <div style={{ display: 'flex', gap: 20, justifyContent: 'center', flexWrap: 'wrap', marginTop: 4 }}>
              {L.seals.map((s, i) => {
                const Icon = SEAL_ICONS[i % SEAL_ICONS.length]
                return (
                  <span key={s} style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontFamily: FONT, fontSize: 13, color: C.ink2 }}>
                    <Icon size={15} color={C.red} /> {s}
                  </span>
                )
              })}
            </div>
          )}
        </form>

        <div style={{
          marginTop: 18, padding: '16px 18px', borderRadius: 12,
          background: C.bg, border: `1px solid ${C.line}`,
          fontFamily: FONT, fontSize: 13, lineHeight: 1.55, color: C.muted, textAlign: 'center',
        }}>
          {L.disclaimer}
        </div>
      </section>

      {/* ENCAJA SI */}
      <section style={{ padding: '0 24px 64px', maxWidth: 900, margin: '0 auto' }}>
        <h2 style={{ fontFamily: FONT, fontWeight: 700, fontSize: 'clamp(22px, 3vw, 30px)', letterSpacing: '-0.02em', color: C.ink, textAlign: 'center', margin: '0 0 28px' }}>{L.encajaTitle}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 14 }}>
          {L.encaja.map((it) => (
            <div key={it} style={{ display: 'flex', alignItems: 'flex-start', gap: 12, background: C.bgAccent, border: `1px solid ${C.line}`, borderRadius: 14, padding: '20px 18px' }}>
              <SwissCross size={20} />
              <span style={{ fontFamily: FONT, fontSize: 15, lineHeight: 1.5, color: C.ink }}>{it}</span>
            </div>
          ))}
        </div>
      </section>

      {/* GARANTÍA */}
      <section style={{ padding: '0 24px 72px', maxWidth: 820, margin: '0 auto' }}>
        <div style={{ background: C.bgAccent, border: `1px solid ${C.red}`, borderRadius: 20, padding: 'clamp(24px, 4vw, 36px)', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <ShieldCheck size={22} color={C.red} />
            <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 20, color: C.ink, letterSpacing: '-0.01em' }}>{L.garantiaTitle}</span>
          </div>
          <p style={{ fontFamily: FONT, fontSize: 16, lineHeight: 1.65, color: C.ink2, margin: 0 }}>{L.garantia}</p>
        </div>
      </section>

      <Footer />
    </Shell>
  )
}

const fieldWrap = { display: 'grid', gap: 8 }
const labelStyle = { fontFamily: FONT, fontSize: 13.5, fontWeight: 600, color: C.ink }
const inputStyle = {
  width: '100%', padding: '13px 14px', borderRadius: 10,
  background: C.bg, border: `1px solid ${C.lineStrong}`,
  color: C.ink, fontFamily: FONT, fontSize: 15, outline: 'none',
  appearance: 'auto',
}
