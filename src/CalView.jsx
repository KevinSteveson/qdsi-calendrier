import { PHASES, FR_MONTHS, isoStr, parseIso } from './data.js'

export function CalView({ days, selectedIso, onSelect, month, year, onPrev, onNext }) {
  const dayMap = {}
  days.forEach(d => { dayMap[d.iso] = d })

  const first = new Date(year, month, 1)
  let startDow = first.getDay()
  startDow = startDow === 0 ? 6 : startDow - 1
  const daysInMonth = new Date(year, month + 1, 0).getDate()
  const today = new Date()

  const cells = []
  for (let i = 0; i < startDow; i++) cells.push(null)
  for (let d = 1; d <= daysInMonth; d++) cells.push(d)

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <button onClick={onPrev} style={{ padding: '4px 14px', fontSize: 16 }}>‹</button>
        <span style={{ fontSize: 15, fontWeight: 500 }}>{FR_MONTHS[month]} {year}</span>
        <button onClick={onNext} style={{ padding: '4px 14px', fontSize: 16 }}>›</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 3 }}>
        {['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'].map(d => (
          <div key={d} style={{
            textAlign: 'center', fontSize: 11, fontWeight: 500,
            color: '#6c757d', padding: '6px 0',
            textTransform: 'uppercase', letterSpacing: '.04em',
            background: '#f8f9fa', borderRadius: 6,
          }}>{d}</div>
        ))}

        {cells.map((day, i) => {
          if (!day) return (
            <div key={`e-${i}`} style={{ minHeight: 72, background: '#f8f9fa', borderRadius: 8, opacity: .3 }} />
          )
          const iso = isoStr(year, month, day)
          const ev = dayMap[iso]
          const isToday = today.getFullYear() === year && today.getMonth() === month && today.getDate() === day
          const sel = selectedIso === iso
          const p = ev ? PHASES[ev.phase] : null

          return (
            <div key={iso} onClick={() => ev && onSelect(iso)} style={{
              minHeight: 72, padding: '5px 6px', borderRadius: 8,
              border: sel ? '1.5px solid #1a1a2e' : '0.5px solid rgba(0,0,0,0.08)',
              background: '#fff', cursor: ev ? 'pointer' : 'default',
            }}>
              <div style={{
                fontSize: 12, color: '#6c757d', marginBottom: 3,
                ...(isToday ? {
                  background: '#1a1a2e', color: '#fff',
                  width: 20, height: 20, borderRadius: '50%',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11,
                } : {}),
              }}>{day}</div>
              {ev && (
                <div style={{
                  fontSize: 10, borderRadius: 3, padding: '1px 4px',
                  background: p.bg, color: p.text,
                  fontWeight: 500, whiteSpace: 'nowrap',
                  overflow: 'hidden', textOverflow: 'ellipsis', lineHeight: 1.4,
                }}>
                  {ev.oeuvres ? `${ev.oeuvres} œuvres` : ev.short.substring(0, 22)}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
