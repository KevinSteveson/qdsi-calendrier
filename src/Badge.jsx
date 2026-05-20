import { PHASES } from './data.js'

export function Badge({ phase, label }) {
  const p = PHASES[phase]
  return (
    <span style={{
      background: p.bg, color: p.text,
      fontSize: 11, fontWeight: 500,
      padding: '2px 8px', borderRadius: 20,
      whiteSpace: 'nowrap', flexShrink: 0,
    }}>
      {label ?? p.label}
    </span>
  )
}

export function SaveIndicator({ status }) {
  const map = {
    idle:    { text: '',                      color: 'transparent' },
    loading: { text: 'Chargement…',           color: '#6c757d' },
    saving:  { text: 'Enregistrement…',       color: '#6c757d' },
    saved:   { text: '✓ Enregistré',          color: '#059669' },
    error:   { text: '⚠ Erreur de sauvegarde',color: '#E24B4A' },
  }
  const s = map[status] ?? map.idle
  return (
    <span style={{ fontSize: 11, color: s.color, transition: 'color .3s' }}>
      {s.text}
    </span>
  )
}
