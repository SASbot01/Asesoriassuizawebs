import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { C, FONT, MONO, Shell, Header, Footer } from '../../shared/theme'
import CvBuilder from './CvBuilder.jsx'

export default function GuiaThx({ owner = 'portillo' }) {
  useEffect(() => {
    document.title = '¡Listo! Construye tu CV suizo · Swiss Consulting'
  }, [])

  return (
    <Shell>
      <Header current="thx" owner={owner} />

      <section style={{
        padding: '40px 24px 24px',
        maxWidth: 980, margin: '0 auto',
      }}>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{ textAlign: 'center', marginBottom: 24 }}
        >
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 10,
            padding: '7px 14px', borderRadius: 999,
            background: '#15A34A15', color: '#15A34A',
            fontFamily: MONO, fontSize: 11,
            letterSpacing: '0.12em', textTransform: 'uppercase',
            fontWeight: 700, marginBottom: 16,
          }}>
            <span style={{
              width: 16, height: 16, borderRadius: 999,
              background: '#15A34A', color: '#fff',
              display: 'grid', placeItems: 'center', fontSize: 10, fontWeight: 800,
            }}>✓</span>
            Guía enviada — revisa tu correo
          </div>

          <h1 style={{
            fontFamily: FONT, fontWeight: 700,
            fontSize: 'clamp(26px, 4vw, 40px)',
            lineHeight: 1.1, letterSpacing: '-0.028em',
            color: C.ink, margin: 0,
          }}>
            Tu CV para Suiza, listo en <em style={{ fontStyle: 'italic', fontWeight: 500 }}>3 minutos</em>.
          </h1>
          <p style={{
            fontFamily: FONT, fontSize: 15.5, lineHeight: 1.55,
            color: C.muted, marginTop: 12, maxWidth: 620, marginInline: 'auto',
          }}>
            Elige plantilla, responde unas preguntas y descárgalo en PDF.
            La guía completa con tips y plantillas adicionales está en tu email
            (mira <b>Spam</b> si no aparece).
          </p>
        </motion.div>

        <CvBuilder owner={owner} />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          style={{
            marginTop: 28, textAlign: 'center',
            fontFamily: MONO, fontSize: 11,
            color: C.muted, letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          ¿Prefieres saltar al método? <Link to="/AsesoriaSuiza" style={{ color: C.ink, textDecoration: 'underline', marginLeft: 4 }}>Ver hoja de ruta →</Link>
        </motion.div>
      </section>

      <Footer />
    </Shell>
  )
}
