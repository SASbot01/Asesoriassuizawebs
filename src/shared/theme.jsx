import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Sun, Moon } from 'lucide-react'

// Tema Swiss Consulting — rojo / blanco / negro (rebrand 2026-05-31, antes
// "Growth Passport · Suiza" en oro). Dark/light toggleable.
//
// Los tokens C.xxx devuelven valores `var(...)` que se resuelven en el root
// según `[data-as-theme="light"]`. Así las inline styles existentes no cambian
// (siguen leyendo `C.bg`, `C.red`, etc.) pero el render se actualiza al cambiar
// tema o al rebrandear sin tocar cada página.
//
// `C.red` ahora es el rojo Swiss del logo (#E01E26). `C.gold` se mantiene como
// alias de `C.red` por compatibilidad con páginas legacy que lo importaban.

export const C = {
  bg: 'var(--as-bg)',
  bgAccent: 'var(--as-bg-accent)',
  bgOverlay: 'var(--as-bg-overlay)',
  ink: 'var(--as-ink)',
  ink2: 'var(--as-ink-2)',
  muted: 'var(--as-muted)',
  line: 'var(--as-line)',
  lineStrong: 'var(--as-line-strong)',
  red: 'var(--as-red)',
  redDark: 'var(--as-red-dark)',
  redSoft: 'var(--as-red-soft)',
  gold: 'var(--as-red)',
  alpine: 'var(--as-alpine)',
  inkSoft: 'var(--as-ink-soft)',
}

export const FONT = "'Inter', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', sans-serif"
export const MONO = "'JetBrains Mono', 'SF Mono', Menlo, monospace"

// Marca
export const BRAND_NAME = 'Swiss Consulting'
export const BRAND_TAGLINE = 'Solutions that elevate'
export const BRAND_LOGO = '/assets/swiss-consulting/swiss-consulting-logo.png'

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.2, 0.7, 0.2, 1] } },
}

export const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
}

const THEME_STORAGE_KEY = 'asesoriasuiza-theme'

export function useAsesoriaTheme() {
  const [theme, setThemeState] = useState('dark')

  useEffect(() => {
    const saved = typeof window !== 'undefined' ? window.localStorage.getItem(THEME_STORAGE_KEY) : null
    const initial = saved === 'light' || saved === 'dark' ? saved : 'dark'
    setThemeState(initial)
    if (typeof document !== 'undefined') document.documentElement.dataset.asTheme = initial
  }, [])

  const setTheme = (t) => {
    setThemeState(t)
    if (typeof document !== 'undefined') document.documentElement.dataset.asTheme = t
    if (typeof window !== 'undefined') window.localStorage.setItem(THEME_STORAGE_KEY, t)
  }

  return { theme, setTheme, toggle: () => setTheme(theme === 'dark' ? 'light' : 'dark') }
}

export function ThemeToggle({ compact = false }) {
  const { theme, toggle } = useAsesoriaTheme()
  const isDark = theme === 'dark'
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      title={isDark ? 'Modo claro' : 'Modo oscuro'}
      style={{
        display: 'inline-flex', alignItems: 'center', gap: 6,
        padding: compact ? '6px 8px' : '8px 12px',
        background: 'transparent',
        border: `1px solid ${C.line}`,
        borderRadius: 8,
        color: C.ink2,
        cursor: 'pointer',
        fontFamily: FONT, fontSize: 12, fontWeight: 500,
        letterSpacing: '-0.005em',
        transition: 'border-color 0.15s, color 0.15s',
      }}
      onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--as-line-strong)'; e.currentTarget.style.color = 'var(--as-ink)' }}
      onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--as-line)'; e.currentTarget.style.color = 'var(--as-ink-2)' }}
    >
      {isDark ? <Sun size={14} /> : <Moon size={14} />}
      {!compact && (isDark ? 'Claro' : 'Oscuro')}
    </button>
  )
}

export function Shell({ children }) {
  return (
    <div style={{
      minHeight: '100vh',
      background: C.bg,
      color: C.ink,
      fontFamily: FONT,
      fontFeatureSettings: '"ss01", "cv11"',
      WebkitFontSmoothing: 'antialiased',
      MozOsxFontSmoothing: 'grayscale',
      transition: 'background 0.25s ease, color 0.25s ease',
    }}>
      <style>{`
        :root {
          --as-bg: #0A0A0A;
          --as-bg-accent: #141414;
          --as-bg-overlay: rgba(10, 10, 10, 0.93);
          --as-ink: #FFFFFF;
          --as-ink-2: #C9CACB;
          --as-muted: #7E8082;
          --as-line: #242424;
          --as-line-strong: #383838;
          --as-red: #E01E26;
          --as-red-dark: #B3161C;
          --as-red-soft: rgba(224, 30, 38, 0.08);
          --as-alpine: #B8BCC0;
          --as-ink-soft: rgba(255, 255, 255, 0.08);
        }
        html[data-as-theme="light"] {
          --as-bg: #FFFFFF;
          --as-bg-accent: #F5F5F5;
          --as-bg-overlay: rgba(255, 255, 255, 0.93);
          --as-ink: #0A0A0A;
          --as-ink-2: #2B2B2B;
          --as-muted: #6B6B6B;
          --as-line: #E5E5E5;
          --as-line-strong: #C9C9C9;
          --as-red: #D8232A;
          --as-red-dark: #B3161C;
          --as-red-soft: rgba(216, 35, 42, 0.07);
          --as-alpine: #6B7178;
          --as-ink-soft: rgba(10, 10, 10, 0.07);
        }
        * { box-sizing: border-box; }
        html, body, #root { margin: 0; padding: 0; }
        a:hover { opacity: 0.88; }
        button:focus-visible, a:focus-visible {
          outline: 2px solid var(--as-red);
          outline-offset: 3px;
        }
        @keyframes pulse-ring {
          0%, 100% { box-shadow: 0 0 0 0 var(--as-red-soft); }
          50% { box-shadow: 0 0 0 12px rgba(224,30,38,0); }
        }
      `}</style>
      {children}
    </div>
  )
}

// Marca lockup reutilizable: logo circular + wordmark "Swiss Consulting".
export function BrandLockup({ size = 32, showTagline = false, mono = false }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <img
        src={BRAND_LOGO}
        alt="Swiss Consulting"
        width={size}
        height={size}
        style={{ borderRadius: '50%', display: 'block', flexShrink: 0 }}
      />
      <span style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
        <span style={{
          fontFamily: FONT, fontWeight: 700, fontSize: size * 0.48,
          letterSpacing: '-0.01em', color: C.ink,
        }}>
          <span style={{ color: C.red }}>Swiss</span> Consulting
        </span>
        {showTagline && (
          <span style={{
            fontFamily: mono ? MONO : FONT, fontSize: Math.max(9, size * 0.27),
            color: C.muted, letterSpacing: '0.14em', textTransform: 'uppercase',
            marginTop: 4,
          }}>
            {BRAND_TAGLINE}
          </span>
        )}
      </span>
    </span>
  )
}

export function Header({ current: _current, owner = 'portillo', ctaLabel = 'Acceder', ctaTo }) {
  // Funnel principal por owner — el Header lleva al test de viabilidad.
  const home = owner === 'lukas' ? '/swiss-seguros' : '/swiss-consulting'
  const cta = ctaTo || home
  return (
    <header style={{
      borderBottom: `1px solid ${C.line}`,
      background: C.bgOverlay,
      backdropFilter: 'blur(12px)',
      WebkitBackdropFilter: 'blur(12px)',
      position: 'sticky', top: 0, zIndex: 50,
      transition: 'background 0.25s ease, border-color 0.25s ease',
    }}>
      <div style={{
        maxWidth: 1180, margin: '0 auto',
        padding: '16px 24px',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', gap: 24,
      }}>
        <Link to={home} style={{ textDecoration: 'none' }}>
          <BrandLockup size={32} />
        </Link>

        <nav style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
          <ThemeToggle compact />
          <Link to={cta} style={navCtaStyle}>
            {ctaLabel}
            <span style={{ marginLeft: 6 }}>→</span>
          </Link>
        </nav>
      </div>
    </header>
  )
}

export function Footer() {
  return (
    <footer style={{
      borderTop: `1px solid ${C.line}`,
      padding: '36px 24px 40px',
      background: C.bg,
      transition: 'background 0.25s ease, border-color 0.25s ease',
    }}>
      <div style={{
        maxWidth: 1180, margin: '0 auto',
        display: 'flex', justifyContent: 'space-between',
        alignItems: 'center', flexWrap: 'wrap', gap: 20,
      }}>
        <div style={{
          fontFamily: MONO, fontSize: 11,
          color: C.muted, letterSpacing: '0.12em',
          textTransform: 'uppercase',
        }}>
          © {BRAND_NAME}
        </div>
        <div style={{ display: 'flex', gap: 22, fontFamily: FONT, fontSize: 13, flexWrap: 'wrap' }}>
          <a href="#" style={{ color: C.ink2, textDecoration: 'none' }}>Aviso Legal</a>
          <a href="#" style={{ color: C.ink2, textDecoration: 'none' }}>Política de Privacidad</a>
          <a href="#" style={{ color: C.ink2, textDecoration: 'none' }}>Términos y Condiciones</a>
        </div>
      </div>
    </footer>
  )
}

const navCtaStyle = {
  display: 'inline-flex', alignItems: 'center',
  padding: '9px 16px', borderRadius: 8,
  background: C.red, color: '#fff',
  fontFamily: FONT, fontSize: 13, fontWeight: 600,
  textDecoration: 'none',
  letterSpacing: '0.02em',
}
