import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { CalendarCheck, ShieldCheck } from 'lucide-react'
import { C, FONT, Shell, Header, Footer, fadeUp, stagger } from '../../shared/theme'
import { Pill, ProgressBar, VideoEmbed, GhlCalendarModal, ctaPrimary } from './swissUi'
import { getSwissConfig } from './swissConfig'

export default function SwissVsl({ owner = 'portillo' }) {
  const cfg = getSwissConfig(owner)
  const V = cfg.vsl
  const [calOpen, setCalOpen] = useState(false)

  useEffect(() => { document.title = V.docTitle }, [V.docTitle])

  return (
    <Shell>
      <ProgressBar>{V.progress}</ProgressBar>
      <Header owner={owner} ctaLabel="Reservar" ctaTo={cfg.routes.landing} />

      {/* HERO + VÍDEO */}
      <section style={{ padding: '40px 24px 0', maxWidth: 920, margin: '0 auto' }}>
        <motion.div variants={stagger} initial="hidden" animate="show" style={{ textAlign: 'center' }}>
          <motion.div variants={fadeUp} style={{ marginBottom: 18 }}><Pill>{V.pill}</Pill></motion.div>
          <motion.h1 variants={fadeUp} style={{
            fontFamily: FONT, fontWeight: 800, fontSize: 'clamp(28px, 4.6vw, 46px)',
            lineHeight: 1.1, letterSpacing: '-0.03em', color: C.ink, margin: 0,
          }}>
            {V.title.map((line, i) => <span key={i} style={{ display: 'block' }}>{line}</span>)}
          </motion.h1>
          <motion.p variants={fadeUp} style={{
            fontFamily: FONT, fontSize: 'clamp(15px, 2.1vw, 18px)', lineHeight: 1.6,
            color: C.ink2, margin: '18px auto 0', maxWidth: 660,
          }}>
            {V.subtitle}
          </motion.p>
          <motion.div variants={fadeUp} style={{ marginTop: 30 }}>
            <VideoEmbed url={V.videoUrl} overlay={V.videoOverlay} label="Diagnóstico" />
          </motion.div>
        </motion.div>
      </section>

      {/* RESERVA */}
      <section style={{ padding: '56px 24px 0', maxWidth: 820, margin: '0 auto' }}>
        <div style={{
          background: C.bgAccent, border: `1px solid ${C.red}`, borderRadius: 22,
          padding: 'clamp(26px, 4.5vw, 40px)', textAlign: 'center',
        }}>
          <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 'clamp(22px, 3.2vw, 32px)', letterSpacing: '-0.02em', color: C.ink, margin: 0 }}>{V.reservaTitle}</h2>
          <p style={{ fontFamily: FONT, fontSize: 16, lineHeight: 1.6, color: C.ink2, margin: '14px auto 0', maxWidth: 580 }}>{V.reservaText}</p>
          <button type="button" onClick={() => setCalOpen(true)} style={{ ...ctaPrimary, marginTop: 26 }}>
            <CalendarCheck size={18} /> {V.reservaCta}
          </button>
          <div style={{ fontFamily: FONT, fontSize: 13, color: C.muted, marginTop: 14 }}>{V.reservaMicro}</div>
        </div>
      </section>

      {/* EN LA LLAMADA / CITA VAMOS A VER */}
      <section style={{ padding: '64px 24px', maxWidth: 980, margin: '0 auto' }}>
        <h2 style={{ fontFamily: FONT, fontWeight: 700, fontSize: 'clamp(22px, 3vw, 30px)', letterSpacing: '-0.02em', color: C.ink, textAlign: 'center', margin: '0 0 32px' }}>{V.pointsTitle}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
          {V.points.map((p, i) => (
            <motion.div key={p.t}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4, delay: i * 0.07 }}
              style={{ background: C.bgAccent, border: `1px solid ${C.line}`, borderRadius: 16, padding: '24px 22px' }}>
              <div style={{ fontFamily: FONT, fontSize: 12, fontWeight: 700, color: C.red, marginBottom: 12 }}>{String(i + 1).padStart(2, '0')}</div>
              <div style={{ fontFamily: FONT, fontSize: 17, fontWeight: 700, color: C.ink, lineHeight: 1.3, marginBottom: 10, letterSpacing: '-0.01em' }}>{p.t}</div>
              <p style={{ fontFamily: FONT, fontSize: 14.5, lineHeight: 1.55, color: C.ink2, margin: 0 }}>{p.b}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* GARANTÍA */}
      <section style={{ padding: '0 24px 72px', maxWidth: 820, margin: '0 auto' }}>
        <div style={{ background: C.bgAccent, border: `1px solid ${C.line}`, borderRadius: 20, padding: 'clamp(24px, 4vw, 36px)', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 14 }}>
            <ShieldCheck size={22} color={C.red} />
            <span style={{ fontFamily: FONT, fontWeight: 700, fontSize: 20, color: C.ink, letterSpacing: '-0.01em' }}>{V.garantiaTitle}</span>
          </div>
          <p style={{ fontFamily: FONT, fontSize: 16, lineHeight: 1.65, color: C.ink2, margin: 0 }}>{V.garantia}</p>
        </div>
      </section>

      <Footer />

      <GhlCalendarModal open={calOpen} onClose={() => setCalOpen(false)} url={cfg.ghlCalendarUrl} title={V.reservaCta} />
    </Shell>
  )
}
