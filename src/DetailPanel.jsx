import { useState, useEffect } from 'react'
import { PHASES, frDateFull } from './data.js'

export function DetailPanel({ day, onClose, onEditTask, onAddTask, onDeleteTask, onEditShort, onChangePhase, onChangeOeuvres }) {
  const [editingIdx,    setEditingIdx]    = useState(null)
  const [editVal,       setEditVal]       = useState('')
  const [addVal,        setAddVal]        = useState('')
  const [editingShort,  setEditingShort]  = useState(false)
  const [shortVal,      setShortVal]      = useState('')

  useEffect(() => { setEditingIdx(null); setEditingShort(false); setAddVal('') }, [day?.iso])

  if (!day) return null
  const p = PHASES[day.phase]

  return (
    <div style={{ border: '0.5px solid rgba(0,0,0,0.15)', borderRadius: 12, padding: '1rem 1.25rem', background: '#fff', marginTop: 12 }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <select
            value={day.phase}
            onChange={e => onChangePhase(e.target.value)}
            style={{ fontSize: 11, padding: '2px 6px', borderRadius: 20, border: `1px solid ${p.color}`, background: p.bg, color: p.text, fontWeight: 500 }}
          >
            {Object.entries(PHASES).filter(([k]) => k !== 'we').map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
          <span style={{ fontSize: 12, color: '#6c757d' }}>{frDateFull(day.iso)}</span>
        </div>
        <button onClick={onClose} style={{ border: 'none', fontSize: 20, lineHeight: 1, padding: '0 4px', color: '#6c757d' }}>×</button>
      </div>

      {/* Short title */}
      {editingShort ? (
        <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
          <input value={shortVal} onChange={e => setShortVal(e.target.value)} style={{ flex: 1 }} autoFocus
            onKeyDown={e => { if (e.key === 'Enter') { onEditShort(shortVal); setEditingShort(false) } }} />
          <button onClick={() => { onEditShort(shortVal); setEditingShort(false) }}>✓</button>
          <button onClick={() => setEditingShort(false)}>✗</button>
        </div>
      ) : (
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 10 }}>
          <span style={{ fontSize: 14, fontWeight: 500, flex: 1 }}>{day.short}</span>
          <button onClick={() => { setShortVal(day.short); setEditingShort(true) }}
            style={{ border: 'none', color: '#adb5bd', fontSize: 13 }}>✏️</button>
        </div>
      )}

      {/* Oeuvres count */}
      {day.phase === 'move' && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10, fontSize: 13 }}>
          <span style={{ color: '#6c757d' }}>Nombre d'œuvres :</span>
          <input type="number" min={0} max={10} value={day.oeuvres ?? 0}
            onChange={e => onChangeOeuvres(parseInt(e.target.value) || 0)}
            style={{ width: 60 }} />
        </div>
      )}

      {/* Tasks list */}
      <ul style={{ listStyle: 'none', marginBottom: 10 }}>
        {day.tasks.map((t, i) => (
          <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '5px 0', borderBottom: '0.5px solid rgba(0,0,0,0.07)' }}>
            {editingIdx === i ? (
              <>
                <input value={editVal} onChange={e => setEditVal(e.target.value)} style={{ flex: 1 }} autoFocus
                  onKeyDown={e => { if (e.key === 'Enter') { onEditTask(i, editVal); setEditingIdx(null) } }} />
                <button onClick={() => { onEditTask(i, editVal); setEditingIdx(null) }}>✓</button>
                <button onClick={() => setEditingIdx(null)}>✗</button>
              </>
            ) : (
              <>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: p.color, flexShrink: 0 }} />
                <span style={{ flex: 1, fontSize: 13 }}>{t}</span>
                <button onClick={() => { setEditingIdx(i); setEditVal(t) }}
                  style={{ border: 'none', color: '#adb5bd', fontSize: 13 }}>✏️</button>
                <button onClick={() => onDeleteTask(i)}
                  style={{ border: 'none', color: '#E24B4A', fontSize: 13 }}>✕</button>
              </>
            )}
          </li>
        ))}
      </ul>

      {/* Add task */}
      <div style={{ display: 'flex', gap: 6 }}>
        <input value={addVal} onChange={e => setAddVal(e.target.value)}
          placeholder="Ajouter une tâche…" style={{ flex: 1 }}
          onKeyDown={e => { if (e.key === 'Enter' && addVal.trim()) { onAddTask(addVal.trim()); setAddVal('') } }} />
        <button onClick={() => { if (addVal.trim()) { onAddTask(addVal.trim()); setAddVal('') } }}>
          + Ajouter
        </button>
      </div>
    </div>
  )
}
