import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { C, FONT, MONO, Shell } from '../../shared/theme'

// Replay landing — placeholder hasta que haya grabación.
// Cuando exista, leer la URL del vídeo desde /api/marketing-assets
// (info_producto_assets, type=replay_video, owner, product=webinar).

export default function WebinarReplay({ owner = 'portillo' }) {
  const basePath = owner === 'lukas' ? '/LukasWebinar' : '/AsesoriaSuizaWebinar'
  const [videoUrl, setVideoUrl] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    document.title = 'Replay del Webinar Suiza'
  }, [])

  useEffect(() => {
    let cancelled = false
    fetch(`/api/marketing-assets?owner=${owner}&type=replay_video&product=webinar`)
      .then(r => r.ok ? r.json() : null)
      .then(d => { if (!cancelled) setVideoUrl(d?.url || null) })
      .catch(() => {})
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [owner])

  return (
    <Shell>
      <section style={{ padding: '48px 24px 24px', maxWidth: 980, margin: '0 auto' }}>
        <h1 style={{
          fontFamily: FONT, fontWeight: 700,
          fontSize: 'clamp(28px, 4.5vw, 48px)',
          lineHeight: 1.1, letterSpacing: '-0.03em',
          color: C.ink, margin: 0,
        }}>
          Replay del <em style={{ fontStyle: 'italic', fontWeight: 500, color: C.red }}>Webinar Suiza</em>
        </h1>
        <p style={{
          marginTop: 14, fontFamily: FONT, fontSize: 17, lineHeight: 1.55,
          color: C.ink2, maxWidth: 620,
        }}>
          ¿Te lo perdiste en directo? Aquí tienes la grabación íntegra del
          webinar. Tras verlo, agenda una llamada con nosotros para diseñar
          tu camino concreto.
        </p>
      </section>

      <section style={{ padding: '0 24px 24px', maxWidth: 980, margin: '0 auto' }}>
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}
          style={{
            position: 'relative', width: '100%', aspectRatio: '16/9',
            background: C.bgAccent, border: `1px solid ${C.line}`,
            borderRadius: 16, overflow: 'hidden',
            display: 'grid', placeItems: 'center',
          }}
        >
          {videoUrl ? (
            // Soporta YouTube/Vimeo embed o mp4 directo.
            videoUrl.includes('youtube') || videoUrl.includes('youtu.be') || videoUrl.includes('vimeo') ? (
              <iframe
                src={videoUrl} title="Replay Webinar Suiza"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                style={{ width: '100%', height: '100%', border: 0 }}
              />
            ) : (
              <video src={videoUrl} controls style={{ width: '100%', height: '100%' }} />
            )
          ) : (
            <div style={{ textAlign: 'center', padding: 24 }}>
              <div style={{
                fontFamily: MONO, fontSize: 11, color: C.muted,
                letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700,
              }}>{loading ? 'Cargando…' : 'Replay aún no disponible'}</div>
              <div style={{ marginTop: 12, fontFamily: FONT, fontSize: 16, color: C.ink2 }}>
                {loading
                  ? ' '
                  : 'Cuando publiquemos la grabación verás aquí el vídeo del directo.'}
              </div>
            </div>
          )}
        </motion.div>
      </section>

      <section style={{ padding: '12px 24px 64px', maxWidth: 980, margin: '0 auto', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
        <Link to={`${basePath}/agendar`} style={ctaPrimary}>
          Agendar llamada con un asesor →
        </Link>
        <Link to={`${basePath}/con-trabajo`} style={ctaSecondary}>
          Ya tengo trabajo — continuar establecimiento
        </Link>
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

const ctaPrimary = {
  padding: '14px 22px', borderRadius: 12,
  background: C.red, color: '#000',
  fontFamily: FONT, fontSize: 13.5, fontWeight: 700,
  letterSpacing: '0.04em', textTransform: 'uppercase',
  textDecoration: 'none',
}
const ctaSecondary = {
  padding: '14px 22px', borderRadius: 12,
  background: 'transparent', color: C.ink2,
  border: `1.5px solid ${C.line}`,
  fontFamily: FONT, fontSize: 13.5, fontWeight: 700,
  letterSpacing: '0.04em', textTransform: 'uppercase',
  textDecoration: 'none',
}
