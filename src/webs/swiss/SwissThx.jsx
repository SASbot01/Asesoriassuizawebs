import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'
import { C, FONT, Shell, Header, Footer, fadeUp, stagger } from '../../shared/theme'
import { Pill, ProgressBar, VideoEmbed, Mountains } from './swissUi'
import { getSwissConfig } from './swissConfig'

export default function SwissThx({ owner = 'portillo' }) {
  const cfg = getSwissConfig(owner)
  const T = cfg.thx

  useEffect(() => { document.title = T.docTitle }, [T.docTitle])

  return (
    <Shell>
      <ProgressBar done>{T.progress}</ProgressBar>
      <Header owner={owner} ctaLabel="Inicio" ctaTo={cfg.routes.landing} />

      {/* HERO + VÍDEO */}
      <section style={{ padding: '40px 24px 0', maxWidth: 920, margin: '0 auto' }}>
        <motion.div variants={stagger} initial="hidden" animate="show" style={{ textAlign: 'center' }}>
          <motion.div variants={fadeUp} style={{ marginBottom: 18 }}><Pill>{T.pill}</Pill></motion.div>
          <motion.h1 variants={fadeUp} style={{
            fontFamily: FONT, fontWeight: 800, fontSize: 'clamp(26px, 4.4vw, 44px)',
            lineHeight: 1.1, letterSpacing: '-0.03em', color: C.ink, margin: 0,
          }}>
            {T.title}
          </motion.h1>
          <motion.p variants={fadeUp} style={{
            fontFamily: FONT, fontSize: 'clamp(15px, 2.1vw, 18px)', lineHeight: 1.6,
            color: C.ink2, margin: '18px auto 0', maxWidth: 640,
          }}>
            {T.subtitle}
          </motion.p>
          <motion.div variants={fadeUp} style={{ marginTop: 30 }}>
            <VideoEmbed url={T.videoUrl} overlay={T.videoOverlay} label="Cómo prepararte" />
          </motion.div>
        </motion.div>
      </section>

      {/* CHECKLIST */}
      <section style={{ padding: '64px 24px', maxWidth: 980, margin: '0 auto' }}>
        <h2 style={{ fontFamily: FONT, fontWeight: 700, fontSize: 'clamp(22px, 3vw, 30px)', letterSpacing: '-0.02em', color: C.ink, textAlign: 'center', margin: '0 0 32px' }}>{T.pointsTitle}</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 16 }}>
          {T.points.map((p, i) => (
            <motion.div key={p.t}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }} transition={{ duration: 0.4, delay: i * 0.07 }}
              style={{ background: C.bgAccent, border: `1px solid ${C.line}`, borderRadius: 16, padding: '24px 22px' }}>
              <span style={{ display: 'inline-grid', placeItems: 'center', width: 30, height: 30, borderRadius: 8, background: C.redSoft, border: `1px solid ${C.red}`, color: C.red, marginBottom: 12 }}>
                <Check size={16} strokeWidth={2.4} />
              </span>
              <div style={{ fontFamily: FONT, fontSize: 17, fontWeight: 700, color: C.ink, lineHeight: 1.3, marginBottom: 10, letterSpacing: '-0.01em' }}>{p.t}</div>
              <p style={{ fontFamily: FONT, fontSize: 14.5, lineHeight: 1.55, color: C.ink2, margin: 0 }}>{p.b}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* REFUERZO */}
      <section style={{ padding: '0 24px 64px', maxWidth: 760, margin: '0 auto' }}>
        <div style={{ background: C.bgAccent, border: `1px solid ${C.line}`, borderRadius: 20, padding: 'clamp(24px, 4vw, 36px)', textAlign: 'center' }}>
          <Mountains height={42} opacity={0.7} />
          <p style={{ fontFamily: FONT, fontSize: 16.5, lineHeight: 1.65, color: C.ink, margin: '16px 0 0', fontWeight: 500 }}>{T.refuerzo}</p>
        </div>
      </section>

      <Footer />
    </Shell>
  )
}
