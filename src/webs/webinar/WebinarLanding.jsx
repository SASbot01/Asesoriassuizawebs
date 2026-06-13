import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { C, FONT, MONO, Shell, fadeUp, stagger } from '../../shared/theme'

const UBICACION_OPTS = [
  { key: 'spain',       text: 'Estoy en España y quiero ir a Suiza' },
  { key: 'switzerland', text: 'Ya estoy en Suiza' },
]

export default function WebinarLanding({ owner = 'portillo' }) {
  const navigate = useNavigate()
  const basePath = owner === 'lukas' ? '/LukasWebinar' : '/AsesoriaSuizaWebinar'

  const [form, setForm] = useState({ nombre: '', email: '', telefono: '', ubicacion: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    document.title = 'Webinar Suiza · Tu camino para establecerte'
  }, [])

  const upd = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(er => ({ ...er, [k]: undefined })) }

  function validate() {
    const e = {}
    if (!form.nombre.trim())   e.nombre = 'Dinos tu nombre'
    if (!form.email.trim())    e.email = 'Necesitamos tu email'
    if (!form.telefono.trim()) e.telefono = 'Necesitamos tu teléfono'
    if (!form.ubicacion)       e.ubicacion = 'Selecciona una opción'
    return e
  }

  async function onSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    setSubmitting(true)
    setSubmitError('')
    try {
      const r = await fetch('/api/asesoria-suiza-webinar?action=register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          owner,
          nombre: form.nombre,
          email: form.email,
          telefono: form.telefono,
          ubicacion: form.ubicacion,
          source: typeof document !== 'undefined' ? document.referrer : null,
        }),
      })
      if (!r.ok) {
        const body = await r.json().catch(() => ({}))
        throw new Error(body.error || `Error ${r.status}`)
      }
      navigate(`${basePath}/thx?u=${encodeURIComponent(form.ubicacion)}`)
    } catch (err) {
      setSubmitError(err.message || 'No se pudo enviar. Intenta de nuevo.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Shell>
      <header style={{
        borderBottom: `1px solid ${C.line}`,
        background: C.bgOverlay, backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 50,
      }}>
        <div style={{
          maxWidth: 1180, margin: '0 auto', padding: '18px 24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16,
        }}>
          <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em' }}>
            Webinar Suiza
            <span style={{ marginLeft: 8, fontWeight: 500, color: C.muted, fontSize: 13 }}>
              · {owner === 'lukas' ? 'Lukas' : 'Portillo'}
            </span>
          </div>
          <div style={{
            padding: '7px 14px', borderRadius: 999,
            background: '#15A34A20', color: '#86EFAC',
            fontFamily: MONO, fontSize: 11, letterSpacing: '0.1em',
            textTransform: 'uppercase', fontWeight: 700,
            border: '1px solid #15A34A40',
          }}>
            Plazas limitadas
          </div>
        </div>
      </header>

      <section style={{ padding: '48px 24px 0', maxWidth: 820, margin: '0 auto' }}>
        <motion.div variants={stagger} initial="hidden" animate="show" style={{ padding: '32px 0 32px', textAlign: 'center' }}>
          <motion.div variants={fadeUp} style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '8px 16px', borderRadius: 999,
            background: C.redSoft, color: C.red,
            border: `1px solid ${C.red}40`,
            fontFamily: MONO, fontSize: 12,
            letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 700,
            marginBottom: 22,
          }}>
            📅 Viernes 1 de mayo · 12:30 (Madrid)
          </motion.div>
          <motion.h1 variants={fadeUp} style={{
            fontFamily: FONT, fontWeight: 700,
            fontSize: 'clamp(34px, 5vw, 56px)',
            lineHeight: 1.05, letterSpacing: '-0.03em',
            color: C.ink, margin: 0,
          }}>
            El <em style={{ fontStyle: 'italic', fontWeight: 500, color: C.red }}>camino real</em> para
            establecerte en Suiza.
          </motion.h1>
          <motion.p variants={fadeUp} style={{
            fontFamily: FONT, fontSize: 18, lineHeight: 1.55,
            color: C.ink2, marginTop: 22, marginLeft: 'auto', marginRight: 'auto', maxWidth: 620,
          }}>
            Webinar en directo con <b style={{ color: C.ink }}>Portillo</b> y <b style={{ color: C.ink }}>Lukas</b> — los pasos exactos para conseguir trabajo, papeles y alojamiento en Suiza sin dar vueltas. Tanto si estás en España preparando el salto como si ya estás aquí. Plazas limitadas y acceso a la comunidad WhatsApp.
          </motion.p>
          <motion.div variants={fadeUp} style={{
            marginTop: 28, display: 'flex', gap: 22, flexWrap: 'wrap', justifyContent: 'center',
            fontFamily: MONO, fontSize: 11, color: C.muted,
            letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>
            <span>✓ En vivo · 1-may 12:30</span>
            <span>✓ Comunidad WhatsApp</span>
            <span>✓ Plan según tu situación</span>
          </motion.div>
        </motion.div>
      </section>

      <section id="form" style={{ padding: '8px 24px 64px', maxWidth: 580, margin: '0 auto' }}>
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            padding: '28px 26px', background: C.bgAccent,
            border: `1px solid ${C.line}`, borderRadius: 16,
          }}
        >
          <Field required label="Nombre y apellidos" value={form.nombre}
            onChange={v => upd('nombre', v)} placeholder="Juan Pérez" error={errors.nombre} />
          <Field required type="email" label="Email" value={form.email}
            onChange={v => upd('email', v)} placeholder="tu@email.com" error={errors.email} />
          <Field required type="tel" label="Teléfono / WhatsApp" value={form.telefono}
            onChange={v => upd('telefono', v)} placeholder="+34 600 000 000" error={errors.telefono} />

          <RadioGroup
            label="¿Dónde te encuentras actualmente?"
            required value={form.ubicacion} options={UBICACION_OPTS}
            onChange={v => upd('ubicacion', v)} error={errors.ubicacion}
          />

          {submitError && (
            <div style={{
              marginTop: 16, padding: '12px 14px', borderRadius: 10,
              background: '#EF444418', border: '1px solid #EF444440',
              color: '#FCA5A5', fontSize: 13.5,
            }}>{submitError}</div>
          )}

          <button type="submit" disabled={submitting} style={{
            marginTop: 22, width: '100%',
            padding: '16px 22px', borderRadius: 12,
            background: submitting ? C.muted : C.red, color: '#000', border: 'none',
            fontFamily: FONT, fontSize: 14, fontWeight: 700,
            letterSpacing: '0.05em', textTransform: 'uppercase',
            cursor: submitting ? 'wait' : 'pointer',
          }}>
            {submitting ? 'Reservando…' : 'Reservar mi plaza →'}
          </button>
          <div style={{
            marginTop: 14, textAlign: 'center',
            fontFamily: MONO, fontSize: 11,
            color: C.muted, letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>🔒 Sin spam · Confidencial</div>
        </motion.form>
      </section>

      <Footer />
    </Shell>
  )
}

function Field({ label, value, onChange, placeholder, type = 'text', required, error }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <label style={labelStyle}>{label} {required && <span style={{ color: C.red }}>*</span>}</label>
      <input
        type={type} value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%', marginTop: 6,
          padding: '12px 14px', borderRadius: 10,
          border: `1.5px solid ${error ? '#EF4444' : C.line}`,
          background: C.bg, color: C.ink,
          fontFamily: FONT, fontSize: 15, outline: 'none',
        }}
      />
      {error && <div style={errStyle}>{error}</div>}
    </div>
  )
}

function RadioGroup({ label, options, value, onChange, required, error }) {
  return (
    <div style={{ marginTop: 16, marginBottom: 4 }}>
      <label style={labelStyle}>{label} {required && <span style={{ color: C.red }}>*</span>}</label>
      <div style={{ display: 'grid', gap: 8, marginTop: 8 }}>
        {options.map(opt => {
          const sel = value === opt.key
          return (
            <label key={opt.key} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '11px 14px',
              border: `1.5px solid ${sel ? C.red : C.line}`,
              background: sel ? C.redSoft : C.bg,
              borderRadius: 10, cursor: 'pointer',
            }}>
              <input type="radio" checked={sel} onChange={() => onChange(opt.key)} style={{ display: 'none' }} />
              <span style={{
                width: 16, height: 16, borderRadius: 999,
                border: `2px solid ${sel ? C.red : C.lineStrong}`,
                display: 'grid', placeItems: 'center',
                background: sel ? C.red : 'transparent',
              }}>
                {sel && <span style={{ width: 6, height: 6, borderRadius: 999, background: '#000' }} />}
              </span>
              <span style={{ fontSize: 14, color: C.ink2 }}>{opt.text}</span>
            </label>
          )
        })}
      </div>
      {error && <div style={errStyle}>{error}</div>}
    </div>
  )
}

function Footer() {
  return (
    <footer style={{
      borderTop: `1px solid ${C.line}`,
      padding: '28px 24px 36px', background: C.bg,
    }}>
      <div style={{
        maxWidth: 1180, margin: '0 auto',
        fontFamily: MONO, fontSize: 11, color: C.muted,
        letterSpacing: '0.06em', textTransform: 'uppercase',
        textAlign: 'center',
      }}>© {new Date().getFullYear()} · Webinar Suiza</div>
    </footer>
  )
}

const labelStyle = {
  display: 'block',
  fontFamily: FONT, fontSize: 13, fontWeight: 600,
  color: C.ink, letterSpacing: '-0.005em',
}
const errStyle = { marginTop: 6, fontFamily: FONT, fontSize: 12, color: '#FCA5A5' }
