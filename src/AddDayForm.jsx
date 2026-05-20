import { useState } from 'react'
import { PHASES, FR_MONTHS_SHORT, parseIso } from './data.js'

export function AddDayForm({ onAdd, onCancel }) {
  const [iso,   setIso]   = useState('')
  const [phase, setPhase] = useState('appro')
  const [short, setShort] = useState('')
  const [task,  setTask]  = useState('')

  function submit() {
    if (!iso || !short) return
    const dt = parseIso(iso)
    const weekLabel = `${dt.getDate()} ${FR_MONTHS_SHORT[dt.getMonth()]}`
    onAdd({
      iso, phase, week: weekLabel, short,
      tasks: task ? [task] : [],
      ...(phase === 'move' ? { oeuvres: 3 } : {}),
    })
  }

  return (
    <div style={{ border: '0.5px solid rgba(0,0,0,0.12)', borderRadius: 12, padding: '1rem 1.25rem', background: '#f8f9fa', marginTop: 12 }}>
      <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 10 }}>Ajouter une journée</div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginBottom: 8 }}>
        <div>
          <label style={{ fontSize: 11, color: '#6c757d', display: 'block', marginBottom: 3 }}>Date</label>
          <input type="date" value={iso} onChange={e => setIso(e.target.value)} style={{ width: '100%' }} />
        </div>
        <div>
          <label style={{ fontSize: 11, color: '#6c757d', display: 'block', marginBottom: 3 }}>Phase</label>
          <select value={phase} onChange={e => setPhase(e.target.value)} style={{ width: '100%' }}>
            {Object.entries(PHASES).filter(([k]) => k !== 'we').map(([k, v]) => (
              <option key={k} value={k}>{v.label}</option>
            ))}
          </select>
        </div>
      </div>

      <div style={{ marginBottom: 8 }}>
        <label style={{ fontSize: 11, color: '#6c757d', display: 'block', marginBottom: 3 }}>Description courte</label>
        <input value={short} onChange={e => setShort(e.target.value)}
          placeholder="Ex: Réception matériaux" style={{ width: '100%' }} />
      </div>

      <div style={{ marginBottom: 10 }}>
        <label style={{ fontSize: 11, color: '#6c757d', display: 'block', marginBottom: 3 }}>Première tâche (optionnel)</label>
        <input value={task} onChange={e => setTask(e.target.value)}
          placeholder="Ex: Livraison palettes" style={{ width: '100%' }} />
      </div>

      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={submit}>+ Ajouter la journée</button>
        <button onClick={onCancel}>Annuler</button>
      </div>
    </div>
  )
}
