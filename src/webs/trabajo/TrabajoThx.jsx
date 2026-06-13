import { useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { C, FONT, MONO, Shell } from '../../shared/theme'
import {
  SECCIONES,
  inferirPerfil,
  seccionesParaPerfil,
  copyPerfil,
} from '../../shared/suiza-empresas'

const TIP_DEFAULT = (
  'Envía siempre CV y carta en PDF. Horario óptimo: lunes-jueves entre 08:00 y 09:30 (hora suiza). ' +
  'Asunto en alemán: "Bewerbung als [Puesto] – [Tu nombre]".'
)

export default function TrabajoThx() {
  const location = useLocation()

  // Recupera las respuestas del form: prioridad a router state (navegación
  // directa post-submit) y fallback a sessionStorage (refresh / vuelta).
  const answers = useMemo(() => {
    const fromState = location.state?.answers
    if (fromState && typeof fromState === 'object') return fromState
    if (typeof window !== 'undefined') {
      try {
        const raw = sessionStorage.getItem('suiza_trabajo_answers')
        if (raw) return JSON.parse(raw)
      } catch (_) { /* noop */ }
    }
    return null
  }, [location.state])

  const perfil = useMemo(() => inferirPerfil(answers || {}), [answers])
  const ordenadas = useMemo(() => seccionesParaPerfil(perfil), [perfil])
  const totalEmpresas = useMemo(
    () => SECCIONES.reduce((acc, s) => acc + s.empresas.length, 0),
    [],
  )

  const nombre = answers?.nombre || ''

  useEffect(() => {
    document.title = '¡Candidatura enviada! · Trabajo Suiza'
  }, [])

  return (
    <Shell>
      <section style={{ padding: '64px 24px 24px', maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '8px 16px', borderRadius: 999,
            background: '#15A34A15', color: '#15A34A',
            fontFamily: MONO, fontSize: 11,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            fontWeight: 700, marginBottom: 26,
          }}>
            <span style={{
              width: 18, height: 18, borderRadius: 999,
              background: '#15A34A', color: '#fff',
              display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 800,
            }}>✓</span>
            Diagnóstico recibido
          </div>

          <h1 style={{
            fontFamily: FONT, fontWeight: 700,
            fontSize: 'clamp(30px, 4.5vw, 48px)',
            lineHeight: 1.1, letterSpacing: '-0.03em',
            color: C.ink, margin: 0,
          }}>
            {nombre ? `${nombre.split(' ')[0]}, ya tienes el mapa.` : 'Ya tienes el mapa.'}
          </h1>

          <p style={{
            fontFamily: FONT, fontSize: 17, lineHeight: 1.55,
            color: C.ink2, marginTop: 22, maxWidth: 600,
            marginLeft: 'auto', marginRight: 'auto',
          }}>
            {copyPerfil(perfil)} <br/>
            Aquí abajo tienes <b style={{ color: C.ink }}>{totalEmpresas} empresas con email directo</b>.
            Pulsa <b style={{ color: C.ink }}>Enviar currículum</b> en cada una y se te abre Gmail con el destinatario ya puesto — adjuntas tu CV y listo.
          </p>

          <div style={{
            marginTop: 22,
            display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '8px 14px', borderRadius: 999,
            background: C.bgAccent, border: `1px solid ${C.line}`,
            fontFamily: MONO, fontSize: 11, color: C.muted,
            letterSpacing: '0.08em', textTransform: 'uppercase',
          }}>
            <span style={{ color: C.red, fontWeight: 700 }}>Tu perfil:</span>
            {perfilLabel(perfil)}
          </div>
        </motion.div>
      </section>

      <section style={{ padding: '24px 24px 24px', maxWidth: 920, margin: '0 auto' }}>
        <div style={{
          padding: '16px 18px', borderRadius: 12,
          background: C.bgAccent, border: `1px solid ${C.line}`,
          display: 'flex', alignItems: 'flex-start', gap: 12,
        }}>
          <div style={{
            width: 28, height: 28, flexShrink: 0,
            borderRadius: 8, background: C.redSoft, color: C.red,
            display: 'grid', placeItems: 'center',
            fontFamily: MONO, fontSize: 14, fontWeight: 800,
          }}>!</div>
          <div style={{ fontFamily: FONT, fontSize: 13.5, color: C.ink2, lineHeight: 1.55 }}>
            <b style={{ color: C.ink }}>Cómo aplicar bien:</b> {TIP_DEFAULT}
          </div>
        </div>
      </section>

      <section style={{ padding: '8px 24px 64px', maxWidth: 920, margin: '0 auto' }}>
        {ordenadas.map((sec, idx) => (
          <SeccionBlock
            key={sec.key}
            seccion={sec}
            destacada={idx === 0 || (idx === 1 && sec.perfiles.includes(perfil))}
            answers={answers}
          />
        ))}
      </section>

      <footer style={{
        borderTop: `1px solid ${C.line}`,
        padding: '28px 24px 36px', background: C.bg,
      }}>
        <div style={{
          maxWidth: 1180, margin: '0 auto',
          fontFamily: MONO, fontSize: 11, color: C.muted,
          letterSpacing: '0.06em', textTransform: 'uppercase',
          textAlign: 'center', lineHeight: 1.6,
        }}>
          © {new Date().getFullYear()} · Documento creado por Lukas Acedo y Alejandro Portillo<br/>
          Asesores de seguros en Suiza · +41 78 247 52 64 (Lukas) · +41 77 207 61 81 (Alejandro)
        </div>
      </footer>
    </Shell>
  )
}

function perfilLabel(p) {
  if (p === 'urgente_simple') return 'Entrada rápida'
  if (p === 'cualificado')   return 'Cualificado · RRHH directo'
  return 'Estable y operativo'
}

function SeccionBlock({ seccion, destacada, answers }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      style={{ marginTop: 28 }}
    >
      <div style={{
        padding: '14px 18px', borderRadius: 12,
        background: destacada ? `${seccion.color}18` : C.bgAccent,
        border: `1px solid ${destacada ? seccion.color : C.line}`,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap',
      }}>
        <div>
          <div style={{
            fontFamily: FONT, fontSize: 16, fontWeight: 700, color: C.ink,
            letterSpacing: '-0.01em',
          }}>
            {seccion.label}
          </div>
          <div style={{
            marginTop: 4, fontFamily: FONT, fontSize: 13, color: C.ink2,
          }}>
            {seccion.descripcion}
          </div>
        </div>
        <div style={{
          padding: '6px 12px', borderRadius: 999,
          background: seccion.color, color: '#000',
          fontFamily: MONO, fontSize: 11, fontWeight: 700,
          letterSpacing: '0.06em', textTransform: 'uppercase',
        }}>
          {seccion.empresas.length} {seccion.empresas.length === 1 ? 'empresa' : 'empresas'}
        </div>
      </div>

      <div style={{ marginTop: 10, display: 'grid', gap: 8 }}>
        {seccion.empresas.map((e, i) => (
          <EmpresaRow key={e.email + i} empresa={e} answers={answers} />
        ))}
      </div>
    </motion.section>
  )
}

function EmpresaRow({ empresa, answers }) {
  const nombre = answers?.nombre || ''
  const subject = encodeURIComponent(`Bewerbung – ${nombre || 'Candidatura'}`)
  const body = encodeURIComponent(buildBody(empresa, answers))
  const mailto = `mailto:${empresa.email}?subject=${subject}&body=${body}`
  const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(empresa.email)}&su=${subject}&body=${body}`

  return (
    <article style={{
      padding: '12px 16px',
      background: C.bgAccent, border: `1px solid ${C.line}`,
      borderRadius: 10,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      gap: 12, flexWrap: 'wrap',
    }}>
      <div style={{ minWidth: 220, flex: '1 1 280px' }}>
        <div style={{
          fontFamily: FONT, fontSize: 14.5, fontWeight: 600, color: C.ink,
          letterSpacing: '-0.005em',
        }}>{empresa.empresa}</div>
        <div style={{
          marginTop: 2, fontFamily: MONO, fontSize: 12, color: C.muted,
          letterSpacing: '0.02em', wordBreak: 'break-all',
        }}>{empresa.email}{empresa.tipo ? ` · ${empresa.tipo}` : ''}</div>
      </div>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
        <a href={gmail} target="_blank" rel="noreferrer" style={ctaPrimary}>
          Enviar por Gmail →
        </a>
        <a href={mailto} style={ctaSecondary}>
          Mail nativo
        </a>
      </div>
    </article>
  )
}

function buildBody(empresa, answers) {
  const nombre = answers?.nombre || '[Tu nombre]'
  const ubicacionTxt = answers?.ubicacion === 'switzerland'
    ? 'Estoy ya en Suiza y'
    : 'Estoy en España preparando mi llegada a Suiza y'

  return (
    `Hallo ${empresa.empresa},\n\n` +
    `Mein Name ist ${nombre}. ${ubicacionTxt} me interesa formar parte de su equipo.\n\n` +
    `Adjunto mi currículum en PDF. Estaría encantad@ de mantener una breve conversación si encaja con sus vacantes actuales.\n\n` +
    `[Escribe aquí 1-2 líneas adicionales personalizadas]\n\n` +
    `Vielen Dank für Ihre Zeit.\n` +
    `Mit freundlichen Grüßen,\n` +
    `${nombre}\n`
  )
}

const ctaPrimary = {
  display: 'inline-flex', alignItems: 'center',
  padding: '9px 14px', borderRadius: 8,
  background: C.red, color: '#000',
  fontFamily: FONT, fontSize: 13, fontWeight: 700,
  letterSpacing: '0.04em', textTransform: 'uppercase',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
}

const ctaSecondary = {
  display: 'inline-flex', alignItems: 'center',
  padding: '9px 12px', borderRadius: 8,
  background: 'transparent', color: C.ink2,
  fontFamily: FONT, fontSize: 12.5, fontWeight: 600,
  letterSpacing: '0.04em',
  textDecoration: 'none',
  border: `1px solid ${C.line}`,
  whiteSpace: 'nowrap',
}
