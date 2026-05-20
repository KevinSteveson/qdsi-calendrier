import { PHASES, FR_DAYS_SHORT, FR_MONTHS_SHORT, parseIso } from './data.js'
import { Badge } from './Badge.jsx'

export function ListView({ days, selectedIso, onSelect }) {
  const weeks = {}
  days.forEach(d => {
    if (!weeks[d.week]) weeks[d.week] = []
    weeks[d.week].push(d)
  })

  return (
    <div>
      {Object.entries(weeks).map(([week, wdays]) => (
        <div key={week} style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: '#6c757d', textTransform: 'uppercase', letterSpacing: '.05em', marginBottom: 6 }}>
            Semaine du {week}
          </div>
          {wdays.map(d => {
            const dt = parseIso(d.iso)
            const dateStr = `${FR_DAYS_SHORT[dt.getDay()]} ${dt.getDate()} ${FR_MONTHS_SHORT[dt.getMonth()]}`
            const sel = selectedIso === d.iso
            return (
              <div key={d.iso} onClick={() => onSelect(d.iso)} style={{
                display: 'grid', gridTemplateColumns: '84px 1fr auto',
                alignItems: 'center', gap: 10, padding: '8px 10px',
                borderRadius: 8,
                border: sel ? '1px solid rgba(0,0,0,0.3)' : '0.5px solid rgba(0,0,0,0.08)',
                marginBottom: 4, cursor: 'pointer',
                background: sel ? '#f8f9fa' : '#fff',
              }}>
                <span style={{ fontSize: 12, color: '#6c757d', whiteSpace: 'nowrap' }}>{dateStr}</span>
                <span style={{ fontSize: 13 }}>{d.short}</span>
                <Badge phase={d.phase} label={d.oeuvres ? `${d.oeuvres} œuvres` : undefined} />
              </div>
            )
          })}
        </div>
      ))}
    </div>
  )
}
