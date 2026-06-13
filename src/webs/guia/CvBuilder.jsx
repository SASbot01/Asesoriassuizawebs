import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { C, FONT, MONO } from '../../shared/theme'
import { CvPreview, TEMPLATES } from './cv-templates.jsx'

// CV Builder paso-a-paso. Mantiene el look conversacional (burbujas) pero
// captura datos estructurados que renderiza una de 6 plantillas y exporta a
// PDF vía window.print() en un iframe oculto.

const EMPTY_DATA = {
  template: 'klassik',
  photo: '',
  fullName: '', profession: '', email: '', phone: '',
  birthDate: '', nationality: '', permit: '', location: '',
  summary: '',
  experience: [],
  education: [],
  languages: [],
  skills: [],
  references: [],
}

const STEPS = [
  { id: 'template', title: 'Plantilla' },
  { id: 'identity', title: 'Datos personales' },
  { id: 'photo',    title: 'Foto profesional' },
  { id: 'summary',  title: 'Resumen' },
  { id: 'exp',      title: 'Experiencia' },
  { id: 'edu',      title: 'Formación' },
  { id: 'lang',     title: 'Idiomas' },
  { id: 'skills',   title: 'Skills + referencias' },
  { id: 'preview',  title: 'Tu CV listo' },
]

const BOT_LINES = {
  template: '¡Empecemos! Elige la plantilla que mejor encaja con tu perfil. Cada una está pensada para un tipo de candidatura.',
  identity: 'Perfecto. Ahora tus datos básicos. En Suiza es OBLIGATORIO incluir fecha de nacimiento, nacionalidad y permiso de residencia (si lo tienes) — al revés que en España.',
  photo: 'En Suiza la foto profesional es estándar. Súbela aquí (carnet/business, fondo neutro). Si no la tienes ahora puedes saltarte este paso.',
  summary: 'Cuéntame en 3-4 líneas tu perfil profesional: qué haces, cuántos años llevas y qué buscas en Suiza.',
  exp: 'Añade tu experiencia laboral en orden cronológico inverso (lo más reciente primero). Suiza valora estabilidad — nombra empresa, ciudad y fechas exactas.',
  edu: 'Tu formación académica. Si tu título es de fuera de Suiza, anota el equivalente local (Hochschule / Universität / Berufslehre).',
  lang: 'Idiomas según el Marco Común Europeo (A1-C2). El idioma del CV debería ser el de tu cantón objetivo: alemán para Zúrich, francés para Genf, italiano para Tessin.',
  skills: 'Por último: skills clave (separadas por coma) y 1-2 referencias con email/teléfono. En Suiza es habitual incluirlas — diferencia con España.',
  preview: 'Listo. Aquí tienes tu CV. Descárgalo en PDF o vuelve atrás para ajustar. Tip: imprime/guarda como PDF con márgenes "Sin margen" para mejor resultado.',
}

export default function CvBuilder({ owner = 'portillo' }) {
  const [stepIdx, setStepIdx] = useState(0)
  const [data, setData] = useState(EMPTY_DATA)
  const stepId = STEPS[stepIdx].id
  const printRef = useRef(null)

  function setField(k, v) { setData(prev => ({ ...prev, [k]: v })) }
  function next() { setStepIdx(i => Math.min(STEPS.length - 1, i + 1)) }
  function back() { setStepIdx(i => Math.max(0, i - 1)) }

  function handlePrint() {
    window.print()
  }

  return (
    <>
      <style>{`
        @media print {
          @page { size: A4; margin: 0; }
          body { background: #fff !important; }
          body > #root > * { display: none !important; }
          body > #root > #cv-print-root { display: block !important; }
          #cv-print-root .cv-page { box-shadow: none !important; page-break-after: always; }
          #cv-print-root .cv-page:last-child { page-break-after: auto; }
        }
        #cv-print-root { display: none; }
      `}</style>

      <motion.div
        initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.15 }}
        style={{
          background: C.bgAccent, border: `1px solid ${C.line}`, borderRadius: 18,
          boxShadow: '0 24px 48px -28px rgba(11,11,12,0.18)', overflow: 'hidden',
        }}
      >
        <ChatHeader stepIdx={stepIdx} />

        <div style={{ padding: '20px 22px', minHeight: 460, background: C.bg }}>
          {/* Burbuja del coach */}
          <AnimatePresence mode="wait">
            <motion.div key={stepId}
              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              style={{
                alignSelf: 'flex-start', maxWidth: '88%', padding: '12px 16px',
                borderRadius: 14, background: C.bgAccent, border: `1px solid ${C.line}`,
                fontFamily: FONT, fontSize: 14.5, lineHeight: 1.5, color: C.ink,
                whiteSpace: 'pre-wrap', marginBottom: 18,
              }}
            >
              {BOT_LINES[stepId]}
            </motion.div>
          </AnimatePresence>

          {/* Step body */}
          {stepId === 'template' && <TemplateStep data={data} setField={setField} />}
          {stepId === 'identity' && <IdentityStep data={data} setField={setField} />}
          {stepId === 'photo'    && <PhotoStep data={data} setField={setField} />}
          {stepId === 'summary'  && <SummaryStep data={data} setField={setField} />}
          {stepId === 'exp'      && <ListStep field="experience" data={data} setData={setData} addLabel="+ Añadir experiencia" empty={{ company:'', role:'', location:'', startDate:'', endDate:'', description:'' }} fields={[
            { k: 'role', label: 'Cargo' }, { k: 'company', label: 'Empresa' }, { k: 'location', label: 'Ciudad' },
            { k: 'startDate', label: 'Inicio (MM/AAAA)' }, { k: 'endDate', label: 'Fin (MM/AAAA o vacío)' },
            { k: 'description', label: 'Logros / responsabilidades', multiline: true },
          ]} />}
          {stepId === 'edu'      && <ListStep field="education" data={data} setData={setData} addLabel="+ Añadir formación" empty={{ school:'', degree:'', startDate:'', endDate:'' }} fields={[
            { k: 'degree', label: 'Título' }, { k: 'school', label: 'Centro / universidad' },
            { k: 'startDate', label: 'Inicio (AAAA)' }, { k: 'endDate', label: 'Fin (AAAA)' },
          ]} />}
          {stepId === 'lang'     && <LangStep data={data} setData={setData} />}
          {stepId === 'skills'   && <SkillsRefsStep data={data} setData={setData} />}
          {stepId === 'preview'  && <PreviewStep data={data} setData={setData} onPrint={handlePrint} />}
        </div>

        {/* Nav */}
        <div style={{ display: 'flex', gap: 10, padding: 14, borderTop: `1px solid ${C.line}`, justifyContent: 'space-between' }}>
          <button onClick={back} disabled={stepIdx === 0}
            style={navBtn(stepIdx === 0)}>← Atrás</button>
          <div style={{ fontFamily: MONO, fontSize: 11, color: C.muted, alignSelf: 'center' }}>
            {stepIdx + 1} / {STEPS.length} · {STEPS[stepIdx].title}
          </div>
          {stepId === 'preview' ? (
            <button onClick={handlePrint} style={navBtn(false, true)}>Descargar PDF ↓</button>
          ) : (
            <button onClick={next} style={navBtn(false, true)}>Siguiente →</button>
          )}
        </div>
      </motion.div>

      {/* Print mount fuera del flujo visual — se vuelve visible solo en print */}
      <div id="cv-print-root">
        <div className="cv-page" ref={printRef}>
          <CvPreview data={data} />
        </div>
      </div>
    </>
  )
}

function ChatHeader({ stepIdx }) {
  const pct = Math.round(((stepIdx + 1) / STEPS.length) * 100)
  return (
    <div style={{ padding: '14px 18px', borderBottom: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 12 }}>
      <div style={{ width: 38, height: 38, borderRadius: 999, background: C.red, color: '#000', display: 'grid', placeItems: 'center', fontSize: 18, fontWeight: 800 }}>🇨🇭</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: FONT, fontSize: 14, fontWeight: 700, color: C.ink }}>Coach de CV — Construyendo tu CV suizo</div>
        <div style={{ fontFamily: MONO, fontSize: 10.5, color: C.muted, letterSpacing: '0.1em', textTransform: 'uppercase', marginTop: 2 }}>
          Paso {stepIdx + 1} de {STEPS.length} · {pct}%
        </div>
      </div>
      <div style={{ width: 80, height: 6, borderRadius: 999, background: C.line, overflow: 'hidden' }}>
        <div style={{ width: `${pct}%`, height: '100%', background: C.red, transition: 'width 0.3s' }} />
      </div>
    </div>
  )
}

// ─── Steps ───

function TemplateStep({ data, setField }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))', gap: 12 }}>
      {TEMPLATES.map(t => {
        const sel = data.template === t.id
        return (
          <button key={t.id} type="button" onClick={() => setField('template', t.id)}
            style={{
              padding: 14, borderRadius: 12, cursor: 'pointer', textAlign: 'left',
              border: `2px solid ${sel ? t.accent : C.line}`,
              background: sel ? `${t.accent}15` : C.bgAccent, color: C.ink,
              transition: 'all 0.15s',
            }}>
            <div style={{ height: 84, borderRadius: 6, background: '#fff', marginBottom: 10, padding: 8, position: 'relative', overflow: 'hidden', border: '1px solid #E5E5E5' }}>
              <TemplateThumb id={t.id} accent={t.accent} />
            </div>
            <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 14, color: C.ink }}>{t.name}</div>
            <div style={{ fontFamily: MONO, fontSize: 10, color: C.muted, marginTop: 3, letterSpacing: '0.04em' }}>{t.vibe}</div>
          </button>
        )
      })}
    </div>
  )
}

function TemplateThumb({ id, accent }) {
  // mini-vista esquemática del layout
  const headerBlock = <div style={{ height: 12, background: accent, borderRadius: 2, marginBottom: 4 }} />
  const lines = (n, w = '70%') => Array.from({ length: n }).map((_, i) => (
    <div key={i} style={{ height: 3, width: w, background: '#D5D5D5', borderRadius: 1, marginBottom: 3 }} />
  ))
  if (id === 'sidebar') return (
    <div style={{ display: 'flex', height: '100%', gap: 4 }}>
      <div style={{ width: '40%', background: accent, borderRadius: 2, padding: 4 }}>
        <div style={{ width: 16, height: 16, borderRadius: 999, background: '#FFD740', margin: '4px auto 6px' }} />
        {lines(4, '90%').map((l, i) => <div key={i} style={{ ...l.props.style, background: '#FFD74080' }} />)}
      </div>
      <div style={{ flex: 1 }}>
        {headerBlock}
        {lines(7)}
      </div>
    </div>
  )
  if (id === 'modern') return (
    <>
      <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
        <div style={{ width: 18, height: 18, borderRadius: 999, background: accent }} />
        <div style={{ flex: 1 }}><div style={{ height: 5, width: '60%', background: '#222', borderRadius: 1, marginBottom: 3 }} /><div style={{ height: 3, width: '40%', background: accent, borderRadius: 1 }} /></div>
      </div>
      <div style={{ borderLeft: `2px solid ${accent}`, paddingLeft: 6, marginBottom: 4 }}>{lines(2, '85%')}</div>
      {lines(4)}
    </>
  )
  if (id === 'pure') return (
    <>
      <div style={{ height: 9, background: '#000', borderRadius: 1, marginBottom: 2 }} />
      <div style={{ height: 3, width: '50%', background: '#666', marginBottom: 4 }} />
      <div style={{ height: 1, background: '#000', marginBottom: 6 }} />
      {lines(6)}
    </>
  )
  if (id === 'executive') return (
    <>
      <div style={{ width: 18, height: 18, borderRadius: 999, background: '#D9C29F', margin: '0 auto 4px' }} />
      <div style={{ height: 6, width: '60%', background: accent, margin: '0 auto 2px', borderRadius: 1 }} />
      <div style={{ height: 1, background: accent, marginBottom: 6, position: 'relative' }}><div style={{ position:'absolute', inset:'-2px 0', borderTop: `1px solid ${accent}`, borderBottom: `1px solid ${accent}` }} /></div>
      {lines(5, '80%')}
    </>
  )
  if (id === 'compact') return (
    <>
      {headerBlock}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 4 }}>
        <div>{lines(5)}</div>
        <div>{lines(5, '90%')}</div>
      </div>
    </>
  )
  return (
    <>
      {headerBlock}
      <div style={{ height: 1, background: accent, marginBottom: 4 }} />
      {lines(6)}
    </>
  )
}

function IdentityStep({ data, setField }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      <Input label="Nombre completo *" value={data.fullName} onChange={v => setField('fullName', v)} />
      <Input label="Profesión / cargo *" value={data.profession} onChange={v => setField('profession', v)} placeholder="Ej. DevOps Engineer, Enfermera, Chef de partie" />
      <Input label="Email *" value={data.email} onChange={v => setField('email', v)} type="email" />
      <Input label="Teléfono" value={data.phone} onChange={v => setField('phone', v)} placeholder="+41 ..." />
      <Input label="Ciudad / cantón actual" value={data.location} onChange={v => setField('location', v)} placeholder="Ej. Zürich · Madrid (mudanza prevista)" />
      <Input label="Fecha nacimiento" value={data.birthDate} onChange={v => setField('birthDate', v)} placeholder="DD/MM/AAAA" />
      <Input label="Nacionalidad" value={data.nationality} onChange={v => setField('nationality', v)} placeholder="Ej. Española" />
      <Select label="Permiso de residencia" value={data.permit} onChange={v => setField('permit', v)} options={['', 'B', 'C', 'L', 'G', 'F', 'N', 'Pendiente / busco oferta']} />
    </div>
  )
}

function PhotoStep({ data, setField }) {
  function onFile(ev) {
    const f = ev.target.files?.[0]
    if (!f) return
    if (f.size > 4 * 1024 * 1024) return alert('Máx 4 MB')
    const reader = new FileReader()
    reader.onload = e => setField('photo', e.target.result)
    reader.readAsDataURL(f)
  }
  return (
    <div style={{ display: 'flex', gap: 18, alignItems: 'center' }}>
      <div style={{ width: 130, height: 156, borderRadius: 8, background: C.bgAccent, border: `1px dashed ${C.lineStrong}`, overflow: 'hidden' }}>
        {data.photo
          ? <img src={data.photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : <div style={{ width: '100%', height: '100%', display: 'grid', placeItems: 'center', color: C.muted, fontSize: 12, fontFamily: MONO }}>SIN FOTO</div>}
      </div>
      <div style={{ flex: 1 }}>
        <label style={{ display: 'inline-block', padding: '10px 16px', borderRadius: 10, background: C.ink, color: C.bg, fontFamily: FONT, fontSize: 13, fontWeight: 600, cursor: 'pointer' }}>
          📷 Subir foto
          <input type="file" accept="image/*" onChange={onFile} style={{ display: 'none' }} />
        </label>
        {data.photo && <button onClick={() => setField('photo', '')} style={{ marginLeft: 10, background: 'transparent', border: `1px solid ${C.line}`, color: C.ink, padding: '10px 14px', borderRadius: 10, cursor: 'pointer', fontFamily: FONT, fontSize: 13 }}>Quitar</button>}
        <div style={{ marginTop: 12, fontSize: 12.5, color: C.muted, fontFamily: FONT, lineHeight: 1.5 }}>
          Recomendado: foto formato carnet, fondo neutro, mirada al frente, sin gafas de sol. Tamaño objetivo 400×500 px o más.
        </div>
      </div>
    </div>
  )
}

function SummaryStep({ data, setField }) {
  return (
    <Textarea value={data.summary} onChange={v => setField('summary', v)} rows={6}
      placeholder="Ej. Enfermera con 8 años de experiencia en UCI hospitalaria. Busco posición en Spital Zürich o Universitätsspital Basel. Nivel C1 alemán certificado. Disponibilidad inmediata con permiso B aprobado." />
  )
}

function ListStep({ field, data, setData, addLabel, fields, empty }) {
  const list = data[field] || []
  function add() { setData(prev => ({ ...prev, [field]: [...(prev[field] || []), { ...empty }] })) }
  function remove(i) { setData(prev => ({ ...prev, [field]: prev[field].filter((_, idx) => idx !== i) })) }
  function setItemField(i, k, v) {
    setData(prev => {
      const arr = [...(prev[field] || [])]
      arr[i] = { ...arr[i], [k]: v }
      return { ...prev, [field]: arr }
    })
  }
  return (
    <div>
      {list.map((item, i) => (
        <div key={i} style={{ padding: 14, border: `1px solid ${C.line}`, borderRadius: 12, marginBottom: 10, background: C.bgAccent }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
            <span style={{ fontFamily: MONO, fontSize: 11, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.08em' }}>#{i + 1}</span>
            <button onClick={() => remove(i)} style={{ background: 'transparent', border: 'none', color: C.muted, cursor: 'pointer', fontSize: 12 }}>✕ Quitar</button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {fields.map(f => f.multiline
              ? <div key={f.k} style={{ gridColumn: '1 / -1' }}><Textarea label={f.label} value={item[f.k] || ''} onChange={v => setItemField(i, f.k, v)} rows={3} /></div>
              : <Input key={f.k} label={f.label} value={item[f.k] || ''} onChange={v => setItemField(i, f.k, v)} />
            )}
          </div>
        </div>
      ))}
      <button onClick={add} style={{ padding: '10px 18px', background: 'transparent', border: `1.5px dashed ${C.lineStrong}`, color: C.ink, borderRadius: 10, cursor: 'pointer', fontFamily: FONT, fontSize: 13, fontWeight: 600 }}>{addLabel}</button>
    </div>
  )
}

function LangStep({ data, setData }) {
  const list = data.languages || []
  const PRESETS = ['Alemán', 'Francés', 'Italiano', 'Inglés', 'Español']
  const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2']
  function add(name = '') { setData(prev => ({ ...prev, languages: [...(prev.languages || []), { name, level: 'B2' }] })) }
  function remove(i) { setData(prev => ({ ...prev, languages: prev.languages.filter((_, idx) => idx !== i) })) }
  function setItem(i, k, v) {
    setData(prev => {
      const arr = [...(prev.languages || [])]
      arr[i] = { ...arr[i], [k]: v }
      return { ...prev, languages: arr }
    })
  }
  return (
    <div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 12 }}>
        {PRESETS.filter(p => !list.find(l => l.name === p)).map(p => (
          <button key={p} type="button" onClick={() => add(p)}
            style={{ padding: '6px 10px', background: C.bgAccent, border: `1px solid ${C.line}`, color: C.ink, borderRadius: 6, fontSize: 12, cursor: 'pointer', fontFamily: FONT }}>+ {p}</button>
        ))}
        <button type="button" onClick={() => add('')} style={{ padding: '6px 10px', background: 'transparent', border: `1px dashed ${C.lineStrong}`, color: C.muted, borderRadius: 6, fontSize: 12, cursor: 'pointer', fontFamily: FONT }}>+ Otro</button>
      </div>
      {list.map((l, i) => (
        <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr auto', gap: 10, marginBottom: 8, alignItems: 'center' }}>
          <Input value={l.name} onChange={v => setItem(i, 'name', v)} placeholder="Idioma" />
          <Select value={l.level} onChange={v => setItem(i, 'level', v)} options={LEVELS} />
          <button onClick={() => remove(i)} style={{ background: 'transparent', border: 'none', color: C.muted, cursor: 'pointer' }}>✕</button>
        </div>
      ))}
    </div>
  )
}

function SkillsRefsStep({ data, setData }) {
  const skillsTxt = (data.skills || []).join(', ')
  function setSkills(v) {
    setData(prev => ({ ...prev, skills: v.split(',').map(s => s.trim()).filter(Boolean) }))
  }
  const refs = data.references || []
  function addRef() { setData(prev => ({ ...prev, references: [...(prev.references || []), { name: '', role: '', contact: '' }] })) }
  function setRef(i, k, v) { setData(prev => { const arr = [...prev.references]; arr[i] = { ...arr[i], [k]: v }; return { ...prev, references: arr } }) }
  function delRef(i) { setData(prev => ({ ...prev, references: prev.references.filter((_, idx) => idx !== i) })) }
  return (
    <div>
      <Textarea label="Skills (separadas por coma)" value={skillsTxt} onChange={setSkills}
        placeholder="Ej. Kubernetes, Terraform, AWS, GitOps, Linux, Postgres" rows={2} />
      <div style={{ marginTop: 14 }}>
        <div style={{ fontFamily: MONO, fontSize: 11, color: C.muted, textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>Referencias</div>
        {refs.map((r, i) => (
          <div key={i} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1.4fr auto', gap: 8, marginBottom: 8, alignItems: 'center' }}>
            <Input value={r.name} onChange={v => setRef(i, 'name', v)} placeholder="Nombre" />
            <Input value={r.role} onChange={v => setRef(i, 'role', v)} placeholder="Cargo / empresa" />
            <Input value={r.contact} onChange={v => setRef(i, 'contact', v)} placeholder="email / teléfono" />
            <button onClick={() => delRef(i)} style={{ background: 'transparent', border: 'none', color: C.muted, cursor: 'pointer' }}>✕</button>
          </div>
        ))}
        <button onClick={addRef} style={{ padding: '8px 14px', background: 'transparent', border: `1.5px dashed ${C.lineStrong}`, color: C.ink, borderRadius: 8, cursor: 'pointer', fontFamily: FONT, fontSize: 12 }}>+ Añadir referencia</button>
      </div>
    </div>
  )
}

const LANGS = [
  { key: 'es', label: 'Español',  flag: '🇪🇸' },
  { key: 'en', label: 'English',  flag: '🇬🇧' },
  { key: 'de', label: 'Deutsch',  flag: '🇩🇪' },
  { key: 'fr', label: 'Français', flag: '🇫🇷' },
]

function PreviewStep({ data, setData, onPrint }) {
  const [zoom, setZoom] = useState(0.6)
  const [translating, setTranslating] = useState(null)
  const [translateError, setTranslateError] = useState(null)
  const currentLang = data.lang || 'es'

  async function changeLang(targetLang) {
    if (targetLang === currentLang) return
    setTranslating(targetLang)
    setTranslateError(null)
    try {
      const r = await fetch('/api/cv-translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data, targetLang }),
      })
      const json = await r.json()
      if (!r.ok) throw new Error(json.error || `HTTP ${r.status}`)
      setData(json.data)
    } catch (e) {
      setTranslateError(e.message || 'Error al traducir')
    } finally {
      setTranslating(null)
    }
  }

  return (
    <div>
      {/* Selector de idioma — la AI traduce el contenido al idioma objetivo */}
      <div style={{
        marginBottom: 12, padding: '10px 14px', borderRadius: 10,
        background: C.bgAccent, border: `1px solid ${C.line}`,
      }}>
        <div style={{ fontFamily: MONO, fontSize: 10.5, color: C.muted, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 8 }}>
          ¿En qué idioma quieres tu CV?
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {LANGS.map(l => {
            const sel = currentLang === l.key
            const isLoading = translating === l.key
            return (
              <button key={l.key} type="button" disabled={!!translating}
                onClick={() => changeLang(l.key)}
                style={{
                  padding: '8px 14px', borderRadius: 8,
                  border: `1.5px solid ${sel ? C.red : C.line}`,
                  background: sel ? C.redSoft : 'transparent',
                  color: sel ? C.red : C.ink,
                  fontFamily: FONT, fontSize: 13, fontWeight: 600,
                  cursor: translating ? 'wait' : 'pointer',
                  display: 'inline-flex', alignItems: 'center', gap: 6,
                  opacity: translating && !isLoading ? 0.5 : 1,
                }}>
                <span>{l.flag}</span> {l.label}
                {isLoading && <span style={{ marginLeft: 4 }}>traduciendo…</span>}
              </button>
            )
          })}
        </div>
        {translateError && (
          <div style={{ marginTop: 8, fontSize: 12, color: '#FCA5A5' }}>{translateError}</div>
        )}
        <div style={{ marginTop: 8, fontSize: 11.5, color: C.muted, fontFamily: FONT }}>
          La IA traduce el contenido (perfil, experiencia, etc.) al idioma elegido manteniendo nombres propios, fechas y empresas.
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <button onClick={onPrint} disabled={!!translating} style={{ padding: '10px 18px', background: translating ? C.muted : C.red, color: '#000', border: 'none', borderRadius: 10, cursor: translating ? 'wait' : 'pointer', fontFamily: FONT, fontWeight: 700, fontSize: 13 }}>
          Descargar CV (PDF) ↓
        </button>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', fontFamily: MONO, fontSize: 11, color: C.muted }}>
          <span>Zoom</span>
          {[0.4, 0.6, 0.8, 1].map(z => (
            <button key={z} onClick={() => setZoom(z)} style={{ padding: '4px 8px', background: zoom === z ? C.ink : 'transparent', color: zoom === z ? C.bg : C.ink, border: `1px solid ${C.line}`, borderRadius: 4, fontSize: 11, cursor: 'pointer' }}>{Math.round(z * 100)}%</button>
          ))}
        </div>
      </div>
      <div style={{
        background: '#404040', padding: 18, borderRadius: 10,
        height: 460, overflow: 'auto', display: 'flex', justifyContent: 'center',
        opacity: translating ? 0.55 : 1, transition: 'opacity .2s',
      }}>
        <div style={{ transform: `scale(${zoom})`, transformOrigin: 'top center' }}>
          <CvPreview data={data} />
        </div>
      </div>
      <div style={{ marginTop: 10, fontSize: 12, color: C.muted, fontFamily: FONT }}>
        Tip: en el diálogo de impresión elige <b>"Guardar como PDF"</b> y márgenes <b>"Ninguno"</b>.
      </div>
    </div>
  )
}

// ─── inputs primitivos ───

function Input({ label, value, onChange, type = 'text', placeholder = '' }) {
  return (
    <label style={{ display: 'block' }}>
      {label && <div style={{ fontFamily: MONO, fontSize: 10.5, color: C.muted, marginBottom: 4, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</div>}
      <input
        type={type} value={value || ''} onChange={e => onChange(e.target.value)} placeholder={placeholder}
        style={{
          width: '100%', padding: '10px 12px', borderRadius: 8,
          border: `1.5px solid ${C.line}`, background: C.bgAccent, color: C.ink,
          fontFamily: FONT, fontSize: 13.5, outline: 'none',
        }}
        onFocus={e => { e.target.style.borderColor = C.ink }}
        onBlur={e => { e.target.style.borderColor = C.line }}
      />
    </label>
  )
}

function Textarea({ label, value, onChange, placeholder, rows = 4 }) {
  return (
    <label style={{ display: 'block' }}>
      {label && <div style={{ fontFamily: MONO, fontSize: 10.5, color: C.muted, marginBottom: 4, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</div>}
      <textarea
        value={value || ''} onChange={e => onChange(e.target.value)} rows={rows} placeholder={placeholder}
        style={{
          width: '100%', padding: '10px 12px', borderRadius: 8,
          border: `1.5px solid ${C.line}`, background: C.bgAccent, color: C.ink,
          fontFamily: FONT, fontSize: 13.5, outline: 'none', resize: 'vertical',
        }}
        onFocus={e => { e.target.style.borderColor = C.ink }}
        onBlur={e => { e.target.style.borderColor = C.line }}
      />
    </label>
  )
}

function Select({ label, value, onChange, options }) {
  return (
    <label style={{ display: 'block' }}>
      {label && <div style={{ fontFamily: MONO, fontSize: 10.5, color: C.muted, marginBottom: 4, letterSpacing: '0.06em', textTransform: 'uppercase' }}>{label}</div>}
      <select value={value || ''} onChange={e => onChange(e.target.value)}
        style={{ width: '100%', padding: '10px 12px', borderRadius: 8, border: `1.5px solid ${C.line}`, background: C.bgAccent, color: C.ink, fontFamily: FONT, fontSize: 13.5, outline: 'none' }}
      >
        {options.map(o => <option key={o} value={o}>{o || '— Selecciona —'}</option>)}
      </select>
    </label>
  )
}

function navBtn(disabled, primary = false) {
  return {
    padding: '10px 18px', borderRadius: 10,
    background: disabled ? C.bgAccent : (primary ? C.ink : 'transparent'),
    color: disabled ? C.muted : (primary ? C.bg : C.ink),
    border: primary ? 'none' : `1px solid ${C.line}`,
    fontFamily: FONT, fontSize: 13, fontWeight: 600,
    cursor: disabled ? 'not-allowed' : 'pointer',
  }
}
