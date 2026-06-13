import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { C, FONT, MONO, Shell, fadeUp, stagger } from '../../shared/theme'

// Single-page landing + embedded form. Parameterized by `owner`
// ('portillo' for /suizatrabajo · 'lukas' for /trabajosuiza). Visible copy is
// idéntica — sólo cambia el pipeline destino.
//
// Form de calificación con bifurcación por ubicación: la pregunta inicial
// "¿Dónde te encuentras actualmente?" decide qué resto de preguntas aparecen
// (España → 5 preguntas / Ya en Suiza → 4 preguntas).

const UBICACION_OPTS = [
  { key: 'spain', text: 'Estoy en España y quiero ir a Suiza' },
  { key: 'switzerland', text: 'Ya estoy en Suiza' },
]

// ── Rama A · España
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

// ── Rama B · Suiza
const TIEMPO_EN_SUIZA_OPTS = [
  { key: 'menos_3m', text: 'Menos de 3 meses' },
  { key: '3m_1y',    text: 'Entre 3 meses y 1 año' },
  { key: 'mas_1y',   text: 'Más de 1 año' },
]
const PROBLEMAS_OPTS = [
  { key: 'papeles',     text: 'No tengo los papeles en regla' },
  { key: 'trabajo',     text: 'No tengo trabajo estable' },
  { key: 'idioma',      text: 'El idioma me está frenando' },
  { key: 'red',         text: 'No tengo una red de contactos aquí' },
  { key: 'alojamiento', text: 'El alojamiento es un problema' },
]
const URGENCIA_OPTS = [
  { key: 'urgente',  text: 'Necesito solucionar esto cuanto antes' },
  { key: 'calma',    text: 'Me lo estoy tomando con calma' },
  { key: 'explorando', text: 'Solo estoy explorando opciones' },
]

// ── Común a ambas
const INVERSION_OPTS = [
  { key: 'preparado',     text: 'Sí, estoy preparado' },
  { key: 'saber_mas',     text: 'Necesito saber más antes de decidir' },
  { key: 'sin_presupuesto', text: 'Ahora mismo no tengo presupuesto' },
]

const EMPTY = {
  nombre: '', telefono: '',
  ubicacion: '',
  // rama A
  motivo: '',
  intentos_previos: '',
  incorporacion: '',
  responsabilidades: '',
  intencion: '',
  // rama B
  tiempo_en_suiza: '',
  situacion_actual: '',
  problemas: [],
  urgencia: '',
  // común
  inversion: '',
}

export default function TrabajoPage({ owner }) {
  const navigate = useNavigate()
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  useEffect(() => {
    document.title = 'Trabajo en Suiza · Establécete con guía profesional'
  }, [])

  const upd = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(er => ({ ...er, [k]: undefined })) }
  const toggleProblema = (k) => {
    setForm(f => {
      const has = f.problemas.includes(k)
      return { ...f, problemas: has ? f.problemas.filter(x => x !== k) : [...f.problemas, k] }
    })
    setErrors(er => ({ ...er, problemas: undefined }))
  }

  function validate() {
    const e = {}
    if (!form.nombre.trim())   e.nombre = 'Dinos tu nombre'
    if (!form.telefono.trim()) e.telefono = 'Necesitamos tu teléfono'
    if (!form.ubicacion)       e.ubicacion = 'Selecciona dónde estás'
    if (form.ubicacion === 'spain') {
      if (!form.motivo.trim())     e.motivo = 'Cuéntanos brevemente'
      if (!form.intentos_previos)  e.intentos_previos = 'Selecciona una opción'
      if (!form.incorporacion)     e.incorporacion = 'Selecciona una opción'
      if (!form.responsabilidades) e.responsabilidades = 'Sí o No'
      if (!form.intencion)         e.intencion = 'Selecciona una opción'
    }
    if (form.ubicacion === 'switzerland') {
      if (!form.tiempo_en_suiza)        e.tiempo_en_suiza = 'Selecciona una opción'
      if (!form.situacion_actual.trim()) e.situacion_actual = 'Cuéntanos brevemente'
      if (!form.problemas?.length)      e.problemas = 'Marca al menos una'
      if (!form.urgencia)               e.urgencia = 'Selecciona una opción'
    }
    if (form.ubicacion && !form.inversion) e.inversion = 'Selecciona una opción'
    return e
  }

  async function onSubmit(ev) {
    ev.preventDefault()
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) {
      // Scroll al primer error
      const firstErr = document.querySelector('[data-err="1"]')
      if (firstErr) firstErr.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setSubmitting(true)
    setSubmitError('')
    try {
      const payload = {
        owner,
        nombre: form.nombre, telefono: form.telefono,
        ubicacion: form.ubicacion,
        // sólo manda los campos de la rama elegida (más limpio en backend / email)
        ...(form.ubicacion === 'spain' ? {
          motivo: form.motivo,
          intentos_previos: form.intentos_previos,
          incorporacion: form.incorporacion,
          responsabilidades: form.responsabilidades,
          intencion: form.intencion,
        } : {
          tiempo_en_suiza: form.tiempo_en_suiza,
          situacion_actual: form.situacion_actual,
          problemas: form.problemas,
          urgencia: form.urgencia,
        }),
        inversion: form.inversion,
      }
      const r = await fetch('/api/asesoria-suiza-trabajo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!r.ok) {
        const body = await r.json().catch(() => ({}))
        throw new Error(body.error || `Error ${r.status}`)
      }
      const base = owner === 'portillo' ? '/suizatrabajo' : '/trabajosuiza'
      try {
        sessionStorage.setItem('suiza_trabajo_answers', JSON.stringify(payload))
      } catch (_) { /* sessionStorage puede estar bloqueado en incognito */ }
      navigate(`${base}/thx`, { state: { answers: payload } })
    } catch (err) {
      setSubmitError(err.message || 'No se pudo enviar. Intenta de nuevo.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Shell>
      {/* HEADER */}
      <header style={{
        borderBottom: `1px solid ${C.line}`,
        background: C.bgOverlay, backdropFilter: 'blur(12px)',
        position: 'sticky', top: 0, zIndex: 50,
      }}>
        <div style={{
          maxWidth: 1180, margin: '0 auto', padding: '18px 24px',
          display: 'flex', alignItems: 'center', gap: 16, justifyContent: 'space-between', flexWrap: 'wrap',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8, background: C.red, color: '#000',
              display: 'grid', placeItems: 'center',
              fontFamily: MONO, fontSize: 12, fontWeight: 700,
            }}>OB</div>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 15, letterSpacing: '-0.02em' }}>
              Trabajo Suiza
              <span style={{ marginLeft: 8, fontWeight: 500, color: C.muted, fontSize: 13 }}>· Asesoría profesional</span>
            </div>
          </div>
          <div style={{
            padding: '7px 14px', borderRadius: 999,
            background: '#15A34A20', color: '#86EFAC',
            fontFamily: MONO, fontSize: 11, letterSpacing: '0.1em',
            textTransform: 'uppercase', fontWeight: 700,
            display: 'inline-flex', alignItems: 'center', gap: 8,
            border: '1px solid #15A34A40',
          }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#15A34A', animation: 'pulse-ring 2s ease-out infinite' }} />
            Acompañamiento real · Plazas limitadas
          </div>
        </div>
      </header>

      {/* HERO */}
      <section style={{ padding: '48px 24px 0', maxWidth: 820, margin: '0 auto' }}>
        <motion.div
          variants={stagger} initial="hidden" animate="show"
          style={{ padding: '32px 0 48px', textAlign: 'center' }}
        >
          <motion.h1 variants={fadeUp} style={{
            fontFamily: FONT, fontWeight: 700,
            fontSize: 'clamp(34px, 5vw, 56px)',
            lineHeight: 1.05, letterSpacing: '-0.03em',
            color: C.ink, margin: 0,
          }}>
            Establécete en <em style={{ fontStyle: 'italic', fontWeight: 500, color: C.red }}>Suiza</em> con un camino claro.
          </motion.h1>
          <motion.p variants={fadeUp} style={{
            fontFamily: FONT, fontSize: 18, lineHeight: 1.55,
            color: C.ink2, marginTop: 22, marginLeft: 'auto', marginRight: 'auto', maxWidth: 620,
          }}>
            Tanto si estás en España preparando el salto como si ya estás aquí
            atascado con papeles, trabajo o idioma — te acompañamos paso a paso
            hasta que estés <b style={{ color: C.ink }}>estable y operativo</b>.
            Cuéntanos tu situación.
          </motion.p>
          <motion.div variants={fadeUp} style={{
            marginTop: 28, display: 'flex', gap: 22, flexWrap: 'wrap', justifyContent: 'center',
            fontFamily: MONO, fontSize: 11, color: C.muted,
            letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>
            <span>✓ Diagnóstico personalizado</span>
            <span>✓ Plan según tu situación</span>
            <span>✓ Respuesta en 48 h</span>
          </motion.div>
          <motion.a variants={fadeUp} href="#form" style={{
            display: 'inline-flex', marginTop: 32, alignItems: 'center',
            padding: '14px 22px', borderRadius: 10,
            background: C.red, color: '#000',
            fontFamily: FONT, fontSize: 13.5, fontWeight: 700,
            letterSpacing: '0.04em', textTransform: 'uppercase',
            textDecoration: 'none',
            boxShadow: '0 10px 30px -10px rgba(245,197,24,0.5)',
          }}>
            Empezar diagnóstico <span style={{ marginLeft: 10 }}>↓</span>
          </motion.a>
        </motion.div>
      </section>

      {/* FORMULARIO */}
      <section id="form" style={{ padding: '0 24px 64px', maxWidth: 720, margin: '0 auto' }}>
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{
            padding: '32px 28px', background: C.bgAccent,
            border: `1px solid ${C.line}`, borderRadius: 18,
            boxShadow: '0 20px 40px -28px rgba(0,0,0,0.5)',
          }}
        >
          <SectionTitle n="01" label="Datos de contacto" />
          <Field required label="Nombre y apellidos" value={form.nombre}
            onChange={v => upd('nombre', v)} placeholder="Juan Pérez García" error={errors.nombre} />
          <Field required type="tel" label="Teléfono / WhatsApp" value={form.telefono}
            onChange={v => upd('telefono', v)} placeholder="+34 600 000 000" error={errors.telefono} />

          <SectionTitle n="02" label="Tu situación" />
          <RadioGroup
            label="¿Dónde te encuentras actualmente?"
            required value={form.ubicacion} options={UBICACION_OPTS}
            onChange={v => upd('ubicacion', v)} error={errors.ubicacion}
          />

          <AnimatePresence mode="wait">
            {form.ubicacion === 'spain' && (
              <motion.div key="spain"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <SectionTitle n="03" label="Tu salto a Suiza" />
                <TextArea required
                  label="¿Por qué quieres irte a Suiza?"
                  hint="Cuéntanos brevemente tu situación"
                  value={form.motivo} onChange={v => upd('motivo', v)} error={errors.motivo}
                  placeholder="Ej: estoy estancado profesionalmente, busco un cambio para mi familia, quiero crecer en mi sector..."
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
              <motion.div key="switzerland"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <SectionTitle n="03" label="Tu situación en Suiza" />
                <RadioGroup
                  label="¿Cuánto tiempo llevas en Suiza?"
                  required value={form.tiempo_en_suiza} options={TIEMPO_EN_SUIZA_OPTS}
                  onChange={v => upd('tiempo_en_suiza', v)} error={errors.tiempo_en_suiza}
                />
                <TextArea required
                  label="¿Cuál es tu situación actual?"
                  hint="Cuéntanos brevemente — trabajo, papeles, alojamiento"
                  value={form.situacion_actual} onChange={v => upd('situacion_actual', v)} error={errors.situacion_actual}
                  placeholder="Ej: llegué hace 4 meses, sin permiso aún, vivo en Airbnb temporal y trabajo informal en hostelería..."
                />
                <CheckboxGroup
                  label="¿Qué es lo que más te complica ahora mismo?"
                  hint="Puedes marcar varias"
                  required values={form.problemas} options={PROBLEMAS_OPTS}
                  onToggle={toggleProblema} error={errors.problemas}
                />
                <RadioGroup
                  label="¿Cómo de urgente es tu situación?"
                  required value={form.urgencia} options={URGENCIA_OPTS}
                  onChange={v => upd('urgencia', v)} error={errors.urgencia}
                />
              </motion.div>
            )}

            {form.ubicacion && (
              <motion.div key="comun"
                initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 }}
              >
                <SectionTitle n="04" label="Compromiso" />
                <RadioGroup
                  label={form.ubicacion === 'spain'
                    ? '¿Estás en posición de invertir en tu proceso de establecimiento?'
                    : '¿Estás en posición de invertir en estabilizarte aquí?'}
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
            }}>
              {submitError}
            </div>
          )}

          <button type="submit" disabled={submitting || !form.ubicacion} style={{
            marginTop: 28, width: '100%',
            padding: '16px 22px', borderRadius: 12,
            background: (submitting || !form.ubicacion) ? C.muted : C.red, color: '#000',
            border: 'none',
            fontFamily: FONT, fontSize: 14, fontWeight: 700,
            letterSpacing: '0.05em', textTransform: 'uppercase',
            cursor: (submitting || !form.ubicacion) ? 'wait' : 'pointer',
            boxShadow: '0 12px 30px -14px rgba(245,197,24,0.55)',
            opacity: form.ubicacion ? 1 : 0.6,
          }}>
            {submitting ? 'Enviando…' : 'Enviar diagnóstico'}
            {!submitting && <span style={{ marginLeft: 10 }}>→</span>}
          </button>

          <div style={{
            marginTop: 16, textAlign: 'center',
            fontFamily: MONO, fontSize: 11,
            color: C.muted, letterSpacing: '0.06em', textTransform: 'uppercase',
          }}>
            🔒 Tus datos se tratan con confidencialidad
          </div>
        </motion.form>
      </section>

      <MinimalFooter />
    </Shell>
  )
}

function MinimalFooter() {
  const year = new Date().getFullYear()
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
      }}>
        © {year} · Proceso de selección confidencial
      </div>
    </footer>
  )
}

function SectionTitle({ n, label }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 10,
      margin: '26px 0 14px', paddingBottom: 10,
      borderBottom: `1px solid ${C.line}`,
    }}>
      <span style={{
        fontFamily: MONO, fontSize: 11, color: C.red,
        letterSpacing: '0.12em', fontWeight: 700,
      }}>{n}</span>
      <span style={{
        fontFamily: FONT, fontSize: 13.5, fontWeight: 600,
        color: C.ink, letterSpacing: '-0.005em', textTransform: 'uppercase',
      }}>{label}</span>
    </div>
  )
}

function Field({ label, value, onChange, placeholder, type = 'text', required, error }) {
  return (
    <div style={{ marginBottom: 16 }} data-err={error ? 1 : 0}>
      <label style={labelStyle}>
        {label} {required && <span style={{ color: C.red }}>*</span>}
      </label>
      <input
        type={type} value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%', marginTop: 8,
          padding: '13px 15px', borderRadius: 10,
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
    <div style={{ marginBottom: 18 }} data-err={error ? 1 : 0}>
      <label style={labelStyle}>
        {label} {required && <span style={{ color: C.red }}>*</span>}
      </label>
      {hint && <div style={hintStyle}>{hint}</div>}
      <textarea
        value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder} rows={3}
        style={{
          width: '100%', marginTop: 8,
          padding: '13px 15px', borderRadius: 10,
          border: `1.5px solid ${error ? '#EF4444' : C.line}`,
          background: C.bg, color: C.ink,
          fontFamily: FONT, fontSize: 15, outline: 'none',
          resize: 'vertical',
        }}
      />
      {error && <div style={errStyle}>{error}</div>}
    </div>
  )
}

function RadioGroup({ label, options, value, onChange, required, error, hint }) {
  return (
    <div style={{ marginBottom: 18 }} data-err={error ? 1 : 0}>
      <label style={labelStyle}>
        {label} {required && <span style={{ color: C.red }}>*</span>}
      </label>
      {hint && <div style={hintStyle}>{hint}</div>}
      <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
        {options.map(opt => {
          const selected = value === opt.key
          return (
            <label key={opt.key} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
              border: `1.5px solid ${selected ? C.red : C.line}`,
              background: selected ? C.redSoft : C.bg,
              borderRadius: 10, cursor: 'pointer',
              transition: 'border-color .12s, background .12s',
            }}>
              <input type="radio" checked={selected}
                onChange={() => onChange(opt.key)}
                style={{ display: 'none' }} />
              <span style={{
                width: 18, height: 18, borderRadius: 999,
                border: `2px solid ${selected ? C.red : C.lineStrong}`,
                display: 'grid', placeItems: 'center', flexShrink: 0,
                background: selected ? C.red : 'transparent',
              }}>
                {selected && <span style={{ width: 6, height: 6, borderRadius: 999, background: '#000' }} />}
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

function CheckboxGroup({ label, options, values, onToggle, required, error, hint }) {
  return (
    <div style={{ marginBottom: 18 }} data-err={error ? 1 : 0}>
      <label style={labelStyle}>
        {label} {required && <span style={{ color: C.red }}>*</span>}
      </label>
      {hint && <div style={hintStyle}>{hint}</div>}
      <div style={{ display: 'grid', gap: 8, marginTop: 10 }}>
        {options.map(opt => {
          const selected = values.includes(opt.key)
          return (
            <label key={opt.key} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '12px 14px',
              border: `1.5px solid ${selected ? C.red : C.line}`,
              background: selected ? C.redSoft : C.bg,
              borderRadius: 10, cursor: 'pointer',
              transition: 'border-color .12s, background .12s',
            }}>
              <input type="checkbox" checked={selected}
                onChange={() => onToggle(opt.key)}
                style={{ display: 'none' }} />
              <span style={{
                width: 18, height: 18, borderRadius: 4,
                border: `2px solid ${selected ? C.red : C.lineStrong}`,
                display: 'grid', placeItems: 'center', flexShrink: 0,
                background: selected ? C.red : 'transparent',
              }}>
                {selected && <span style={{ color: '#000', fontSize: 12, fontWeight: 800, lineHeight: 1 }}>✓</span>}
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

function YesNo({ label, value, onChange, required, error, hint }) {
  return (
    <div style={{ marginBottom: 16 }} data-err={error ? 1 : 0}>
      <label style={labelStyle}>
        {label} {required && <span style={{ color: C.red }}>*</span>}
      </label>
      {hint && <div style={hintStyle}>{hint}</div>}
      <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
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

const errStyle = {
  marginTop: 6, fontFamily: FONT, fontSize: 12, color: '#FCA5A5',
}
