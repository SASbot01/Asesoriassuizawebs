import { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { C, FONT, MONO, Shell } from '../../shared/theme'

// URL de la comunidad WhatsApp — pendiente de cargar real desde
// info_producto_assets. Hasta entonces: placeholder configurable por env.
const COMUNIDAD_WA_URL_FALLBACK = 'https://chat.whatsapp.com/PENDIENTE'

// Lead magnet "sin trabajo aún" → flow /suizatrabajo (form rápido + listado
// de empresas con email directo, personalizado a la respuesta del usuario).
const LEAD_MAGNET_URL_FALLBACK = '/suizatrabajo'

export default function WebinarThx({ owner = 'portillo' }) {
  const basePath = owner === 'lukas' ? '/LukasWebinar' : '/AsesoriaSuizaWebinar'
  const [params] = useSearchParams()
  const ubicacion = params.get('u') // 'spain' | 'switzerland'

  const [comunidadUrl, setComunidadUrl] = useState(COMUNIDAD_WA_URL_FALLBACK)

  useEffect(() => {
    document.title = '¡Plaza reservada! · Webinar Suiza'
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch(`/api/marketing-assets?owner=${owner}&type=community_whatsapp&product=webinar`)
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (!cancelled && d?.url) setComunidadUrl(d.url) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [owner])

  return (
    <Shell>
      <section style={{ padding: '64px 24px 32px', maxWidth: 740, margin: '0 auto', textAlign: 'center' }}>
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
          <Pill>Plaza reservada</Pill>

          <h1 style={{
            fontFamily: FONT, fontWeight: 700,
            fontSize: 'clamp(30px, 4.5vw, 48px)',
            lineHeight: 1.1, letterSpacing: '-0.03em',
            color: C.ink, margin: '12px 0 0',
          }}>
            ¡Listo! Te esperamos en el webinar.
          </h1>

          <p style={{
            fontFamily: FONT, fontSize: 17, lineHeight: 1.55,
            color: C.ink2, marginTop: 18, maxWidth: 560,
            marginLeft: 'auto', marginRight: 'auto',
          }}>
            Te enviamos los detalles por email. Mientras tanto, entra a la
            comunidad de WhatsApp para no perderte nada y recibir el enlace
            del directo.
          </p>

          <a href={comunidadUrl} target="_blank" rel="noreferrer" style={{
            marginTop: 22, display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '14px 22px', borderRadius: 12,
            background: '#15A34A', color: '#fff',
            fontFamily: FONT, fontSize: 14, fontWeight: 700,
            letterSpacing: '0.04em', textTransform: 'uppercase',
            textDecoration: 'none',
          }}>
            Entrar a la comunidad de WhatsApp →
          </a>
        </motion.div>
      </section>

      <section style={{ padding: '24px 24px 64px', maxWidth: 760, margin: '0 auto' }}>
        <div style={{
          marginBottom: 14, paddingBottom: 10,
          borderBottom: `1px solid ${C.line}`,
        }}>
          <span style={{
            fontFamily: MONO, fontSize: 11, color: C.muted,
            letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700,
          }}>Mientras llega el webinar — ¿cuál es tu situación?</span>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14,
        }}>
          {/* Sin trabajo → lead magnet (form + listado empresas) */}
          <a href={LEAD_MAGNET_URL_FALLBACK} target="_blank" rel="noreferrer" style={cardStyle}>
            <div style={{
              fontFamily: MONO, fontSize: 11, color: C.red,
              letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 700,
            }}>Aún no tengo trabajo en Suiza</div>
            <h3 style={cardTitleStyle}>Lista de empresas que reclutan ya</h3>
            <p style={cardBodyStyle}>
              Rellena el diagnóstico y desbloqueas <b>49 empresas con email directo</b> en
              Zúrich (RRHH, hotelería, gastronomía, logística, agencias…) con botón para
              enviar tu CV con un click.
            </p>
            <span style={ctaStyle}>Ver mis empresas →</span>
          </a>

          {/* Con trabajo → form establecimiento */}
          <Link to={`${basePath}/con-trabajo`} style={cardStyle}>
            <div style={{
              fontFamily: MONO, fontSize: 11, color: C.red,
              letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 700,
            }}>Ya tengo o estoy a punto de tenerlo</div>
            <h3 style={cardTitleStyle}>Avanza con tu establecimiento</h3>
            <p style={cardBodyStyle}>
              Cuéntanos los datos del trabajo y, si lo tienes, sube tu
              <b> Anmeldebestätigung</b>. Te montamos el plan de papeles y
              alojamiento.
            </p>
            <span style={ctaStyle}>Continuar →</span>
          </Link>
        </div>
      </section>

      <footer style={{ borderTop: `1px solid ${C.line}`, padding: '28px 24px 36px', background: C.bg }}>
        <div style={{
          maxWidth: 1180, margin: '0 auto',
          fontFamily: MONO, fontSize: 11, color: C.muted,
          letterSpacing: '0.06em', textTransform: 'uppercase',
          textAlign: 'center',
        }}>© {new Date().getFullYear()} · Webinar Suiza</div>
      </footer>
    </Shell>
  )
}

function Pill({ children }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 10,
      padding: '8px 16px', borderRadius: 999,
      background: '#15A34A15', color: '#15A34A',
      fontFamily: MONO, fontSize: 11,
      letterSpacing: '0.12em', textTransform: 'uppercase',
      fontWeight: 700,
    }}>
      <span style={{
        width: 18, height: 18, borderRadius: 999,
        background: '#15A34A', color: '#fff',
        display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 800,
      }}>✓</span>
      {children}
    </div>
  )
}

const cardStyle = {
  display: 'flex', flexDirection: 'column', gap: 10,
  padding: '22px 22px',
  background: C.bgAccent, border: `1px solid ${C.line}`,
  borderRadius: 16, textDecoration: 'none',
  transition: 'border-color .12s, transform .12s',
}
const cardTitleStyle = {
  margin: 0, fontFamily: FONT, fontSize: 19, fontWeight: 700,
  color: C.ink, letterSpacing: '-0.01em',
}
const cardBodyStyle = {
  margin: 0, fontFamily: FONT, fontSize: 14.5, lineHeight: 1.55, color: C.ink2,
}
const ctaStyle = {
  marginTop: 'auto', paddingTop: 8,
  fontFamily: FONT, fontSize: 13.5, fontWeight: 700,
  color: C.red, letterSpacing: '0.04em', textTransform: 'uppercase',
}
