import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { C, FONT, MONO, Shell } from '../../shared/theme'

const ESTADO_OPTS = [
  { key: 'recien', text: 'Lo conseguí hace poco' },
  { key: 'tiempo', text: 'Llevo un tiempo trabajando' },
  { key: 'pronto', text: 'Lo consigo en los próximos días' },
]

export default function WebinarConTrabajo({ owner = 'portillo' }) {
  const navigate = useNavigate()
  const basePath = owner === 'lukas' ? '/LukasWebinar' : '/AsesoriaSuizaWebinar'

  const [form, setForm] = useState({
    nombre: '', email: '', telefono: '',
    empresa: '', ciudad_suiza: '', fecha_inicio: '',
    estado_trabajo: '',
  })
  const [anmeldung, setAnmeldung] = useState(null) // { name, type, base64 }
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [success, setSuccess] = useState(false)

  useEffect(() => {
    document.title = 'Establecimiento en Suiza · Datos del trabajo'
  }, [])

  const upd = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(er => ({ ...er, [k]: undefined })) }

  function onFile(ev) {
    const f = ev.target.files?.[0]
    if (!f) { setAnmeldung(null); return }
    if (f.size > 6 * 1024 * 1024) {
      setErrors(e => ({ ...e, anmeldung: 'Máximo 6 MB' }))
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      const b64 = String(reader.result || '').split(',')[1] || ''
      setAnmeldung({ name: f.name, type: f.type, base64: b64 })
      setErrors(e => ({ ...e, anmeldung: undefined }))
    }
    reader.readAsDataURL(f)
  }

  function validate() {
    const e = {}
    if (!form.nombre.trim())   e.nombre = 'Tu nombre'
    if (!form.email.trim())    e.email = 'Tu email'
    if (!form.telefono.trim()) e.telefono = 'Tu teléfono'
    if (!form.estado_trabajo)  e.estado_trabajo = 'Selecciona el estado'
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
      const r = await fetch('/api/asesoria-suiza-webinar?action=establecimiento', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          owner,
          ...form,
          anmeldung_base64: anmeldung?.base64 || null,
          anmeldung_name:   anmeldung?.name   || null,
          anmeldung_type:   anmeldung?.type   || null,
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
          }}>Datos recibidos</h1>
          <p style={{ marginTop: 16, fontFamily: FONT, fontSize: 16, color: C.ink2, lineHeight: 1.55 }}>
            Tu caso entra en el flujo de establecimiento. Te contactamos en
            las próximas <b style={{ color: C.ink }}>48 horas</b> con los pasos
            siguientes — papeles, alojamiento y onboarding.
          </p>
          <a href={basePath} style={{
            display: 'inline-flex', marginTop: 28,
            padding: '12px 20px', borderRadius: 10,
            background: C.red, color: '#000',
            fontFamily: FONT, fontSize: 13.5, fontWeight: 700,
            letterSpacing: '0.04em', textTransform: 'uppercase',
            textDecoration: 'none',
          }}>Volver al webinar</a>
        </section>
      </Shell>
    )
  }

  return (
    <Shell>
      <section style={{ padding: '48px 24px 24px', maxWidth: 720, margin: '0 auto' }}>
        <h1 style={{
          fontFamily: FONT, fontWeight: 700,
          fontSize: 'clamp(28px, 4vw, 42px)',
          lineHeight: 1.1, letterSpacing: '-0.03em',
          color: C.ink, margin: 0,
        }}>Cuéntanos los datos del trabajo</h1>
        <p style={{ marginTop: 14, fontFamily: FONT, fontSize: 16, color: C.ink2, lineHeight: 1.55 }}>
          Si ya tienes <b style={{ color: C.ink }}>Anmeldebestätigung</b>, súbelo —
          aceleramos los siguientes pasos.
        </p>
      </section>

      <section style={{ padding: '0 24px 64px', maxWidth: 640, margin: '0 auto' }}>
        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{
            padding: '26px 24px',
            background: C.bgAccent, border: `1px solid ${C.line}`,
            borderRadius: 16,
          }}
        >
          <Field required label="Nombre y apellidos" value={form.nombre}
            onChange={v => upd('nombre', v)} error={errors.nombre} />
          <Field required type="email" label="Email" value={form.email}
            onChange={v => upd('email', v)} error={errors.email} />
          <Field required type="tel" label="Teléfono / WhatsApp" value={form.telefono}
            onChange={v => upd('telefono', v)} error={errors.telefono} />
          <Field label="Empresa" value={form.empresa}
            onChange={v => upd('empresa', v)} placeholder="Nombre de la empresa" />
          <Field label="Ciudad en Suiza" value={form.ciudad_suiza}
            onChange={v => upd('ciudad_suiza', v)} placeholder="Zúrich, Ginebra, Berna…" />
          <Field type="date" label="Fecha de inicio" value={form.fecha_inicio}
            onChange={v => upd('fecha_inicio', v)} />

          <RadioGroup
            label="Estado del trabajo"
            required value={form.estado_trabajo} options={ESTADO_OPTS}
            onChange={v => upd('estado_trabajo', v)} error={errors.estado_trabajo}
          />

          <div style={{ marginTop: 18 }}>
            <label style={labelStyle}>
              Anmeldebestätigung (opcional)
            </label>
            <div style={{ marginTop: 4, fontSize: 12, color: C.muted, fontStyle: 'italic' }}>
              Si ya tienes el registro de domicilio en Suiza, subélo aquí (PDF o imagen, máx. 6 MB).
            </div>
            <input type="file" accept="application/pdf,image/*" onChange={onFile}
              style={{ marginTop: 10, fontFamily: FONT, fontSize: 13.5, color: C.ink2 }} />
            {anmeldung && (
              <div style={{ marginTop: 8, fontFamily: MONO, fontSize: 12, color: '#86EFAC' }}>
                ✓ {anmeldung.name}
              </div>
            )}
            {errors.anmeldung && <div style={errStyle}>{errors.anmeldung}</div>}
          </div>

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
          }}>{submitting ? 'Enviando…' : 'Enviar datos →'}</button>
        </motion.form>
      </section>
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
    <div style={{ marginTop: 14, marginBottom: 4 }}>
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

const labelStyle = {
  display: 'block',
  fontFamily: FONT, fontSize: 13, fontWeight: 600,
  color: C.ink, letterSpacing: '-0.005em',
}
const errStyle = { marginTop: 6, fontFamily: FONT, fontSize: 12, color: '#FCA5A5' }
