import { Link } from 'react-router-dom'

// Índice de todas las webs/funnels de Asesoría Suiza.
// Cada bloque corresponde a una carpeta bajo src/webs/.
const GROUPS = [
  {
    folder: 'src/webs/guia',
    title: 'Guía (Lead Magnet)',
    accent: '#D82828',
    desc: 'Landing + formulario + thank-you. Captura de leads para el manual de CV suizo y el directorio de agencias.',
    webs: [
      { label: 'Guía · Portillo', routes: ['/AsesoriaSuizaGuia', '/AsesoriaSuizaGuia/form', '/AsesoriaSuizaGuia/thx'] },
      { label: 'Guía · Lukas', routes: ['/LukasGuia', '/LukasGuia/form', '/LukasGuia/thx'] },
    ],
  },
  {
    folder: 'src/webs/vsl',
    title: 'VSL · Método Estratégico',
    accent: '#0B0B0C',
    desc: 'Video Sales Letter con la hoja de ruta. Destino de la thank-you de la guía.',
    webs: [
      { label: 'VSL', routes: ['/AsesoriaSuiza'] },
    ],
  },
  {
    folder: 'src/webs/trabajo',
    title: 'Trabajo Construcción Suiza',
    accent: '#F5C518',
    desc: 'Landing + formulario de candidatura para obras en Suiza. El CV se reenvía por email.',
    webs: [
      { label: 'Trabajo · Portillo', routes: ['/suizatrabajo', '/suizatrabajo/thx'] },
      { label: 'Trabajo · Lukas', routes: ['/trabajosuiza', '/trabajosuiza/thx'] },
    ],
  },
  {
    folder: 'src/webs/webinar',
    title: 'Webinar',
    accent: '#3B82F6',
    desc: 'Registro, agendado, thank-you, replay y variante con trabajo.',
    webs: [
      { label: 'Webinar · Portillo', routes: ['/AsesoriaSuizaWebinar', '/AsesoriaSuizaWebinar/agendar', '/AsesoriaSuizaWebinar/thx', '/AsesoriaSuizaWebinar/con-trabajo', '/AsesoriaSuizaWebinar/replay'] },
      { label: 'Webinar · Lukas', routes: ['/LukasWebinar', '/LukasWebinar/agendar', '/LukasWebinar/thx', '/LukasWebinar/con-trabajo', '/LukasWebinar/replay'] },
    ],
  },
  {
    folder: 'src/webs/swiss',
    title: 'Swiss Consulting (test de viabilidad)',
    accent: '#EF4444',
    desc: 'Funnel test/diagnóstico → reserva. Portillo (consulting) y Lukas (seguros).',
    webs: [
      { label: 'Swiss Consulting · Portillo', routes: ['/swiss-consulting', '/swiss-consulting/diagnostico', '/swiss-consulting/reservada'] },
      { label: 'Swiss Seguros · Lukas', routes: ['/swiss-seguros', '/swiss-seguros/diagnostico', '/swiss-seguros/reservada'] },
    ],
  },
]

export default function Home() {
  return (
    <div style={{
      minHeight: '100vh', background: '#0a0a0b', color: '#fafafa',
      fontFamily: "-apple-system,BlinkMacSystemFont,'Inter',system-ui,sans-serif",
      padding: '48px 24px 80px',
    }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: 800, letterSpacing: '-0.03em' }}>
          Asesoría Suiza · Webs
        </h1>
        <p style={{ margin: '10px 0 36px', color: '#a1a1aa', fontSize: 15, maxWidth: 680, lineHeight: 1.55 }}>
          Todas las webs/funnels de Swiss Consulting (Portillo &amp; Lukas). Cada una vive en su
          propia carpeta bajo <code style={code}>src/webs/</code>. Haz clic en una ruta para abrirla.
        </p>

        <div style={{ display: 'grid', gap: 18, gridTemplateColumns: 'repeat(auto-fit,minmax(420px,1fr))' }}>
          {GROUPS.map(g => (
            <div key={g.folder} style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
              borderRadius: 16, padding: 22,
            }}>
              <div style={{
                display: 'inline-block', padding: '3px 9px', borderRadius: 6,
                fontFamily: 'monospace', fontSize: 11, marginBottom: 10,
                color: g.accent, background: `${g.accent}1f`, border: `1px solid ${g.accent}40`,
              }}>{g.folder}</div>
              <h2 style={{ margin: '0 0 6px', fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em' }}>{g.title}</h2>
              <p style={{ margin: '0 0 16px', color: '#a1a1aa', fontSize: 13.5, lineHeight: 1.5 }}>{g.desc}</p>

              {g.webs.map(w => (
                <div key={w.label} style={{ marginBottom: 14 }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#e4e4e7', marginBottom: 6 }}>{w.label}</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {w.routes.map(r => (
                      <Link key={r} to={r} style={{
                        padding: '5px 10px', borderRadius: 6,
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        color: '#d4d4d8', textDecoration: 'none',
                        fontFamily: 'monospace', fontSize: 11.5,
                      }}>{r}</Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

const code = {
  padding: '2px 6px', borderRadius: 4,
  background: 'rgba(255,255,255,0.08)', fontFamily: 'monospace', fontSize: 13,
}
