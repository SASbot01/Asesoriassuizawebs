import { useEffect, useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { C, FONT, MONO, Shell, fadeUp, stagger } from '../../shared/theme'

// Cuestionario gate de agendamiento (4 secciones).
// Tras enviar, el equipo confirma slot manualmente — el calendario por host
// se conecta más adelante (cada owner gestiona su propia disponibilidad).

const UBICACION_OPTS = [
  { key: 'spain',       text: 'Estoy en España y quiero ir a Suiza' },
  { key: 'switzerland', text: 'Ya estoy en Suiza' },
]
const INTENTOS_OPTS = [
  { key: 'no_solo',     text: 'Sí, pero no lo conseguí solo' },
  { key: 'experiencia', text: 'Sí, y ya tengo experiencia fuera' },
  { key: 'primera',     text: 'No, sería mi primera vez' },
]
const INCORPORACION_OPTS = [
  { key: 'menos_2s',  text: 'En menos de 2 semanas' },
  { key: '1_mes',     text: 'En 1 mes aproximadamente' },
  { key: 'mas_1_mes', text: 'En más de un mes' },
]
const INTENCION_OPTS = [
  { key: 'decidido',  text: 'Estoy decidido, solo necesito el camino' },
  { key: 'serio',     text: 'Me lo estoy planteando seriamente' },
  { key: 'explorando', text: 'Todavía estoy explorando' },
]
const INVERSION_OPTS = [
  { key: 'preparado',     text: 'Sí, estoy preparado' },
  { key: 'saber_mas',     text: 'Necesito saber más antes de decidir' },
  { key: 'sin_presupuesto', text: 'Ahora mismo no tengo presupuesto' },
]

const EMPTY = {
  nombre: '', telefono: '', email: '',
  ubicacion: '',
  motivo: '', intentos_previos: '', incorporacion: '',
  responsabilidades: '', intencion: '',
  inversion: '',
}

export default function WebinarAgendar({ owner = 'portillo' }) {
  const navigate = useNavigate()
  const basePath = owner === 'lukas' ? '/LukasWebinar' : '/AsesoriaSuizaWebinar'

  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    document.title = 'Agendar llamada · Webinar Suiza'
  }, [])

  const upd = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(er => ({ ...er, [k]: undefined })) }

  function validate() {
    const e = {}
    if (!form.nombre.trim())   e.nombre = 'Tu nombre'
    if (!form.telefono.trim()) e.telefono = 'Tu teléfono'
    if (!form.ubicacion)       e.ubicacion = 'Selecciona dónde estás'
    if (form.ubicacion === 'spain') {
      if (!form.motivo.trim())     e.motivo = 'Cuéntanos brevemente'
      if (!form.intentos_previos)  e.intentos_previos = 'Selecciona una opción'
      if (!form.incorporacion)     e.incorporacion = 'Selecciona una opción'
      if (!form.responsabilidades) e.responsabilidades = 'Sí o No'
      if (!form.intencion)         e.intencion = 'Selecciona una opción'
    }
    if (form.ubicacion && !form.inversion) e.inversion = 'Selecciona una opción'
    return e
  }

  async function onSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      const firstErr = document.querySelector('[data-err="1"]')
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setSubmitting(true)
    setSubmitError('')
    try {
      const r = await fetch('/api/asesoria-suiza-webinar?action=intake', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          owner,
          nombre: form.nombre, telefono: form.telefono, email: form.email,
          ubicacion: form.ubicacion,
          ...(form.ubicacion === 'spain' ? {
            motivo: form.motivo,
            intentos_previos: form.intentos_previos,
            incorporacion: form.incorporacion,
            responsabilidades: form.responsabilidades,
            intencion: form.intencion,
          } : {}),
          inversion: form.inversion,
        }),
      })
      if (!r.ok) {
        const body = await r.json().catch(() => ({}))
        throw new Error(body.error || `Error ${r.status}`)
      }
      setSuccess(true)
    } catch (err) {
      setSubmitError(err.message || 'No se pudo enviar. Intenta de nuevo.')
    } finally {
      setSubmitting(false)
    }
  }

  if (success) {
    return (
      <Shell>
        <section style={{ padding: '96px 24px 60px', maxWidth: 640, margin: '0 auto', textAlign: 'center' }}>
          <h1 style={{
            fontFamily: FONT, fontWeight: 700,
            fontSize: 'clamp(28px, 4vw, 42px)',
            color: C.ink, margin: 0,
          }}>Solicitud recibida</h1>
          <p style={{ marginTop: 16, fontFamily: FONT, fontSize: 16, color: C.ink2, lineHeight: 1.55 }}>
            Te contactamos por <b style={{ color: C.ink }}>WhatsApp</b> en
            las próximas <b style={{ color: C.ink }}>24-48 horas</b> para
            confirmar el slot de la llamada.
          </p>
          <Link to={basePath} style={{
            display: 'inline-flex', marginTop: 28,
            padding: '12px 20px', borderRadius: 10,
            background: C.red, color: '#000',
            fontFamily: FONT, fontSize: 13.5, fontWeight: 700,
            letterSpacing: '0.04em', textTransform: 'uppercase',
            textDecoration: 'none',
          }}>Volver al webinar</Link>
        </section>
      </Shell>
    )
  }

  return (
    <Shell>
      <section style={{ padding: '48px 24px 0', maxWidth: 760, margin: '0 auto' }}>
        <motion.div variants={stagger} initial="hidden" animate="show" style={{ padding: '24px 0', textAlign: 'center' }}>
          <motion.h1 variants={fadeUp} style={{
            fontFamily: FONT, fontWeight: 700,
            fontSize: 'clamp(28px, 4.5vw, 44px)',
            lineHeight: 1.1, letterSpacing: '-0.03em',
            color: C.ink, margin: 0,
          }}>
            Agenda tu llamada con el equipo.
          </motion.h1>
          <motion.p variants={fadeUp} style={{
            marginTop: 14, fontFamily: FONT, fontSize: 16, color: C.ink2,
            lineHeight: 1.55, maxWidth: 560, marginLeft: 'auto', marginRight: 'auto',
          }}>
            Cuéntanos tu situación con detalle — eso nos permite preparar la
            llamada y darte el plan más útil. Tarda 2 minutos.
          </motion.p>
        </motion.div>
      </section>

      <section style={{ padding: '0 24px 64px', maxWidth: 720, margin: '0 auto' }}>
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            padding: '32px 28px',
            background: C.bgAccent, border: `1px solid ${C.line}`,
            borderRadius: 16,
          }}
        >
          <SectionTitle n="01" label="Datos de contacto" />
          <Field required label="Nombre y apellidos" value={form.nombre}
            onChange={v => upd('nombre', v)} placeholder="Juan Pérez" error={errors.nombre} />
          <Field required type="tel" label="Teléfono / WhatsApp" value={form.telefono}
            onChange={v => upd('telefono', v)} placeholder="+34 600 000 000" error={errors.telefono} />
          <Field type="email" label="Email (opcional)" value={form.email}
            onChange={v => upd('email', v)} placeholder="tu@email.com" />

          <SectionTitle n="02" label="Tu situación" />
          <RadioGroup
            label="¿Dónde te encuentras actualmente?"
            required value={form.ubicacion} options={UBICACION_OPTS}
            onChange={v => upd('ubicacion', v)} error={errors.ubicacion}
          />

          <AnimatePresence mode="wait">
            {form.ubicacion === 'spain' && (
              <motion.div key="spain"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <SectionTitle n="03" label="Tu salto a Suiza" />
                <TextArea required
                  label="¿Por qué quieres irte a Suiza?"
                  hint="Cuéntanos brevemente tu situación"
                  value={form.motivo} onChange={v => upd('motivo', v)} error={errors.motivo}
                />
                <RadioGroup
                  label="¿Has intentado antes establecerte fuera de España?"
                  required value={form.intentos_previos} options={INTENTOS_OPTS}
                  onChange={v => upd('intentos_previos', v)} error={errors.intentos_previos}
                />
                <RadioGroup
                  label="¿Cuándo podrías incorporarte?"
                  required value={form.incorporacion} options={INCORPORACION_OPTS}
                  onChange={v => upd('incorporacion', v)} error={errors.incorporacion}
                />
                <YesNo
                  label="¿Tienes pareja, hijos u otras responsabilidades que afecten tu decisión?"
                  required value={form.responsabilidades} onChange={v => upd('responsabilidades', v)}
                  error={errors.responsabilidades}
                />
                <RadioGroup
                  label="¿Cómo de seria es tu intención de moverte a Suiza?"
                  required value={form.intencion} options={INTENCION_OPTS}
                  onChange={v => upd('intencion', v)} error={errors.intencion}
                />
              </motion.div>
            )}
            {form.ubicacion === 'switzerland' && (
              <motion.div key="ch"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                style={{
                  marginTop: 18, padding: '14px 16px',
                  border: `1px solid ${C.line}`, borderRadius: 10,
                  background: C.bg, color: C.ink2,
                  fontFamily: FONT, fontSize: 14, lineHeight: 1.55,
                }}
              >
                Si ya estás en Suiza, mejor sigue por el flujo
                <Link to={`${basePath}/con-trabajo`} style={{ color: C.red, fontWeight: 700, marginLeft: 4 }}>
                  Establecimiento →
                </Link>
                . Aún así, si quieres llamada, completa la sección final.
              </motion.div>
            )}

            {form.ubicacion && (
              <motion.div key="comun"
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <SectionTitle n="04" label="Compromiso" />
                <RadioGroup
                  label="¿Estás en posición de invertir en tu proceso de establecimiento?"
                  required value={form.inversion} options={INVERSION_OPTS}
                  onChange={v => upd('inversion', v)} error={errors.inversion}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {submitError && (
            <div style={{
              marginTop: 20, padding: '12px 14px', borderRadius: 10,
              background: '#EF444418', border: '1px solid #EF444440',
              color: '#FCA5A5', fontSize: 13.5,
            }}>{submitError}</div>
          )}

          <button type="submit" disabled={submitting || !form.ubicacion} style={{
            marginTop: 26, width: '100%',
            padding: '16px 22px', borderRadius: 12,
            background: (submitting || !form.ubicacion) ? C.muted : C.red, color: '#000', border: 'none',
            fontFamily: FONT, fontSize: 14, fontWeight: 700,
            letterSpacing: '0.05em', textTransform: 'uppercase',
            cursor: (submitting || !form.ubicacion) ? 'wait' : 'pointer',
          }}>
            {submitting ? 'Enviando…' : 'Solicitar llamada →'}
          </button>
        </motion.form>
      </section>
    </Shell>
  )
}

function SectionTitle({ n, label }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      margin: '24px 0 12px', paddingBottom: 10,
      borderBottom: `1px solid ${C.line}`,
    }}>
      <span style={{
        fontFamily: MONO, fontSize: 11, color: C.red,
        letterSpacing: '0.12em', fontWeight: 700,
      }}>{n}</span>
      <span style={{
        fontFamily: FONT, fontSize: 13, fontWeight: 600,
        color: C.ink, letterSpacing: '-0.005em', textTransform: 'uppercase',
      }}>{label}</span>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, type = 'text', required, error }) {
  return (
    <div style={{ marginBottom: 14 }} data-err={error ? 1 : 0}>
      <label style={labelStyle}>{label} {required && <span style={{ color: C.red }}>*</span>}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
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

function TextArea({ label, value, onChange, placeholder, required, error, hint }) {
  return (
    <div style={{ marginBottom: 16 }} data-err={error ? 1 : 0}>
      <label style={labelStyle}>{label} {required && <span style={{ color: C.red }}>*</span>}</label>
      {hint && <div style={hintStyle}>{hint}</div>}
      <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={3}
        style={{
          width: '100%', marginTop: 6,
          padding: '12px 14px', borderRadius: 10,
          border: `1.5px solid ${error ? '#EF4444' : C.line}`,
          background: C.bg, color: C.ink,
          fontFamily: FONT, fontSize: 15, outline: 'none', resize: 'vertical',
        }}
      />
      {error && <div style={errStyle}>{error}</div>}
    </div>
  )
}

function RadioGroup({ label, options, value, onChange, required, error }) {
  return (
    <div style={{ marginBottom: 16 }} data-err={error ? 1 : 0}>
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

function YesNo({ label, value, onChange, required, error }) {
  return (
    <div style={{ marginBottom: 14 }} data-err={error ? 1 : 0}>
      <label style={labelStyle}>{label} {required && <span style={{ color: C.red }}>*</span>}</label>
      <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
        {['si', 'no'].map(v => {
          const sel = value === v
          return (
            <button key={v} type="button" onClick={() => onChange(v)} style={{
              flex: 1, padding: '12px 16px', borderRadius: 10,
              border: `1.5px solid ${sel ? C.red : C.line}`,
              background: sel ? C.redSoft : C.bg,
              color: sel ? C.red : C.ink2,
              fontFamily: FONT, fontSize: 14, fontWeight: 600,
              cursor: 'pointer', textTransform: 'uppercase', letterSpacing: '0.04em',
            }}>{v === 'si' ? 'Sí' : 'No'}</button>
          )
        })}
      </div>
      {error && <div style={errStyle}>{error}</div>}
    </div>
  )
}

const labelStyle = {
  display: 'block',
  fontFamily: FONT, fontSize: 13, fontWeight: 600,
  color: C.ink, letterSpacing: '-0.005em',
}
const hintStyle = {
  marginTop: 4, fontSize: 12, color: C.muted, fontStyle: 'italic',
}
const errStyle = { marginTop: 6, fontFamily: FONT, fontSize: 12, color: '#FCA5A5' }
