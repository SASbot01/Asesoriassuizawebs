import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, X, Volume2 } from 'lucide-react'
import { C, FONT, MONO } from '../../shared/theme'

// Pequeña cruz suiza (cuadro rojo, cruz blanca) — acento de marca para bullets.
export function SwissCross({ size = 18 }) {
  const bar = size * 0.18
  return (
    <span style={{
      position: 'relative', display: 'inline-block',
      width: size, height: size, borderRadius: size * 0.18,
      background: C.red, flexShrink: 0,
    }} aria-hidden>
      <span style={{ position: 'absolute', top: '50%', left: '22%', right: '22%', height: bar, transform: 'translateY(-50%)', background: '#fff', borderRadius: 1 }} />
      <span style={{ position: 'absolute', left: '50%', top: '22%', bottom: '22%', width: bar, transform: 'translateX(-50%)', background: '#fff', borderRadius: 1 }} />
    </span>
  )
}

// Silueta de montañas (motivo del logo) como separador decorativo.
export function Mountains({ height = 48, opacity = 0.5 }) {
  return (
    <svg viewBox="0 0 240 60" width="100%" height={height} preserveAspectRatio="xMidYMax meet" style={{ display: 'block', opacity }} aria-hidden>
      <path d="M0 60 L48 22 L78 40 L120 8 L168 40 L200 26 L240 60 Z" fill="none" stroke={C.alpine} strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M96 24 L120 8 L144 24 L132 24 L120 16 L108 24 Z" fill={C.alpine} opacity="0.9" />
    </svg>
  )
}

export function Pill({ children }) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: '7px 16px', borderRadius: 999,
      border: `1px solid ${C.red}`, background: C.redSoft,
      fontFamily: MONO, fontSize: 11.5, color: C.red,
      letterSpacing: '0.1em', textTransform: 'uppercase', fontWeight: 600,
    }}>
      {children}
    </div>
  )
}

export function ProgressBar({ children, done = false }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9,
      padding: '10px 18px', background: C.bgAccent,
      borderBottom: `1px solid ${C.line}`,
      fontFamily: MONO, fontSize: 12, color: C.ink2,
      letterSpacing: '0.04em',
    }}>
      <span style={{
        width: 9, height: 9, borderRadius: '50%',
        background: done ? '#3FB871' : C.red,
        boxShadow: `0 0 0 4px ${done ? 'rgba(63,184,113,0.15)' : C.redSoft}`,
      }} />
      {children}
    </div>
  )
}

export const ctaPrimary = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 10,
  padding: '15px 26px', borderRadius: 12,
  background: C.red, color: '#fff',
  fontFamily: FONT, fontSize: 15, fontWeight: 700,
  letterSpacing: '0.01em', textDecoration: 'none',
  border: 'none', cursor: 'pointer',
  boxShadow: '0 14px 34px -12px rgba(224,30,38,0.55)',
  transition: 'transform .15s, box-shadow .15s, opacity .15s',
}

// Vídeo con poster + overlay "activar sonido". Si hay `url`, al pulsar embebe
// el iframe con autoplay; si no, muestra el poster con aviso de pendiente.
export function VideoEmbed({ url, overlay = 'Pulse aquí para activar el sonido', label = 'Vídeo' }) {
  const [playing, setPlaying] = useState(false)
  const canPlay = Boolean(url)
  const embedSrc = canPlay
    ? url + (url.includes('?') ? '&' : '?') + 'autoplay=1'
    : ''

  return (
    <div style={{
      position: 'relative', width: '100%', aspectRatio: '16 / 9',
      borderRadius: 16, overflow: 'hidden',
      border: `1px solid ${C.line}`, background: '#000',
      boxShadow: '0 30px 70px -30px rgba(0,0,0,0.6)',
    }}>
      {playing && canPlay ? (
        <iframe
          src={embedSrc}
          title={label}
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
        />
      ) : (
        <button
          type="button"
          onClick={() => canPlay && setPlaying(true)}
          style={{
            position: 'absolute', inset: 0, width: '100%', height: '100%',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16,
            background: 'radial-gradient(circle at 50% 40%, #1a1a1a 0%, #000 75%)',
            border: 'none', cursor: canPlay ? 'pointer' : 'default', color: '#fff',
          }}
        >
          <span style={{
            width: 72, height: 72, borderRadius: '50%',
            background: C.red, display: 'grid', placeItems: 'center',
            boxShadow: '0 0 0 0 rgba(224,30,38,0.5)', animation: 'pulse-ring 2.4s infinite',
          }}>
            <Play size={30} fill="#fff" stroke="none" style={{ marginLeft: 4 }} />
          </span>
          <span style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            fontFamily: FONT, fontSize: 14, color: '#fff', opacity: 0.92,
          }}>
            <Volume2 size={16} /> {canPlay ? overlay : 'Vídeo pendiente de subir'}
          </span>
        </button>
      )}
    </div>
  )
}

// Popup de calendario GHL. Si `url` está vacía, muestra aviso de pendiente.
export function GhlCalendarModal({ open, onClose, url, title = 'Reserva tu llamada' }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position: 'fixed', inset: 0, zIndex: 200,
            background: 'rgba(0,0,0,0.72)', backdropFilter: 'blur(4px)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16,
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%', maxWidth: 760, maxHeight: '90vh',
              background: C.bg, border: `1px solid ${C.lineStrong}`,
              borderRadius: 18, overflow: 'hidden',
              display: 'flex', flexDirection: 'column',
            }}
          >
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '14px 18px', borderBottom: `1px solid ${C.line}`,
            }}>
              <span style={{ fontFamily: FONT, fontWeight: 600, fontSize: 15, color: C.ink }}>{title}</span>
              <button
                type="button" onClick={onClose} aria-label="Cerrar"
                style={{ background: 'transparent', border: 'none', color: C.muted, cursor: 'pointer', padding: 4, display: 'grid', placeItems: 'center' }}
              >
                <X size={20} />
              </button>
            </div>
            {url ? (
              <iframe
                src={url}
                title={title}
                style={{ width: '100%', height: '70vh', border: 0, background: '#fff' }}
              />
            ) : (
              <div style={{ padding: '48px 28px', textAlign: 'center' }}>
                <div style={{ fontFamily: FONT, fontSize: 17, fontWeight: 600, color: C.ink, marginBottom: 10 }}>
                  Calendario en configuración
                </div>
                <p style={{ fontFamily: FONT, fontSize: 14.5, lineHeight: 1.6, color: C.ink2, maxWidth: 420, margin: '0 auto' }}>
                  El sistema de reserva se está terminando de conectar. Si quieres
                  reservar ya, escríbenos y te pasamos un hueco a mano.
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
