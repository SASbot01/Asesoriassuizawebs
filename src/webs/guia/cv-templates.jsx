// 6 plantillas de CV suizo. Cada una recibe `data` y devuelve un layout A4 listo
// para print (window.print). Los estilos inline usan unidades absolutas (mm/pt)
// para que el render sea consistente en pantalla y en el PDF.
//
// i18n: los labels de las secciones se traducen según data.lang ('es'|'en'|'de').
// El contenido (perfil, experiencia, idiomas, etc.) lo escribe el user en el
// idioma que prefiera — el builder no traduce, sólo cambia los headers.

export const I18N = {
  es: {
    profile: 'Perfil profesional', experience: 'Experiencia', education: 'Formación',
    languages: 'Idiomas', skills: 'Habilidades', references: 'Referencias',
    contact: 'Contacto', data: 'Datos', summary: 'Perfil',
    expertise: 'Áreas de expertise', career: 'Trayectoria',
    education_full: 'Formación académica', summary_exec: 'Síntesis ejecutiva',
    present: 'Actualidad', born: 'Nac.', nationality: 'Nacionalidad', permit: 'Permiso',
    photo: 'Foto',
  },
  en: {
    profile: 'Professional profile', experience: 'Experience', education: 'Education',
    languages: 'Languages', skills: 'Skills', references: 'References',
    contact: 'Contact', data: 'Personal data', summary: 'Profile',
    expertise: 'Expertise', career: 'Career path',
    education_full: 'Academic background', summary_exec: 'Executive summary',
    present: 'Present', born: 'Born', nationality: 'Nationality', permit: 'Permit',
    photo: 'Photo',
  },
  de: {
    profile: 'Berufliches Profil', experience: 'Berufserfahrung', education: 'Ausbildung',
    languages: 'Sprachen', skills: 'Fähigkeiten', references: 'Referenzen',
    contact: 'Kontakt', data: 'Persönliche Daten', summary: 'Profil',
    expertise: 'Fachgebiete', career: 'Werdegang',
    education_full: 'Akademische Ausbildung', summary_exec: 'Zusammenfassung',
    present: 'Heute', born: 'Geb.', nationality: 'Nationalität', permit: 'Bewilligung',
    photo: 'Foto',
  },
  fr: {
    profile: 'Profil professionnel', experience: 'Expérience', education: 'Formation',
    languages: 'Langues', skills: 'Compétences', references: 'Références',
    contact: 'Contact', data: 'Données personnelles', summary: 'Profil',
    expertise: 'Domaines d\'expertise', career: 'Parcours',
    education_full: 'Formation académique', summary_exec: 'Synthèse exécutive',
    present: 'Présent', born: 'Né(e)', nationality: 'Nationalité', permit: 'Permis',
    photo: 'Photo',
  },
}

const T = (data) => I18N[data?.lang] || I18N.es

const A4 = {
  width: '210mm',
  minHeight: '297mm',
  background: '#fff',
  color: '#111',
  margin: '0 auto',
  fontFamily: 'Inter, -apple-system, sans-serif',
  fontSize: '10.5pt',
  lineHeight: 1.45,
  boxShadow: '0 12px 40px -16px rgba(0,0,0,0.25)',
  WebkitPrintColorAdjust: 'exact',
  printColorAdjust: 'exact',
  position: 'relative',
}

const MONOG = { fontFamily: 'Inter, sans-serif', letterSpacing: '0.04em', textTransform: 'uppercase', fontSize: '8pt', fontWeight: 600, color: '#666' }

export const TEMPLATES = [
  { id: 'klassik',   name: 'Klassik',     vibe: 'Banca, finance, Big Pharma', accent: '#0F2D52' },
  { id: 'modern',    name: 'Modern',      vibe: 'Tech, startups, marketing',  accent: '#1466FF' },
  { id: 'pure',      name: 'Pure',        vibe: 'Diseño, comunicación',       accent: '#000000' },
  { id: 'sidebar',   name: 'Sidebar',     vibe: 'Operaciones, logística',     accent: '#2C3E50' },
  { id: 'executive', name: 'Executive',   vibe: 'Director, senior, C-level',  accent: '#7A1F1F' },
  { id: 'compact',   name: 'Compact',     vibe: 'Healthcare, oficios, HORECA', accent: '#0E6B45' },
]

export function CvPreview({ data }) {
  const T = data.template || 'klassik'
  if (T === 'klassik')   return <Klassik data={data} />
  if (T === 'modern')    return <Modern data={data} />
  if (T === 'pure')      return <Pure data={data} />
  if (T === 'sidebar')   return <Sidebar data={data} />
  if (T === 'executive') return <Executive data={data} />
  if (T === 'compact')   return <Compact data={data} />
  return <Klassik data={data} />
}

// ─────────── helpers comunes ───────────

function fmtRange(start, end, t) {
  if (!start && !end) return ''
  return `${start || '?'} — ${end || (t ? t.present : 'Actualidad')}`
}

function Photo({ src, size = 110, radius = 6, t }) {
  if (!src) return (
    <div style={{ width: size, height: size * 1.2, borderRadius: radius, background: '#E5E5E5', display: 'grid', placeItems: 'center', color: '#999', fontSize: 10 }}>
      {t?.photo || 'Foto'}
    </div>
  )
  return <img src={src} alt="" style={{ width: size, height: size * 1.2, objectFit: 'cover', borderRadius: radius }} />
}

function Section({ title, accent = '#111', children, dense = false }) {
  return (
    <section style={{ marginBottom: dense ? 12 : 16 }}>
      <h3 style={{ ...MONOG, color: accent, margin: '0 0 8px', borderBottom: `1px solid ${accent}30`, paddingBottom: 4 }}>{title}</h3>
      {children}
    </section>
  )
}

function ExpEntry({ e, accent, t }) {
  return (
    <div style={{ marginBottom: 9 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ fontWeight: 700, fontSize: '10.5pt' }}>{e.role || '—'}</div>
        <div style={{ fontSize: '9pt', color: '#666', whiteSpace: 'nowrap' }}>{fmtRange(e.startDate, e.endDate, t)}</div>
      </div>
      <div style={{ fontSize: '10pt', color: accent, fontWeight: 500, marginBottom: 3 }}>{e.company}{e.location ? ` · ${e.location}` : ''}</div>
      {e.description && <div style={{ whiteSpace: 'pre-wrap', fontSize: '9.5pt', color: '#333' }}>{e.description}</div>}
    </div>
  )
}

function EduEntry({ e, t }) {
  return (
    <div style={{ marginBottom: 7 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ fontWeight: 600 }}>{e.degree}</div>
        <div style={{ fontSize: '9pt', color: '#666', whiteSpace: 'nowrap' }}>{fmtRange(e.startDate, e.endDate, t)}</div>
      </div>
      <div style={{ fontSize: '10pt', color: '#444' }}>{e.school}</div>
    </div>
  )
}

function LangBar({ lang, accent }) {
  const levels = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  const idx = levels.indexOf((lang.level || '').toUpperCase())
  const filled = idx >= 0 ? idx + 1 : 0
  return (
    <div style={{ marginBottom: 5 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9.5pt', marginBottom: 2 }}>
        <span style={{ fontWeight: 500 }}>{lang.name}</span>
        <span style={{ color: '#666' }}>{lang.level || '—'}</span>
      </div>
      <div style={{ display: 'flex', gap: 2 }}>
        {levels.map((_, i) => (
          <div key={i} style={{ flex: 1, height: 4, background: i < filled ? accent : '#E5E5E5', borderRadius: 1 }} />
        ))}
      </div>
    </div>
  )
}

// ─────────── Plantilla 1: KLASSIK ───────────
function Klassik({ data }) {
  const t = T(data)
  const accent = '#0F2D52'
  return (
    <div style={{ ...A4, padding: '16mm 18mm', fontFamily: 'Georgia, serif' }}>
      <header style={{ display: 'flex', gap: 16, alignItems: 'flex-start', borderBottom: `2px solid ${accent}`, paddingBottom: 14, marginBottom: 16 }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: '24pt', letterSpacing: '-0.01em', color: accent }}>{data.fullName || 'Tu nombre'}</h1>
          <div style={{ marginTop: 4, fontSize: '12pt', color: '#444', fontStyle: 'italic' }}>{data.profession || '—'}</div>
          <div style={{ marginTop: 8, fontSize: '9.5pt', color: '#555', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {data.email && <span>✉ {data.email}</span>}
            {data.phone && <span>☎ {data.phone}</span>}
            {data.location && <span>📍 {data.location}</span>}
          </div>
        </div>
        <Photo src={data.photo} size={95} t={t} />
      </header>
      <div style={{ display: 'flex', gap: 16, marginBottom: 12, fontSize: '9.5pt', color: '#555', flexWrap: 'wrap' }}>
        {data.birthDate && <span><b>{t.born}:</b> {data.birthDate}</span>}
        {data.nationality && <span><b>{t.nationality}:</b> {data.nationality}</span>}
        {data.permit && <span><b>{t.permit}:</b> {data.permit}</span>}
      </div>
      {data.summary && <Section title={t.profile} accent={accent}><p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{data.summary}</p></Section>}
      {data.experience?.length > 0 && <Section title={t.experience} accent={accent}>{data.experience.map((e, i) => <ExpEntry key={i} e={e} accent={accent} t={t} />)}</Section>}
      {data.education?.length > 0 && <Section title={t.education} accent={accent}>{data.education.map((e, i) => <EduEntry key={i} e={e} t={t} />)}</Section>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {data.languages?.length > 0 && <Section title={t.languages} accent={accent}>{data.languages.map((l, i) => <LangBar key={i} lang={l} accent={accent} />)}</Section>}
        {data.skills?.length > 0 && <Section title={t.skills} accent={accent}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {data.skills.map((s, i) => <span key={i} style={{ padding: '3px 8px', background: `${accent}15`, color: accent, borderRadius: 3, fontSize: '9pt' }}>{s}</span>)}
          </div>
        </Section>}
      </div>
      {data.references?.length > 0 && <Section title={t.references} accent={accent}>
        {data.references.map((r, i) => <div key={i} style={{ marginBottom: 5, fontSize: '9.5pt' }}><b>{r.name}</b> — {r.role}{r.contact ? ` · ${r.contact}` : ''}</div>)}
      </Section>}
    </div>
  )
}

// ─────────── Plantilla 2: MODERN ───────────
function Modern({ data }) {
  const t = T(data)
  const accent = '#1466FF'
  return (
    <div style={{ ...A4, padding: '14mm 16mm' }}>
      <header style={{ display: 'flex', gap: 16, alignItems: 'center', marginBottom: 14 }}>
        <Photo src={data.photo} size={90} radius={999} t={t} />
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: '22pt', fontWeight: 800, letterSpacing: '-0.025em' }}>{data.fullName || 'Tu nombre'}</h1>
          <div style={{ marginTop: 2, fontSize: '12pt', color: accent, fontWeight: 600 }}>{data.profession || '—'}</div>
          <div style={{ marginTop: 6, fontSize: '9pt', color: '#555', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            {data.email && <span>{data.email}</span>}
            {data.phone && <span>· {data.phone}</span>}
            {data.location && <span>· {data.location}</span>}
            {data.permit && <span>· {t.permit} {data.permit}</span>}
          </div>
        </div>
      </header>
      {data.summary && <p style={{ margin: '0 0 14px', padding: '10px 14px', borderLeft: `3px solid ${accent}`, background: `${accent}08`, fontSize: '10pt', whiteSpace: 'pre-wrap' }}>{data.summary}</p>}
      {data.experience?.length > 0 && <Section title={t.experience} accent={accent}>{data.experience.map((e, i) => <ExpEntry key={i} e={e} accent={accent} t={t} />)}</Section>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {data.education?.length > 0 && <Section title={t.education} accent={accent}>{data.education.map((e, i) => <EduEntry key={i} e={e} t={t} />)}</Section>}
        {data.languages?.length > 0 && <Section title={t.languages} accent={accent}>{data.languages.map((l, i) => <LangBar key={i} lang={l} accent={accent} />)}</Section>}
      </div>
      {data.skills?.length > 0 && <Section title={t.skills} accent={accent}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {data.skills.map((s, i) => <span key={i} style={{ padding: '4px 10px', background: accent, color: '#fff', borderRadius: 999, fontSize: '9pt', fontWeight: 500 }}>{s}</span>)}
        </div>
      </Section>}
      {data.references?.length > 0 && <Section title={t.references} accent={accent}>
        {data.references.map((r, i) => <div key={i} style={{ marginBottom: 4, fontSize: '9.5pt' }}><b>{r.name}</b> — {r.role}{r.contact ? ` · ${r.contact}` : ''}</div>)}
      </Section>}
    </div>
  )
}

// ─────────── Plantilla 3: PURE ───────────
function Pure({ data }) {
  const t = T(data)
  const accent = '#000'
  return (
    <div style={{ ...A4, padding: '20mm 22mm', fontFamily: 'Inter, sans-serif' }}>
      <header style={{ marginBottom: 18 }}>
        <div style={{ display: 'flex', gap: 18, alignItems: 'flex-end' }}>
          {data.photo && <Photo src={data.photo} size={70} radius={3} t={t} />}
          <div style={{ flex: 1 }}>
            <h1 style={{ margin: 0, fontSize: '32pt', fontWeight: 200, letterSpacing: '-0.04em', lineHeight: 1 }}>{data.fullName || 'Tu nombre'}</h1>
            <div style={{ marginTop: 6, fontSize: '11pt', textTransform: 'uppercase', letterSpacing: '0.18em', color: '#444' }}>{data.profession || '—'}</div>
          </div>
        </div>
        <div style={{ marginTop: 12, paddingTop: 10, borderTop: '1px solid #000', fontSize: '9.5pt', color: '#444', display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          {data.email && <span>{data.email}</span>}{data.phone && <span>{data.phone}</span>}{data.location && <span>{data.location}</span>}
          {data.birthDate && <span>{data.birthDate}</span>}{data.nationality && <span>{data.nationality}</span>}{data.permit && <span>{t.permit} {data.permit}</span>}
        </div>
      </header>
      {data.summary && <p style={{ margin: '0 0 18px', fontSize: '11pt', fontStyle: 'italic', color: '#333', whiteSpace: 'pre-wrap' }}>{data.summary}</p>}
      {data.experience?.length > 0 && <Section title={t.experience} accent={accent}>{data.experience.map((e, i) => <ExpEntry key={i} e={e} accent={accent} t={t} />)}</Section>}
      {data.education?.length > 0 && <Section title={t.education} accent={accent}>{data.education.map((e, i) => <EduEntry key={i} e={e} t={t} />)}</Section>}
      {data.languages?.length > 0 && <Section title={t.languages} accent={accent}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0 16px' }}>{data.languages.map((l, i) => <LangBar key={i} lang={l} accent={accent} />)}</div>
      </Section>}
      {data.skills?.length > 0 && <Section title={t.skills} accent={accent}>
        <div style={{ fontSize: '10pt', lineHeight: 1.7 }}>{data.skills.join(' · ')}</div>
      </Section>}
      {data.references?.length > 0 && <Section title={t.references} accent={accent}>{data.references.map((r, i) => <div key={i} style={{ marginBottom: 4, fontSize: '9.5pt' }}><b>{r.name}</b> — {r.role}{r.contact ? ` · ${r.contact}` : ''}</div>)}</Section>}
    </div>
  )
}

// ─────────── Plantilla 4: SIDEBAR ───────────
function Sidebar({ data }) {
  const t = T(data)
  const accent = '#2C3E50'
  return (
    <div style={{ ...A4, display: 'flex', padding: 0 }}>
      <aside style={{ width: '70mm', background: accent, color: '#fff', padding: '16mm 12mm' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 18 }}>
          <Photo src={data.photo} size={100} radius={999} t={t} />
        </div>
        <h1 style={{ margin: 0, fontSize: '17pt', fontWeight: 700, lineHeight: 1.1, textAlign: 'center' }}>{data.fullName || 'Tu nombre'}</h1>
        <div style={{ textAlign: 'center', marginTop: 4, fontSize: '10pt', color: '#CCD6E0' }}>{data.profession || '—'}</div>

        <div style={{ marginTop: 18, fontSize: '9pt', color: '#E0E6EC' }}>
          <h4 style={{ ...MONOG, color: '#FFD740', borderBottom: '1px solid #FFD740', paddingBottom: 4, marginBottom: 6 }}>{t.contact}</h4>
          {data.email && <div style={{ marginBottom: 3 }}>✉ {data.email}</div>}
          {data.phone && <div style={{ marginBottom: 3 }}>☎ {data.phone}</div>}
          {data.location && <div style={{ marginBottom: 3 }}>📍 {data.location}</div>}
        </div>
        <div style={{ marginTop: 14, fontSize: '9pt', color: '#E0E6EC' }}>
          <h4 style={{ ...MONOG, color: '#FFD740', borderBottom: '1px solid #FFD740', paddingBottom: 4, marginBottom: 6 }}>{t.data}</h4>
          {data.birthDate && <div>{data.birthDate}</div>}
          {data.nationality && <div>{data.nationality}</div>}
          {data.permit && <div>{t.permit} {data.permit}</div>}
        </div>
        {data.languages?.length > 0 && <div style={{ marginTop: 14 }}>
          <h4 style={{ ...MONOG, color: '#FFD740', borderBottom: '1px solid #FFD740', paddingBottom: 4, marginBottom: 6 }}>{t.languages}</h4>
          {data.languages.map((l, i) => <div key={i} style={{ marginBottom: 5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9pt' }}>
              <span>{l.name}</span><span style={{ color: '#CCD6E0' }}>{l.level}</span>
            </div>
            <div style={{ display: 'flex', gap: 2, marginTop: 2 }}>
              {[1, 2, 3, 4, 5, 6].map(i => {
                const idx = ['A1','A2','B1','B2','C1','C2'].indexOf((l.level || '').toUpperCase())
                return <div key={i} style={{ flex: 1, height: 3, background: i <= idx + 1 ? '#FFD740' : '#4A5A6E' }} />
              })}
            </div>
          </div>)}
        </div>}
        {data.skills?.length > 0 && <div style={{ marginTop: 14 }}>
          <h4 style={{ ...MONOG, color: '#FFD740', borderBottom: '1px solid #FFD740', paddingBottom: 4, marginBottom: 6 }}>{t.skills}</h4>
          {data.skills.map((s, i) => <div key={i} style={{ fontSize: '9pt', marginBottom: 2 }}>· {s}</div>)}
        </div>}
      </aside>
      <main style={{ flex: 1, padding: '16mm 14mm' }}>
        {data.summary && <Section title={t.summary} accent={accent}><p style={{ margin: 0, whiteSpace: 'pre-wrap' }}>{data.summary}</p></Section>}
        {data.experience?.length > 0 && <Section title={t.experience} accent={accent}>{data.experience.map((e, i) => <ExpEntry key={i} e={e} accent={accent} t={t} />)}</Section>}
        {data.education?.length > 0 && <Section title={t.education} accent={accent}>{data.education.map((e, i) => <EduEntry key={i} e={e} t={t} />)}</Section>}
        {data.references?.length > 0 && <Section title={t.references} accent={accent}>{data.references.map((r, i) => <div key={i} style={{ marginBottom: 4, fontSize: '9.5pt' }}><b>{r.name}</b> — {r.role}{r.contact ? ` · ${r.contact}` : ''}</div>)}</Section>}
      </main>
    </div>
  )
}

// ─────────── Plantilla 5: EXECUTIVE ───────────
function Executive({ data }) {
  const t = T(data)
  const accent = '#7A1F1F'
  return (
    <div style={{ ...A4, padding: '18mm 20mm', fontFamily: 'Georgia, serif' }}>
      <header style={{ textAlign: 'center', borderBottom: `3px double ${accent}`, paddingBottom: 14, marginBottom: 16 }}>
        {data.photo && <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 10 }}><Photo src={data.photo} size={100} radius={999} t={t} /></div>}
        <h1 style={{ margin: 0, fontSize: '26pt', fontWeight: 700, letterSpacing: '0.02em', color: accent }}>{data.fullName || 'Tu nombre'}</h1>
        <div style={{ marginTop: 4, fontSize: '13pt', fontStyle: 'italic', color: '#444' }}>{data.profession || '—'}</div>
        <div style={{ marginTop: 8, fontSize: '9.5pt', color: '#555', display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
          {data.email && <span>{data.email}</span>}{data.phone && <span>·</span>}{data.phone && <span>{data.phone}</span>}{data.location && <span>·</span>}{data.location && <span>{data.location}</span>}
        </div>
      </header>
      <div style={{ textAlign: 'center', fontSize: '9pt', color: '#666', marginBottom: 14 }}>
        {data.birthDate && <span>{data.birthDate} · </span>}{data.nationality && <span>{data.nationality}</span>}{data.permit && <span> · {t.permit} {data.permit}</span>}
      </div>
      {data.summary && <Section title={t.summary_exec} accent={accent}><p style={{ margin: 0, whiteSpace: 'pre-wrap', fontStyle: 'italic' }}>{data.summary}</p></Section>}
      {data.experience?.length > 0 && <Section title={t.career} accent={accent}>{data.experience.map((e, i) => <ExpEntry key={i} e={e} accent={accent} t={t} />)}</Section>}
      {data.education?.length > 0 && <Section title={t.education_full} accent={accent}>{data.education.map((e, i) => <EduEntry key={i} e={e} t={t} />)}</Section>}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        {data.languages?.length > 0 && <Section title={t.languages} accent={accent}>{data.languages.map((l, i) => <LangBar key={i} lang={l} accent={accent} />)}</Section>}
        {data.skills?.length > 0 && <Section title={t.expertise} accent={accent}>
          <div style={{ fontSize: '10pt', lineHeight: 1.7 }}>{data.skills.join(' · ')}</div>
        </Section>}
      </div>
      {data.references?.length > 0 && <Section title={t.references} accent={accent}>{data.references.map((r, i) => <div key={i} style={{ marginBottom: 4, fontSize: '9.5pt' }}><b>{r.name}</b> — {r.role}{r.contact ? ` · ${r.contact}` : ''}</div>)}</Section>}
    </div>
  )
}

// ─────────── Plantilla 6: COMPACT ───────────
function Compact({ data }) {
  const t = T(data)
  const accent = '#0E6B45'
  return (
    <div style={{ ...A4, padding: '12mm 14mm', fontSize: '9.5pt' }}>
      <header style={{ display: 'flex', gap: 14, alignItems: 'center', marginBottom: 12, paddingBottom: 10, borderBottom: `2px solid ${accent}` }}>
        <Photo src={data.photo} size={75} radius={4} t={t} />
        <div style={{ flex: 1 }}>
          <h1 style={{ margin: 0, fontSize: '18pt', fontWeight: 700, color: accent }}>{data.fullName || 'Tu nombre'}</h1>
          <div style={{ marginTop: 2, fontSize: '10.5pt', color: '#444', fontWeight: 500 }}>{data.profession || '—'}</div>
          <div style={{ marginTop: 4, fontSize: '8.5pt', color: '#555', display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {data.email && <span>{data.email}</span>}{data.phone && <span>· {data.phone}</span>}
            {data.location && <span>· {data.location}</span>}{data.birthDate && <span>· {data.birthDate}</span>}
            {data.nationality && <span>· {data.nationality}</span>}{data.permit && <span>· {t.permit} {data.permit}</span>}
          </div>
        </div>
      </header>
      {data.summary && <p style={{ margin: '0 0 10px', fontSize: '9.5pt', whiteSpace: 'pre-wrap' }}>{data.summary}</p>}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 14 }}>
        <div>
          {data.experience?.length > 0 && <Section title={t.experience} accent={accent} dense>{data.experience.map((e, i) => <ExpEntry key={i} e={e} accent={accent} t={t} />)}</Section>}
          {data.education?.length > 0 && <Section title={t.education} accent={accent} dense>{data.education.map((e, i) => <EduEntry key={i} e={e} t={t} />)}</Section>}
        </div>
        <div>
          {data.languages?.length > 0 && <Section title={t.languages} accent={accent} dense>{data.languages.map((l, i) => <LangBar key={i} lang={l} accent={accent} />)}</Section>}
          {data.skills?.length > 0 && <Section title={t.skills} accent={accent} dense>
            {data.skills.map((s, i) => <div key={i} style={{ marginBottom: 2 }}>· {s}</div>)}
          </Section>}
          {data.references?.length > 0 && <Section title={t.references} accent={accent} dense>{data.references.map((r, i) => <div key={i} style={{ marginBottom: 3, fontSize: '8.5pt' }}><b>{r.name}</b><br/>{r.role}<br/>{r.contact}</div>)}</Section>}
        </div>
      </div>
    </div>
  )
}
